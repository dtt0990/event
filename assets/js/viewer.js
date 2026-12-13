/* Mô hình bao lì xì 3D. Được tải riêng khi người xem mở mục Bao lì xì,
   nên nếu phần 3D gặp lỗi thì các mục khác vẫn hoạt động. */
import * as THREE from 'three';
import { OrbitControls } from './vendor/OrbitControls.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const PI = Math.PI, T = 0.014;

export function createViewer(host, { reduce = false, card, onOpen = () => {}, onSting = () => {}, hero = false }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1.75 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  host.prepend(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(renderer), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 100);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false; controls.enableZoom = false; controls.rotateSpeed = .8;
  renderer.domElement.style.touchAction = 'pan-y';

  scene.add(new THREE.AmbientLight(0xffffff, .55));
  const key = new THREE.DirectionalLight(0xffffff, 1.15); key.position.set(2.5, 3, 4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffffff, .35); fill.position.set(-1.5, -1.2, 3); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, .5); rim.position.set(-3, 1.5, -3); scene.add(rim);
  const glint = new THREE.PointLight(0xfff2cc, 6, 6, 1.6); scene.add(glint);
  const aniso = renderer.capabilities.getMaxAnisotropy();
  const root = new THREE.Group(), env = new THREE.Group(); root.add(env); scene.add(root);

  const sc = document.createElement('canvas'); sc.width = sc.height = 256;
  { const g = sc.getContext('2d'), r = g.createRadialGradient(128, 128, 4, 128, 128, 128); r.addColorStop(0, 'rgba(60,10,10,.42)'); r.addColorStop(1, 'rgba(60,10,10,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }
  const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false }));
  shadow.rotation.x = -PI / 2; scene.add(shadow);

  /* Vân giấy mịn để bề mặt bao trông như giấy mỹ thuật thật */
  const gc = document.createElement('canvas'); gc.width = gc.height = 256;
  { const g = gc.getContext('2d'), im = g.createImageData(256, 256); for (let i = 0; i < im.data.length; i += 4) { const v = 118 + Math.random() * 20 + (Math.random() < .04 ? 30 : 0); im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; } g.putImageData(im, 0, 0); }
  const grain = new THREE.CanvasTexture(gc); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(3, 6);
  const std = o => new THREE.MeshPhysicalMaterial(Object.assign({ roughness: 1, metalness: 1, bumpMap: grain, bumpScale: .55, clearcoat: .06, clearcoatRoughness: .7, sheen: 0, envMapIntensity: .55 }, o));
  const frontMat = std({}), backMat = std({}), flapOut = std({ side: THREE.BackSide }), flapIn = std({ metalness: 0, roughness: .9, clearcoat: 0 });
  const edgeMat = new THREE.MeshStandardMaterial({ color: '#a3161c', roughness: .85, metalness: 0 });
  const body = new THREE.Mesh(new THREE.BufferGeometry(), [edgeMat, edgeMat, edgeMat, edgeMat, frontMat, backMat]); env.add(body);
  const pivot = new THREE.Group(); env.add(pivot);
  const flapO = new THREE.Mesh(new THREE.BufferGeometry(), flapOut), flapI = new THREE.Mesh(new THREE.BufferGeometry(), flapIn); pivot.add(flapO, flapI);
  const cardG = new THREE.Group(); env.add(cardG);
  const cardFront = std({ metalness: 0, roughness: .9, envMapIntensity: .45 }), cardBack = std({ metalness: 0, roughness: .7, side: THREE.BackSide });
  const cardGeo = new THREE.PlaneGeometry(1, 1); cardG.add(new THREE.Mesh(cardGeo, cardFront), new THREE.Mesh(cardGeo, cardBack));

  const st = { flap: 0, card: 0, spin: 0, auto: !reduce, petals: !reduce && !hero, tx: 0, ty: 0, tiltX: 0, tiltY: 0, open: false, busy: false, pauseUntil: 0, zoom: 1, active: true };
  let cur = null;

  function flapY(u, F, asp) {
    const tt = Math.abs(u - .5) / .5;
    let y = F.shape === 'tri' ? F.s + F.d * (1 - tt) : F.s + F.d * Math.sqrt(Math.max(0, 1 - tt * tt));
    y = Math.max(0, y);
    if (F.knob) { const dx = Math.abs(u - .5), [cy, r] = F.knob; if (dx < r) y = Math.max(y, cy + Math.sqrt(r * r - dx * dx) / asp); }
    return y;
  }
  function buildFlap(D) {
    const H = D.aspect, F = D.flap, sh = new THREE.Shape(); sh.moveTo(-.5, 0);
    for (let i = 0; i <= 96; i++) { const u = i / 96; sh.lineTo(u - .5, -(flapY(u, F, H) + F.m) * H); }
    sh.lineTo(.5, 0); sh.lineTo(-.5, 0);
    const go = new THREE.ShapeGeometry(sh), gi = go.clone(), p = go.attributes.position;
    const uo = new Float32Array(p.count * 2), ui = new Float32Array(p.count * 2);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); uo[i * 2] = .5 - x; uo[i * 2 + 1] = 1 + y / H; ui[i * 2] = .5 - x; ui[i * 2 + 1] = 1 + y / (H * .3); }
    go.setAttribute('uv', new THREE.BufferAttribute(uo, 2)); gi.setAttribute('uv', new THREE.BufferAttribute(ui, 2));
    flapO.geometry.dispose(); flapI.geometry.dispose(); flapO.geometry = go; flapI.geometry = gi;
    flapO.position.z = flapI.position.z = -.0018; pivot.position.set(0, H / 2, -T / 2);
  }

  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
  const toCanvas = img => { const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0); return c; };
  function goldMap(c, mode) {
    const o = document.createElement('canvas'); o.width = c.width; o.height = c.height;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height), q = d.data;
    for (let i = 0; i < q.length; i += 4) {
      const r = q[i], g = q[i + 1], b = q[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const gold = (r > 150 && g > 105 && b < 140 && r - b > 70) || (mode === 'bright' && mx > 120 && mx - mn > 80);
      q[i] = 0; q[i + 1] = gold ? 77 : 224; q[i + 2] = gold ? 242 : 0;
    }
    o.getContext('2d').putImageData(d, 0, 0);
    const o2 = document.createElement('canvas'); o2.width = c.width; o2.height = c.height;
    const x2 = o2.getContext('2d'); x2.filter = 'blur(1px)'; x2.drawImage(o, 0, 0); return o2;
  }
  const tex = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.anisotropy = aniso; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  async function prepare(D) {
    if (D._tex) return;
    const [fi, bi] = await Promise.all([loadImg(D.front), loadImg(D.back)]);
    const F = toCanvas(fi), B = toCanvas(bi), W = B.width, H = B.height;
    D.aspect = F.height / F.width;
    const [px, py, pw, ph] = D.patch || [.1, .5, .4, .15];
    const Pc = document.createElement('canvas'); Pc.width = Math.max(8, pw * W | 0); Pc.height = Math.max(8, ph * H | 0);
    Pc.getContext('2d').drawImage(B, px * W, py * H, Pc.width, Pc.height, 0, 0, Pc.width, Pc.height);
    const pd = Pc.getContext('2d').getImageData(0, 0, Pc.width, Pc.height).data; let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < pd.length; i += 16) { r += pd[i]; g += pd[i + 1]; b += pd[i + 2]; n++; }
    D._edge = `rgb(${r / n | 0},${g / n | 0},${b / n | 0})`;
    const O = document.createElement('canvas'); O.width = W; O.height = H; const o = O.getContext('2d'); o.drawImage(B, 0, 0);
    o.save(); o.beginPath(); o.moveTo(0, 0);
    for (let i = 0; i <= 128; i++) { const u = i / 128; o.lineTo(u * W, (flapY(u, D.flap, D.aspect) + D.flap.m + .0016) * H); }
    o.lineTo(W, 0); o.closePath(); o.clip(); o.fillStyle = o.createPattern(Pc, 'repeat'); o.fillRect(0, 0, W, H); o.restore();
    const sg = o.createLinearGradient(0, 0, 0, H * .05); sg.addColorStop(0, 'rgba(0,0,0,.45)'); sg.addColorStop(1, 'rgba(0,0,0,0)'); o.fillStyle = sg; o.fillRect(0, 0, W, H * .05);
    const I = document.createElement('canvas'); I.width = W; I.height = H * .3 | 0; const ic = I.getContext('2d');
    ic.fillStyle = ic.createPattern(Pc, 'repeat'); ic.fillRect(0, 0, I.width, I.height); ic.fillStyle = 'rgba(0,0,0,.18)'; ic.fillRect(0, 0, I.width, I.height);
    D._tex = { front: tex(F, 1), back: tex(B, 1), open: tex(O, 1), inner: tex(I, 1), fmr: tex(goldMap(F, D.foil)), bmr: tex(goldMap(B, D.foil)) };
  }

  /* Thiệp trong bao */
  const cc = document.createElement('canvas'), cb = document.createElement('canvas');
  const cardTexF = new THREE.CanvasTexture(cc), cardTexB = new THREE.CanvasTexture(cb);
  cardTexF.colorSpace = cardTexB.colorSpace = THREE.SRGBColorSpace; cardFront.map = cardTexF; cardBack.map = cardTexB;
  let wish = '';
  function wrap(g, text, maxW) { const words = text.split(' '), lines = []; let line = ''; for (const w of words) { const tt = line ? line + ' ' + w : w; if (g.measureText(tt).width > maxW && line) { lines.push(line); line = w; } else line = tt; } if (line) lines.push(line); return lines; }
  function drawCard() {
    if (!cur) return;
    const w = 720, h = Math.round(w * cur.aspect * .8 / .84), C = card();
    if (cc.width !== w || cc.height !== h) { cardTexF.dispose(); cardTexB.dispose(); }
    cc.width = cb.width = w; cc.height = cb.height = h;
    let g = cc.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, '#fbecd0'); bg.addColorStop(1, '#efd3a2'); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b8882f'; g.lineWidth = 6; g.strokeRect(28, 28, w - 56, h - 56); g.lineWidth = 2; g.strokeRect(44, 44, w - 88, h - 88);
    g.textAlign = 'center'; const F = '"Be Vietnam Pro",system-ui,sans-serif';
    g.font = `700 ${C.big ? 34 : 40}px ${F}`; g.fillStyle = C.big ? '#a3771f' : '#b3121b'; g.fillText(C.top, w / 2, h * (C.big ? .14 : .22));
    if (C.big) { g.font = `800 96px ${F}`; g.fillStyle = '#b3121b'; g.fillText(C.big, w / 2, h * .25); }
    g.strokeStyle = '#b8882f'; g.lineWidth = 2; g.beginPath(); g.moveTo(w * .3, h * .3); g.lineTo(w * .7, h * .3); g.stroke();
    g.fillStyle = '#b8882f'; g.beginPath(); g.arc(w / 2, h * .3, 7, 0, 7); g.fill();
    const text = wish || C.wish; let size = 58, lines;
    do { g.font = `600 ${size}px ${F}`; lines = wrap(g, text, w - 170); size -= 2; } while ((lines.length * size * 1.35 > h * .38) && size > 28);
    const lh = (size + 2) * 1.35, y0 = h * .52 - (lines.length - 1) * lh / 2; g.fillStyle = '#3a1012';
    lines.forEach((ln, i) => g.fillText(ln, w / 2, y0 + i * lh));
    g.font = `500 32px ${F}`; g.fillStyle = '#7d5a4c'; g.fillText(C.year, w / 2, h * .8);
    g.font = `800 38px ${F}`; g.fillStyle = '#b3121b'; g.fillText('THTTEX', w / 2, h * .87);
    g.font = `500 22px ${F}`; g.fillStyle = '#a3771f'; g.fillText('Be Ready Be Green', w / 2, h * .91);
    g = cb.getContext('2d'); g.fillStyle = '#a8141b'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(214,170,80,.55)'; g.lineWidth = 2;
    for (let y = 0; y < h + 60; y += 60) for (let x = (y / 60 % 2) * 45; x < w + 90; x += 90) { g.beginPath(); g.arc(x, y, 40, PI, 0); g.stroke(); g.beginPath(); g.arc(x, y, 25, PI, 0); g.stroke(); }
    cardTexF.needsUpdate = cardTexB.needsUpdate = true;
  }

  function apply(D) {
    cur = D; const H = D.aspect, X = D._tex;
    body.geometry.dispose(); body.geometry = new THREE.BoxGeometry(1, H, T);
    Object.assign(frontMat, { map: X.front, roughnessMap: X.fmr, metalnessMap: X.fmr });
    Object.assign(backMat, { map: X.open, roughnessMap: X.bmr, metalnessMap: X.bmr });
    Object.assign(flapOut, { map: X.back, roughnessMap: X.bmr, metalnessMap: X.bmr });
    flapIn.map = X.inner; edgeMat.color.set(D._edge);
    for (const m of [frontMat, backMat, flapOut, flapIn]) m.needsUpdate = true;
    buildFlap(D); cardG.scale.set(.84, H * .8, 1); drawCard();
    shadow.position.y = -H / 2 - .32; homeCam(false); pose();
  }
  function baseDist() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1; renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (w > 980 && !hero) camera.setViewOffset(w, h, Math.min(150, w * .07), -h * .02, w, h); else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    const H = cur ? cur.aspect : 2.1, need = Math.max(H * (hero ? .92 : .9), ((hero ? 1.5 : 1.6) / camera.aspect) / 2);
    return need / Math.tan(camera.fov * PI / 360);
  }
  const targetDist = () => baseDist() * (st.open ? 1.35 : 1) * st.zoom;
  function homeCam(animate) {
    const to = new THREE.Vector3(.35, .2, 1).normalize().multiplyScalar(targetDist());
    if (!animate) { camera.position.copy(to); return; }
    const from = camera.position.clone(); return anim(700, k => camera.position.lerpVectors(from, to, k));
  }
  function dolly() { const d = targetDist(), from = camera.position.clone().sub(controls.target), L = from.length(); return anim(900, k => camera.position.copy(controls.target).add(from.clone().setLength(L + (d - L) * k))); }
  function pose() { const H = cur.aspect; pivot.rotation.x = st.flap * PI * .93; cardG.position.set(0, -H * .07 + st.card * H * .66, 0); }

  const runs = [];
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const anim = (ms, fn) => new Promise(r => runs.push({ t0: performance.now(), ms: reduce ? 1 : ms, fn, r }));
  const tw = (k, to, ms) => { const from = st[k]; return anim(ms, e => { st[k] = from + (to - from) * e; }); };
  const near = (c, x) => x + Math.round((c - x) / (2 * PI)) * 2 * PI;

  async function toggleOpen() {
    if (st.busy || !cur) return; st.busy = true; st.pauseUntil = Infinity;
    if (!st.open) {
      await tw('spin', near(st.spin, PI + .35), 850); await tw('flap', 1, 800);
      st.open = true; onSting(); await Promise.all([tw('card', 1, 1100), dolly()]); await tw('spin', near(st.spin, -.3), 1000); onOpen(true, wish);
    } else {
      await tw('spin', near(st.spin, PI + .35), 850); st.open = false;
      await Promise.all([tw('card', 0, 900), dolly()]); await tw('flap', 0, 700); await tw('spin', near(st.spin, 0), 800);
    }
    if (!st.open) onOpen(false); st.busy = false; st.pauseUntil = performance.now() + 1500;
  }
  async function view(v) {
    if (st.busy) return; st.busy = true; st.pauseUntil = Infinity;
    homeCam(true); await tw('spin', near(st.spin, { front: 0, back: PI, tilt: .75 }[v]), 800);
    st.busy = false; st.pauseUntil = performance.now() + 4000;
  }
  let tok = 0;
  async function show(D) {
    const my = ++tok;
    while (st.busy) await new Promise(r => setTimeout(r, 50));
    st.busy = true;
    try {
      const p = prepare(D);
      if (cur) await anim(260, k => env.scale.setScalar(1 - k * .9));
      await p; if (my !== tok) { st.busy = false; return false; }
      st.flap = st.card = 0; st.open = false; onOpen(false); apply(D);
      await anim(380, k => env.scale.setScalar(.1 + ease(k) * .9));
    } finally { st.busy = false; }
    return true;
  }

  const ray = new THREE.Raycaster(), pt = new THREE.Vector2(); let down = null;
  renderer.domElement.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; st.pauseUntil = Infinity; });
  renderer.domElement.addEventListener('pointerup', e => {
    st.pauseUntil = performance.now() + 3000;
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const r = renderer.domElement.getBoundingClientRect(); pt.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    ray.setFromCamera(pt, camera); if (ray.intersectObject(env, true).length) toggleOpen();
  });
  host.addEventListener('pointermove', e => { if (e.buttons) return; const r = host.getBoundingClientRect(); st.tx = ((e.clientY - r.top) / r.height - .5) * .22; st.ty = ((e.clientX - r.left) / r.width - .5) * .3; });
  host.addEventListener('pointerleave', () => { st.tx = st.ty = 0; });
  renderer.domElement.addEventListener('pointercancel', () => { st.pauseUntil = performance.now() + 2000; });

  /* Hoa mai rơi */
  const fs = new THREE.Shape();
  for (let i = 0; i <= 80; i++) { const a = i / 80 * 2 * PI, r = .55 + .45 * Math.abs(Math.cos(2.5 * a)); i ? fs.lineTo(Math.cos(a) * r, Math.sin(a) * r) : fs.moveTo(r, 0); }
  const NP = innerWidth < 700 ? 30 : 60, petals = new THREE.InstancedMesh(new THREE.ShapeGeometry(fs), new THREE.MeshStandardMaterial({ color: '#f5c542', emissive: '#7a4b00', emissiveIntensity: .25, roughness: .45, metalness: .3, side: THREE.DoubleSide }), NP);
  const Pp = [...Array(NP)].map(() => ({ x: (Math.random() - .5) * 6, y: Math.random() * 6 - 2.5, z: -2.2 + Math.random() * 3.2, v: .18 + Math.random() * .25, ph: Math.random() * 9, s: .035 + Math.random() * .035, r: Math.random() * 9 }));
  scene.add(petals); const dm = new THREE.Object3D();

  let visible = true, last = performance.now();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(host);
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (let i = runs.length - 1; i >= 0; i--) { const r = runs[i], k = Math.min(1, (now - r.t0) / r.ms); r.fn(ease(k)); if (k >= 1) { runs.splice(i, 1); r.r(); } }
    if (!visible || !st.active || document.hidden) return;
    if (st.auto && !st.busy && now > st.pauseUntil) st.spin += dt * .45;
    if (cur) {
      env.rotation.y = st.spin; pose(); controls.target.y = cur.aspect * (-.05 + .2 * st.card);
      const b = reduce ? 0 : Math.sin(now / 900) * .04; root.position.y = b; st.tiltX += (st.tx - st.tiltX) * .06; st.tiltY += (st.ty - st.tiltY) * .06; root.rotation.x = st.tiltX; root.rotation.y = st.tiltY; root.rotation.z = reduce ? 0 : Math.sin(now / 1400) * .025;
      const k = 1 - b * 1.5; shadow.scale.set(1.9 * k, .9 * k, 1); shadow.material.opacity = .9 - b * 4;
    }
    const ga = now / 2200; glint.position.set(Math.sin(ga) * 2.2, .8 + Math.sin(ga * .7) * .8, 1.6 + Math.cos(ga) * .6);
    petals.visible = st.petals;
    if (st.petals) {
      for (let i = 0; i < NP; i++) {
        const p = Pp[i]; p.y -= p.v * dt; if (p.y < -2.6) { p.y = 3.2; p.x = (Math.random() - .5) * 6; }
        dm.position.set(p.x + Math.sin(now / 1400 + p.ph) * .35, p.y, p.z); dm.rotation.set(now / 1300 + p.ph, now / 1700 + p.r, p.ph); dm.scale.setScalar(p.s); dm.updateMatrix(); petals.setMatrixAt(i, dm.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;
    }
    controls.update(); renderer.render(scene, camera);
  }
  new ResizeObserver(() => { if (cur && host.clientWidth) { baseDist(); camera.position.sub(controls.target).setLength(targetDist()).add(controls.target); } }).observe(host);
  requestAnimationFrame(frame);

  return {
    show, toggleOpen, view, drawCard, setWish(t) { wish = t; drawCard(); }, get current() { return cur; },
    get open() { return st.open; }, get busy() { return st.busy; },
    get auto() { return st.auto; }, set auto(v) { st.auto = v; st.pauseUntil = 0; },
    get petals() { return st.petals; }, set petals(v) { st.petals = v; },
    set active(v) { st.active = v; if (v && cur) { baseDist(); } },
    zoomBy(f) { st.zoom = Math.min(1.8, Math.max(.55, st.zoom * f)); if (!st.busy) dolly(); },
    prefetch(D) { prepare(D).catch(() => {}); }
  };
}
