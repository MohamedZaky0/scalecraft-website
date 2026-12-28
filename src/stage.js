/* The ScaleCraft stage: 228 planks that build the logo, then rebuild themselves for each scene.
   0 the mark · 1 a website · 2 a gate that turns disorder into rows · 3 a rising chart that ends in the arrow.
   Bundle with: npm run stage */
import {
  AmbientLight, BoxGeometry, Color, DirectionalLight, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshLambertMaterial,
  PCFShadowMap, PerspectiveCamera, PlaneGeometry, Quaternion, Scene, ShadowMaterial, Vector3, WebGLRenderer,
} from 'three';

const N = 228;
const NAVY = '#20203A', BLUE = '#0066FF', WHITE = '#FFFFFF', ICE = '#C9DBFF', STEEL = '#7C86B8';
const BG = ['#E8F0FF', '#FFFFFF', '#1A1A2E', '#0066FF'].map((c) => new Color(c).convertLinearToSRGB());

/* halfway colours, so a change of scene passes through blue and never through grey */
const VIA = ['#F4F8FF', '#4D8DFF', '#0A3C9E'].map((c) => new Color(c).convertLinearToSRGB());

const story = document.querySelector('.story');
const stage = story.querySelector('.stage');
const canvas = story.querySelector('canvas');
const nav = document.querySelector('.nav');
const scenes = [...story.querySelectorAll('.scene')];

/* seeded random, so the page looks the same on every visit */
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (v) => v * v * (3 - 2 * v);
const lerp = (a, b, t) => a + (b - a) * t;

const LAYER = 0.64, GAP = 0.07;
const box = (x, y, z, sx, sy, sz, c, rot) => ({ p: new Vector3(x, y, z), s: new Vector3(sx, sy, sz), c: new Color(c), q: new Quaternion().setFromEuler(rot || new Euler()) });

/* a stack of layers, n planks per layer, each layer turned across the last */
function stack(list, x, layers, w, d, color, n) {
  for (let l = 0; l < layers; l++) {
    const y = (l + 0.5) * LAYER;
    for (let k = 0; k < n; k++) {
      const o = (k - (n - 1) / 2) / n;
      list.push(l % 2
        ? box(x + o * w, y, 0, w / n - GAP, LAYER - GAP, d, color)
        : box(x, y, o * d, w, LAYER - GAP, d / n - GAP, color));
    }
  }
}
function head(list, x, base, layers, w, d, color, n) {
  for (let l = 0; l < layers; l++) {
    const ww = w * (1 - l / layers);
    for (let k = 0; k < n; k++) list.push(box(x, (base + l + 0.5) * LAYER, ((k - (n - 1) / 2) / n) * d, ww, LAYER - GAP, d / n - GAP, color));
  }
}

function shapeMark() {
  const a = [];
  stack(a, -9.75, 9, 3.9, 3.9, NAVY, 3);
  stack(a, -3.8, 14, 3.9, 3.9, NAVY, 3);
  stack(a, 2.1, 20, 3.9, 3.9, NAVY, 3);
  stack(a, 8.1, 25, 3.9, 3.9, BLUE, 3);
  head(a, 8.1, 25, 8, 7.6, 3.9, BLUE, 3);
  return a;
}

function shapeSite() {
  const a = [], W = 30, H = 19;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) a.push(box((c - 4.5) * 3, (r + 0.5) * (H / 7), 0, 3 - GAP, H / 7 - GAP, 0.6, '#EEF3FF'));
  for (let c = 0; c < 10; c++) a.push(box((c - 4.5) * 3, H - 0.8, 0.7, 3 - GAP, 1.6, 0.8, NAVY));
  for (let k = 0; k < 3; k++) a.push(box(-W / 2 + 1.1 + k * 1, H - 0.8, 1.2, 0.5, 0.5, 0.4, k ? WHITE : BLUE));
  /* headline, text lines, button */
  [[4, 14.7, 1.3], [3, 12.9, 1.3]].forEach(([n, y, h]) => { for (let k = 0; k < n; k++) a.push(box(-12.4 + k * 2.6, y, 0.8, 2.6 - GAP, h, 1, NAVY)); });
  [[5, 11.1], [4, 10.2]].forEach(([n, y]) => { for (let k = 0; k < n; k++) a.push(box(-12.7 + k * 2, y, 0.6, 2 - GAP, 0.4, 0.5, STEEL)); });
  a.push(box(-12.2, 8.3, 0.9, 3, 1.5, 1.2, BLUE), box(-9.2, 8.3, 0.9, 3, 1.5, 1.2, BLUE));
  /* picture: a small rising chart */
  for (let c = 0; c < 5; c++) for (let r = 0; r < 5; r++) {
    const on = r <= c;
    a.push(box(2.6 + c * 2.4, 8 + r * 1.9, on ? 0.9 : 0.5, 2.4 - GAP, 1.9 - GAP, on ? 1.3 : 0.5, c === 4 && on ? BLUE : on ? NAVY : ICE));
  }
  /* three cards */
  for (let k = 0; k < 3; k++) for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) a.push(box(-12.3 + k * 9.6 + c * 2.55, 1.6 + r * 1.55, 0.8, 2.55 - GAP, 1.55 - GAP, 0.9, r === 2 ? BLUE : ICE));
  /* spare planks double the back of the panel */
  for (let k = 0; a.length < N; k++) a.push(box((k % 10 - 4.5) * 3, (Math.floor((k % 70) / 10) + 0.5) * (H / 7), -0.6 - 0.55 * Math.floor(k / 70), 3 - GAP, H / 7 - GAP, 0.5, '#DCE7FF'));
  return a;
}

/* the gate itself is still; everything else flows and is placed every frame */
const GATE = 36, FLOW = N - GATE, LANES = 6;
function shapeGate() {
  const a = [];
  for (let l = 0; l < 14; l++) a.push(box(0, (l + 0.5) * 0.8, -4.2, 2.2, 0.8 - GAP, 1.8, BLUE), box(0, (l + 0.5) * 0.8, 4.2, 2.2, 0.8 - GAP, 1.8, BLUE));
  for (let k = 0; k < 8; k++) a.push(box(0, 11.7, (k - 3.5) * 1.28, 2.2, 0.95, 1.28 - GAP, BLUE));
  for (let i = 0; i < FLOW; i++) {
    const b = box(0, 0, 0, 1.7, 0.75, 1.7, WHITE);
    b.flow = { col: Math.floor(i / LANES) / (FLOW / LANES), lane: i % LANES, y: rnd() * 11, z: (rnd() - 0.5) * 9, dx: (rnd() - 0.5) * 3, e: new Euler(rnd() * 5, rnd() * 5, rnd() * 5), sp: 0.4 + rnd() };
    a.push(b);
  }
  return a;
}

function shapeChart() {
  const a = [];
  [3, 4, 6, 8, 10, 13, 16, 20].forEach((l, i) => stack(a, -13.5 + i * 3.2, l, 2.5, 2.5, WHITE, 2));
  stack(a, 12.4, 26, 2.7, 2.7, NAVY, 2);
  head(a, 12.4, 26, 8, 6, 2.7, NAVY, 2);
  return a;
}

const SHAPES = [shapeMark(), shapeSite(), shapeGate(), shapeChart()];

const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = PCFShadowMap;
const scene = new Scene();
const camera = new PerspectiveCamera(28, 1, 1, 250);
const group = new Group();
scene.add(group);

const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshLambertMaterial(), N);
mesh.castShadow = mesh.receiveShadow = true;
mesh.frustumCulled = false;
group.add(mesh);
const floor = new Mesh(new PlaneGeometry(220, 160), new ShadowMaterial({ opacity: 0.16, color: '#0A1A4A' }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
group.add(floor);

scene.add(new AmbientLight('#DDE6FF', 1.75));
const sun = new DirectionalLight('#FFFFFF', 2.5);
sun.position.set(-26, 44, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -35, near: 1, far: 140 });
sun.shadow.normalBias = 0.06;
sun.shadow.radius = 5;
scene.add(sun);

/* where the piece sits on screen, per scene: x and floor height as fractions of the view, width of the piece as a fraction */
const WIDE = [
  { x: 0.235, y: -0.33, w: 0.36, u: 26, yaw: -0.5 }, { x: 0.215, y: -0.27, w: 0.47, u: 32, yaw: -0.38 },
  { x: 0, y: -0.36, w: 1.1, u: 64, yaw: -0.42 }, { x: 0.215, y: -0.35, w: 0.46, u: 32, yaw: -0.42 },
];
const TALL = [
  { x: 0.02, y: -0.43, w: 0.76, u: 26, yaw: -0.5 }, { x: 0, y: -0.41, w: 0.88, u: 33, yaw: -0.3 },
  { x: 0, y: -0.38, w: 1.8, u: 64, yaw: -0.5 }, { x: 0, y: -0.42, w: 0.86, u: 32, yaw: -0.4 },
];
let vw = 1, vh = 1, poses = WIDE;

function resize() {
  const w = stage.clientWidth, h = stage.clientHeight;
  renderer.setPixelRatio(Math.min(devicePixelRatio, w < 800 ? 2 : 1.75));
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.position.set(0, 15, 76);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
  vh = 2 * camera.position.length() * Math.tan((14 * Math.PI) / 180);
  vw = vh * camera.aspect;
  poses = w / h < 0.95 ? TALL : WIDE;
}
/* no piece may be taller than its share of the screen */
const fit = (p, i) => Math.min((p.w * vw) / p.u, ((poses === TALL ? 0.4 : 0.66) * vh) / [21, 19, poses === TALL ? 13 : 23, 22][i]);

const rand = Array.from({ length: N }, () => ({ d: rnd(), x: rnd() - 0.5, y: rnd(), z: rnd() - 0.5, r: rnd() * 6 }));
const m = new Matrix4(), P = new Vector3(), Q = new Quaternion(), S = new Vector3(), C = new Color(), T = new Quaternion(), E = new Euler();
const flowed = { p: new Vector3(), q: new Quaternion(), s: new Vector3(), c: new Color() };
const cWhite = new Color(WHITE), cSteel = new Color(STEEL), flat = new Quaternion();

function flowAt(b, time) {
  const f = b.flow, u = (f.col + time * 0.022) % 1;
  const x = lerp(-31, 31, u);
  const order = smooth(clamp((x + 9) / 8.5)); /* 0 = loose, 1 = in line */
  const ly = 0.45 + (f.lane % 3) * 0.86, lz = f.lane < 3 ? -1 : 1;
  flowed.p.set(x + f.dx * (1 - order), lerp(f.y + Math.sin(time * f.sp + f.dx) * 0.5 + 0.8, ly, order), lerp(f.z, lz, order));
  E.set(f.e.x + time * 0.25 * f.sp, f.e.y, f.e.z + time * 0.18 * f.sp);
  flowed.q.setFromEuler(E).slerp(flat, order);
  flowed.s.copy(b.s).multiplyScalar(clamp(Math.min(u, 1 - u) * 14));
  flowed.c.copy(cSteel).lerp(cWhite, order);
  return flowed;
}

let ptx = 0, pty = 0, px = 0, py = 0;
if (matchMedia('(hover: hover)').matches) addEventListener('pointermove', (e) => { ptx = e.clientX / innerWidth - 0.5; pty = e.clientY / innerHeight - 0.5; }, { passive: true });

let shown = -1, prog = null, start = 0, running = false;
const target = () => clamp(-story.getBoundingClientRect().top / (story.offsetHeight - innerHeight)) * 3;

function frame(now) {
  if (!running) return;
  requestAnimationFrame(frame);
  if (!start) start = now;
  const time = now / 1000, intro = clamp((now - start) / 1900);
  const tp = target();
  prog = prog === null ? tp : prog + (tp - prog) * 0.14;
  if (Math.abs(tp - prog) < 0.0004) prog = tp;
  px += (ptx - px) * 0.06; py += (pty - py) * 0.06;

  const i = Math.min(2, Math.floor(prog)), f = prog - i, j = i + 1;
  const t = clamp((f - 0.2) / 0.6), e = smooth(t);

  const a = poses[i], b = poses[j];
  const k = lerp(fit(a, i), fit(b, j), e);
  group.position.set(lerp(a.x, b.x, e) * vw, lerp(a.y, b.y, e) * vh, 0);
  group.scale.setScalar(k);
  group.rotation.set(py * 0.08, lerp(a.yaw, b.yaw, e) + px * 0.32, 0);

  for (let n = 0; n < N; n++) {
    const r = rand[n];
    let A = SHAPES[i][n], B = SHAPES[j][n];
    const local = smooth(clamp((t - r.d * 0.42) / 0.58));
    if (A.flow) { if (local < 1) A = flowAt(A, time); } else if (B.flow && local > 0) B = flowAt(B, time);
    P.copy(A.p).lerp(B.p, local); Q.copy(A.q).slerp(B.q, local); S.copy(A.s).lerp(B.s, local); C.copy(A.c).lerp(B.c, local);
    const lift = Math.sin(Math.PI * local);
    if (lift > 0.001) {
      P.x += r.x * 9 * lift; P.y += (r.y * 7 + 1) * lift; P.z += r.z * 9 * lift;
      T.setFromEuler(E.set(r.r * lift * 0.5, r.x * lift * 3, r.z * lift * 3)); Q.multiply(T);
    }
    if (intro < 1) { /* planks drop in from the bottom layer up */
      const q = clamp((intro - (SHAPES[0][n].p.y / 21) * 0.5 - r.d * 0.12) / 0.38), o = 1 - Math.pow(1 - q, 4);
      P.y += (1 - o) * 16; P.x += (1 - o) * r.x * 8; S.multiplyScalar(clamp(q * 5));
      T.setFromEuler(E.set((1 - o) * r.x * 2, (1 - o) * r.z * 3, 0)); Q.multiply(T);
    }
    mesh.setMatrixAt(n, m.compose(P, Q, S));
    mesh.setColorAt(n, C);
  }
  mesh.instanceMatrix.needsUpdate = true;
  mesh.instanceColor.needsUpdate = true;
  renderer.render(scene, camera);
  paint(i, f);
}

/* background colour, copy and nav tone follow the same progress value */
function paint(i, f) {
  const g = smooth(clamp((f - 0.36) / 0.28)), A = BG[i], B = BG[i + 1];
  if (g < 0.5) C.copy(A).lerp(VIA[i], g * 2); else C.copy(VIA[i]).lerp(B, g * 2 - 1);
  stage.style.backgroundColor = `rgb(${C.r * 255 | 0} ${C.g * 255 | 0} ${C.b * 255 | 0})`;
  const p = i + f, now = Math.round(p);
  scenes.forEach((s, n) => {
    const o = 1 - clamp((Math.abs(p - n) - 0.27) / 0.13);
    s.style.opacity = o;
    s.style.transform = `translateY(${(n - p) * 60 * (1 - o)}px)`;
    s.style.visibility = o < 0.01 ? 'hidden' : 'visible';
  });
  if (now !== shown) { shown = now; stage.dataset.now = now; nav.dataset.stage = now > 1 ? 'dark' : 'light'; }
}

resize();
new ResizeObserver(resize).observe(stage);
new IntersectionObserver(([en]) => {
  if (en.isIntersecting && !running) { running = true; requestAnimationFrame(frame); } else if (!en.isIntersecting) running = false;
}).observe(story);
document.documentElement.classList.add('stage-ready');
