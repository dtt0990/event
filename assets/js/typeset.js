/* Chống ngắt dòng giữa từ: thay khoảng trắng trong từ ghép bằng khoảng trắng không ngắt,
   giữ hai chữ cuối đoạn đi cùng nhau, giữ số đi liền đơn vị. Chạy lại mỗi khi nội dung đổi. */
import { WORDS } from './vnwords.js';
const NB = ' ';
const esc = s => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const RX = new RegExp(`(?<![\\p{L}\\p{N}])(?:${WORDS.map(w => esc(w).replace(/ /g, '[ \\u00A0]+')).join('|')})(?![\\p{L}\\p{N}])`, 'giu');
const NUM = /(\d+[\/.,]?\d*) (?=(ngày|giờ|phút|giây|sao|mẫu|chiếc|lượt|năm|tháng|days?|stars?|designs?|envelopes?)\b)/giu;
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CANVAS', 'SVG', 'svg']);
const BLOCK = 'p,h1,h2,h3,h4,li,small,summary,figcaption,.lead,.sub,b,span.lbl,.msg';

function fixText(s) {
  let o = s.replace(RX, m => m.replace(/ +/g, NB));
  o = o.replace(NUM, '$1' + NB);
  return o;
}
function walk(root) {
  const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => (n.parentElement && !SKIP.has(n.parentElement.tagName) && !n.parentElement.closest('textarea,svg,[contenteditable]')) ? 1 : 2 });
  const list = []; while (tw.nextNode()) list.push(tw.currentNode);
  for (const n of list) { const v = n.nodeValue; if (!/ /.test(v)) continue; const f = fixText(v); if (f !== v) n.nodeValue = f; }
  /* chữ cuối đoạn không đứng một mình */
  const els = root.nodeType === 1 ? [root.matches?.(BLOCK) ? root : null, ...root.querySelectorAll(BLOCK)].filter(Boolean) : [];
  for (const el of els) {
    let last = el.lastChild; while (last && last.nodeType === 1 && last.lastChild) last = last.lastChild;
    if (!last || last.nodeType !== 3) continue;
    const v = last.nodeValue.replace(/\s+$/, ''), i = v.lastIndexOf(' ');
    if (i > 0 && v.length - i <= 12 && (el.textContent.length > 28)) last.nodeValue = v.slice(0, i) + NB + v.slice(i + 1) + last.nodeValue.slice(v.length);
  }
}
let queued = new Set(), raf = 0, busy = false;
export function typeset(root = document.body) {
  busy = true; try { walk(root); } finally { busy = false; }
}
export function autoTypeset() {
  typeset();
  new MutationObserver(ms => {
    if (busy) return;
    for (const m of ms) { if (m.type === 'characterData') queued.add(m.target.parentElement); else m.addedNodes.forEach(n => queued.add(n.nodeType === 3 ? n.parentElement : n)); }
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; const q = [...queued].filter(x => x && x.isConnected); queued = new Set(); busy = true; try { q.forEach(walk); } finally { busy = false; } });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
}
