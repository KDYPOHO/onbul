import * as THREE from "./js/three.module.min.js";

/* 첫 화면: 말소리처럼 출렁이는 금빛 점 물결. 마우스를 움직이면 물결이 기운다. */
export function voiceField(canvas, opts = {}) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene(); scene.background = new THREE.Color(opts.bg ?? 0x16120d);
  scene.fog = new THREE.Fog(opts.bg ?? 0x16120d, 8, 26);
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100); camera.position.set(0, 3.4, 11);
  const W = 160, D = 46, n = W * D;
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  for (let z = 0; z < D; z++) for (let x = 0; x < W; x++) { const i = (z * W + x) * 3; pos[i] = (x / (W - 1) - 0.5) * 22; pos[i + 2] = (z / (D - 1) - 0.5) * 10; }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.rotation.x = -0.12; scene.add(pts);
  const gold = new THREE.Color(0xd9a84e), red = new THREE.Color(0xc0402f), dim = new THREE.Color(0x3a2c1c), c = new THREE.Color();
  const mouse = { x: 0, y: 0 };
  addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });
  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(canvas); size();
  // 말하는 리듬: 음절 덩어리가 오른쪽에서 왼쪽으로 지나간다
  function envelope(x, t) {
    const s = x * 0.9 + t * 2.6;
    const syll = Math.max(0, Math.sin(s)) ** 2 * (0.6 + 0.4 * Math.sin(s * 0.37 + 1.3));
    const phrase = 0.35 + 0.65 * Math.max(0, Math.sin(x * 0.18 + t * 0.7));
    return syll * phrase;
  }
  let visible = true; new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  function draw(t) {
    for (let z = 0; z < D; z++) {
      const zf = z / (D - 1), depthFade = 1 - Math.abs(zf - 0.5) * 1.6;
      for (let x = 0; x < W; x++) {
        const i = (z * W + x) * 3, X = pos[i];
        const e = envelope(X, t);
        pos[i + 1] = Math.sin(X * 2.1 + t * 5 + zf * 3) * e * 1.4 * depthFade + Math.sin(X * 0.3 + zf * 4 + t * 0.6) * 0.18;
        c.copy(dim).lerp(gold, Math.min(1, e * 1.6 * depthFade + 0.12));
        if (opts.redTint) c.lerp(red, Math.max(0, 0.25 - zf * 0.3));
        col[i] = c.r; col[i + 1] = c.g; col[i + 2] = c.b;
      }
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true;
    camera.position.x += (mouse.x * 3 - camera.position.x) * 0.04;
    camera.position.y += (3.4 - mouse.y * 1.5 - camera.position.y) * 0.04;
    camera.lookAt(0, 0.2, 0); renderer.render(scene, camera);
  }
  if (reduce) { draw(2.0); return; }
  (function loop(now) { if (visible) draw(now / 1000); requestAnimationFrame(loop); })(performance.now());
}


/* 봉화 첫 화면: 산마루 위 봉수대에서 불씨가 오르고, 마우스 쪽으로 연기가 흐른다 */
export function fireScene(canvas) {
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 첫 화면: 산마루 위 봉수대에서 불씨가 오르고, 마우스 쪽으로 연기가 흐른다 */
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x101a2e);
scene.fog = new THREE.FogExp2(0x101a2e, 0.02);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
camera.position.set(0, 3.6, 19);

// 산 능선 세 겹 (뒤로 갈수록 옅게)
function ridge(z, h, color, seed) {
  const shape = new THREE.Shape(); shape.moveTo(-40, -6);
  for (let x = -40; x <= 40; x += 1.2) {
    const y = Math.sin(x * 0.18 + seed) * h * 0.5 + Math.sin(x * 0.47 + seed * 2) * h * 0.22 + Math.cos(x * 0.09 + seed) * h * 0.6;
    shape.lineTo(x, y);
  }
  shape.lineTo(40, -6); shape.lineTo(-40, -6);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({ color }));
  m.position.z = z; scene.add(m); return m;
}
ridge(-30, 6, 0x1b2a47, 1.3); ridge(-16, 4, 0x15213a, 4.1);
const near = ridge(-1, 1.2, 0x0c1424, 0.2); near.position.y = -1.6;
const hill = new THREE.Mesh(new THREE.SphereGeometry(6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0b111d, roughness: 1 }));
hill.scale.set(1.1, 0.2, 0.55); hill.position.set(2.4, -1.3, 1.5); scene.add(hill);

// 도시 불빛 (아래쪽 점)
const cityGeo = new THREE.BufferGeometry(); const cityPos = [];
for (let i = 0; i < 900; i++) cityPos.push((Math.random() - 0.5) * 70, -3.5 - Math.random() * 3, -10 - Math.random() * 25);
cityGeo.setAttribute("position", new THREE.Float32BufferAttribute(cityPos, 3));
scene.add(new THREE.Points(cityGeo, new THREE.PointsMaterial({ color: 0x8fb4ff, size: 0.06, transparent: true, opacity: 0.7 })));

// 봉수대: 돌 굴뚝
const stone = new THREE.MeshStandardMaterial({ color: 0x3b3d44, roughness: 1 });
const beacon = new THREE.Group();
const base = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.5, 1.6, 20), stone); base.position.y = 0.8; beacon.add(base);
const lip = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.3, 0.25, 20), stone); lip.position.y = 1.7; beacon.add(lip);
beacon.position.set(2.4, -0.25, 2); beacon.scale.setScalar(0.75); scene.add(beacon);
scene.add(new THREE.HemisphereLight(0x4b6a9c, 0x0a0f1a, 0.6));
const glow = new THREE.PointLight(0xff9a3c, 18, 9, 1.8); glow.position.set(2.4, 1.6, 2.6); scene.add(glow);

// 불씨 입자
function sprite() {
  const c = document.createElement("canvas"); c.width = c.height = 64; const g = c.getContext("2d");
  const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  r.addColorStop(0, "rgba(255,255,255,1)"); r.addColorStop(0.3, "rgba(255,255,255,.6)"); r.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c);
}
const tex = sprite();
function particles(n, size, blending, colorFn) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), life = new Float32Array(n), vel = new Float32Array(n * 3);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3)); geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size, map: tex, vertexColors: true, transparent: true, depthWrite: false, blending });
  const pts = new THREE.Points(geo, mat); scene.add(pts);
  return { n, pos, col, life, vel, geo, colorFn };
}
const embers = particles(900, 0.16, THREE.AdditiveBlending);
const smoke = particles(220, 2.6, THREE.NormalBlending);
const origin = new THREE.Vector3(2.4, 1.2, 2);
function respawn(p, i, isSmoke) {
  p.pos[i * 3] = origin.x + (Math.random() - 0.5) * 1.2; p.pos[i * 3 + 1] = origin.y + Math.random() * 0.3; p.pos[i * 3 + 2] = origin.z + (Math.random() - 0.5) * 1.2;
  p.vel[i * 3] = (Math.random() - 0.5) * 0.4; p.vel[i * 3 + 1] = isSmoke ? 0.9 + Math.random() * 0.5 : 1.6 + Math.random() * 2.6; p.vel[i * 3 + 2] = (Math.random() - 0.5) * 0.4;
  p.life[i] = isSmoke ? 0 : Math.random() * 0.3;
}

const mouse = { x: 0, y: 0 };
addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; });

function size() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  beacon.position.x = origin.x = hill.position.x = w / h < 1 ? 0.6 : (w / h > 1.4 ? 4.6 : 2.4); glow.position.x = origin.x;
}
new ResizeObserver(size).observe(canvas); size();

for (let i = 0; i < embers.n; i++) { respawn(embers, i, false); embers.life[i] = Math.random(); }
for (let i = 0; i < smoke.n; i++) { respawn(smoke, i, true); smoke.life[i] = Math.random(); }
let last = performance.now(), heroVisible = true;
new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(canvas);
function step(p, dt, isSmoke, t) {
  const wind = 0.12 + mouse.x * 1.0;
  for (let i = 0; i < p.n; i++) {
    p.life[i] += dt * (isSmoke ? 0.12 : 0.45);
    if (p.life[i] >= 1) respawn(p, i, isSmoke);
    const k = i * 3, L = p.life[i];
    p.pos[k] += (p.vel[k] + wind * L * (isSmoke ? 1.4 : 0.8)) * dt + Math.sin(t * 2 + i) * 0.004;
    p.pos[k + 1] += p.vel[k + 1] * dt * (isSmoke ? 1 : 1 - L * 0.5);
    p.pos[k + 2] += p.vel[k + 2] * dt;
    if (isSmoke) { const v = 0.2 * (1 - L) * Math.min(1, L * 6); p.col[k] = v * 0.62; p.col[k + 1] = v * 0.62; p.col[k + 2] = v * 0.7; }
    else { const v = 1 - L; p.col[k] = 1 * v; p.col[k + 1] = (0.45 + 0.4 * (1 - L)) * v * v; p.col[k + 2] = 0.12 * v * v * v; }
  }
  p.geo.attributes.position.needsUpdate = true; p.geo.attributes.color.needsUpdate = true;
}
for (let w = 0; w < 160; w++) { step(embers, 0.03, false, w * 0.03); step(smoke, 0.05, true, w * 0.05); }
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now; const t = now / 1000;
  if (heroVisible) {
    step(embers, dt, false, t); step(smoke, dt, true, t);
    glow.intensity = 16 + Math.sin(t * 9) * 2.5 + Math.sin(t * 23) * 1.5;
    // 스크롤하면 카메라가 불 쪽으로 다가가며 위로 올라간다
    const sc = Math.min(1, scrollY / Math.max(1, canvas.clientHeight));
    const tx = mouse.x * 2.2 + (origin.x - 0.6) * sc * 0.8, ty = 3.6 - mouse.y * 1.2 + sc * 4.5, tz = 19 - sc * 9;
    camera.position.x += (tx - camera.position.x) * 0.06;
    camera.position.y += (ty - camera.position.y) * 0.06;
    camera.position.z += (tz - camera.position.z) * 0.06;
    camera.lookAt(0.6 + (origin.x - 0.6) * sc, 2.2 + sc * 3.5, 0);
    renderer.render(scene, camera);
  }
  if (!reduce) requestAnimationFrame(frame);
}
if (reduce) { for (let s = 0; s < 120; s++) { step(embers, 0.03, false, s); step(smoke, 0.05, true, s); } camera.lookAt(0.6, 2.2, 0); renderer.render(scene, camera); }
else requestAnimationFrame(frame);

}
