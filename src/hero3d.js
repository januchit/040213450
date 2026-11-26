// ฉาก 3 มิติของหน้าแรก (Generative AI & Prompt Engineering)
// build: npx esbuild src/hero3d.js --bundle --minify --format=iife --outfile=assets/hero3d.js
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";

const GREEN = new THREE.Color("#22C55E");
const NEON = new THREE.Color("#3DFF8F");

// คำ/แนวคิดที่ลอยรอบ ๆ  [ข้อความ, เน้นสีเขียว?]
const LABELS = [
  ["LLM", 1], ["Transformer", 0], ["Attention", 1], ["softmax(QKᵀ/√d)", 0], ["Embedding", 0],
  ["RAG", 1], ["AI Agent", 1], ["Chain-of-Thought", 0], ["Few-shot", 0], ["Temperature", 0],
  ["Fine-tuning", 0], ["MCP", 1], ["p(wₜ | w<ₜ)", 0], ["Prompt", 1], ["Token", 0], ["LoRA", 0]
];
const IN_TOKENS = ["อธิบาย", "softmax", "ให้", "เข้าใจ", "ง่าย", "Prompt", "Few-shot", "CoT", "Role", "Context"];
const OUT_TOKENS = ["pᵢ", "=", "exp(zᵢ)", "/", "Σ exp(zⱼ)", "→", "Token", "ถัดไป", "✓"];

function textSprite(text, { color = "#e9e9e9", size = 64, h = 0.32, opacity = 0.6, mono = false } = {}) {
  const c = document.createElement("canvas");
  const ctx = c.getContext("2d");
  const font = mono
    ? `500 ${size}px "JetBrains Mono", ui-monospace, Menlo, monospace`
    : `500 ${size}px "IBM Plex Sans Thai", "JetBrains Mono", sans-serif`;
  ctx.font = font;
  const w = Math.ceil(ctx.measureText(text).width) + 28;
  c.width = w; c.height = Math.ceil(size * 1.55);
  ctx.font = font; ctx.textBaseline = "middle"; ctx.fillStyle = color;
  ctx.fillText(text, 14, c.height / 2);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, opacity, depthWrite: false });
  const s = new THREE.Sprite(mat);
  s.scale.set(h * (c.width / c.height), h, 1);
  return s;
}

export function mount(container) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch (e) {
    container.classList.add("no-webgl");
    return () => {};
  }
  const maxPR = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(maxPR);
  renderer.setClearColor(0x000000, 1);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x000000, 0.05);
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  const world = new THREE.Group(); scene.add(world);
  const rand = (a, b) => a + Math.random() * (b - a);

  /* --- 1) Latent space: ทุ่งจุดคลื่นด้านล่าง --- */
  const N = 140, SIZE = 28;
  const pos = new Float32Array(N * N * 3);
  let k = 0;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    pos[k++] = (i / (N - 1) - 0.5) * SIZE; pos[k++] = 0; pos[k++] = (j / (N - 1) - 0.5) * SIZE;
  }
  const fieldGeo = new THREE.BufferGeometry();
  fieldGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const fieldMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uPR: { value: maxPR }, uGreen: { value: GREEN } },
    vertexShader: `
      uniform float uTime, uPR;
      varying float vH; varying float vD;
      void main(){
        vec3 p = position;
        float r = length(p.xz - vec2(4.0, 0.0));
        float h = 0.55*sin(p.x*0.38 + uTime*0.5)*cos(p.z*0.36 + uTime*0.35)
                + 0.75*sin(r*0.9 - uTime*1.2)*exp(-r*0.12);
        p.y = h - 2.3;
        vH = h;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vD = -mv.z;
        gl_PointSize = (2.2 + 1.6*smoothstep(0.2, 1.0, h)) * uPR * (11.0 / vD);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      uniform vec3 uGreen;
      varying float vH; varying float vD;
      void main(){
        vec2 c = gl_PointCoord - 0.5;
        float a = smoothstep(0.5, 0.05, length(c));
        vec3 gray = vec3(0.55);
        vec3 col = mix(gray, uGreen, smoothstep(0.05, 0.9, vH));
        float fog = exp(-0.0028*vD*vD);
        gl_FragColor = vec4(col, a * (0.28 + 0.6*smoothstep(0.0, 1.0, vH)) * fog);
      }`
  });
  world.add(new THREE.Points(fieldGeo, fieldMat));

  /* --- 2) แกนกลาง "สมอง" ของโมเดล --- */
  const core = new THREE.Group(); world.add(core);

  // เปลือกทรงยี่สิบหน้า (wireframe)
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.15, 1)),
    new THREE.LineBasicMaterial({ color: 0x9a9a9a, transparent: true, opacity: 0.22 })
  );
  core.add(shell);
  const shell2 = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.6, 0)),
    new THREE.LineBasicMaterial({ color: 0x22c55e, transparent: true, opacity: 0.35 })
  );
  core.add(shell2);

  // โหนด (Fibonacci sphere) + เส้นเชื่อม = กราฟ Attention
  const NODES = 120, R = 1.55, nodes = [];
  for (let i = 0; i < NODES; i++) {
    const y = 1 - (i / (NODES - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963;
    nodes.push(new THREE.Vector3(Math.cos(th) * r * R, y * R, Math.sin(th) * r * R));
  }
  const nodeGeo = new THREE.BufferGeometry().setFromPoints(nodes);
  const nodeMat = new THREE.PointsMaterial({ color: 0xe8ffe9, size: 0.07, transparent: true, opacity: 0.95, depthWrite: false });
  core.add(new THREE.Points(nodeGeo, nodeMat));
  const edges = [];
  for (let i = 0; i < NODES; i++) {
    const d = nodes.map((p, j) => [p.distanceTo(nodes[i]), j]).filter(([, j]) => j !== i).sort((a, b) => a[0] - b[0]);
    for (let q = 0; q < 3; q++) { const j = d[q][1]; if (i < j) edges.push([i, j]); }
  }
  // เส้นยาวข้ามแกน (long-range attention)
  for (let q = 0; q < 26; q++) { const i = Math.floor(rand(0, NODES)), j = Math.floor(rand(0, NODES)); if (i !== j) edges.push([i, j]); }
  const ePos = new Float32Array(edges.length * 6);
  edges.forEach(([i, j], n) => { ePos.set([nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z], n * 6); });
  const eGeo = new THREE.BufferGeometry(); eGeo.setAttribute("position", new THREE.BufferAttribute(ePos, 3));
  core.add(new THREE.LineSegments(eGeo, new THREE.LineBasicMaterial({ color: 0x3dff8f, transparent: true, opacity: 0.16, depthWrite: false, blending: THREE.AdditiveBlending })));

  // ชีพจรวิ่งบนเส้น (สัญญาณ Attention)
  const pulses = [];
  const pulseGeo = new THREE.SphereGeometry(0.035, 10, 10);
  for (let q = 0; q < 46; q++) {
    const m = new THREE.Mesh(pulseGeo, new THREE.MeshBasicMaterial({ color: q % 5 === 0 ? 0xffffff : 0x3dff8f, transparent: true }));
    core.add(m);
    pulses.push({ m, e: edges[Math.floor(rand(0, edges.length))], t: rand(0, 1), sp: rand(0.35, 0.9) });
  }

  // แกนเรืองแสงตรงกลาง
  const glow = new THREE.Mesh(new THREE.SphereGeometry(0.42, 32, 32), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  core.add(glow);
  const glow2 = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 32), new THREE.MeshBasicMaterial({ color: 0x3dff8f, transparent: true, opacity: 0.12, depthWrite: false }));
  core.add(glow2);

  // วงโคจร = ชั้นของ Transformer
  const rings = [];
  [[2.95, 0.9, 0.2, 0x22c55e, 0.55], [3.3, -0.5, 1.1, 0xbdbdbd, 0.3], [3.65, 1.4, -0.7, 0x22c55e, 0.3], [4.0, 0.2, 0.6, 0x808080, 0.22]]
    .forEach(([rad, rx, rz, col, op], i) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.008, 6, 220), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op }));
      ring.rotation.set(rx, 0, rz);
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffffff : 0x3dff8f }));
      ring.add(dot);
      core.add(ring); rings.push({ ring, dot, rad, sp: (i % 2 ? -1 : 1) * (0.25 + i * 0.07), ph: rand(0, 6.28) });
    });

  /* --- 3) สาย Token: Prompt → โมเดล → คำตอบ --- */
  const inCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-9, -1.6, 2.5), new THREE.Vector3(-5.5, -0.6, 2.2), new THREE.Vector3(-2.5, -0.3, 1.2), new THREE.Vector3(0, 0, 0)
  ]);
  const outCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(2.4, 1.6, 0.8), new THREE.Vector3(4.2, 3.6, -0.6), new THREE.Vector3(5.6, 6.2, -2.4)
  ]);
  const tube = (curve, col, op) => new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.006, 6, false),
    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op }));
  const coreLink = new THREE.Group();
  coreLink.add(tube(inCurve, 0x9a9a9a, 0.35)); coreLink.add(tube(outCurve, 0x22c55e, 0.5));
  core.add(coreLink);
  const streams = [];
  IN_TOKENS.forEach((t, i) => {
    const s = textSprite(t, { color: i % 3 === 0 ? "#86efac" : "#e6e6e6", h: 0.3, opacity: 0.9 });
    core.add(s); streams.push({ s, curve: inCurve, off: i / IN_TOKENS.length, sp: 0.07 });
  });
  OUT_TOKENS.forEach((t, i) => {
    const s = textSprite(t, { color: "#3dff8f", h: 0.3, opacity: 0.95, mono: true });
    core.add(s); streams.push({ s, curve: outCurve, off: i / OUT_TOKENS.length, sp: 0.09 });
  });

  /* --- 4) คำศัพท์ลอยรอบ ๆ --- */
  const labels = [];
  LABELS.forEach(([txt, hi], i) => {
    const s = textSprite(txt, { color: hi ? "#4ade80" : "#d9d9d9", h: hi ? 0.36 : 0.3, opacity: hi ? 0.85 : 0.45, mono: /[()|√]/.test(txt) });
    let q = 0, P;
    do {
      P = new THREE.Vector3(rand(0.8, 10), rand(-0.6, 5), rand(-7, 0.5));
      q++;
    } while (q < 60 && (labels.some((o) => o.position.distanceTo(P) < 2.3) || (P.distanceTo(new THREE.Vector3(4.1, 1.8, 0)) < 3.4)));
    s.position.copy(P);
    s.userData = { base: s.position.clone(), ph: rand(0, 6.28), sp: rand(0.3, 0.7) };
    world.add(s); labels.push(s);
  });

  /* --- 5) ฝุ่นดาว --- */
  const dustN = 800, dust = new Float32Array(dustN * 3);
  for (let i = 0; i < dustN; i++) { dust[i * 3] = rand(-24, 24); dust[i * 3 + 1] = rand(-3, 13); dust[i * 3 + 2] = rand(-26, 6); }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
  const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x8a8a8a, size: 0.035, transparent: true, opacity: 0.6, depthWrite: false }));
  scene.add(dustPts);

  /* --- bloom --- */
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.75, 0.55, 0.3);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  /* --- layout --- */
  let wide = true;
  function resize() {
    const w = container.clientWidth, h = container.clientHeight;
    renderer.setSize(w, h, false); composer.setSize(w, h);
    camera.aspect = w / h;
    wide = w / h > 1.15;
    camera.fov = wide ? 42 : 60;
    camera.updateProjectionMatrix();
    core.position.set(wide ? 4.1 : 0, wide ? 1.8 : 2.4, 0);
    core.scale.setScalar(wide ? 1 : 0.72);
  }
  const ro = new ResizeObserver(resize); ro.observe(container); resize();

  /* --- interaction --- */
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (e) => {
    const r = container.getBoundingClientRect();
    mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  let visible = true;
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; }, { threshold: 0 });
  io.observe(container);

  const clock = new THREE.Clock();
  const tmp = new THREE.Vector3();
  let raf = 0, t = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible || document.hidden) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), 0.05) * (reduce ? 0.15 : 1);
    t += dt;
    mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;

    fieldMat.uniforms.uTime.value = t;
    shell.rotation.set(t * 0.07, t * 0.11, 0);
    shell2.rotation.set(-t * 0.05, -t * 0.08, t * 0.03);
    const beat = 1 + Math.sin(t * 2.4) * 0.08;
    glow.scale.setScalar(beat); glow2.scale.setScalar(1 + Math.sin(t * 2.4 + 0.6) * 0.18);
    rings.forEach((r) => {
      const a = t * r.sp + r.ph;
      r.dot.position.set(Math.cos(a) * r.rad, Math.sin(a) * r.rad, 0);
    });
    pulses.forEach((p) => {
      p.t += dt * p.sp;
      if (p.t >= 1) { p.t = 0; p.e = edges[Math.floor(Math.random() * edges.length)]; }
      tmp.lerpVectors(nodes[p.e[0]], nodes[p.e[1]], p.t);
      p.m.position.copy(tmp);
      p.m.material.opacity = Math.sin(p.t * Math.PI);
    });
    streams.forEach((s) => {
      const u = (t * s.sp + s.off) % 1;
      s.s.position.copy(s.curve.getPointAt(u));
      s.s.material.opacity = Math.min(1, Math.sin(u * Math.PI) * 1.6) * 0.95;
      const sc = s.curve === inCurve ? 1 - u * 0.55 : 0.5 + u * 0.6;
      s.s.scale.y = 0.3 * sc; s.s.scale.x = s.s.material.map.image.width / s.s.material.map.image.height * 0.3 * sc;
    });
    // ให้ตัวกลาง (Attention graph) หมุนช้า ๆ แต่สาย Token คงทิศ
    const nodesRot = t * 0.12;
    core.children.forEach((o) => { if (o.isPoints || (o.isLineSegments && o !== shell && o !== shell2)) o.rotation.y = nodesRot; });
    pulses.forEach((p) => { p.m.position.applyAxisAngle(new THREE.Vector3(0, 1, 0), nodesRot); });
    labels.forEach((s) => { const u = s.userData; s.position.y = u.base.y + Math.sin(t * u.sp + u.ph) * 0.25; });

    world.rotation.y = Math.sin(t * 0.05) * 0.1 + mouse.x * 0.12;
    dustPts.rotation.y = t * 0.01;
    const camR = 12;
    camera.position.set(Math.sin(mouse.x * 0.15) * camR * 0.2, 3.4 - mouse.y * 0.6, camR);
    camera.lookAt(wide ? 1.3 : 0, 0.6, 0);
    composer.render();
  }
  frame();

  return function unmount() {
    cancelAnimationFrame(raf);
    ro.disconnect(); io.disconnect();
    window.removeEventListener("pointermove", onMove);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); }
    });
    composer.dispose && composer.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}

window.Hero3D = { mount };
if (window.__heroPending) { const el = window.__heroPending; window.__heroPending = null; window.__heroUnmount = mount(el); }
