/* Artificial Tool — Capture Studio 3B görüntüleyici: motorların gerçek ağları
   (CaptureUV: Xavi Espart FC 27 oyun kafası, CaptureSync: FC 26 → FC 27 kafa ağı
   varsayılan ten dokusuyla, CaptureGen: Xavi Espart Cranium yüzü saç / sakal /
   dokuyla). Tel kafes / kil / doku. */
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const box = document.getElementById("cs-3d");
if (box) {
  const T = k => (window.T ? window.T(k) : "");
  const base = "assets/capture/";
  const ENG = {
    uv:   { files: ["uv.glb"], mode: "tex", label: "cs.v.uv" },
    sync: { files: ["fc26.glb", "fc27.glb"], mode: "tex", label: "cs.v.sync", tags: ["FC 26", "FC 27"] },
    gen:  { files: ["gen.glb"], mode: "tex", label: "cs.v.gen" },
  };
  const modeSeg = document.getElementById("cs-mode");
  const labelEl = document.getElementById("cs-vlabel");
  const tagsEl = document.getElementById("cs-tags");
  const statEl = document.getElementById("cs-stat");
  let renderer, scene, camera, controls, stage, started = false, eng = "uv", mode = "tex", token = 0, dirty = true;
  const cache = new Map();
  const loader = new GLTFLoader();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const clayMat = new THREE.MeshStandardMaterial({ color: 0x7a746f, roughness: 0.62, metalness: 0 });
  const clayEye = new THREE.MeshStandardMaterial({ color: 0xb4afaa, roughness: 0.25, metalness: 0 });
  const wireBase = new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: 0.9, metalness: 0,
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const wireMat = new THREE.MeshBasicMaterial({ color: 0xa9a8e0, wireframe: true, transparent: true, opacity: 0.55 });

  function init() {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    box.appendChild(renderer.domElement);
    scene = new THREE.Scene();
    const pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.add(new THREE.HemisphereLight(0xdfe0ff, 0x1a1720, 0.55));
    const key = new THREE.DirectionalLight(0xfff3e6, 1.9); key.position.set(-1.2, 1.6, 2.2); scene.add(key);
    const rim = new THREE.DirectionalLight(0xc9b8ff, 1.2); rim.position.set(1.6, 0.8, -1.6); scene.add(rim);
    camera = new THREE.PerspectiveCamera(24, 1, 0.01, 20);
    controls = new OrbitControls(camera, renderer.domElement);
    renderer.domElement.style.touchAction = "pan-y";   // telefonda sayfa kaydırılabilsin
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    controls.enablePan = false; controls.minDistance = 0.25; controls.maxDistance = 2.2;
    controls.autoRotate = !reduce; controls.autoRotateSpeed = 0.9;
    controls.addEventListener("start", () => { controls.autoRotate = false; });
    controls.addEventListener("change", () => { dirty = true; });
    stage = new THREE.Group(); scene.add(stage);
    new ResizeObserver(resize).observe(box); resize();
    renderer.setAnimationLoop(() => {
      const moved = controls.update();
      if (moved || dirty || controls.autoRotate) { renderer.render(scene, camera); dirty = false; }
    });
  }
  function resize() {
    if (!renderer) return;
    const w = box.clientWidth || 1, h = box.clientHeight || 1;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true;
  }
  function load(f) {
    if (!cache.has(f)) cache.set(f, new Promise((ok, no) => loader.load(base + f, g => ok(g.scene), undefined, no)));
    return cache.get(f).then(s => s.clone(true));
  }
  function prep(root) {
    const list = [];
    root.traverse(o => { if (o.isMesh && !o.userData.wire && !o.userData.prepped) list.push(o); });
    list.forEach(o => {
      o.userData.prepped = true;
      const eye = /eye/i.test(o.name) || /eye/i.test(o.material && o.material.name || "");
      if (o.material && o.material.map) { o.material.map.anisotropy = 8; }
      if (eye && o.material) { o.material.roughness = 0.12; o.material.envMapIntensity = 1.2; }
      o.userData.tex = o.material;
      o.userData.eye = eye;
      // saç / sakal kartları (CaptureGen): alfa dokulu; kilde koyu kil, tel kafeste gizli
      const hair = /hair|beard/i.test(o.name) || /hair|beard/i.test(o.material && o.material.name || "");
      o.userData.hair = hair;
      if (hair && o.material) {
        o.material.alphaTest = 0.35; o.material.side = THREE.DoubleSide; o.material.roughness = 0.75;
        const hc = o.material.clone(); hc.color = new THREE.Color(0x5e5955); o.userData.clay = hc;
        o.renderOrder = 2;
      }
      const w = new THREE.Mesh(o.geometry, wireMat); w.visible = false; w.userData.wire = true;
      o.add(w);
    });
  }
  function applyMode() {
    stage.traverse(o => {
      if (!o.isMesh) return;
      if (o.userData.wire) { o.visible = mode === "wire" && !o.parent.userData.hair; return; }
      if (o.userData.hair) { o.visible = mode !== "wire"; o.material = mode === "clay" ? o.userData.clay : o.userData.tex; return; }
      o.material = mode === "tex" ? o.userData.tex : mode === "clay" ? (o.userData.eye ? clayEye : clayMat) : wireBase;
    });
    modeSeg.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-selected", String(b.dataset.m === mode)));
    dirty = true;
  }
  function frame(group) {
    const b = new THREE.Box3().setFromObject(group);
    const s = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
    // yüz ve boyun üstü kadraja: kafanın üst %70'i
    const top = b.max.y, h = s.y * 0.8, cy = top - h / 2 + s.y * 0.02;
    const fit = Math.max(h, s.x / Math.max(0.6, camera.aspect)) * 1.25;
    const d = fit / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
    controls.target.set(c.x, cy, c.z);
    camera.position.set(c.x + d * 0.34, cy + d * 0.04, c.z + d * 0.94);
    controls.minDistance = d * 0.45; controls.maxDistance = d * 2.2;
    controls.update(); dirty = true;
  }
  async function show(e) {
    const my = ++token; eng = e; const E = ENG[e];
    box.classList.remove("ready");
    labelEl.textContent = T(E.label) || labelEl.textContent;
    tagsEl.innerHTML = ""; statEl.textContent = "";
    let roots;
    try { roots = await Promise.all(E.files.map(load)); } catch (err) { console.warn(err); return; }
    if (my !== token) return;
    while (stage.children.length) stage.remove(stage.children[0]);
    let tris = 0;
    const gap = 0.3;
    roots.forEach((r, i) => {
      prep(r);
      const b = new THREE.Box3().setFromObject(r), c = b.getCenter(new THREE.Vector3());
      r.position.sub(new THREE.Vector3(c.x, 0, c.z));
      r.position.x += (i - (roots.length - 1) / 2) * gap;
      r.traverse(o => { if (o.isMesh && !o.userData.wire && o.geometry.index) tris += o.geometry.index.count / 3; });
      stage.add(r);
    });
    mode = E.mode; applyMode();
    controls.autoRotate = !reduce && roots.length === 1;
    frame(stage);
    if (E.tags) tagsEl.innerHTML = E.tags.map((t, i) => `<span class="${i === E.tags.length - 1 ? "to" : ""}">${t}</span>`).join("<span>→</span>");
    statEl.textContent = (roots.length > 1 ? E.tags.join(" · ") + " · " : "") + Math.round(tris).toLocaleString() + " " + (T("cs.v.tris") || "üçgen");
    box.classList.add("ready"); dirty = true;
  }
  modeSeg.addEventListener("click", ev => {
    const b = ev.target.closest("[data-m]"); if (!b || !stage) return;
    mode = b.dataset.m; applyMode();
  });
  window.addEventListener("cs:engine", ev => { if (started) show(ev.detail); });
  const start = () => { if (started) return; started = true; init(); show(window.csEngine || "uv"); };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { start(); io.disconnect(); } }, { rootMargin: "200px" });
    io.observe(box);
  } else start();
}
