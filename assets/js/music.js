/* Nhạc nền tự động, âm lượng rất nhỏ.
   Trình duyệt chỉ cho phát âm thanh sau lần chạm, bấm hoặc nhấn phím đầu tiên,
   nên nhạc bắt đầu ngay ở thao tác đó. Vòng lặp liền mạch bằng Web Audio,
   đổi bài êm khi đổi mục, tự lặng khi chuyển sang tab khác. */
export function createMusic({ volume = 0.12, crossfade = 3, sting, stingVolume = 0.5 }) {
  let ctx = null, master = null, unlocked = false, present = !document.hidden, cur = null, timer = 0, wanted = null;
  const buffers = new Map(), voices = new Set();

  function load(url) {
    if (!buffers.has(url)) buffers.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.arrayBuffer(); }).then(b => ctx.decodeAudioData(b)));
    return buffers.get(url);
  }
  function level() {
    if (!ctx) return;
    const target = present ? volume : 0, now = ctx.currentTime;
    master.gain.cancelScheduledValues(now); master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(target, now + (target ? 2 : .6));
    if (target) ctx.resume?.();
  }
  function voice(buf, t, fadeIn) {
    const src = ctx.createBufferSource(), g = ctx.createGain(), X = Math.min(crossfade, buf.duration / 3), end = t + buf.duration;
    src.buffer = buf; src.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + (fadeIn ?? X));
    g.gain.setValueAtTime(1, end - X); g.gain.linearRampToValueAtTime(0, end);
    src.start(t); src.stop(end + .05);
    const v = { src, g }; voices.add(v); src.onended = () => voices.delete(v);
    return end - X;
  }
  function fadeAll(fade) {
    const now = ctx.currentTime;
    for (const v of voices) { v.g.gain.cancelScheduledValues(now); v.g.gain.setValueAtTime(v.g.gain.value, now); v.g.gain.linearRampToValueAtTime(0, now + fade); try { v.src.stop(now + fade + .05); } catch {} }
    clearTimeout(timer);
  }
  async function play(url) {
    if (!unlocked || cur === url) return;
    let buf; try { buf = await load(url); } catch { return; }
    if (wanted !== url || cur === url) return;
    fadeAll(1.4); cur = url;
    let next = voice(buf, ctx.currentTime + .05, 1.8);
    const tick = () => { if (cur !== url) return; if (ctx.currentTime > next - 2) next = voice(buf, next); timer = setTimeout(tick, 500); };
    tick();
  }
  function unlock() {
    if (unlocked) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
      ctx.resume?.(); unlocked = true; level();
      if (wanted) play(wanted);
      if (sting) load(sting).catch(() => {});
      for (const e of EVENTS) removeEventListener(e, unlock, true);
    } catch {}
  }
  const EVENTS = ['pointerdown', 'keydown', 'touchend', 'click'];
  for (const e of EVENTS) addEventListener(e, unlock, true);
  document.addEventListener('visibilitychange', () => { present = !document.hidden; level(); });

  return {
    get playing() { return unlocked && !!cur; },
    track(url) { if (!url || wanted === url) return; wanted = url; play(url); },
    async sting() {
      if (!unlocked || !present || !sting) return;
      try { const b = await load(sting), s = ctx.createBufferSource(), g = ctx.createGain(); g.gain.value = stingVolume; s.buffer = b; s.connect(g); g.connect(master); s.start(); } catch {}
    }
  };
}
