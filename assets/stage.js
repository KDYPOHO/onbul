// 첫 화면 3D 장면: 비 온 뒤 젖은 북구의 밤. 스크롤하면 카메라가 하늘에서 길로 내려가고,
// 집 쪽 불빛을 지나 다시 하늘로 올라가 말소리 같은 빛의 고리를 만난다.
// 코드로 직접 그린 장면이며 실제 게임 화면이 아니다. 외부 요청 없음.
// 저사양·폰·움직임 줄이기·WebGL 없음이면 3D를 켜지 않고 정지 그림(stage-1~3.jpg)을 보여 준다.
import * as THREE from "./js/three.module.min.js";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

// 정지 그림 모드: 장면 번호(data-now)는 dg.js가 바꾸고, CSS가 그 번호의 그림을 보여 준다
function stillMode(root) { root.classList.add("still"); return "still"; }

function canUseGL() {
  try { const c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch { return false; }
}

export function initStage(root, opts = {}) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 820;
  const mem = navigator.deviceMemory, cores = navigator.hardwareConcurrency;
  const weak = (mem && mem <= 2) || (cores && cores <= 2);
  if (!opts.force && (reduce || phone || weak || !canUseGL())) return stillMode(root);

  const canvas = root.querySelector("canvas");
  const lite = !!((mem && mem <= 4) || (cores && cores <= 4));
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: !lite, powerPreference: "high-performance", preserveDrawingBuffer: !!opts.capture }); }
  catch { return stillMode(root); }
  let ratio = Math.min(devicePixelRatio || 1, lite ? 1 : 1.5);
  renderer.setPixelRatio(ratio);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const HORIZON = new THREE.Color(0x2b2747), TOP = new THREE.Color(0x070a17);
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(HORIZON, 0.011);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 400);

  // 하늘: 위는 짙은 남색, 지평선은 보랏빛
  const sky = new THREE.Mesh(new THREE.SphereGeometry(300, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: TOP }, hor: { value: HORIZON } },
    vertexShader: "varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",
    fragmentShader: "uniform vec3 top; uniform vec3 hor; varying vec3 vW; void main(){ float h = normalize(vW - cameraPosition).y; vec3 c = mix(hor, top, smoothstep(.0, .6, h)); c += vec3(.25,.16,.32) * pow(1. - abs(h), 12.) * .35; gl_FragColor = vec4(c, 1.); }",
  }));
  scene.add(sky);
  scene.add(new THREE.HemisphereLight(0x6a68b0, 0x0b0b14, 1.4));
  const moon = new THREE.DirectionalLight(0x9fa8ff, 0.55); moon.position.set(-30, 50, -20); scene.add(moon);

  // 길: 언덕 사이를 굽이쳐 집으로 가는 길
  const road = new THREE.CatmullRomCurve3([[0, 0, 70], [0.5, 0, 22], [-1.6, 0, -2], [1.2, 0, -26], [0, 0, -52], [-2, 0, -80]].map((p) => new THREE.Vector3(...p)));
  const roadPts = road.getSpacedPoints(240);
  const distRoad = (x, z) => { let m = 1e9; for (const p of roadPts) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < m) m = d; } return Math.sqrt(m); };
  // 땅 높이: 길 가까이는 평평, 멀어질수록 북구의 산처럼 높아진다
  const hills = (x, z) => 9 + 6 * Math.sin(x * 0.045 + 1.3) * Math.cos(z * 0.038) + 3.2 * Math.sin(x * 0.13 + z * 0.09) + 1.4 * Math.sin(x * 0.31 - z * 0.27)
    + Math.max(0, -z - 40) * 0.22 + Math.abs(x) * 0.05;
  const height = (x, z, d = distRoad(x, z)) => hills(x, z) * smooth(4, 26, d) - 0.05;

  // 땅 (낮은 다각형, 산 위쪽은 조금 밝게)
  const seg = lite ? 90 : 130;
  const ground = new THREE.PlaneGeometry(260, 260, seg, seg); ground.rotateX(-Math.PI / 2);
  { const p = ground.attributes.position, col = new Float32Array(p.count * 3), lo = new THREE.Color(0x16182b), hi = new THREE.Color(0x3b3864), c = new THREE.Color();
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i) - 20, h = height(x, z); p.setY(i, h); p.setZ(i, z); c.copy(lo).lerp(hi, clamp(h / 22, 0, 1)); col.set([c.r, c.g, c.b], i * 3); }
    ground.setAttribute("color", new THREE.BufferAttribute(col, 3)); ground.computeVertexNormals(); }
  scene.add(new THREE.Mesh(ground, new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95 })));

  // 젖은 길: 가로등 불빛이 길게 비치는 무늬를 그림으로 만들어 덮는다
  const rt = document.createElement("canvas"); rt.width = 64; rt.height = 1024;
  { const g = rt.getContext("2d"); g.fillStyle = "#121426"; g.fillRect(0, 0, 64, 1024);
    for (let y = 0; y < 1024; y += 64) { const gr = g.createRadialGradient(10, y + 30, 0, 10, y + 30, 40); gr.addColorStop(0, "rgba(255,200,110,.85)"); gr.addColorStop(1, "rgba(255,200,110,0)"); g.fillStyle = gr; g.fillRect(0, y, 64, 64);
      const g2 = g.createRadialGradient(54, y + 2, 0, 54, y + 2, 40); g2.addColorStop(0, "rgba(255,200,110,.85)"); g2.addColorStop(1, "rgba(255,200,110,0)"); g.fillStyle = g2; g.fillRect(0, y - 32, 64, 64);
      g.fillStyle = "rgba(244,197,66,.55)"; g.fillRect(30.5, y + 20, 3, 22); } }
  const roadTex = new THREE.CanvasTexture(rt); roadTex.wrapT = THREE.RepeatWrapping; roadTex.repeat.set(1, 34); roadTex.colorSpace = THREE.SRGBColorSpace;
  { const n = 400, w = 1.9, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) { const t = i / n, p = road.getPointAt(t), tg = road.getTangentAt(t), side = new THREE.Vector3(-tg.z, 0, tg.x).normalize();
      pos.push(p.x - side.x * w, 0.03, p.z - side.z * w, p.x + side.x * w, 0.03, p.z + side.z * w); uv.push(0, t, 1, t);
      if (i < n) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    scene.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: roadTex, emissiveMap: roadTex, emissive: 0xffffff, emissiveIntensity: 0.9, roughness: 0.25, metalness: 0.4, side: THREE.DoubleSide }))); }

  // 둥근 빛 그림 하나를 가로등·창문·집 불빛에 같이 쓴다
  const dot = document.createElement("canvas"); dot.width = dot.height = 64;
  { const g = dot.getContext("2d"), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.25, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); }
  const dotTex = new THREE.CanvasTexture(dot);
  const glowMat = (size, opacity = 1) => new THREE.PointsMaterial({ size, map: dotTex, vertexColors: true, transparent: true, opacity, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: true });
  const points = (arr, colors, mat) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3)); const m = new THREE.Points(g, mat); scene.add(m); return m; };

  // 가로등
  { const pos = [], col = [], poles = []; const warm = new THREE.Color(0xffc56a);
    for (let i = 0; i < 70; i++) { const t = i / 70, p = road.getPointAt(t), tg = road.getTangentAt(t), s = i % 2 ? 1 : -1;
      const x = p.x - tg.z * 2.6 * s, z = p.z + tg.x * 2.6 * s; pos.push(x, 3.1, z); col.push(warm.r, warm.g, warm.b); poles.push([x, z]); }
    points(pos, col, glowMat(2.4));
    const pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.07, 3.1, 5), new THREE.MeshStandardMaterial({ color: 0x15151c }), poles.length);
    const m = new THREE.Matrix4(); poles.forEach(([x, z], i) => pole.setMatrixAt(i, m.makeTranslation(x, 1.55, z))); scene.add(pole); }

  // 산비탈의 집과 아파트, 그리고 창문 불빛
  { const count = lite ? 520 : 1100, box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0.5, 0);
    const blocks = new THREE.InstancedMesh(box, new THREE.MeshStandardMaterial({ color: 0x2a2840, emissive: 0x0e0c1c, roughness: 0.85 }), count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    const wp = [], wc = [], warm = new THREE.Color(0xffd28a), cool = new THREE.Color(0xc9d4ff), c = new THREE.Color();
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    let n = 0;
    for (let tries = 0; n < count && tries < count * 8; tries++) {
      const x = (rnd() - 0.5) * 150, z = 60 - rnd() * 150, d = distRoad(x, z);
      if (d < 3.6 || d > 55) continue;
      const h = height(x, z, d), tall = rnd() < 0.08 && d > 12, w = tall ? 2.4 + rnd() * 1.6 : 1.2 + rnd() * 1.4, hh = tall ? 4 + rnd() * 5 : 1 + rnd() * 1.4, dd = 1.4 + rnd() * 1.8, ry = rnd() * Math.PI;
      q.setFromAxisAngle(up, ry); s.set(w, hh, dd); v.set(x, h - 0.2, z); m.compose(v, q, s); blocks.setMatrixAt(n++, m);
      // 창문: 상자 앞뒤 면에 작은 불빛 점
      const rows = Math.max(1, Math.floor(hh / 1.1)), cols = Math.max(1, Math.floor(w / 0.9));
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) { if (rnd() > 0.55) continue;
        const face = rnd() < 0.5 ? 1 : -1, lx = (k + 0.5) / cols * w - w / 2, ly = 0.6 + r * 1.1, lz = face * (dd / 2 + 0.6);
        const wx = x + lx * Math.cos(ry) + lz * Math.sin(ry), wz = z - lx * Math.sin(ry) + lz * Math.cos(ry);
        wp.push(wx, h - 0.2 + ly, wz); c.copy(rnd() < 0.78 ? warm : cool).multiplyScalar(0.85 + rnd() * 0.5); wc.push(c.r, c.g, c.b); } }
    blocks.count = n; scene.add(blocks);
    points(wp, wc, glowMat(1.35)); }

  // 길 끝, 집에 켜진 불빛
  const home = new THREE.Vector3(1.6, 0, -50);
  { const h = new THREE.Group(), body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 2.2), new THREE.MeshStandardMaterial({ color: 0x24202c }));
    body.position.y = 0.9; const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 4), new THREE.MeshStandardMaterial({ color: 0x1b1822 })); roof.position.y = 2.35; roof.rotation.y = Math.PI / 4;
    h.add(body, roof); h.position.copy(home).setX(home.x + 3.2); scene.add(h);
    points([home.x + 3.2, 1.0, home.z + 1.15, home.x + 2.4, 1.1, home.z + 1.15], [1, 0.78, 0.4, 1, 0.78, 0.4], glowMat(1.6));
    points([home.x + 3.2, 1.4, home.z + 1.4], [1, 0.7, 0.3], glowMat(14, 0.55)); }

  // 비: 한 번에 그리는 짧은 선들, 움직임은 그림 카드(셰이더)에서 계산
  const rainN = lite ? 2200 : 5000;
  const rainU = { t: { value: 0 }, fade: { value: 1 }, center: { value: new THREE.Vector3() } };
  { const pos = new Float32Array(rainN * 6), seedA = new Float32Array(rainN * 2), tail = new Float32Array(rainN * 2);
    for (let i = 0; i < rainN; i++) { const x = (Math.random() - 0.5) * 60, y = Math.random() * 40, z = (Math.random() - 0.5) * 60;
      pos.set([x, y, z, x, y, z], i * 6); seedA[i * 2] = seedA[i * 2 + 1] = Math.random(); tail[i * 2 + 1] = 1; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("seed", new THREE.BufferAttribute(seedA, 1)); g.setAttribute("tail", new THREE.BufferAttribute(tail, 1));
    const rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({ uniforms: rainU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: "uniform float t; uniform vec3 center; attribute float seed; attribute float tail; varying float a; void main(){ vec3 p = position; p.y = mod(p.y - t * (22. + seed * 8.), 40.) - 4. + tail * .7; p.x -= tail * .05; p.xz += center.xz; p.y += center.y - 14.; a = .5 + seed * .5; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }",
      fragmentShader: "uniform float fade; varying float a; void main(){ gl_FragColor = vec4(.72,.76,1., .16 * a * fade); }" }));
    rain.frustumCulled = false; scene.add(rain); }

  // 말소리 빛의 고리: 하늘 위에서 퍼져 나가는 점의 물결 (온말)
  const ringU = { t: { value: 0 }, show: { value: 0 } };
  const ringC = new THREE.Vector3(0, 31, -34);
  { const rings = 26, per = 220, pos = new Float32Array(rings * per * 3), rr = new Float32Array(rings * per);
    for (let r = 0; r < rings; r++) for (let k = 0; k < per; k++) { const i = r * per + k, a = k / per * Math.PI * 2; pos.set([Math.cos(a), Math.sin(a), 0], i * 3); rr[i] = r / rings; }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("ring", new THREE.BufferAttribute(rr, 1));
    const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { ...ringU, map: { value: dotTex } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: "uniform float t; uniform float show; attribute float ring; varying float a; varying vec3 c; void main(){ float ang = atan(position.y, position.x); float r = 1.2 + ring * 16.; float wave = sin(ring * 18. - t * 2.2) ; float voice = pow(max(0., sin(ang * 3. + t * .7 + ring * 4.)), 6.) * (1. - ring) ; r += wave * .25 + voice * 1.6 * show; vec3 p = vec3(cos(ang) * r, sin(ang) * r * .62, sin(ring * 9. - t) * .4); a = min(1., (1.15 - ring) * (.6 + .7 * max(0., wave))) * show; c = mix(vec3(1., .78, .3), vec3(.75, .72, 1.), ring); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_PointSize = (3.5 + 5. * (1. - ring)) * (60. / -mv.z); gl_Position = projectionMatrix * mv; }",
      fragmentShader: "uniform sampler2D map; varying float a; varying vec3 c; void main(){ vec4 d = texture2D(map, gl_PointCoord); gl_FragColor = vec4(c * d.a, d.a * a); }" }));
    m.position.copy(ringC); m.frustumCulled = false; scene.add(m); }

  // 카메라 길: 스크롤 위치(0~1)에 따라 하늘 → 길 → 집 → 하늘의 고리
  const keyP = [0, 0.24, 0.46, 0.64, 0.82, 1];
  const camPath = new THREE.CatmullRomCurve3([[0, 30, 74], [7, 14, 42], [0.6, 1.9, 24], [-1.2, 2.1, -4], [0.5, 12, -16], [0, 31, 4]].map((p) => new THREE.Vector3(...p)));
  const lookPath = new THREE.CatmullRomCurve3([[0, 2, -8], [0, 1.5, 4], [-1.2, 1.6, 0], [1.4, 1.6, -36], [0, 24, -40], ringC.toArray()].map((p) => new THREE.Vector3(...p)));
  const curveT = (p) => { let i = 0; while (i < keyP.length - 2 && p > keyP[i + 1]) i++; return (i + clamp((p - keyP[i]) / (keyP[i + 1] - keyP[i]), 0, 1)) / (keyP.length - 1); };
  const camPos = new THREE.Vector3(), camLook = new THREE.Vector3(), wantPos = new THREE.Vector3(), wantLook = new THREE.Vector3();

  let target = 0, prog = 0, first = true;
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  if (matchMedia("(hover: hover)").matches) addEventListener("pointermove", (e) => { mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5; }, { passive: true });
  const readScroll = () => { const b = root.getBoundingClientRect(), span = b.height - innerHeight; target = span > 0 ? clamp(-b.top / span, 0, 1) : 0; };
  addEventListener("scroll", readScroll, { passive: true }); readScroll();

  function size() { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w / h < 1 ? 58 : 42; camera.updateProjectionMatrix(); }
  new ResizeObserver(size).observe(canvas); size();

  function frame(time, p = prog) {
    const t = time / 1000;
    const ct = curveT(p);
    camPath.getPoint(ct, wantPos); lookPath.getPoint(ct, wantLook);
    if (first) { camPos.copy(wantPos); camLook.copy(wantLook); first = false; }
    camPos.lerp(wantPos, 0.12); camLook.lerp(wantLook, 0.12);
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05;
    camera.position.set(camPos.x + mouse.sx * 1.6, camPos.y - mouse.sy * 0.9, camPos.z);
    camera.lookAt(camLook);
    rainU.t.value = t; rainU.center.value.copy(camera.position); rainU.fade.value = 1 - smooth(0.66, 0.86, p);
    ringU.t.value = t; ringU.show.value = smooth(0.7, 0.95, p);
    renderer.render(scene, camera);
  }

  // 화면에 보일 때만, 탭이 열려 있을 때만 그린다. 너무 느리면 해상도를 낮추고, 그래도 느리면 정지 그림으로 바꾼다.
  let visible = true, raf = 0, last = 0, slow = 0, frames = 0, stopped = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf && !stopped) raf = requestAnimationFrame(loop); }).observe(root);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && visible && !raf && !stopped) raf = requestAnimationFrame(loop); });
  function loop(time) {
    raf = 0; if (!visible || document.hidden || stopped) return;
    const dt = last ? time - last : 16; last = time; frames++;
    if (frames > 30 && dt > 45) slow++; else if (slow > 0) slow -= 0.25;
    if (slow > 40) {
      if (ratio > 0.75) { ratio = Math.max(0.75, ratio - 0.35); renderer.setPixelRatio(ratio); size(); slow = 0; }
      else { stopped = true; root.classList.remove("gl"); renderer.dispose(); stillMode(root); return; }
    }
    prog += (target - prog) * 0.09;
    frame(time);
    raf = requestAnimationFrame(loop);
  }
  root.classList.add("gl");
  raf = requestAnimationFrame(loop);
  // 정지 그림을 만들 때 쓰는 손잡이 (tools/stage-stills)
  if (opts.capture) window.__stage = { shot: (p) => { stopped = true; first = true; frame(4200, p); for (let i = 0; i < 60; i++) frame(4200, p); return true; } };
  return "gl";
}
