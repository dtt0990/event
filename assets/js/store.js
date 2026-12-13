import { FEEDBACK } from './config.js';
/* Kho dữ liệu cho chấm sao và góp ý.
   Trên bản xem trước của Claude: dùng kho dữ liệu chung (claude.use("db")).
   Trên GitHub Pages: khi FEEDBACK.endpoint có địa chỉ Google Apps Script, điểm sao lưu chung trên Google Sheet,
   mọi người xem cùng một bảng điểm (tự làm mới mỗi 15 giây), góp ý gửi thẳng về email.
   Nếu chưa có endpoint: lưu trên máy người xem. */
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2)).replace(/-/g, '').slice(0, 16);

export function createStore(onChange) {
  let db = null, live = false, shared = [];
  const key = LS.get('thttex-ev-viewer', null) || (() => { const k = uid(); LS.set('thttex-ev-viewer', k); return k; })();
  const mine = () => LS.get('thttex-ev-myrates', {});

  function rows() {
    if (live) return shared;
    return Object.entries(mine()).map(([design, stars]) => ({ design, stars }));
  }
  function summary(ids) {
    const out = {}; for (const id of ids) out[id] = { count: 0, sum: 0, dist: [0, 0, 0, 0, 0] };
    for (const r of rows()) { const s = out[r.design]; const n = Math.round(+r.stars); if (!s || !(n >= 1 && n <= 5)) continue; s.count++; s.sum += n; s.dist[n - 1]++; }
    for (const id of ids) { const s = out[id]; s.avg = s.count ? s.sum / s.count : 0; }
    return out;
  }
  const emit = () => onChange?.({ live });

  /* Bảng điểm chung qua Google Sheet */
  let sheetOn = false;
  async function pull() {
    try {
      const r = await fetch(FEEDBACK.endpoint + '?action=ratings&t=' + Date.now());
      const j = await r.json(); if (!Array.isArray(j)) return;
      shared = j.filter(x => x && x.design); sheetOn = true; live = true; emit();
    } catch (e) { console.warn(e); }
  }
  function startSheet() {
    pull(); setInterval(() => { if (!document.hidden) pull(); }, 15000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pull(); });
  }
  const post = body => fetch(FEEDBACK.endpoint, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) });

  (async () => {
    try {
      if (!window.claude?.use) { if (FEEDBACK.endpoint) startSheet(); return; }
      const d = await Promise.race([window.claude.use('db'), new Promise(r => setTimeout(() => r(null), 20000))]);
      if (!d) return;
      db = d;
      db.collection('ratings').onSnapshot(snap => {
        shared = snap.docs.map(x => x.data()).filter(r => r && r.design);
        live = true; emit();
      }, () => {});
    } catch { db = null; }
  })();

  return {
    get live() { return live; },
    get connected() { return !!db; },
    summary, mine,
    async rate(design, stars) {
      const m = mine(); m[design] = stars; LS.set('thttex-ev-myrates', m);
      if (db) { try { await db.doc(`ratings/${design}_${key}`).set({ design, stars, at: Date.now() }); } catch {} }
      else if (FEEDBACK.endpoint) {
        shared = shared.filter(r => !(r.design === design && r.viewer === key)).concat({ design, stars, viewer: key }); emit();
        try { await post({ type: 'rating', design, stars, viewer: key, at: Date.now() }); } catch (e) { console.warn(e); }
        setTimeout(pull, 2500); return;
      }
      emit();
    },
    async saveFeedback(f) {
      const row = Object.assign({ at: Date.now(), viewer: key }, f);
      const all = LS.get('thttex-ev-myfeedback', []); all.push(row); LS.set('thttex-ev-myfeedback', all.slice(-50));
      let mailed = false;
      if (FEEDBACK.endpoint) {
        try { await post(Object.assign({ type: 'feedback' }, row)); mailed = true; } catch (e) { console.warn(e); }
      }
      if (!db) return mailed;
      try {
        const u = await window.claude.use('user'); const id = u && await u.id(); if (!id) return false;
        const ref = db.doc(`feedback/${id}`), snap = await ref.get();
        const entries = snap.exists ? [...(snap.data().entries || [])] : [];
        entries.push(row); await ref.set({ name: row.name || '', entries: entries.slice(-40), at: row.at }); return true;
      } catch (e) { console.warn(e); return false; }
    },
    async listFeedback() {
      if (!db) return null;
      const snap = await db.collection('feedback').get();
      return snap.docs.flatMap(x => x.data().entries || []).sort((a, b) => b.at - a.at);
    },
    async allRatings() {
      if (!db) return rows();
      const snap = await db.collection('ratings').get(); return snap.docs.map(x => x.data());
    }
  };
}
