/* ============================================================
   BỘ HIỂU CÂU HỎI CỦA TRỢ LÝ THTTEX
   Chạy hoàn toàn trên trình duyệt, không gọi AI bên ngoài.
   1. Chuẩn hóa câu hỏi: bỏ dấu, chữ thường, gộp từ đồng nghĩa.
   2. Nhận diện mẫu bao (số, mã, tên), nhóm màu, đối tượng nhận lì xì.
   3. Chấm điểm từng ý định trong kho tri thức (kb.js), có bắt lỗi gõ sai nhẹ.
   4. Nhớ ngữ cảnh: "mẫu đó", "còn mặt sau thì sao" dùng lại mẫu vừa nói.
   5. Không chắc thì hỏi lại; vẫn không trả lời được thì đề nghị chuyển cho admin.
   ============================================================ */
import { INTENTS, DESIGN_ALIASES, SYN, AUDIENCE } from './kb.js';

export const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd')
  .replace(/[^a-z0-9#\s]/g, ' ').replace(/\s+/g, ' ').trim();

/* Gộp từ đồng nghĩa thành một từ gốc để kho tri thức gọn hơn */
const SYN_RX = SYN.map(([from, to]) => [new RegExp(`(^| )(?:${from.map(f => norm(f).replace(/ /g, ' +')).join('|')})(?= |$)`, 'g'), ` ${to}`]);
function canon(t) { let o = ' ' + t + ' '; for (const [rx, to] of SYN_RX) o = o.replace(rx, (m, a) => a + to.trim()); return o.replace(/\s+/g, ' ').trim(); }

/* Khoảng cách gõ sai (Damerau Levenshtein, chỉ cần biết <= 1 hay không) */
function near1(a, b) {
  if (a === b) return true; const la = a.length, lb = b.length; if (Math.abs(la - lb) > 1) return false;
  let i = 0; while (i < la && i < lb && a[i] === b[i]) i++;
  if (la === lb) return a.slice(i + 1) === b.slice(i + 1) || (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  return la > lb ? a.slice(i + 1) === b.slice(i) : a.slice(i) === b.slice(i + 1);
}

const VI_MARK = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
const EN_WORDS = new Set('what which how when where who why is are the a an do does can could should would design designs envelope envelopes please thanks thank hello hi best show tell me my your you about'.split(' '));
export function detectLang(raw, fallback) {
  if (VI_MARK.test(raw)) return 'vi';
  const w = norm(raw).split(' '); const en = w.filter(x => EN_WORDS.has(x)).length;
  if (en >= 2 || (en >= 1 && w.length <= 3)) return 'en';
  return fallback;
}

export function createBrain(env) {
  /* env: { DESIGNS, GROUPS, CONTACT, SITE, T, stats(), mine() } */
  const { DESIGNS } = env;
  const ctx = { design: null, designs: [], intent: null, wishIdx: -1, wishAud: null, turns: 0, misses: 0 };
  const intents = INTENTS.map(it => ({ ...it, _kw: (it.kw || []).map(k => { const [p, w] = k.split(':');
    if (p.includes('+')) { const parts = p.split('+').map(x => canon(norm(x))); return { all: parts, w: +w || parts.length + 1 }; }
    const n = canon(norm(p)); return { p: n, w: +w || n.split(' ').length, one: !n.includes(' ') }; }) }));
  /* Túi từ của từng ý định: để hiểu cả những câu diễn đạt khác với từ khóa */
  const STOP = new Set('la co khong gi nao the cho toi minh ban em anh chi cua va voi o de duoc nhe a nhi vay mot nhung cac nay do roi con thi sao hay ra di len xuong nha oi ak ah u uh can muon biet hoi xin giup dum lam vao tai tu den khi nhu ma nen se da dang chua bi duoc moi rat qua lam is are the a an of to in on for do does can i you my me it this that what which how when where who why please'.split(' '));
  intents.forEach(it => { const bag = new Set(); it._kw.forEach(k => (k.all || [k.p]).join(' ').split(' ').forEach(w => { if (w && w.length > 1 && !STOP.has(w)) bag.add(w); })); it._bag = bag; });
  const df = {}; intents.forEach(it => it._bag.forEach(w => (df[w] = (df[w] || 0) + 1)));
  const HOWQ = / (the nao|lam sao|lam the nao|cach|o dau|cho nao|bang cach nao|how|where|huong dan) /;

  function findDesigns(t) {
    const out = new Set();
    const rx = /(?:^| )(?:lx ?27 ?|lx|mau so|mau|so|phuong an so|phuong an|design no|design|number|no|#) ?0?(\d{1,2})(?= |$)/g; let m;
    while ((m = rx.exec(t))) { const n = +m[1]; if (n >= 1 && n <= DESIGNS.length) out.add(n - 1); }
    if (out.size) { const rx2 = /(?:^| )(?:va|voi|and|hay|or|vs|so voi) ?(?:mau |so |lx ?27 ?)?0?(\d{1,2})(?= |$)/g; while ((m = rx2.exec(t))) { const n = +m[1]; if (n >= 1 && n <= DESIGNS.length) out.add(n - 1); } }
    for (const [i, list] of Object.entries(DESIGN_ALIASES)) for (const a of list) { const n = norm(a); if ((' ' + t + ' ').includes(' ' + n + ' ')) out.add(+i - 1); }
    return [...out];
  }
  function findGroup(t) {
    const pad = ' ' + t + ' ';
    if (/ (dac biet|special|2027 edition|mau cua nam|xanh ngoc lam|aqua|teal|ngoc lam) /.test(pad)) return 'special';
    if (/ (xanh dem|navy|midnight|xanh than|xanh dam|toi mau) /.test(pad)) return 'night';
    if (/ (xanh troi|sky|xanh duong|xanh bien|xanh nhat|trang xanh) /.test(pad)) return 'sky';
    if (/ (xanh ngoc|jade|xanh la|ngoc bich|emerald|xanh luc|green) /.test(pad)) return 'jade';
    if (/ (do son|mau do|sac do|red|do truyen thong|vermilion|bao do) /.test(pad)) return 'red';
    return null;
  }
  function findAudience(t) {
    const pad = ' ' + t + ' ';
    for (const [k, list] of Object.entries(AUDIENCE)) if (list.some(w => pad.includes(' ' + norm(w) + ' '))) return k;
    return null;
  }

  function score(it, t, toks, E) {
    let s = 0; const pad = ' ' + t + ' ';
    for (const k of it._kw) {
      if (k.all) { if (k.all.every(x => pad.includes(' ' + x + ' '))) s += k.w; continue; }
      if (pad.includes(' ' + k.p + ' ')) { s += k.w; continue; }
      if (k.one && k.p.length >= 5 && toks.some(x => x.length >= 4 && near1(x, k.p))) s += k.w * .7;
    }
    /* điểm từ trùng: từ hiếm (ít ý định dùng) được tính cao hơn */
    let soft = 0; const seen = new Set();
    for (const x of toks) { if (seen.has(x) || STOP.has(x) || x.length < 2) continue; seen.add(x); if (it._bag.has(x)) soft += .9 / Math.sqrt(df[x]); }
    s += Math.min(soft, 2.2);
    if (s < .5) return 0;
    if (it.id.startsWith('howto_') && HOWQ.test(pad)) s += .8;
    if (it.needDesign) s += E.designs.length ? 2 : (ctx.design != null ? (E.pronoun ? 1.5 : .5) : -3);
    if (it.needGroup) s += E.group ? 2 : -2;
    if (it.needAudience) s += E.audience ? 1.5 : 0;
    if (it.boostAfter && it.boostAfter.includes(ctx.intent)) s += 1.5;
    return s * (it.weight || 1);
  }

  function understand(raw) {
    const t0 = norm(raw), t = canon(t0), toks = t.split(' ');
    const E = { raw, t, designs: findDesigns(t0), group: findGroup(t0), audience: findAudience(t0),
      pronoun: /(?:^| )(mau (do|nay|kia|vua roi|tren)|no|cai (do|nay)|bao (do|nay)|that one|this one|it|that design|this design|mat sau|con (mat|nhu|y nghia)|the back)(?= |$)/.test(t0) };
    const ranked = intents.map(it => [it, score(it, t, toks, E)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]);
    return { E, ranked };
  }

  function reply(raw, lang) {
    const L = detectLang(raw, lang); ctx.turns++;
    const { E, ranked } = understand(raw);
    if (E.designs.length) { ctx.designs = E.designs; if (E.designs.length === 1) ctx.design = E.designs[0]; }
    const D = ctx.design != null ? DESIGNS[ctx.design] : null;
    const api = { ...env, ctx, E, L, D, tx: (vi, en) => (L === 'en' ? en : vi) };
    const best = ranked[0];
    /* Chỉ gõ tên hoặc số mẫu, không kèm câu hỏi: giới thiệu mẫu đó */
    if (E.designs.length === 1) {
      if (!/màu/i.test(raw)) {
        let rest = ' ' + norm(raw) + ' ';
        for (const l of Object.values(DESIGN_ALIASES)) for (const al of l) rest = rest.split(' ' + norm(al) + ' ').join(' ');
        rest = rest.replace(/ (lx ?27|mau|so|phuong an|design|#)? ?0?\d{1,2} /g, ' ');
        if (!rest.split(' ').some(w => w && !STOP.has(w) && !['mau', 'bao', 'lixi', 'li', 'xi', 'xem', 'design', 'envelope'].includes(w))) return finish(intents.find(i => i.id === 'design_overview'), api, L);
      }
    }
    /* Chỉ nêu tên mẫu mà không hỏi gì thêm: giới thiệu mẫu đó */
    if ((!best || best[1] < 2) && E.designs.length === 1) return finish(intents.find(i => i.id === 'design_overview'), api, L);
    if ((!best || best[1] < 2) && E.designs.length > 1) return finish(intents.find(i => i.id === 'design_compare'), api, L);
    if ((!best || best[1] < 2) && E.group) return finish(intents.find(i => i.id === 'group_list'), api, L);
    if ((!best || best[1] < 2) && E.audience) return finish(intents.find(i => i.id === 'recommend'), api, L);
    if (best && best[1] >= 2) {
      const second = ranked[1];
      /* Hai ý gần bằng nhau và không có gợi ý rõ: hỏi lại cho chắc */
      if (second && second[1] >= best[1] * .96 && best[1] < 2.8 && best[0].id !== second[0].id && !best[0].noClarify) {
        ctx.misses = 0;
        return { lang: L, text: api.tx('Ý bạn là câu nào dưới đây?', 'Did you mean one of these?'), chips: [best[0], second[0]].map(i => i.ask?.[L] || i.ask?.vi).filter(Boolean).concat(api.tx('Câu khác', 'Something else')), intent: 'clarify' };
      }
      return finish(best[0], api, L);
    }
    /* Có một ý mờ: gợi ý thay vì bó tay */
    const weak = ranked.filter(x => x[1] >= 1 && x[0].ask).slice(0, 3);
    ctx.misses++;
    if (weak.length && ctx.misses < 2) return { lang: L, text: api.tx('Mình chưa chắc đã hiểu đúng. Có phải bạn muốn hỏi:', 'I am not quite sure I understood. Did you mean:'), chips: weak.map(x => x[0].ask[L] || x[0].ask.vi), intent: 'clarify' };
    ctx.misses = 0;
    return finish(intents.find(i => i.id === 'fallback'), api, L);
  }

  function finish(it, api, L) {
    if (it.id !== 'fallback' && it.id !== 'clarify') ctx.misses = 0;
    const r = typeof it.answer === 'function' ? it.answer(api) : it.answer;
    const out = typeof r === 'string' || (r && (r.vi || r.en) && !r.text) ? { text: typeof r === 'string' ? r : (r[L] || r.vi) } : r;
    ctx.intent = it.id;
    let chips = out.chips || it.chips; if (chips && !Array.isArray(chips)) chips = chips[L] || chips.vi;
    return { lang: L, intent: it.id, text: out.text, chips: chips || [], links: out.links || [], escalate: !!(out.escalate || it.escalate), go: out.go };
  }

  return { reply, ctx, understand };
}
