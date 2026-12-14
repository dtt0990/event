/* Phòng Marketing THTTEX | Sự kiện : điều hướng, nội dung, hiệu ứng, chấm sao, chat và nhạc nền */
import { SITE, CONTACT, DESIGNS, GROUPS, MUSIC, ILLUS } from './config.js';
import { T } from './i18n.js';
import { createMusic } from './music.js';
import { createStore } from './store.js';
import { autoTypeset } from './typeset.js';
import { createBrain } from './brain.js';

/* Phông thư pháp Charm: tự nạp nếu index.html chưa có */
if (![...document.querySelectorAll('link[href*="fonts.googleapis"]')].some(l => l.href.includes('Charm'))) {
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Charm:wght@400;700&display=swap'; document.head.append(l);
}

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let lang = LS.get('thttex-ev-lang', 'vi'); if (!T[lang]) lang = 'vi';
const t = path => path.split('.').reduce((o, k) => o?.[k], T[lang]) ?? '';
const pad = n => String(n).padStart(2, '0');
const fmt = n => (Math.round(n * 10) / 10).toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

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
  branch: '<path d="M4 20c4-4 8-10 16-14"/><circle cx="9" cy="14" r="2"/><circle cx="14" cy="9" r="2"/><circle cx="18" cy="13" r="1.6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  send: '<path d="M4 12l16-8-6 16-3-6z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>'
};
const svg = k => `<svg viewBox="0 0 24 24">${I[k]}</svg>`;
/* Hình minh họa: dùng ảnh trong assets/illus khi đã có, nếu chưa có thì hiện huy hiệu 3D */
const ill = (file, icon, sq) => `<span class="ill${sq ? ' sq' : ''}">${ILLUS.includes(file) ? `<img src="assets/illus/${file}.webp" alt="" loading="lazy" decoding="async">` : ''}<span class="medal">${svg(icon)}</span><i class="spark" style="left:16%;top:22%"></i><i class="spark" style="right:18%;top:30%;transform:scale(.7)"></i><i class="spark" style="left:28%;bottom:18%;transform:scale(.55)"></i></span>`;
document.addEventListener('error', e => { const el = e.target; if (el.tagName === 'IMG' && el.parentElement?.classList.contains('ill')) el.remove(); }, true);
document.addEventListener('load', e => { const el = e.target; if (el.tagName === 'IMG' && el.parentElement?.classList.contains('ill')) el.parentElement.classList.add('has'); }, true);
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
const sview = (v, sz = 16) => `<span class="sview" aria-label="${fmt(v)}/5">${[1, 2, 3, 4, 5].map(i => `<svg viewBox="0 0 24 24" style="width:${sz}px;height:${sz}px"><defs><linearGradient id="sg${i}${Math.round(v * 10)}"><stop offset="${Math.max(0, Math.min(1, v - i + 1)) * 100}%" stop-color="currentColor"/><stop offset="${Math.max(0, Math.min(1, v - i + 1)) * 100}%" stop-color="currentColor" stop-opacity=".22"/></linearGradient></defs><path fill="url(#sg${i}${Math.round(v * 10)})" d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3l-5.7 3 1.1-6.3L2.8 9.5l6.4-.9z"/></svg>`).join('')}</span>`;
const noteSvg = '<svg viewBox="0 0 24 24"><path d="M9 17.5V5l11-2v12.5a2.5 2.5 0 1 1-2-2.45V7.1L11 8.4v9.1a2.5 2.5 0 1 1-2-2.45z"/></svg>';
const lantern = id => `<svg class="lantern" viewBox="0 0 60 150" aria-hidden="true"><defs><radialGradient id="${id}" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#ffb070" stop-opacity=".8"/><stop offset="1" stop-color="#7a0a10" stop-opacity=".6"/></radialGradient></defs><path d="M30 0v26" stroke="#f2c66b" stroke-width="1.5"/><rect x="20" y="24" width="20" height="8" rx="2" fill="#f2b63a"/><ellipse cx="30" cy="62" rx="27" ry="31" fill="#e01b26"/><ellipse cx="30" cy="62" rx="27" ry="31" fill="url(#${id})"/><path d="M30 31v62M16 36c-7 16-7 36 0 52M44 36c7 16 7 36 0 52" stroke="#ffd76e" stroke-width="1.4" fill="none" opacity=".85"/><rect x="20" y="91" width="20" height="8" rx="2" fill="#f2b63a"/><path d="M30 99v8" stroke="#f2c66b" stroke-width="1.5"/><path d="M24 107h12l-2 36h-8z" fill="#ffd76e" opacity=".9"/></svg>`;

/* ---------- Điều hướng ---------- */
const NAV = [
  { k: 'home', h: 'trang-chu', g: 'main' }, { k: 'lixi', h: 'bao-li-xi', g: 'main', pill: 1 },
  { k: 'game', h: 'mini-game', g: 'main', soon: 1 }, { k: 'calendar', h: 'lich-su-kien', g: 'main', soon: 1 },
  { k: 'ecard', h: 'thiep-chuc-tet', g: 'main', soon: 1 }, { k: 'gallery', h: 'thu-vien', g: 'main', soon: 1 },
  { k: 'feedback', h: 'gop-y', g: 'more', soon: 1 }, { k: 'design', h: 'thiet-ke', g: 'more', soon: 1 }, { k: 'contact', h: 'lien-he', g: 'more' }
];
const HASH = Object.fromEntries(NAV.map(n => [n.h, n.k]));
const LSUB = { 'bao-li-xi': 'stage', 'bo-suu-tap': 'collection', 'bang-danh-gia': 'ratings', 'danh-sach-duyet': 'review', 'tong-hop': 'admin' };
const TABS = ['bao-li-xi', 'bo-suu-tap', 'bang-danh-gia', 'danh-sach-duyet'];
function parse() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'trang-chu';
  const m = h.match(/^(lx27-\d\d)(-2d)?$/);
  if (m && DESIGNS.some(d => d.id === m[1])) return { view: 'lixi', sub: 'stage', id: m[1], mode: m[2] && !DESIGNS.find(d => d.id === m[1]).special ? '2d' : '3d' };
  if (LSUB[h]) return { view: 'lixi', sub: LSUB[h] };
  return { view: HASH[h] || 'home' };
}
let route = parse();

function renderSide() {
  const item = n => `<li><a href="#${n.h}" data-k="${n.k}" title="${esc(t('nav.' + n.k))}">${svg(n.k)}<span class="lbl">${esc(t('nav.' + n.k))}</span>${n.soon ? `<span class="dot" title="${esc(t('soon'))}"></span>` : n.pill ? `<span class="pill">${esc(t('new'))}</span>` : ''}</a></li>`;
  $('#snav').innerHTML = ['main', 'more'].map(g => `<p class="sglabel">${esc(t('navGroup.' + g))}</p><ul class="snav">${NAV.filter(n => n.g === g).map(item).join('')}</ul>`).join('');
  markNav();
}
function markNav() { $$('#snav a').forEach(a => { if (a.dataset.k === route.view) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }); }

/* ---------- Nghiêng 3D theo con trỏ ---------- */
if (!reduce && matchMedia('(hover:hover)').matches) {
  let cur = null;
  addEventListener('pointermove', e => {
    const el = e.target.closest?.('[data-tilt]');
    if (cur && cur !== el) { cur.classList.remove('on'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); }
    cur = el; if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.classList.add('on'); el.style.setProperty('--ry', ((x - .5) * 12).toFixed(2) + 'deg'); el.style.setProperty('--rx', ((.5 - y) * 10).toFixed(2) + 'deg');
    el.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); el.style.setProperty('--my', (y * 100).toFixed(1) + '%');
  }, { passive: true });
  document.addEventListener('pointerleave', () => { if (cur) { cur.classList.remove('on'); cur.style.removeProperty('--rx'); cur.style.removeProperty('--ry'); cur = null; } });
}

/* ---------- Đếm ngược ---------- */
const target = new Date(SITE.newYear).getTime();
function left() { const ms = Math.max(0, target - Date.now()), s = ms / 1000 | 0; return { ms, d: s / 86400 | 0, h: (s % 86400) / 3600 | 0, m: (s % 3600) / 60 | 0, s: s % 60 }; }
function renderSideCount() {
  const L = left(), lan = lantern('lgs').replace('class="lantern"', 'class="lan"');
  $('#sideCount').innerHTML = L.ms ? `${lan}${t('sideCountLead') ? `<span>${esc(t('sideCountLead'))}</span>` : ''}<b>${L.d}</b><span>${esc(t('sideCountTail'))}</span><a href="#bao-li-xi">${esc(t('sideCountBtn'))}</a>`
    : `${lan}<b>2027</b><span>${esc(t('countDone'))}</span><a href="#bao-li-xi">${esc(t('sideCountBtn'))}</a>`;
}
setInterval(() => {
  const L = left(), cells = $$('#count b'); if (!cells.length) return;
  if (!L.ms) { $('#count').outerHTML = `<p class="clabel">${esc(t('countDone'))}</p>`; return; }
  [L.d, L.h, L.m, L.s].forEach((v, i) => { const s = i ? pad(v) : String(v); if (cells[i].textContent !== s) { cells[i].textContent = s; cells[i].classList.remove('tick'); void cells[i].offsetWidth; cells[i].classList.add('tick'); } });
}, 1000);

/* ---------- Pháo hoa nền ---------- */
const bg = (() => {
  const cv = $('#bgfx'), g = cv.getContext('2d'); let W, H, dpr = Math.min(devicePixelRatio, 2); const P = [];
  const size = () => { W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const COLS = ['#f2b63a', '#ff6a2c', '#e01b26', '#ffd76e', '#ff9fb0'];
  function burst(x, y, n = 60, power = 1, alpha = .55) { const c1 = COLS[Math.random() * COLS.length | 0], c2 = COLS[Math.random() * COLS.length | 0]; for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = (60 + Math.random() * 170) * power; P.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, l: 1, c: i % 2 ? c1 : c2, a: alpha }); } }
  let last = performance.now(), next = 1200;
  function loop(now) {
    requestAnimationFrame(loop); const dt = Math.min(.05, (now - last) / 1000); last = now;
    if (document.hidden) return;
    next -= dt * 1000; if (!reduce && next < 0) { burst(W * (.15 + Math.random() * .7), H * (.12 + Math.random() * .3), 46, .8, .28); next = 2600 + Math.random() * 3200; }
    g.clearRect(0, 0, W, H); if (!P.length) return;
    g.globalCompositeOperation = 'lighter';
    for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.vy += 90 * dt; p.vx *= .985; p.vy *= .985; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt * .55; if (p.l <= 0) { P.splice(i, 1); continue; } g.globalAlpha = p.l * p.a; g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 2, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  requestAnimationFrame(loop);
  return { burst, celebrate() { if (reduce) return; for (let k = 0; k < 4; k++) setTimeout(() => burst(W * (.2 + Math.random() * .6), H * (.18 + Math.random() * .3), 80, 1.2, .9), k * 260); } };
})();

/* ---------- Mô hình 3D: tải riêng ---------- */
let viewerMod = null;
const loadViewer = () => viewerMod || (viewerMod = import('./viewer.js'));
const cardText = () => ({ top: t('lixi.cardTop'), big: t('lixi.cardBig'), year: t('lixi.cardYear'), wish: T[lang].wishes[0] });
const randWish = () => { const W = T[lang].wishes; return W[Math.random() * W.length | 0]; };

/* Lời chúc bật lên khi mở bao */
function showWish(v) {
  const box = document.createElement('div'); box.className = 'modal';
  const draw = w => { box.innerHTML = `<div class="wish" role="dialog" aria-modal="true" aria-labelledby="wt"><small>${esc(t('lixi.cardYear'))}</small><h3 id="wt">${esc(t('lixi.wishTitle'))}</h3><p>${esc(w)}</p><div class="row"><button class="btn sm" data-a="again">${esc(t('lixi.wishAgain'))}</button><button class="btn sm red" data-a="close">${esc(t('lixi.wishClose'))}</button></div></div>`; box.querySelector('[data-a=close]').focus(); };
  draw(v.wish);
  box.addEventListener('click', e => {
    const a = e.target.closest('[data-a]')?.dataset.a;
    if (a === 'again') { const w = randWish(); v.viewer.setWish(w); draw(w); bg.celebrate(); }
    else if (a === 'close' || e.target === box) box.remove();
  });
  addEventListener('keydown', function k(e) { if (e.key === 'Escape') { box.remove(); removeEventListener('keydown', k); } });
  $('#overlays').append(box); bg.celebrate();
}

/* ---------- Trang chủ ---------- */
const heroHost = document.createElement('div'); heroHost.id = 'heroViewer';
let heroViewer = null, heroIdx = 2, heroTimer = 0;
async function startHero() {
  if (heroViewer || !window.WebGLRenderingContext) return;
  try {
    const m = await loadViewer();
    heroViewer = m.createViewer(heroHost, { reduce, hero: true, card: cardText, onSting: () => music.sting(), onOpen: (o, w) => { if (o) showWish({ wish: w, viewer: heroViewer }); else heroViewer.setWish(randWish()); } });
    await heroViewer.show(DESIGNS[heroIdx]); heroViewer.setWish(randWish());
    heroTimer = setInterval(() => { if (route.view !== 'home' || heroViewer.open || heroViewer.busy || document.hidden) return; heroIdx = (heroIdx + 1) % DESIGNS.length; heroViewer.show(DESIGNS[heroIdx]).then(() => heroViewer.setWish(randWish())); }, 9000);
  } catch (e) { console.error(e); }
}
const CARD_ORDER = ['lixi', 'game', 'calendar', 'ecard', 'gallery', 'feedback', 'design', 'contact'];
function renderHome() {
  const L = left(), U = t('units'), H = T[lang].home, dF = DESIGNS[2], dB = DESIGNS[2];
  $('#v-home').innerHTML = `
  <div class="hero panel" id="hero">
    <canvas class="fx" id="fx"></canvas>
    <div class="lanterns">${lantern('lg1')}${lantern('lg2')}${lantern('lg3')}</div>
    <p class="kick">${esc(H.kick)}</p>
    <div class="bigtype"><h1 class="callig" aria-label="${esc(H.big1)} ${esc(H.big2.replace(/<[^>]+>/g, ''))}"><span class="cl c1" data-t="${esc(H.big1)}">${esc(H.big1)}</span><span class="cl c2" data-t="${esc(H.big2.replace(/<[^>]+>/g, ''))}">${H.big2}</span><i class="spk s1"></i><i class="spk s2"></i><i class="spk s3"></i></h1><span class="yr" role="img" aria-label="${esc(H.year)}">${[...H.year].map((d, i) => `<b class="dg" style="--i:${i}"><span class="n" data-d="${esc(d)}">${esc(d)}</span></b>`).join('')}</span></div>
    <div class="hstage" id="hstage"></div>
    <div class="hbottom">
      <p class="lead">${esc(H.lead)}</p>
      <p class="clabel">${esc(t('countTitle'))}</p>
      ${L.ms ? `<div class="count" id="count" role="timer">${[L.d, L.h, L.m, L.s].map((v, i) => `<div class="cell"><b>${i ? pad(v) : v}</b><span>${esc(U[i])}</span></div>`).join('')}</div>` : `<p class="clabel">${esc(t('countDone'))}</p>`}
      <div class="row"><a class="btn gold" href="#bao-li-xi">${esc(H.cta1)}${svg('arrow')}</a><a class="btn outline" href="#bang-danh-gia">${esc(H.cta2)}</a></div>
    </div>
    <svg class="waves" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#ffd98e" stroke-width="1.5">${Array.from({ length: 13 }, (_, i) => `<path d="M${i * 100 - 50} 120a60 60 0 0 1 120 0M${i * 100 - 30} 120a40 40 0 0 1 80 0M${i * 100 - 10} 120a20 20 0 0 1 40 0"/>`).join('')}</g></svg>
    <span class="htip">${esc(H.heroTip)}</span>
  </div>

  <section class="sec">
    <div class="shead rv"><h2>${H.storyKick}</h2></div>
    <div class="story">
      <div class="svis" id="svis" data-step="0" aria-hidden="true"><span class="num" id="snum">01</span>
        <div class="env"><img src="${dF.front}" alt=""><img class="bk" src="${dB.back}" alt=""></div>
        <div class="wcard"><b>${esc(t('lixi.wishTitle'))}</b><span>${esc(T[lang].wishes[0])}</span></div>
        <div class="rateMock glassy"><div class="st">${STAR.repeat(5)}</div><p>${esc(T[lang].chat.ask)}</p></div>
      </div>
      <div class="steps3">${H.story.map((s, i) => `<div class="st3" data-i="${i}"><b>${pad(i + 1)}</b><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div>
    </div>
  </section>

  <section class="sec">
    <div class="shead rv"><h2>${H.secTitle}</h2><p>${esc(H.secSub)}</p></div>
    <div class="grid8">${CARD_ORDER.map((k, i) => { const n = NAV.find(x => x.k === k); return `<a class="scard nb rv deck" data-tilt href="#${n.h}">${ill('sec-' + k, k)}<div class="top"><span class="ico">${svg(k)}</span></div><h3>${esc(t('nav.' + k))}</h3><p>${esc(t('cards.' + k))}</p><div class="go"><span class="chip ${n.soon ? 'soon' : ''}">${esc(n.soon ? t('soon') : t('open'))}</span><i>${svg('arrow')}</i></div></a>`; }).join('')}</div>
  </section>

  <section class="sec">
    <div class="shead rv"><h2>${H.topTitle}</h2><div><p>${esc(H.topSub)}</p><a class="btn sm" href="#bang-danh-gia" style="margin-top:14px">${esc(H.topAll)}</a></div></div>
    <div class="podium" id="podium"></div>
  </section>

  <section class="sec">
    <div class="shead rv"><h2>${H.tlTitle}</h2><p>${esc(H.tlSub)}</p></div>
    <div class="tl">${H.timeline.map(x => `<div class="tli nb rv" data-tilt><b>${esc(x.d)}</b><h3>${esc(x.t)}</h3><span>${esc(x.s)}</span></div>`).join('')}</div>
  </section>`;
  $('#hstage').append(heroHost);
  renderPodium(); startFx(); startStory(); startHero();
}
function renderPodium() {
  const el = $('#podium'); if (!el) return;
  const S = store.summary(DESIGNS.map(d => d.id)), top = DESIGNS.filter(d => S[d.id].count).sort((a, b) => S[b.id].avg - S[a.id].avg || S[b.id].count - S[a.id].count).slice(0, 3);
  el.innerHTML = top.length ? top.map((d, i) => `<a class="pod nb" data-tilt href="#${d.id}"><span class="rk">${i + 1}</span><img src="${d.front}" alt=""><div><small style="color:var(--mut);font-weight:700">${esc(d.code)}</small><h3>${esc(d.name[lang])}</h3>${sview(S[d.id].avg)} <b>${fmt(S[d.id].avg)}</b> <small style="color:var(--mut)">(${S[d.id].count})</small></div></a>`).join('')
    : `<p class="empty">${esc(t('home.topEmpty'))}</p>`;
}
let storyObs = null;
function startStory() {
  storyObs?.disconnect();
  storyObs = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { const i = x.target.dataset.i; $('#svis').dataset.step = i; $('#snum').textContent = pad(+i + 1); $$('.st3').forEach(s => s.classList.toggle('on', s.dataset.i === i)); } }), { rootMargin: '-45% 0px -45% 0px' });
  $$('.st3').forEach(s => storyObs.observe(s));
}
/* Hoa mai, hoa đào rơi và pháo hoa khi chạm trên hero */
let fxStop = null;
function startFx() {
  fxStop?.();
  const cv = $('#fx'), hero = $('#hero'); if (!cv) return;
  const g = cv.getContext('2d'); let W = 0, H = 0, dpr = Math.min(devicePixelRatio, 2), raf = 0, alive = true, vis = true;
  const size = () => { W = hero.clientWidth; H = hero.clientHeight; cv.width = W * dpr; cv.height = H * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); const ro = new ResizeObserver(size); ro.observe(hero);
  const io = new IntersectionObserver(e => { vis = e[0].isIntersecting; }); io.observe(hero);
  const petals = reduce ? [] : Array.from({ length: innerWidth < 700 ? 16 : 30 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: 5 + Math.random() * 6, v: 14 + Math.random() * 22, a: Math.random() * 6, s: (Math.random() - .5) * 1.2, c: Math.random() < .6 ? ['#ffd45a', '#f7c03c'] : ['#ffc2cf', '#f28aa3'] }));
  const sparks = [];
  const flower = p => { g.save(); g.translate(p.x, p.y); g.rotate(p.a); const gr = g.createRadialGradient(0, 0, 0, 0, 0, p.r); gr.addColorStop(0, '#fff6d8'); gr.addColorStop(.35, p.c[0]); gr.addColorStop(1, p.c[1]); g.fillStyle = gr; g.beginPath(); for (let i = 0; i < 5; i++) { const an = i / 5 * Math.PI * 2; g.ellipse(Math.cos(an) * p.r * .55, Math.sin(an) * p.r * .55, p.r * .55, p.r * .38, an, 0, 7); } g.fill(); g.fillStyle = '#c0392b'; g.beginPath(); g.arc(0, 0, p.r * .18, 0, 7); g.fill(); g.restore(); };
  const burst = (x, y) => { const cols = ['#ffd98e', '#ff6b5e', '#fff2c4', '#f5b94a', '#ff9fb0']; for (let i = 0; i < 80; i++) { const an = Math.random() * Math.PI * 2, sp = 80 + Math.random() * 230; sparks.push({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp, l: 1, c: cols[i % cols.length] }); } };
  hero.addEventListener('pointerdown', e => { if (e.target.closest('a,button,#heroViewer')) return; const r = hero.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top); });
  let last = performance.now(), auto = 1500;
  const loop = now => {
    if (!alive) return; raf = requestAnimationFrame(loop);
    const dt = Math.min(.05, (now - last) / 1000); last = now; if (!vis || document.hidden) return;
    auto -= dt * 1000; if (!reduce && auto < 0) { burst(W * (.08 + Math.random() * .45), H * (.1 + Math.random() * .3)); auto = 2200 + Math.random() * 2500; }
    g.clearRect(0, 0, W, H);
    for (const p of petals) { p.y += p.v * dt; p.x += Math.sin(now / 1500 + p.a) * 12 * dt; p.a += p.s * dt; if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; } flower(p); }
    g.globalCompositeOperation = 'lighter';
    for (let i = sparks.length - 1; i >= 0; i--) { const s = sparks[i]; s.vy += 160 * dt; s.vx *= .985; s.vy *= .985; s.x += s.vx * dt; s.y += s.vy * dt; s.l -= dt * .75; if (s.l <= 0) { sparks.splice(i, 1); continue; } g.globalAlpha = s.l; g.fillStyle = s.c; g.beginPath(); g.arc(s.x, s.y, 2.3, 0, 7); g.fill(); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  };
  raf = requestAnimationFrame(loop);
  fxStop = () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); };
}

/* ---------- Trang sắp ra mắt ---------- */
const SOON_ICON = { calendar: 'calendar', ecard: 'ecard', gallery: 'gallery', feedback: 'feedback', design: 'design', game: 'game' };
const heroSoon = (k, P, btn) => `<div class="shero panel rv"><div><span class="soonbar"><i></i>${esc(t('soon'))}</span><p class="kick">${esc(P.kick)}</p><h1>${P.title}</h1><p class="lead">${esc(P.lead)}</p>${k !== 'game' ? `<p class="soonmsg">${esc(t('soonText'))}</p>` : ''}
  <div class="row">${btn}<a class="btn" href="#trang-chu">${esc(t('backHome'))}</a></div></div><div class="sart" aria-hidden="true"><span class="ring"></span>${ill('sec-' + k, SOON_ICON[k])}</div></div>`;
function renderSoon(k) {
  const P = T[lang][k];
  const extra = k === 'design' ? `<section class="sec"><div class="shead rv"><h2>${esc(P.stepsTitle)}</h2></div><div class="steps">${P.steps.map(s => `<div class="step nb rv" data-tilt><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div>`).join('')}</div></section>` : '';
  $('#v-' + k).innerHTML = `<div style="padding-top:8px">${heroSoon(k, P, `<a class="btn red" href="#lien-he">${esc(t('contactAdmin'))}</a>`)}</div>
    <section class="sec"><div class="shead rv"><h2>${esc(t('planned'))}</h2></div><div class="feats">${P.feats.map((f, i) => `<div class="feat nb rv" data-tilt><span class="coin">${pad(i + 1)}</span><h3>${esc(f[0])}</h3><p>${esc(f[1])}</p></div>`).join('')}</div></section>${extra}`;
}
const GAME_FILE = { tet: ['game-hai-loc', 'game-rut-bao', 'game-o-chu'], yearend: ['game-vong-quay', 'game-do-vui', 'game-guong-mat', 'game-xin-chu'], festival: ['game-boc-tham', 'game-thiep-83', 'game-den-long', 'game-thanh-lap'] };
const GAME_ICON = { tet: ['branch', 'lixi', 'quiz'], yearend: ['wheel', 'quiz', 'star', 'brush'], festival: ['wheel', 'ecard', 'lantern', 'quiz'] };
function renderGame() {
  const P = T[lang].game;
  $('#v-game').innerHTML = `<div style="padding-top:8px">${heroSoon('game', P, `<a class="btn red" href="#bao-li-xi">${esc(t('nav.lixi'))}</a>`)}</div>
  <section class="sec"><div class="games">${P.groups.map((G, gi) => `<div class="ggroup"><h2 class="rv">${esc(G.t)} <small>${pad(gi + 1)}</small></h2><div class="gcards">${G.items.map((it, i) => `<div class="gcard rv" tabindex="0" role="button" aria-label="${esc(it[0])}"><div class="flip"><div class="face">${ill(GAME_FILE[G.k][i], GAME_ICON[G.k][i] || 'star', 1)}<h3>${esc(it[0])}</h3><span class="hintf">${svg('arrow')}${esc(t('flipHint'))}</span></div><div class="face back"><h3>${esc(it[0])}</h3><p>${esc(it[1])}</p><span class="chip">${esc(t('soon'))}</span></div></div></div>`).join('')}</div></div>`).join('')}</div></section>`;
}
document.addEventListener('click', e => { const c = e.target.closest('.gcard'); if (c) c.classList.toggle('turn'); });
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('gcard')) { e.preventDefault(); e.target.classList.toggle('turn'); } });
function renderContact() {
  const P = T[lang].contact, zl = `https://zalo.me/${CONTACT.zalo}`;
  $('#v-contact').innerHTML = `<div class="phead"><div><p class="kick">${esc(P.kick)}</p><h1 class="ptitle">${P.title}</h1><p class="sub">${esc(P.lead)}</p></div></div>
  <div class="ccards" style="margin-top:26px">
    <div class="ccard nb rv" data-tilt><span class="ico">${svg('mail')}</span><small>${esc(P.email)}</small><b>${esc(CONTACT.email)}</b><a class="btn red sm" href="mailto:${esc(CONTACT.email)}">${esc(P.mailBtn)}</a></div>
    <div class="ccard nb rv" data-tilt><span class="ico">${svg('contact')}</span><small>${esc(P.phone)}</small><b class="nw">${esc(CONTACT.phone)}</b><a class="btn red sm" href="tel:${esc(CONTACT.zalo)}">${esc(P.callBtn)}</a></div>
    <div class="ccard nb rv" data-tilt><span class="ico">${svg('zalo')}</span><small>${esc(P.zalo)}</small><b class="nw">${esc(CONTACT.phone)}</b><a class="btn red sm" href="${zl}" target="_blank" rel="noopener">${esc(P.zaloBtn)}</a></div>
  </div>
  <section class="sec"><div class="shead rv"><h2>${esc(P.faqTitle)}</h2><p>${esc(CONTACT.name)} | ${esc(CONTACT.role[lang])}</p></div><div class="faq rv">${P.faq.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></section>`;
}
function renderFoot() {
  const F = T[lang].footer;
  $('#foot').innerHTML = `<div><div class="flogos"><img class="td" src="assets/brand/logo-thanhdoan.png" alt="Thanh Đoàn"></div>
    <h2>${esc(SITE.name[lang])}</h2><p>${esc(F.demo)}</p></div>
    <ul class="fcon"><li><span>${esc(t('contact.kick'))}</span>${esc(CONTACT.name)}</li><li><span>${esc(t('contact.email'))}</span><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li><li><span>${esc(t('contact.phone'))} | Zalo</span><a href="https://zalo.me/${esc(CONTACT.zalo)}" target="_blank" rel="noopener">${esc(CONTACT.phone)}</a></li></ul>
    <div class="legal"><span>© ${SITE.year} ${esc(SITE.owner)}. ${esc(F.rights)}</span><span>${esc(F.made)} ${esc(SITE.owner)}</span></div>`;
}

/* ---------- Bao lì xì ---------- */
let curIdx = 0, mode = '3d', viewer = null, viewerFailed = false, viewerLoading = null, filter = 'all';
let fav = LS.get('thttex-ev-fav', []).filter(id => DESIGNS.some(d => d.id === id));
const noteIn = $('#noteIn'); noteIn.value = LS.get('thttex-ev-note', '');
noteIn.addEventListener('input', () => LS.set('thttex-ev-note', noteIn.value));

async function ensureViewer() {
  if (viewer || viewerFailed) return viewer;
  if (!viewerLoading) viewerLoading = loadViewer().then(m => {
    viewer = m.createViewer($('#viewer'), {
      reduce, card: cardText, onSting: () => music.sting(),
      onOpen: (o, w) => { $('#openTxt').textContent = o ? t('lixi.closeBtn') : t('lixi.openBtn'); if (o) showWish({ wish: w, viewer }); else viewer.setWish(randWish()); }
    });
    $('#spin').setAttribute('aria-pressed', viewer.auto); $('#petals').setAttribute('aria-pressed', viewer.petals);
    return viewer;
  }).catch(e => { console.error(e); viewerFailed = true; $('#loading').hidden = false; $('#loading').textContent = t('lixi.noGL'); return null; });
  return viewerLoading;
}
let showTok = 0;
$('#sPrev').addEventListener('click', () => showDesign(curIdx - 1)); $('#sNext').addEventListener('click', () => showDesign(curIdx + 1));
const coarse = matchMedia('(pointer: coarse)').matches;
const hintText = is2d => (is2d ? t('lixi.hint2d') : t('lixi.hint')) + (coarse ? '\n' + t('lixi.swipe') : '');
/* Vuốt nhanh sang ngang trên khung xem để đổi mẫu (kéo chậm vẫn là xoay bao) */
(() => {
  const st = $('#stage'); let p0 = null;
  st.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' || e.target.closest('button,a,.card,.lineup')) { p0 = null; return; } p0 = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId }; }, true);
  st.addEventListener('pointerup', e => {
    if (!p0 || e.pointerId !== p0.id) return; const dx = e.clientX - p0.x, dy = e.clientY - p0.y, dt = performance.now() - p0.t; p0 = null;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6 && dt < 380 && !viewer?.busy) { st.classList.remove('sw-l', 'sw-r'); void st.offsetWidth; st.classList.add(dx < 0 ? 'sw-l' : 'sw-r'); try { navigator.vibrate?.(12); } catch {} showDesign(curIdx + (dx < 0 ? 1 : -1)); }
  }, true);
  st.addEventListener('pointercancel', () => { p0 = null; }, true);
})();
async function showDesign(idx, m) {
  curIdx = (idx + DESIGNS.length) % DESIGNS.length; if (m) mode = m; if (DESIGNS[curIdx].special) mode = '3d';
  const D = DESIGNS[curIdx], tok = ++showTok, is2d = mode === '2d';
  renderPanel(); renderLineup();
  const want = D.id + (is2d ? '-2d' : '');
  if (route.view === 'lixi' && route.sub === 'stage' && location.hash.slice(1) !== want) { history.replaceState(null, '', '#' + want); route = parse(); }
  syncMusic();
  $('#stage').classList.toggle('is2d', is2d); $('#art2d').hidden = !is2d; $('#vtools').hidden = is2d;
  $('#hint').textContent = hintText(is2d);
  if (is2d) { const im = $('#artImg'); im.src = D.art; im.alt = D.name[lang]; $('#art2d').classList.remove('zoom'); $('#loading').hidden = true; if (viewer) viewer.active = false; return; }
  const v = await ensureViewer(); if (!v || tok !== showTok) return;
  v.active = true;
  if (v.current === D && !$('#loading').textContent) return;
  if (v.current !== D) { $('#loading').hidden = false; $('#loading').textContent = t('lixi.loading'); }
  try { const ok = await v.show(D); if (ok !== false) { $('#loading').hidden = true; $('#loading').textContent = ''; v.setWish(randWish()); } v.prefetch(DESIGNS[(curIdx + 1) % DESIGNS.length]); }
  catch (e) { console.error(e); $('#loading').hidden = false; $('#loading').textContent = t('lixi.loadFail'); }
}
function renderPanel() {
  const D = DESIGNS[curIdx], L = T[lang].lixi, is2d = mode === '2d';
  $('#pOpt').textContent = `${L.option} ${D.code.slice(-2)}`; $('#pNum').textContent = pad(curIdx + 1); $('#pTot').textContent = pad(DESIGNS.length);
  $('#pName').textContent = D.name[lang]; $('#pGroup').textContent = `${GROUPS[D.group][lang]} | ${D.code}`; $('#pMean').textContent = D.meaning[lang];
  $('#pMotif').textContent = D.motif[lang]; $('#pTags').innerHTML = D.tags[lang].map(x => `<li>${esc(x)}</li>`).join('');
  $('#mt').hidden = !!D.special; $('#sped').hidden = !D.special; $('#stage').classList.toggle('special', !!D.special);
  $('#mt').dataset.mode = mode; $$('#mt button').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  $('#m3d').hidden = is2d; $('#m2d').hidden = !is2d;
  if (is2d) $('#m2d').innerHTML = `<div><h4>${esc(L.layout)}</h4><p>${esc(D.layout[lang])}</p></div><div><h4>${esc(L.finish)}</h4><p>${esc(D.finish[lang])}</p></div>
    <div><h4>${esc(L.palette)}</h4><div class="sw">${D.palette.map(c => `<span><i style="background:${esc(c)}"></i>${esc(c.toUpperCase())}</span>`).join('')}</div><p class="note" style="margin-top:6px">${esc(L.paletteNote)}</p></div><p class="note">${esc(L.printNote)}</p>`;
  const on = fav.includes(D.id), f = $('#fav'); f.setAttribute('aria-pressed', on); f.setAttribute('aria-label', on ? L.picked : L.pick); f.title = on ? L.picked : L.pick;
  $('#openTxt').textContent = viewer?.open ? L.closeBtn : L.openBtn;
  $('#nowP').innerHTML = noteSvg + esc(D.musicName[lang]);
  renderRateBox();
}
function renderRateBox() {
  const D = DESIGNS[curIdx], my = store.mine()[D.id] || 0, S = store.summary([D.id])[D.id];
  $('#myStars').innerHTML = [1, 2, 3, 4, 5].map(i => `<button data-s="${i}" class="${i <= my ? 'on' : ''}" aria-label="${esc(t('rate.star')(i))}" title="${esc(T[lang].rate.labels[i - 1])}">${STAR}</button>`).join('');
  $('#rateLbl').textContent = my ? `${T[lang].rate.yoursN(my)} · ${T[lang].rate.labels[my - 1]}` : '';
  $('#rateAvg').innerHTML = S.count ? `${esc(t('rate.avg'))} <b>${fmt(S.avg)}</b>/5 · ${S.count} ${esc(t('rate.votes'))}` : esc(t('rate.noVotes'));
}
function renderLineup() {
  $('#lineup').innerHTML = DESIGNS.map((D, i) => `<button class="lu" data-i="${i}" aria-current="${i === curIdx}" title="${esc(D.name[lang])}"><img src="${esc(D.front)}" alt=""><span>${esc(D.code.slice(-2))}</span></button>`).join('');
  const l = $('#lineup'), b = l.querySelector('[aria-current=true]'); if (b) l.scrollLeft = b.offsetLeft - (l.clientWidth - b.offsetWidth) / 2;
}
function renderTabs() { $('#ltabs').innerHTML = TABS.map(h => `<a href="#${h}" ${route.sub === LSUB[h] ? 'aria-current="page"' : ''}>${esc(t('lixi.tabs.' + LSUB[h]))}</a>`).join(''); }
function renderGrid() {
  const L = T[lang].lixi, S = store.summary(DESIGNS.map(d => d.id));
  $('#filters').innerHTML = [['all', L.all], ...Object.entries(GROUPS).map(([k, v]) => [k, v[lang]])].map(([k, v]) => `<button data-f="${k}" aria-pressed="${filter === k}">${esc(v)}</button>`).join('');
  $('#cgrid').innerHTML = DESIGNS.map((D, i) => (filter !== 'all' && D.group !== filter) ? '' : `
    <article class="item nb deck${D.special ? ' sp' : ''}" data-tilt>${D.special ? `<span class="spribbon">${esc(L.special)}</span>` : ''}<div class="numr"><span>${pad(i + 1)}</span><i class="of">/ ${pad(DESIGNS.length)}</i><small>${esc(D.code)}</small></div>
      <button class="thumb" data-go="${D.id}" aria-label="${esc(D.special ? L.viewSpecial : L.view3d)}: ${esc(D.name[lang])}"><img src="${esc(D.front)}" alt="${esc(D.name[lang])}" loading="lazy"><img src="${esc(D.back)}" alt="" loading="lazy"></button>
      <div><h3>${esc(D.name[lang])}</h3><p class="g">${esc(GROUPS[D.group][lang])} ${S[D.id].count ? `· ${sview(S[D.id].avg, 14)} ${fmt(S[D.id].avg)}` : ''}</p></div><p class="m">${esc(D.meaning[lang])}</p>
      <div class="ifoot">${D.special ? `<a class="btn red sm" href="#${D.id}">${esc(L.viewSpecial)}</a>` : `<a class="btn red sm" href="#${D.id}">${esc(L.view3d)}</a><a class="btn sm" href="#${D.id}-2d">${esc(L.view2d)}</a>`}<button class="heart" data-fav="${D.id}" aria-pressed="${fav.includes(D.id)}" aria-label="${esc(L.pick)}">${svg('heart')}</button></div></article>`).join('');
  deckFocus();
}
function deckFocus() {
  const g = $('#cgrid'); if (!g) return; let d = $('#cdots');
  if (!d) { d = document.createElement('div'); d.id = 'cdots'; d.className = 'cdots'; g.after(d); }
  const items = [...g.querySelectorAll('.item')]; d.innerHTML = items.map(() => '<i></i>').join('');
  const upd = () => { const c = g.scrollLeft + g.clientWidth / 2; let bi = 0, bd = 1e9; items.forEach((it, i) => { const m = it.offsetLeft + it.offsetWidth / 2, dd = Math.abs(m - c); if (dd < bd) { bd = dd; bi = i; } }); items.forEach((it, i) => it.classList.toggle('cur', i === bi)); [...d.children].forEach((x, i) => x.classList.toggle('on', i === bi)); };
  g.onscroll = () => requestAnimationFrame(upd); upd();
}
function renderBoard() {
  const R = T[lang].rate, ids = DESIGNS.map(d => d.id), S = store.summary(ids);
  const tot = ids.reduce((a, id) => a + S[id].count, 0), sum = ids.reduce((a, id) => a + S[id].sum, 0), avg = tot ? sum / tot : 0;
  const ranked = [...DESIGNS].sort((a, b) => (S[b.id].avg - S[a.id].avg) || (S[b.id].count - S[a.id].count));
  const lead = ranked.find(d => S[d.id].count), most = [...DESIGNS].sort((a, b) => S[b.id].count - S[a.id].count).find(d => S[d.id].count);
  $('#kpis').innerHTML = `<div class="kpi"><small>${esc(R.overall)}</small><b>${tot ? fmt(avg) : '0'}<span style="font-size:.45em;color:#e9b98a">/5</span></b>${sview(avg, 18)}</div>
    <div class="kpi"><small>${esc(R.total)}</small><b>${tot}</b><span>${esc(R.votes)}</span></div>
    <div class="kpi lead"><small>${esc(R.best)}</small><b>${lead ? esc(lead.name[lang]) : '…'}</b><span>${lead ? `${fmt(S[lead.id].avg)}/5 · ${esc(lead.code)}` : esc(R.noVotes)}</span></div>
    <div class="kpi"><small>${esc(R.mostVoted)}</small><b style="font-size:clamp(20px,1.8vw,26px);line-height:1.15">${most ? esc(most.name[lang]) : '…'}</b><span>${most ? `${S[most.id].count} ${esc(R.votes)}` : esc(R.noVotes)}</span></div>`;
  if (!reduce) $$('#kpis .kpi:not(.lead) b').forEach(b => { const tn = [...b.childNodes].find(n => n.nodeType === 3); if (!tn) return; const raw = tn.nodeValue.trim(), v = parseFloat(raw.replace(',', '.')); if (!(v > 0)) return; const dec = raw.includes(',') || raw.includes('.'), t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3), x = v * e; tn.nodeValue = dec ? x.toFixed(1).replace('.', lang === 'vi' ? ',' : '.') : String(Math.round(x)); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
  $('#btable').innerHTML = ranked.map((d, i) => { const s = S[d.id], mx = Math.max(1, ...s.dist); return `<div class="brow"><span class="r">${s.count ? i + 1 : '·'}</span><img src="${d.front}" alt=""><div><h4>${esc(d.name[lang])}</h4><small>${esc(d.code)} · ${esc(GROUPS[d.group][lang])}</small></div>
    <div class="sc">${s.count ? fmt(s.avg) : '0'}<span>${sview(s.avg, 13)} ${s.count} ${esc(R.votes)}</span></div>
    <div class="dist">${[5, 4, 3, 2, 1].map(n => `<div><span>${n}</span><i style="--w:${s.dist[n - 1] / mx * 100}%"></i><span>${s.dist[n - 1]}</span></div>`).join('')}</div>
    <a class="btn gold sm" href="#${d.id}">${esc(R.rateNow)}</a></div>`; }).join('');
  const bn = $('#bnote'); bn.className = 'bnote' + (store.live ? '' : ' off'); bn.innerHTML = `<i></i>${esc(store.live ? R.live : R.local)}`;
}
function renderPicked() {
  const L = T[lang].lixi, list = DESIGNS.filter(D => fav.includes(D.id));
  $('#picked').innerHTML = list.length ? list.map(D => `<li><img src="${esc(D.front)}" alt=""><b>${esc(D.name[lang])}</b><small>${esc(D.code)}</small></li>`).join('') : `<li class="pe">${esc(L.empty)}</li>`;
  $('#pickCount').textContent = list.length;
  $('#sendTo').innerHTML = `${esc(L.sendTo)}: <a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a> | Zalo <a href="https://zalo.me/${esc(CONTACT.zalo)}" target="_blank" rel="noopener">${esc(CONTACT.phone)}</a>`;
}
function toggleFav(id) { fav = fav.includes(id) ? fav.filter(x => x !== id) : [...fav, id]; LS.set('thttex-ev-fav', fav); renderPanel(); renderGrid(); renderPicked(); }

/* ---------- Trang tổng hợp ---------- */
let adminRows = [];
async function renderAdmin() {
  const A = T[lang].admin, el = $('#atable');
  if (!store.connected) { el.innerHTML = `<p class="empty">${esc(A.noAccess)}</p>`; return; }
  try {
    adminRows = await store.listFeedback();
    el.innerHTML = adminRows.length ? `<table class="atable"><thead><tr>${A.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${adminRows.map(r => `<tr><td class="n">${esc(new Date(r.at).toLocaleString('vi-VN'))}</td><td>${esc(r.name)}</td><td>${esc(r.code)} ${esc(r.designName)}</td><td class="n">${esc(r.stars)}</td><td>${esc((r.requests || []).join(' | '))}</td></tr>`).join('')}</tbody></table>` : `<p class="empty">${esc(A.none)}</p>`;
  } catch { el.innerHTML = `<p class="empty">${esc(A.noAccess)}</p>`; }
}
async function downloadSummary() {
  const A = T[lang].admin, msg = $('#dlMsg');
  const q = v => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Thoi gian', 'Ten', 'Ma', 'Phuong an', 'So sao', 'Gop y'].map(q).join(',')];
  for (const r of adminRows) rows.push([new Date(r.at).toLocaleString('vi-VN'), r.name, r.code, r.designName, r.stars, (r.requests || []).join(' | ')].map(q).join(','));
  const S = store.summary(DESIGNS.map(d => d.id)); rows.push('', ['Ma', 'Phuong an', 'Diem TB', 'Luot cham', '5 sao', '4 sao', '3 sao', '2 sao', '1 sao'].map(q).join(','));
  for (const d of DESIGNS) { const s = S[d.id]; rows.push([d.code, d.name.vi, s.count ? s.avg.toFixed(2) : '', s.count, ...[4, 3, 2, 1, 0].map(i => s.dist[i])].map(q).join(',')); }
  const data = '﻿' + rows.join('\r\n'), filename = `Tong-hop-gop-y-bao-li-xi-${new Date().toISOString().slice(0, 10)}.csv`;
  try {
    const dl = await window.claude?.use?.('downloads');
    if (dl) { await dl.save({ filename, data }); msg.textContent = A.saved; return; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' })); a.download = filename; a.click(); msg.textContent = A.saved;
  } catch { msg.textContent = A.fail; }
}

/* ---------- Chat tư vấn viên ---------- */
/* ---------- Trợ lý THTTEX: khung chat nổi, hỏi đáp theo kho tri thức, nhận góp ý sau khi chấm sao ---------- */
let chatEl = null, brain = null, chat = null;
const ZALO = `https://zalo.me/${CONTACT.zalo}`, TEL = `tel:${CONTACT.zalo}`;
const mailHref = q => `mailto:${CONTACT.email}?subject=${encodeURIComponent('Câu hỏi từ web sự kiện THTTEX')}&body=${encodeURIComponent(q || '')}`;
const rich = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\[([^\]]+)\]\(#([a-z0-9-]+)\)/g, '<a href="#$2" data-go>$1</a>').replace(/\n/g, '<br>');
function getBrain() {
  if (!brain) brain = createBrain({ DESIGNS, GROUPS, CONTACT, SITE, T, stats: () => store.summary(DESIGNS.map(d => d.id)), mine: () => store.mine() });
  return brain;
}
function ensureChat() {
  if (chat && chatEl?.isConnected) return chat;
  const A = () => T[lang].assist, C = () => T[lang].chat;
  chatEl = document.createElement('section'); chatEl.className = 'chat'; chatEl.hidden = true; chatEl.setAttribute('role', 'dialog'); chatEl.setAttribute('aria-label', A().title);
  chatEl.innerHTML = `<header class="chead"><span class="av"><img src="assets/brand/logo-thttex.png" alt=""></span><div><b data-a="title"></b><small><i></i><span data-a="status"></span></small></div><button aria-label="${esc(C().close)}" data-x>${svg('x')}</button></header>
    <div class="cbody" aria-live="polite"></div><div class="cchips"></div><form class="cform"><input type="text" maxlength="500" autocomplete="off" enterkeyhint="send"><button aria-label="${esc(C().send)}">${svg('send')}</button></form>`;
  $('#overlays').append(chatEl);
  const body = chatEl.querySelector('.cbody'), chipsEl = chatEl.querySelector('.cchips'), form = chatEl.querySelector('form'), input = form.querySelector('input');
  const st = { mode: 'assist', handler: null, pendingQ: '', name: LS.get('thttex-ev-name', ''), greeted: false };
  const relabel = () => { chatEl.querySelector('[data-a=title]').textContent = A().title; chatEl.querySelector('[data-a=status]').textContent = A().status; input.placeholder = A().ph; input.setAttribute('aria-label', A().ph); };
  relabel();
  const scroll = () => { body.scrollTop = body.scrollHeight; };
  const add = (txt, who, html) => { const m = document.createElement('div'); m.className = 'msg ' + who; if (html) m.innerHTML = html; else m.textContent = txt; body.append(m); scroll(); return m; };
  const bot = (txt, opt = {}) => new Promise(r => {
    const ty = document.createElement('div'); ty.className = 'msg bot typing'; ty.innerHTML = '<i></i><i></i><i></i>'; body.append(ty); scroll();
    const delay = reduce ? 0 : opt.delay ?? Math.min(1100, 350 + String(txt).length * 4);
    setTimeout(() => { ty.remove(); const m = add(txt, 'bot', rich(txt)); if (opt.links?.length) m.insertAdjacentHTML('beforeend', `<div class="mlinks">${opt.links.join('')}</div>`); r(m); }, delay);
  });
  const setChips = list => { chipsEl.innerHTML = (list || []).map(c => typeof c === 'string' ? `<button type="button" data-say="${esc(c)}">${esc(c)}</button>` : c.href ? `<a class="${c.alt ? 'alt' : ''}" href="${esc(c.href)}" ${c.href.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}>${esc(c.label)}</a>` : `<button type="button" data-k="${esc(c.k)}" class="${c.alt ? 'alt' : ''}">${esc(c.label)}</button>`).join(''); };
  const linkBtn = (k, q) => { const L = A(); return k === 'zalo' ? `<a class="lk" href="${ZALO}" target="_blank" rel="noopener">${svg('chat')}${esc(L.zalo)}</a>` : k === 'mail' ? `<a class="lk" href="${mailHref(q)}">${svg('mail')}${esc(L.mail)}</a>` : `<a class="lk" href="${TEL}">${svg('phone')}${esc(L.call)}</a>`; };

  async function sendToAdmin(q) {
    const L = A(); st.mode = 'assist'; setChips([]);
    const ok = await store.saveFeedback({ design: 'hoi-dap', code: 'HỎI ĐÁP', designName: 'Câu hỏi qua trợ lý', stars: '', requests: [q], name: st.name, lang });
    if (ok) await bot(L.sent(st.name), { links: [linkBtn('zalo'), linkBtn('mail', q)] });
    else await bot(L.notSent, { links: [linkBtn('zalo'), linkBtn('mail', q)] });
    setChips(L.after);
  }
  async function askNameThen(q) {
    if (st.name) return sendToAdmin(q);
    st.mode = 'askname'; st.pendingQ = q; await bot(A().askName); input.placeholder = C().namePh; setChips([{ k: 'noname', label: A().noName, alt: 1 }]); input.focus();
  }
  async function answer(q) {
    const r = getBrain().reply(q, lang); setChips([]);
    const links = (r.links || []).map(k => linkBtn(k, q));
    await bot(r.text, { links });
    const L = T[r.lang].assist;
    if (r.escalate === 'compose') { st.mode = 'compose'; input.focus(); setChips([{ k: 'cancel', label: L.cancel }]); return; }
    if (r.escalate === 'offer') { st.pendingQ = q; setChips([{ k: 'send', label: L.sendAdmin, alt: 1 }, { href: ZALO, label: L.zalo }, { href: mailHref(q), label: L.mail }, L.other]); return; }
    if (r.escalate) { st.pendingQ = q; setChips([...(r.chips || []).slice(0, 2), { k: 'send', label: L.sendThis, alt: 1 }]); return; }
    setChips(r.chips && r.chips.length ? r.chips : L.after);
  }
  async function onUser(v) {
    add(v, 'me');
    if (st.handler) return st.handler(v);
    if (st.mode === 'askname') { st.name = v.slice(0, 60); LS.set('thttex-ev-name', st.name); input.placeholder = A().ph; return sendToAdmin(st.pendingQ); }
    if (st.mode === 'compose') { st.mode = 'assist'; return askNameThen(v); }
    return answer(v);
  }
  form.addEventListener('submit', e => { e.preventDefault(); const v = input.value.trim(); if (!v) return; input.value = ''; onUser(v); });
  chipsEl.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.say) return onUser(b.dataset.say);
    const k = b.dataset.k;
    if (k === 'send') { add(b.textContent, 'me'); return askNameThen(st.pendingQ); }
    if (k === 'noname') { add(b.textContent, 'me'); st.name = ''; input.placeholder = A().ph; return sendToAdmin(st.pendingQ); }
    if (k === 'cancel') { add(b.textContent, 'me'); st.mode = 'assist'; setChips(A().after); return; }
    st.chipHandler?.(k, b);
  });
  body.addEventListener('click', e => { const a = e.target.closest('a[data-go]'); if (a && innerWidth < 700) setTimeout(() => hideChat(), 120); });
  chatEl.querySelector('[data-x]').addEventListener('click', hideChat);
  chat = { el: chatEl, body, add, bot, setChips, st, input, relabel, answer,
    async greet() { if (st.greeted) return; st.greeted = true; const L = A(); await bot(L.hello, { delay: 300 }); setChips(L.start); } };
  return chat;
}
function showChat() { const c = ensureChat(); c.relabel(); c.el.hidden = false; $('#fab')?.classList.add('off'); $('#teaser')?.remove(); if (route.view === 'lixi' && route.sub === 'stage') getBrain().ctx.design = curIdx; if (innerWidth > 700) setTimeout(() => c.input.focus(), 200); return c; }
function hideChat() { if (chatEl) chatEl.hidden = true; $('#fab')?.classList.remove('off'); }
function openAssistant() { const c = showChat(); c.greet(); }

/* Sau khi chấm sao: cảm ơn, hỏi điều muốn chỉnh, ghi nhận, xin tên, gửi về admin; xong thì quay lại hỏi đáp */
function openChat(D, stars) {
  const c = showChat(), C = T[lang].chat, req = []; let stage = 'ask';
  c.st.greeted = true; c.st.mode = 'rate';
  if (c.body.children.length) c.body.insertAdjacentHTML('beforeend', `<div class="csep"><span>${esc(D.code)} · ${stars} ★</span></div>`);
  const summaryText = () => `${D.code} | ${D.name[lang]} | ${stars}/5${req.length ? '\n' + req.join('\n') : ''}${c.st.name ? '\n' + c.st.name : ''}`;
  const done = () => { c.st.handler = null; c.st.chipHandler = null; c.st.mode = 'assist'; c.input.placeholder = T[lang].assist.ph; };
  async function finish() {
    c.setChips([]);
    const ok = await store.saveFeedback({ design: D.id, code: D.code, designName: D.name.vi, stars, requests: req, name: c.st.name, lang });
    if (ok || !req.length) await c.bot(req.length ? C.saved : C.savedNone);
    else { await c.bot(C.offline); c.setChips([{ k: 'copy', label: C.copy, alt: 1 }]); }
    if (adminRows) renderAdmin();
    done(); if (ok || !req.length) { await c.bot(T[lang].assist.afterRate, { delay: 500 }); c.setChips(T[lang].assist.start); }
  }
  async function afterRequest() { stage = 'more'; await c.bot(C.gotIt); c.setChips([{ k: 'done', label: C.done, alt: 1 }]); c.input.placeholder = C.ph; }
  async function askName() {
    if (c.st.name) { await c.bot(C.hiName(c.st.name)); return finish(); }
    stage = 'name'; c.setChips([]); await c.bot(C.askName); c.input.placeholder = C.namePh; c.input.focus();
  }
  c.st.chipHandler = async (k, b) => {
    if (k === 'copy') { try { await navigator.clipboard.writeText(summaryText()); b.textContent = C.copied; } catch {} return; }
    if (k === 'none') { c.add(b.textContent, 'me'); c.setChips([]); return finish(); }
    if (k === 'done') { c.add(b.textContent, 'me'); c.setChips([]); return askName(); }
    if (k.startsWith('opt:')) { c.add(b.textContent, 'me'); req.push(b.textContent); c.setChips([]); stage = 'detail'; await c.bot(C.more); c.input.focus(); }
  };
  c.st.handler = async v => {
    if (stage === 'name') { c.st.name = v.slice(0, 60); LS.set('thttex-ev-name', c.st.name); c.input.placeholder = T[lang].assist.ph; return finish(); }
    if (stage === 'detail' && req.length) req[req.length - 1] += ': ' + v; else req.push(v);
    c.setChips([]); afterRequest();
  };
  (async () => { await c.bot(C.thanks(stars, D.name[lang]), { delay: 400 }); await c.bot(C.ask); c.setChips([...C.chips.map((x, i) => ({ k: 'opt:' + i, label: x })), { k: 'none', label: C.none, alt: 1 }]); })();
}

/* Nút trợ lý nổi và lời mời nhỏ lần đầu ghé */
(() => {
  const fab = document.createElement('button'); fab.id = 'fab'; fab.className = 'fab'; fab.type = 'button';
  const paint = () => { const A = T[lang].assist; fab.setAttribute('aria-label', A.open); fab.innerHTML = `<span class="fi">${svg('chat')}</span><span class="fl">${esc(A.fab)}</span><i class="dot"></i>`; };
  paint(); document.body.append(fab); fab.addEventListener('click', openAssistant);
  addEventListener('langchange', () => { paint(); if (chat) chat.relabel(); });
  if (!sessionStorage.getItem('thttex-teaser')) setTimeout(() => {
    if (chatEl && !chatEl.hidden) return; sessionStorage.setItem('thttex-teaser', '1');
    const t = document.createElement('div'); t.id = 'teaser'; t.className = 'teaser'; t.innerHTML = `<button type="button" class="tx" aria-label="${esc(T[lang].chat.close)}">${svg('x')}</button><p>${esc(T[lang].assist.teaser)}</p>`;
    document.body.append(t); t.addEventListener('click', e => { t.remove(); if (!e.target.closest('.tx')) openAssistant(); });
    setTimeout(() => t.remove(), 12000);
  }, 6000);
})();

/* ---------- Sự kiện bao lì xì ---------- */
$('#open').addEventListener('click', () => viewer?.toggleOpen());
$('#fav').addEventListener('click', () => toggleFav(DESIGNS[curIdx].id));
$('#prev').addEventListener('click', () => showDesign(curIdx - 1));
$('#next').addEventListener('click', () => showDesign(curIdx + 1));
$('#lineup').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) showDesign(+b.dataset.i); });
$$('#mt button').forEach(b => b.addEventListener('click', () => { if (b.dataset.mode !== mode) showDesign(curIdx, b.dataset.mode); }));
$$('.seg [data-v]').forEach(b => b.addEventListener('click', () => viewer?.view(b.dataset.v)));
$('#zin').addEventListener('click', () => viewer?.zoomBy(.85));
$('#zout').addEventListener('click', () => viewer?.zoomBy(1.18));
$('#spin').addEventListener('click', e => { if (!viewer) return; viewer.auto = !viewer.auto; e.currentTarget.setAttribute('aria-pressed', viewer.auto); });
$('#petals').addEventListener('click', e => { if (!viewer) return; viewer.petals = !viewer.petals; e.currentTarget.setAttribute('aria-pressed', viewer.petals); });
$('#full').addEventListener('click', async () => { try { if (document.fullscreenElement) await document.exitFullscreen(); else await $('#stage').requestFullscreen(); } catch {} });
$('#art2d').addEventListener('click', () => $('#art2d').classList.toggle('zoom'));
$('#myStars').addEventListener('click', async e => { const b = e.target.closest('[data-s]'); if (!b) return; const n = +b.dataset.s, D = DESIGNS[curIdx]; await store.rate(D.id, n); renderRateBox(); $$('#myStars button').forEach((x, i) => { if (i < n) { x.style.animationDelay = i * 60 + 'ms'; x.classList.add('pop'); } }); openChat(D, n); });
$('#myStars').addEventListener('mouseover', e => { const b = e.target.closest('[data-s]'); if (!b) return; const n = +b.dataset.s; $$('#myStars button').forEach((x, i) => x.classList.toggle('on', i < n)); $('#rateLbl').textContent = T[lang].rate.labels[n - 1]; });
$('#myStars').addEventListener('mouseleave', renderRateBox);
$('#filters').addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (b) { filter = b.dataset.f; renderGrid(); } });
$('#cgrid').addEventListener('click', e => { const f = e.target.closest('[data-fav]'); if (f) return toggleFav(f.dataset.fav); const g = e.target.closest('[data-go]'); if (g) location.hash = g.dataset.go; });
$('#dlBtn').addEventListener('click', downloadSummary);
$('#copy').addEventListener('click', async () => {
  const L = T[lang].lixi, msg = $('#copyMsg'), box = $('#copyBox');
  if (!fav.length) { msg.textContent = L.nothing; return; }
  const lines = [L.msgHead, '']; DESIGNS.filter(D => fav.includes(D.id)).forEach((D, i) => lines.push(`${i + 1}. ${D.code} | ${D.name[lang]}`));
  if (noteIn.value.trim()) lines.push('', `${L.msgNote}: ${noteIn.value.trim()}`); lines.push('', L.msgFoot); const txt = lines.join('\n');
  try { await navigator.clipboard.writeText(txt); msg.textContent = L.copied; box.style.display = 'none'; } catch { msg.textContent = L.copyFail; box.value = txt; box.style.display = 'block'; box.select(); }
});
$('#clear').addEventListener('click', () => { fav = []; LS.set('thttex-ev-fav', fav); renderPanel(); renderGrid(); renderPicked(); $('#copyMsg').textContent = ''; });
addEventListener('keydown', e => {
  if (route.view !== 'lixi' || route.sub !== 'stage' || e.target.closest('input,textarea,select,button,a,.chat,.modal')) return;
  if (e.key === 'ArrowLeft') showDesign(curIdx - 1); if (e.key === 'ArrowRight') showDesign(curIdx + 1); if (e.key === 'Enter') viewer?.toggleOpen();
});

/* ---------- Dữ liệu chấm sao ---------- */
const store = createStore(() => { renderRateBox(); renderGrid(); renderBoard(); renderPodium(); });

/* ---------- Nhạc nền ---------- */
const music = createMusic(MUSIC);
function syncMusic() {
  const R = MUSIC.routes;
  if (route.view === 'lixi') music.track(route.sub === 'stage' ? DESIGNS[curIdx].music : (R[route.sub] || R.collection));
  else music.track(R[route.view]);
}

/* ---------- Ngôn ngữ ---------- */
function applyStatic() {
  document.documentElement.lang = lang; document.title = SITE.name[lang];
  $$('[data-t]').forEach(el => { const v = t(el.dataset.t); if (typeof v === 'string') el.textContent = v; });
  $$('[data-th]').forEach(el => { el.innerHTML = t(el.dataset.th); });
  $('[data-t="siteShort"]').innerHTML = esc(SITE.name[lang]).replace(' | ', '<br>');
  $('[data-t="eventsWord"]').textContent = lang === 'vi' ? 'Sự kiện' : 'Events'; $('#brandName').textContent = lang === 'vi' ? 'Phòng Marketing THTTEX' : 'THTTEX Marketing';
  $('#noteIn').placeholder = t('lixi.notePh');
  $('.ghost').textContent = lang === 'vi' ? 'Lộc Xuân' : 'Good Fortune';
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  for (const id of ['zin', 'zout', 'spin', 'petals', 'full', 'prev', 'next']) { $('#' + id).setAttribute('aria-label', t('lixi.' + id)); $('#' + id).title = t('lixi.' + id); }
  $('#menuBtn').setAttribute('aria-label', t('menu')); $('#collapse').setAttribute('aria-label', document.body.classList.contains('collapsed') ? t('expand') : t('collapse'));
}
const rendered = new Set();
function renderAll() {
  rendered.clear(); applyStatic(); renderSide(); renderSideCount(); renderFoot(); renderTabs(); renderPanel(); renderLineup(); renderGrid(); renderBoard(); renderPicked();
  $('#hint').textContent = hintText(mode === '2d');
  viewer?.drawCard(); heroViewer?.drawCard(); renderView(route.view);
}
function renderView(v) {
  if (rendered.has(v)) return; rendered.add(v);
  if (v === 'home') renderHome(); else if (v === 'game') renderGame(); else if (v === 'contact') renderContact(); else if (v !== 'lixi') renderSoon(v);
  revealAll();
}
$$('[data-lang]').forEach(b => b.addEventListener('click', () => { if (b.dataset.lang === lang) return; lang = b.dataset.lang; LS.set('thttex-ev-lang', lang); renderAll(); dispatchEvent(new Event('langchange')); }));

const rvObs = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); rvObs.unobserve(x.target); } }), { threshold: .1 });
function revealAll() { $$('.rv:not(.in)').forEach(el => rvObs.observe(el)); }

/* ---------- Bộ định tuyến ---------- */
function go() {
  const prev = route; route = parse();
  $$('.view').forEach(s => { s.hidden = s.dataset.view !== route.view; });
  renderView(route.view); markNav();
  if (route.view !== 'home') { fxStop?.(); if (heroViewer) heroViewer.active = false; }
  else { if (prev.view !== 'home' && rendered.has('home')) startFx(); if (heroViewer) heroViewer.active = true; }
  if (route.view === 'lixi') {
    renderTabs(); $$('#v-lixi .sub-view').forEach(s => { s.hidden = s.dataset.sub !== route.sub; });
    if (route.sub === 'stage') { const i = route.id ? DESIGNS.findIndex(d => d.id === route.id) : curIdx; showDesign(i, route.id ? route.mode : mode); }
    else { if (viewer) viewer.active = false; syncMusic(); if (route.sub === 'ratings') renderBoard(); if (route.sub === 'admin') renderAdmin(); }
  } else { if (viewer) viewer.active = false; syncMusic(); }
  document.body.classList.remove('drawer'); $('#menuBtn').setAttribute('aria-expanded', 'false');
  if (prev.view !== route.view || prev.sub !== route.sub) scrollTo({ top: 0, behavior: 'auto' });
  revealAll();
}
addEventListener('hashchange', go);

/* ---------- Menu ---------- */
if (LS.get('thttex-ev-collapsed', false)) document.body.classList.add('collapsed');
$('#collapse').addEventListener('click', () => { const c = document.body.classList.toggle('collapsed'); LS.set('thttex-ev-collapsed', c); $('#collapse').setAttribute('aria-label', c ? t('expand') : t('collapse')); });
$('#menuBtn').addEventListener('click', () => { const o = document.body.classList.toggle('drawer'); $('#menuBtn').setAttribute('aria-expanded', o); });
$('#scrim').addEventListener('click', () => document.body.classList.remove('drawer'));
addEventListener('keydown', e => { if (e.key === 'Escape') document.body.classList.remove('drawer'); });

renderAll(); go(); setInterval(renderSideCount, 60000);
document.fonts?.ready.then(() => { viewer?.drawCard(); heroViewer?.drawCard(); });

/* Chữ chống ngắt giữa từ, và tiêu đề lớn tự thu nhỏ khi một cụm dài hơn khung */
autoTypeset();
const fitTitles = () => {
  for (const h of document.querySelectorAll('.ptitle,.shead h2,.shero h1,.ggroup h2,.bigtype h1 .cl')) {
    if (!h.offsetParent) continue; h.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(h).fontSize), min = fs * .55, guard = 0;
    while (h.scrollWidth > h.clientWidth + 1 && fs > min && guard++ < 40) { fs -= 2; h.style.fontSize = fs + 'px'; }
  }
};
let fitRaf = 0; const fitSoon = () => { cancelAnimationFrame(fitRaf); fitRaf = requestAnimationFrame(fitTitles); };
addEventListener('resize', fitSoon); addEventListener('hashchange', () => setTimeout(fitSoon, 60));
document.fonts?.ready.then(fitSoon); new MutationObserver(ms => { if (ms.some(m => !m.target.closest?.('#count,.cell,#sideCount,.cbody,#rateBox'))) fitSoon(); }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
fitSoon();
