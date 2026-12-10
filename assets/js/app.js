/* Phòng Marketing THTTEX | Sự kiện : điều hướng, nội dung, hiệu ứng và nhạc nền */
import { SITE, CONTACT, DESIGNS, GROUPS, CARD, MUSIC } from './config.js';
import { T } from './i18n.js';
import { createMusic } from './music.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let lang = store.get('thttex-ev-lang', 'vi'); if (!T[lang]) lang = 'vi';
const t = path => path.split('.').reduce((o, k) => o?.[k], T[lang]) ?? '';
const pad = n => String(n).padStart(2, '0');

/* ---------- Biểu tượng ---------- */
const I = {
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
  lixi: '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 7c3 4 9 4 12 0"/><circle cx="12" cy="13" r="2.5"/>',
  game: '<rect x="3" y="8" width="18" height="10" rx="5"/><path d="M8 11v4M6 13h4"/><circle cx="15.5" cy="12" r=".9"/><circle cx="17.5" cy="14.5" r=".9"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/><path d="M9 14h2M13 14h2M9 17h2"/>',
  ecard: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 8l9 6 9-6"/>',
  gallery: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
  feedback: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  design: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/><path d="M4 20h7"/>',
  contact: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  zalo: '<path d="M5 5h14v10H10l-5 4z"/><path d="M9 9h4l-4 3h4"/>',
  wheel: '<circle cx="12" cy="12" r="8"/><path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7"/>',
  quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.5V14"/><circle cx="12" cy="17" r=".6"/>',
  star: '<path d="M12 4l2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z"/>',
  brush: '<path d="M14 4l6 6-8 8-4 1 1-4z"/><path d="M4 20c2 0 3-1 3-3"/>',
  lantern: '<path d="M12 2v2"/><rect x="9" y="4" width="6" height="2" rx="1"/><ellipse cx="12" cy="12" rx="6" ry="6"/><path d="M12 6v12M8 8c-1 3-1 5 0 8M16 8c1 3 1 5 0 8"/><rect x="9" y="18" width="6" height="2" rx="1"/><path d="M12 20v2"/>',
  branch: '<path d="M4 20c4-4 8-10 16-14"/><circle cx="9" cy="14" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="18" cy="13" r="1.6"/>'
};
const svg = (k, cls = '') => `<svg viewBox="0 0 24 24" ${cls ? `class="${cls}"` : ''}>${I[k]}</svg>`;
const noteSvg = '<svg viewBox="0 0 24 24"><path d="M9 17.5V5l11-2v12.5a2.5 2.5 0 1 1-2-2.45V7.1L11 8.4v9.1a2.5 2.5 0 1 1-2-2.45z"/></svg>';
const lanternSvg = `<svg class="lantern" viewBox="0 0 60 150" aria-hidden="true"><path d="M30 0v26" stroke="#e9c27a" stroke-width="1.5"/><rect x="20" y="24" width="20" height="8" rx="2" fill="#e2b45a"/><ellipse cx="30" cy="62" rx="27" ry="31" fill="#d41a24"/><ellipse cx="30" cy="62" rx="27" ry="31" fill="url(#lg)"/><path d="M30 31v62M16 36c-7 16-7 36 0 52M44 36c7 16 7 36 0 52" stroke="#f2c66b" stroke-width="1.4" fill="none" opacity=".8"/><rect x="20" y="91" width="20" height="8" rx="2" fill="#e2b45a"/><path d="M30 99v8" stroke="#e9c27a" stroke-width="1.5"/><path d="M24 107h12l-2 36h-8z" fill="#f2c66b" opacity=".9"/><defs><radialGradient id="lg" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ff8a5c" stop-opacity=".7"/><stop offset="1" stop-color="#7a0a10" stop-opacity=".6"/></radialGradient></defs></svg>`;

/* ---------- Điều hướng ---------- */
const NAV = [
  { k: 'home', h: 'trang-chu', g: 'main' }, { k: 'lixi', h: 'bao-li-xi', g: 'main', pill: 'new' },
  { k: 'game', h: 'mini-game', g: 'main', soon: 1 }, { k: 'calendar', h: 'lich-su-kien', g: 'main', soon: 1 },
  { k: 'ecard', h: 'thiep-chuc-tet', g: 'main', soon: 1 }, { k: 'gallery', h: 'thu-vien', g: 'main', soon: 1 },
  { k: 'feedback', h: 'gop-y', g: 'more', soon: 1 }, { k: 'design', h: 'thiet-ke', g: 'more', soon: 1 }, { k: 'contact', h: 'lien-he', g: 'more' }
];
const HASH = Object.fromEntries(NAV.map(n => [n.h, n.k]));
const LSUB = { 'bao-li-xi': 'stage', 'bo-suu-tap': 'collection', 'danh-sach-duyet': 'review' };
function parse() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'trang-chu';
  const m = h.match(/^(lx27-\d\d)(-2d)?$/);
  if (m && DESIGNS.some(d => d.id === m[1])) return { view: 'lixi', sub: 'stage', id: m[1], mode: m[2] ? '2d' : '3d' };
  if (LSUB[h]) return { view: 'lixi', sub: LSUB[h] };
  return { view: HASH[h] || 'home' };
}
let route = parse();

function renderSide() {
  const item = n => `<li><a href="#${n.h}" data-k="${n.k}">${svg(n.k)}<span class="lbl">${esc(t('nav.' + n.k))}</span>${n.soon ? `<span class="dot" title="${esc(t('soon'))}"></span>` : n.pill ? `<span class="pill">${esc(t('new'))}</span>` : ''}</a></li>`;
  $('#snav').innerHTML = ['main', 'more'].map(g => `<p class="sglabel">${esc(t('navGroup.' + g))}</p><ul class="snav">${NAV.filter(n => n.g === g).map(item).join('')}</ul>`).join('');
  $$('#snav a').forEach(a => a.setAttribute('title', t('nav.' + a.dataset.k)));
  markNav();
}
function markNav() { $$('#snav a').forEach(a => { if (a.dataset.k === route.view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

/* ---------- Đếm ngược ---------- */
const target = new Date(SITE.newYear).getTime();
function left() { const ms = Math.max(0, target - Date.now()), s = ms / 1000 | 0; return { ms, d: s / 86400 | 0, h: (s % 86400) / 3600 | 0, m: (s % 3600) / 60 | 0, s: s % 60 }; }
function renderSideCount() {
  const L = left(), lan = `<svg class="lan" viewBox="0 0 60 150" aria-hidden="true">${lanternSvg.replace(/^<svg[^>]*>|<\/svg>$/g, '').replace('id="lg"', 'id="lg2"').replace('url(#lg)', 'url(#lg2)')}</svg>`;
  $('#sideCount').innerHTML = L.ms ? `${lan}<span>${esc(t('sideCountLead'))}</span><b>${L.d}</b><span>${esc(t('sideCountTail'))}</span><a href="#bao-li-xi">${esc(t('sideCountBtn'))}</a>`
    : `${lan}<b>2027</b><span>${esc(t('countDone'))}</span><a href="#bao-li-xi">${esc(t('sideCountBtn'))}</a>`;
}
function tick() {
  const L = left(), cells = $$('#count b');
  if (cells.length) { if (!L.ms) { $('#count').outerHTML = `<p class="clabel">${esc(t('countDone'))}</p>`; } else { [L.d, L.h, L.m, L.s].forEach((v, i) => { const s = i ? pad(v) : String(v); if (cells[i].textContent !== s) cells[i].textContent = s; }); } }
}
setInterval(tick, 1000);

/* ---------- Trang chủ ---------- */
const CARD_ORDER = ['lixi', 'game', 'calendar', 'ecard', 'gallery', 'feedback', 'design', 'contact'];
function renderHome() {
  const L = left(), U = t('units'), H = T[lang].home, pick = ['lx27-03', 'lx27-07', 'lx27-05'].map(id => DESIGNS.find(d => d.id === id));
  $('#v-home').innerHTML = `
  <div class="hero panel" id="hero">
    <canvas class="fx" id="fx"></canvas>
    <div class="lanterns">${lanternSvg}${lanternSvg.replace(/id="lg"/, 'id="lgb"').replace('url(#lg)', 'url(#lgb)')}${lanternSvg.replace(/id="lg"/, 'id="lgc"').replace('url(#lg)', 'url(#lgc)')}</div>
    <div class="hcopy">
      <p class="kick">${esc(H.kick)}</p>
      <h1>${H.title}</h1>
      <p class="lead">${esc(H.lead)}</p>
      <p class="clabel">${esc(t('countTitle'))}</p>
      ${L.ms ? `<div class="count" id="count" role="timer">${[L.d, L.h, L.m, L.s].map((v, i) => `<div class="cell"><b>${i ? pad(v) : v}</b><span>${esc(U[i])}</span></div>`).join('')}</div>` : `<p class="clabel">${esc(t('countDone'))}</p>`}
      <div class="row"><a class="btn gold" href="#bao-li-xi">${esc(H.cta1)}<span class="arr">${svg('arrow')}</span></a><a class="btn light" href="#mini-game">${esc(H.cta2)}</a></div>
    </div>
    <div class="fan" aria-hidden="true">${pick.map(d => `<img src="${d.front}" alt="" data-go="${d.id}">`).join('')}</div>
    <svg class="waves" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffd98e" stroke-width="1.5">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => `<path d="M${i * 100 - 50} 120a60 60 0 0 1 120 0M${i * 100 - 30} 120a40 40 0 0 1 80 0M${i * 100 - 10} 120a20 20 0 0 1 40 0"/>`).join('')}</g></svg>
    <span class="hhint">${esc(H.hint)}</span>
  </div>

  <section class="sec">
    <div class="shead rv"><h2>${H.secTitle}</h2><p>${esc(H.secSub)}</p></div>
    <div class="grid8">${CARD_ORDER.map((k, i) => { const n = NAV.find(x => x.k === k); return `<a class="scard glassy rv" href="#${n.h}"><div class="top"><span class="ico">${svg(k)}</span><span class="num">${pad(i + 1)}</span></div><h3>${esc(t('nav.' + k))}</h3><p>${esc(t('cards.' + k))}</p><div class="go"><span class="chip ${n.soon ? 'soon' : ''}">${esc(n.soon ? t('soon') : t('open'))}</span><i>${svg('arrow')}</i></div></a>`; }).join('')}</div>
  </section>

  <section class="sec">
    <div class="shead rv"><h2>${H.colTitle}</h2><div class="row"><p>${esc(H.colSub)}</p></div></div>
    <div class="strip" id="hstrip">${DESIGNS.map(d => `<a class="glassy" href="#${d.id}"><small>${esc(d.code)}</small><img src="${d.front}" alt="${esc(d.name[lang])}" loading="lazy"><h3>${esc(d.name[lang])}</h3></a>`).join('')}</div>
    <div class="row" style="justify-content:space-between;align-items:center"><a class="btn" href="#bo-suu-tap">${esc(H.colAll)}</a><span class="snav2"><button class="ib" data-strip="-1" aria-label="‹"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button><button class="ib" data-strip="1" aria-label="›"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></button></span></div>
  </section>

  <section class="sec">
    <div class="shead rv"><h2>${H.tlTitle}</h2><p>${esc(H.tlSub)}</p></div>
    <div class="tl">${H.timeline.map(x => `<div class="tli glassy rv"><b>${esc(x.d)}</b><h3>${esc(x.t)}</h3><span>${esc(x.s)}</span></div>`).join('')}</div>
  </section>`;
  $$('#v-home .fan img').forEach(im => im.addEventListener('click', () => { location.hash = im.dataset.go; }));
  $$('#v-home [data-strip]').forEach(b => b.addEventListener('click', () => { const s = $('#hstrip'); s.scrollBy({ left: +b.dataset.strip * Math.min(480, s.clientWidth * .8), behavior: reduce ? 'auto' : 'smooth' }); }));
  startFx();
}

/* Hoa mai, hoa đào rơi và pháo hoa khi chạm */
let fxStop = null;
function startFx() {
  fxStop?.();
  const cv = $('#fx'), hero = $('#hero'); if (!cv) return;
  const g = cv.getContext('2d'); let W = 0, H = 0, dpr = Math.min(devicePixelRatio, 2), raf = 0, alive = true, vis = true;
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); const ro = new ResizeObserver(size); ro.observe(hero);
  const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }); io.observe(hero);
  const petals = reduce ? [] : [...Array(34)].map(() => ({ x: Math.random() * W, y: Math.random() * H, r: 5 + Math.random() * 6, v: 14 + Math.random() * 22, a: Math.random() * 6, s: (Math.random() - .5) * 1.2, c: Math.random() < .6 ? ['#ffd45a', '#f7c03c'] : ['#ffc2cf', '#f28aa3'] }));
  const sparks = [];
  const flower = (p) => { g.save(); g.translate(p.x, p.y); g.rotate(p.a); const gr = g.createRadialGradient(0, 0, 0, 0, 0, p.r); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(.35, p.c[0]); gr.addColorStop(1, p.c[1]); g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 5; i++) { const an = i / 5 * Math.PI * 2; g.ellipse(Math.cos(an) * p.r * .55, Math.sin(an) * p.r * .55, p.r * .55, p.r * .38, an, 0, 7); } g.fill(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0, 0, p.r * .18, 0, 7); g.fill(); g.restore(); };
  const burst = (x, y) => { const cols = ['#ffd98e', '#ff6b5e', '#fff2c4', '#f5b94a', '#ff9fb0']; const n = 70; for (let i = 0; i < n; i++) { const an = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 220; sparks.push({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: 1, c: cols[i % cols.length] }); } };
  hero.addEventListener('pointerdown', e => { if (e.target.closest('a,button,img')) return; const r = hero.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top); });
  if (!reduce) setTimeout(() => alive && burst(W * .72, H * .3), 900);
  let last = performance.now();
  const loop = now => {
    if (!alive) return; raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis || document.hidden) return;
    g.clearRect(0, 0, W, H);
    for (const p of petals) { p.y += p.v * dt; p.x += Math.sin(now / 1500 + p.a) * 12 * dt; p.a += p.s * dt; if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } flower(p); }
    g.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.vy += 160 * dt; s.vx *= .985; s.vy *= .985; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt * .8; if (s.l <= 0) { sparks.splice(i, 1); continue; } g.globalAlpha = s.l; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.2, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  };
  raf = requestAnimationFrame(loop);
  fxStop = () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
}

/* ---------- Trang sắp ra mắt ---------- */
const SOON_ICON = { calendar: 'calendar', ecard: 'ecard', gallery: 'gallery', feedback: 'feedback', design: 'design' };
function heroSoon(k, P) {
  return `<div class="shero panel rv"><div><span class="soonbar"><i></i>${esc(t('soon'))}</span><p class="kick">${esc(P.kick)}</p><h1>${P.title}</h1><p class="lead">${esc(P.lead)}</p>
    <div class="row"><a class="btn red" href="#lien-he">${esc(t('contactAdmin'))}</a><a class="btn" href="#trang-chu">${esc(t('backHome'))}</a></div></div>
    <div class="sart" aria-hidden="true"><span class="ring"></span><span class="disc">${svg(SOON_ICON[k] || 'star')}</span></div></div>`;
}
function renderSoon(k) {
  const P = T[lang][k];
  let extra = '';
  if (k === 'design') extra = `<section class="sec"><div class="shead rv"><h2>${esc(P.stepsTitle)}</h2></div><div class="steps">${P.steps.map(s => `<div class="step rv"><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div></section>`;
  $('#v-' + k).innerHTML = `<div style="padding-top:8px">${heroSoon(k, P)}</div>
    <section class="sec"><div class="shead rv"><h2>${esc(t('planned'))}</h2></div><div class="feats">${P.feats.map((f, i) => `<div class="feat glassy rv"><b>${pad(i + 1)}</b><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div></section>${extra}`;
}
const GAME_ICON = { tet: ['branch', 'lixi', 'quiz'], yearend: ['wheel', 'quiz', 'star'], newyear: ['brush', 'wheel'], festival: ['ecard', 'lantern', 'quiz'] };
function renderGame() {
  const P = T[lang].game;
  $('#v-game').innerHTML = `<div style="padding-top:8px"><div class="shero panel rv"><div><span class="soonbar"><i></i>${esc(t('soon'))}</span><p class="kick">${esc(P.kick)}</p><h1>${P.title}</h1><p class="lead">${esc(P.lead)}</p><div class="row"><a class="btn red" href="#bao-li-xi">${esc(t('nav.lixi'))}</a><a class="btn" href="#trang-chu">${esc(t('backHome'))}</a></div></div><div class="sart" aria-hidden="true"><span class="ring"></span><span class="disc">${svg('game')}</span></div></div></div>
  <section class="sec"><div class="games">${P.groups.map((G, gi) => `<div class="ggroup"><h2 class="rv">${esc(G.t)} <small>${pad(gi + 1)}</small></h2><div class="gcards">${G.items.map((it, i) => `<div class="gcard glassy rv"><span class="gi">${svg(GAME_ICON[G.k][i] || 'star')}</span><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p><span class="chip soon">${esc(t('soon'))}</span></div>`).join('')}</div></div>`).join('')}</div></section>`;
}
function renderContact() {
  const P = T[lang].contact, zl = `https://zalo.me/${CONTACT.zalo}`;
  $('#v-contact').innerHTML = `<div class="phead"><div><p class="kick">${esc(P.kick)}</p><h1 class="ptitle">${P.title}</h1><p class="sub">${esc(P.lead)}</p></div></div>
  <div class="ccards" style="margin-top:22px">
    <div class="ccard glassy rv"><span class="ico">${svg('mail')}</span><small>${esc(P.email)}</small><b>${esc(CONTACT.email)}</b><a class="btn red" href="mailto:${esc(CONTACT.email)}">${esc(P.mailBtn)}</a></div>
    <div class="ccard glassy rv"><span class="ico">${svg('contact')}</span><small>${esc(P.phone)}</small><b class="nw">${esc(CONTACT.phone)}</b><a class="btn red" href="tel:${esc(CONTACT.zalo)}">${esc(P.callBtn)}</a></div>
    <div class="ccard glassy rv"><span class="ico">${svg('zalo')}</span><small>${esc(P.zalo)}</small><b class="nw">${esc(CONTACT.phone)}</b><a class="btn red" href="${zl}" target="_blank" rel="noopener">${esc(P.zaloBtn)}</a></div>
  </div>
  <section class="sec"><div class="shead rv"><h2>${esc(P.faqTitle)}</h2><p>${esc(CONTACT.name)} | ${esc(CONTACT.role[lang])}</p></div><div class="faq rv">${P.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></section>`;
}
function renderFoot() {
  const F = T[lang].footer;
  $('#foot').innerHTML = `<div><div class="flogos"><span class="t"><img src="assets/brand/logo-thttex.png" alt="THTTEX"></span><img class="td" src="assets/brand/logo-thanhdoan.png" alt="Thanh Đoàn"></div>
    <h2>${esc(SITE.name[lang])}</h2><p>${esc(F.demo)}</p></div>
    <ul class="fcon"><li><span>${esc(t('contact.kick'))}</span>${esc(CONTACT.name)}</li><li><span>${esc(t('contact.email'))}</span><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li><li><span>${esc(t('contact.phone'))} | Zalo</span><a href="https://zalo.me/${esc(CONTACT.zalo)}" target="_blank" rel="noopener">${esc(CONTACT.phone)}</a></li></ul>
    <div class="legal"><span>© ${SITE.year} ${esc(SITE.owner)}. ${esc(F.rights)}</span><span>${esc(F.made)} ${esc(SITE.owner)}</span></div>`;
}

/* ---------- Bao lì xì ---------- */
let curIdx = 0, mode = '3d', viewer = null, viewerFailed = false, viewerLoading = null;
let fav = store.get('thttex-ev-fav', []).filter(id => DESIGNS.some(d => d.id === id));
const noteIn = $('#noteIn'); noteIn.value = store.get('thttex-ev-note', '');
noteIn.addEventListener('input', () => store.set('thttex-ev-note', noteIn.value));
let filter = 'all';

async function ensureViewer() {
  if (viewer || viewerFailed) return viewer;
  if (!viewerLoading) viewerLoading = import('./viewer.js').then(m => {
    viewer = m.createViewer($('#viewer'), { reduce, card: () => CARD[lang], onOpen: o => { $('#openTxt').textContent = o ? t('lixi.closeBtn') : t('lixi.openBtn'); }, onSting: () => music.sting() });
    $('#spin').setAttribute('aria-pressed', viewer.auto); $('#petals').setAttribute('aria-pressed', viewer.petals);
    return viewer;
  }).catch(e => { console.error(e); viewerFailed = true; $('#loading').hidden = false; $('#loading').textContent = t('lixi.noGL'); return null; });
  return viewerLoading;
}
async function showDesign(idx, m) {
  curIdx = (idx + DESIGNS.length) % DESIGNS.length; if (m) mode = m;
  const D = DESIGNS[curIdx];
  renderPanel(); renderLineup();
  const want = D.id + (mode === '2d' ? '-2d' : '');
  if (route.view === 'lixi' && route.sub === 'stage' && location.hash.slice(1) !== want) history.replaceState(null, '', '#' + want);
  syncMusic();
  const is2d = mode === '2d';
  $('#art2d').hidden = !is2d; $('#stage').classList.toggle('is2d', is2d); $('#vtools').style.display = is2d ? 'none' : '';
  $('#hint').textContent = is2d ? t('lixi.hint2d') : t('lixi.hint');
  if (is2d) { const im = $('#artImg'); im.src = D.art; im.alt = D.name[lang]; $('#art2d').classList.remove('zoom'); if (viewer) viewer.active = false; return; }
  if (!$('#loading').textContent) $('#loading').textContent = t('lixi.loading');
  const v = await ensureViewer(); if (!v) return;
  v.active = true;
  try { await v.show(D); $('#loading').hidden = true; v.prefetch(DESIGNS[(curIdx + 1) % DESIGNS.length]); }
  catch (e) { console.error(e); $('#loading').hidden = false; $('#loading').textContent = t('lixi.loadFail'); }
}
function renderPanel() {
  const D = DESIGNS[curIdx], L = T[lang].lixi, is2d = mode === '2d';
  $('#pOpt').textContent = `${L.option} ${D.code.slice(-2)}`; $('#pNum').textContent = pad(curIdx + 1); $('#pTot').textContent = pad(DESIGNS.length);
  $('#pName').textContent = D.name[lang]; $('#pGroup').textContent = `${GROUPS[D.group][lang]} | ${D.code}`; $('#pMean').textContent = D.meaning[lang];
  $('#pMotif').textContent = D.motif[lang]; $('#pTags').innerHTML = D.tags[lang].map(x => `<li>${esc(x)}</li>`).join('');
  $$('.mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  $('#m3d').style.display = is2d ? 'none' : 'contents'; $('#m2d').hidden = !is2d;
  if (is2d) $('#m2d').innerHTML = `<div><h4>${esc(L.layout)}</h4><p>${esc(D.layout[lang])}</p></div><div><h4>${esc(L.finish)}</h4><p>${esc(D.finish[lang])}</p></div>
    <div><h4>${esc(L.palette)}</h4><div class="sw">${D.palette.map(c => `<span><i style="background:${esc(c)}"></i>${esc(c.toUpperCase())}</span>`).join('')}</div><p class="note" style="margin-top:6px">${esc(L.paletteNote)}</p></div><p class="note">${esc(L.printNote)}</p>`;
  const on = fav.includes(D.id), f = $('#fav'); f.setAttribute('aria-pressed', on); f.setAttribute('aria-label', on ? L.picked : L.pick); f.title = on ? L.picked : L.pick;
  $('#openTxt').textContent = viewer?.open ? L.closeBtn : L.openBtn;
  $('#nowP').innerHTML = noteSvg + esc(D.musicName[lang]);
}
function renderLineup() {
  $('#lineup').innerHTML = DESIGNS.map((D, i) => `<button class="lu" data-i="${i}" aria-current="${i === curIdx}" title="${esc(D.name[lang])}"><img src="${esc(D.front)}" alt=""><span>${esc(D.code.slice(-2))}</span></button>`).join('');
  const l = $('#lineup'), b = l.querySelector('[aria-current=true]'); if (b) l.scrollLeft = b.offsetLeft - (l.clientWidth - b.offsetWidth) / 2;
}
function renderTabs() {
  $('#ltabs').innerHTML = Object.entries(LSUB).map(([h, s]) => `<a href="#${h}" ${route.sub === s ? 'aria-current="page"' : ''}>${esc(t('lixi.tabs.' + s))}</a>`).join('');
}
function renderGrid() {
  const L = T[lang].lixi;
  $('#filters').innerHTML = [['all', L.all], ...Object.entries(GROUPS).map(([k, v]) => [k, v[lang]])].map(([k, v]) => `<button data-f="${k}" aria-pressed="${filter === k}">${esc(v)}</button>`).join('');
  $('#cgrid').innerHTML = DESIGNS.map((D, i) => (filter !== 'all' && D.group !== filter) ? '' : `
    <article class="item glassy rv in"><div class="numr">${pad(i + 1)}<small>${esc(D.code)}</small></div>
      <button class="thumb" data-go="${D.id}" aria-label="${esc(L.view3d)}: ${esc(D.name[lang])}"><img src="${esc(D.front)}" alt="${esc(D.name[lang])}" loading="lazy"><img src="${esc(D.back)}" alt="" loading="lazy"></button>
      <div><h3>${esc(D.name[lang])}</h3><p class="g">${esc(GROUPS[D.group][lang])}</p></div><p class="m">${esc(D.meaning[lang])}</p>
      <div class="ifoot"><a class="btn red" href="#${D.id}">${esc(L.view3d)}</a><a class="btn" href="#${D.id}-2d">${esc(L.view2d)}</a><button class="heart" data-fav="${D.id}" aria-pressed="${fav.includes(D.id)}" aria-label="${esc(L.pick)}">${svg('heart')}</button></div></article>`).join('');
}
function renderPicked() {
  const L = T[lang].lixi, list = DESIGNS.filter(D => fav.includes(D.id));
  $('#picked').innerHTML = list.length ? list.map(D => `<li><img src="${esc(D.front)}" alt=""><b>${esc(D.name[lang])}</b><small>${esc(D.code)}</small></li>`).join('') : `<li class="empty">${esc(L.empty)}</li>`;
  $('#pickCount').textContent = list.length;
  $('#sendTo').innerHTML = `${esc(L.sendTo)}: <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a> | Zalo <a href="https://zalo.me/${esc(CONTACT.zalo)}" target="_blank" rel="noopener">${esc(CONTACT.phone)}</a>`;
}
function toggleFav(id) { fav = fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id]; store.set('thttex-ev-fav', fav); renderPanel(); renderGrid(); renderPicked(); }

$('#open').addEventListener('click', () => viewer?.toggleOpen());
$('#fav').addEventListener('click', () => toggleFav(DESIGNS[curIdx].id));
$('#prev').addEventListener('click', () => showDesign(curIdx - 1));
$('#next').addEventListener('click', () => showDesign(curIdx + 1));
$('#lineup').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) showDesign(+b.dataset.i); });
$$('.mode button').forEach(b => b.addEventListener('click', () => showDesign(curIdx, b.dataset.mode)));
$$('.seg [data-v]').forEach(b => b.addEventListener('click', () => viewer?.view(b.dataset.v)));
$('#zin').addEventListener('click', () => viewer?.zoomBy(.85));
$('#zout').addEventListener('click', () => viewer?.zoomBy(1.18));
$('#spin').addEventListener('click', e => { if (!viewer) return; viewer.auto = !viewer.auto; e.currentTarget.setAttribute('aria-pressed', viewer.auto); });
$('#petals').addEventListener('click', e => { if (!viewer) return; viewer.petals = !viewer.petals; e.currentTarget.setAttribute('aria-pressed', viewer.petals); });
$('#full').addEventListener('click', async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await $('#stage').requestFullscreen(); } catch {} });
$('#art2d').addEventListener('click', () => $('#art2d').classList.toggle('zoom'));
$('#filters').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; renderGrid(); } });
$('#cgrid').addEventListener('click', e => { const f = e.target.closest('[data-fav]'); if (f) return toggleFav(f.dataset.fav); const g = e.target.closest('[data-go]'); if (g) location.hash = g.dataset.go; });
$('#copy').addEventListener('click', async () => {
  const L = T[lang].lixi, msg = $('#copyMsg'), box = $('#copyBox');
  if (!fav.length) { msg.textContent = L.nothing; return; }
  const lines = [L.msgHead, '']; DESIGNS.filter(D => fav.includes(D.id)).forEach((D, i) => lines.push(`${i + 1}. ${D.code} | ${D.name[lang]}`));
  if (noteIn.value.trim()) lines.push('', `${L.msgNote}: ${noteIn.value.trim()}`); lines.push('', L.msgFoot); const txt = lines.join('\n');
  try { await navigator.clipboard.writeText(txt); msg.textContent = L.copied; box.style.display = 'none'; } catch { msg.textContent = L.copyFail; box.value = txt; box.style.display = 'block'; box.select(); }
});
$('#clear').addEventListener('click', () => { fav = []; store.set('thttex-ev-fav', fav); renderPanel(); renderGrid(); renderPicked(); $('#copyMsg').textContent = ''; });
if (!reduce && matchMedia('(hover: hover)').matches) {
  $('#cgrid').addEventListener('pointermove', e => { const c = e.target.closest('.item'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 8 + 'deg'); c.style.setProperty('--rx', -((e.clientY - r.top) / r.height - .5) * 6 + 'deg'); });
  $('#cgrid').addEventListener('pointerout', e => { const c = e.target.closest('.item'); if (c && !c.contains(e.relatedTarget)) { c.style.removeProperty('--rx'); c.style.removeProperty('--ry'); } });
}
addEventListener('keydown', e => {
  if (route.view !== 'lixi' || route.sub !== 'stage' || e.target.closest('input,textarea,select,button,a')) return;
  if (e.key === 'ArrowLeft') showDesign(curIdx - 1); if (e.key === 'ArrowRight') showDesign(curIdx + 1); if (e.key === 'Enter') viewer?.toggleOpen();
});

/* ---------- Nhạc nền ---------- */
const music = createMusic(MUSIC);
function syncMusic() {
  const R = MUSIC.routes;
  if (route.view === 'lixi') music.track(route.sub === 'stage' ? DESIGNS[curIdx].music : R[route.sub]);
  else music.track(R[route.view]);
}

/* ---------- Ngôn ngữ và nội dung tĩnh ---------- */
function applyStatic() {
  document.documentElement.lang = lang; document.title = SITE.name[lang];
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $$('[data-th]').forEach(el => { el.innerHTML = t(el.dataset.th); });
  $('[data-t="siteShort"]').innerHTML = esc(SITE.name[lang]).replace(' | ', '<br>');
  $('[data-t="eventsWord"]').textContent = lang === 'vi' ? 'Sự kiện' : 'Events'; $('#brandName').textContent = lang === 'vi' ? 'Phòng Marketing THTTEX' : 'THTTEX Marketing';
  $('#noteIn').placeholder = t('lixi.notePh');
  $('.ghost').innerHTML = lang === 'vi' ? 'Lộc <i>Xuân</i>' : 'Good <i>Fortune</i>';
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  for (const id of ['zin', 'zout', 'spin', 'petals', 'full', 'prev', 'next']) { $('#' + id).setAttribute('aria-label', t('lixi.' + id)); $('#' + id).title = t('lixi.' + id); }
  $('#menuBtn').setAttribute('aria-label', t('menu')); $('#collapse').setAttribute('aria-label', document.body.classList.contains('collapsed') ? t('expand') : t('collapse'));
}
const rendered = new Set();
function renderAll() {
  rendered.clear(); applyStatic(); renderSide(); renderSideCount(); renderFoot(); renderTabs(); renderPanel(); renderLineup(); renderGrid(); renderPicked();
  if (route.view === 'lixi' && mode === '2d') $('#hint').textContent = t('lixi.hint2d'); else $('#hint').textContent = t('lixi.hint');
  viewer?.drawCard(); renderView(route.view);
}
function renderView(v) {
  if (rendered.has(v)) return; rendered.add(v);
  if (v === 'home') renderHome(); else if (v === 'game') renderGame(); else if (v === 'contact') renderContact(); else if (v !== 'lixi') renderSoon(v);
  revealAll();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; store.set('thttex-ev-lang', lang); renderAll(); }));

/* ---------- Hiện dần khi cuộn ---------- */
const rvObs = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); rvObs.unobserve(x.target); } }), { threshold: .1 });
function revealAll() { $$('.rv:not(.in)').forEach(el => rvObs.observe(el)); }

/* ---------- Bộ định tuyến ---------- */
function go() {
  const prev = route; route = parse();
  $$('.view').forEach(s => { s.hidden = s.dataset.view !== route.view; });
  renderView(route.view); markNav();
  if (route.view !== 'home') fxStop?.(); else if (prev.view !== 'home' && rendered.has('home')) startFx();
  if (route.view === 'lixi') {
    renderTabs(); $$('#v-lixi .sub-view').forEach(s => { s.hidden = s.dataset.sub !== route.sub; });
    if (route.sub === 'stage') { const i = route.id ? DESIGNS.findIndex(d => d.id === route.id) : curIdx; showDesign(i, route.id ? route.mode : mode); }
    else { if (viewer) viewer.active = false; syncMusic(); }
  } else { if (viewer) viewer.active = false; syncMusic(); }
  document.body.classList.remove('drawer'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  if (prev.view !== route.view || prev.sub !== route.sub) scrollTo({ top: 0, behavior: 'auto' });
  revealAll();
}
addEventListener('hashchange', go);

/* ---------- Menu ---------- */
if (store.get('thttex-ev-collapsed', false)) document.body.classList.add('collapsed');
$('#collapse').addEventListener('click', () => { const c = document.body.classList.toggle('collapsed'); store.set('thttex-ev-collapsed', c); $('#collapse').setAttribute('aria-label', c ? t('expand') : t('collapse')); });
$('#menuBtn').addEventListener('click', () => { const o = document.body.classList.toggle('drawer'); $('#menuBtn').setAttribute('aria-expanded', o); });
$('#scrim').addEventListener('click', () => document.body.classList.remove('drawer'));
addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('drawer'); });

renderAll(); go(); setInterval(renderSideCount, 60000);
document.fonts?.ready.then(() => viewer?.drawCard());
