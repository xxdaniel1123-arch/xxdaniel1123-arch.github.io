// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · The solid evergreen
//  A tactile, leafy pine that complements the original light-particle tree.
//  Every bough, needle, glass bauble, fairy bulb and the snow blanket is made
//  from scratch here (no external textures). It renders on its own transparent
//  canvas with real depth, so the needles occlude each other and the tree has
//  weight and volume; the glowing particle canvas still runs above it.
// ═══════════════════════════════════════════════════════════════════════════
import * as THREE from 'three';

const TAU = Math.PI * 2;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Outer radius of the leafy tree at normalised height h (0 bottom → 1 top).
// Slightly fuller than the crystal tree and irregular, so it reads as a fir.
function crownRadius(h) {
  h = clamp(h, 0, 1);
  return 2.28 * Math.pow(1 - h, 0.88) + 0.085;
}

const LIGHT_VERT = /* glsl */`
  uniform float uTime, uPixelRatio;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    float tw = 0.68 + 0.32 * sin(uTime * (1.1 + aSeed * 2.6) + aSeed * 60.0);
    gl_PointSize = clamp(aSize * (250.0 / max(1.0, -mv.z)) * uPixelRatio * (0.9 + 0.18 * tw), 1.0, 48.0 * uPixelRatio);
    vColor = aCol;
    vAlpha = 0.68 + 0.32 * tw;
  }
`;
const LIGHT_FRAG = /* glsl */`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = pow(max(0.0, 1.0 - d * 2.0), 5.0);
    float halo = pow(max(0.0, 1.0 - d * 2.0), 1.7) * 0.42;
    float a = (core * 1.25 + halo) * vAlpha;
    gl_FragColor = vec4(vColor * a, a);
  }
`;

function makeSnowTexture(rng) {
  const S = 512;
  const c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(S / 2, S / 2, S * 0.03, S / 2, S / 2, S * 0.505);
  grd.addColorStop(0, 'rgba(203,232,247,.96)');
  grd.addColorStop(0.22, 'rgba(168,213,237,.91)');
  grd.addColorStop(0.47, 'rgba(107,164,201,.74)');
  grd.addColorStop(0.71, 'rgba(55,112,151,.46)');
  grd.addColorStop(0.9, 'rgba(20,64,93,.16)');
  grd.addColorStop(1, 'rgba(4,24,36,0)');
  g.fillStyle = grd; g.beginPath(); g.arc(S / 2, S / 2, S * 0.505, 0, TAU); g.fill();
  // Soft drifts – lighter patches of snow catching moonlight.
  g.save(); g.globalCompositeOperation = 'screen';
  for (let i = 0; i < 46; i++) {
    const a = rng() * TAU, rr = Math.sqrt(rng()) * S * 0.38;
    const x = S / 2 + Math.cos(a) * rr, y = S / 2 + Math.sin(a) * rr * 0.92;
    const rad = 18 + rng() * 40;
    const b = g.createRadialGradient(x, y, 0, x, y, rad);
    b.addColorStop(0, `rgba(224,244,255,${0.035 + rng() * 0.07})`); b.addColorStop(1, 'rgba(224,244,255,0)');
    g.fillStyle = b; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }
  g.restore();
  // Frozen glints and tiny diamond sparkles (sparser toward the rim).
  for (let i = 0; i < 1500; i++) {
    const a = rng() * TAU, rr = Math.pow(rng(), 0.62) * S * 0.415;
    const x = S / 2 + Math.cos(a) * rr, y = S / 2 + Math.sin(a) * rr;
    const a2 = 0.25 + rng() * 0.62;
    const sz = 0.6 + Math.pow(rng(), 2.3) * 2.2;
    g.fillStyle = rng() < 0.24 ? `rgba(255,231,180,${a2})` : `rgba(225,247,255,${a2})`;
    g.beginPath(); g.arc(x, y, sz, 0, TAU); g.fill();
  }
  g.save(); g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 34; i++) {
    const a = rng() * TAU, rr = Math.sqrt(rng()) * S * 0.36;
    const x = S / 2 + Math.cos(a) * rr, y = S / 2 + Math.sin(a) * rr;
    const s = 3 + rng() * 7;
    g.strokeStyle = `rgba(238,248,255,${0.3 + rng() * 0.45})`; g.lineWidth = 0.9 + rng();
    g.beginPath(); g.moveTo(x - s, y); g.lineTo(x + s, y); g.moveTo(x, y - s); g.lineTo(x, y + s); g.stroke();
  }
  g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

function makeBarkTexture() {
  const W = 128, H = 256;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = mulberry32(627);
  g.fillStyle = '#2a1a12'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 150; i++) {
    const x = r() * W, y = r() * H, h = 16 + r() * 74;
    g.strokeStyle = r() < 0.5 ? `rgba(10,6,4,${0.24 + r() * 0.32})` : `rgba(112,73,45,${0.12 + r() * 0.2})`;
    g.lineWidth = 1 + r() * 2.2; g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x + (r() - 0.5) * 9, y + h * 0.3, x + (r() - 0.5) * 10, y + h * 0.7, x + (r() - 0.5) * 8, y + h);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 3); return t;
}

// A single needle cluster. Blades radiate in a 3D cone around local +Z; each
// blade is a folded diamond with a darker root and a brighter tip. Many tufts
// instanced along real boughs create the fine, feathery spruce silhouette.
function buildTuftGeometry(seed = 8675309, needleCount = 19) {
  const r = mulberry32(seed);
  const pos = [], col = [];
  const dark = [0.055, 0.155, 0.075];
  const mid = [0.085, 0.235, 0.105];
  const tipC = [0.27, 0.55, 0.26];
  function mixc(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
  function push(v, c) { pos.push(v[0], v[1], v[2]); col.push(c[0], c[1], c[2]); }
  for (let i = 0; i < needleCount; i++) {
    const ring = i / needleCount;
    const baseZ = ring * 0.30;
    const base = [(r() - 0.5) * 0.085, (r() - 0.5) * 0.085, baseZ + (r() - 0.5) * 0.035];
    const theta = r() * TAU;
    // Wider spread near the root, tighter toward the growing tip.
    const spread = 0.25 + (0.63 - 0.23 * ring) * Math.pow(r(), 0.72);
    const dx = Math.sin(spread) * Math.cos(theta);
    const dy = Math.sin(spread) * Math.sin(theta) * 0.86;
    const dz = Math.cos(spread);
    const len = (0.22 + 0.34 * r()) * (1.0 - 0.24 * ring);
    const d = [dx, dy, dz];
    // side vector perpendicular to d
    let sx = -dz, sy = 0.05 + 0.2 * r(), sz = dx;
    const sl = Math.hypot(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;
    const w = (0.011 + 0.012 * r()) * (0.85 + 0.2 * r());
    const p1 = [base[0] + d[0] * len * 0.38 + sx * w, base[1] + d[1] * len * 0.38 + sy * w, base[2] + d[2] * len * 0.38 + sz * w];
    const p2 = [base[0] + d[0] * len * 0.6 - sx * w, base[1] + d[1] * len * 0.6 - sy * w, base[2] + d[2] * len * 0.6 - sz * w];
    const pt = [base[0] + d[0] * len, base[1] + d[1] * len, base[2] + d[2] * len];
    const cRoot = mixc(dark, mid, 0.2 + 0.45 * r());
    const cTip = mixc(mid, tipC, 0.35 + 0.5 * r());
    push(base, cRoot); push(p1, cTip); push(pt, mixc(cTip, tipC, 0.65));
    push(base, cRoot); push(pt, mixc(cTip, tipC, 0.65)); push(p2, cTip);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0.2), 0.8);
  return geo;
}

export function createEvergreen(canvas, opts = {}) {
  const bottom = opts.bottom ?? -3.3, top = opts.top ?? 3.25, starY = opts.starY ?? 3.64;
  const height = top - bottom;
  const rng = mulberry32(20261225);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.05, 15.4);

  // ── light rig: cool moon key + aurora rim + a warm bounce from below ────
  const hemi = new THREE.HemisphereLight(0xb8ddf2, 0x0d2118, 1.05);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xc7e3ff, 3.0); key.position.set(-5.5, 7.5, 8.5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x62e0b8, 1.9); rim.position.set(6.5, 3.0, -5.0); scene.add(rim);
  const warm = new THREE.DirectionalLight(0xffb972, 1.05); warm.position.set(1.5, -4.5, 6.0); scene.add(warm);

  const tree = new THREE.Group();
  scene.add(tree);

  // ── snow blanket under the pine ─────────────────────────────────────────
  const snowTex = makeSnowTexture(rng);
  const snowMat = new THREE.MeshBasicMaterial({ map: snowTex, transparent: true, opacity: 0.94, depthWrite: false, toneMapped: false });
  const snowPlane = new THREE.Mesh(new THREE.PlaneGeometry(8.2, 8.2), snowMat);
  snowPlane.rotation.x = -Math.PI / 2; snowPlane.position.y = bottom - 0.075; snowPlane.renderOrder = 2; tree.add(snowPlane);

  // ── trunk (mostly hidden by the needle skirts, visible at the foot) ──────
  const bark = makeBarkTexture();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.23, height - 0.08, 12, 1, true),
    new THREE.MeshStandardMaterial({ map: bark, color: 0xb49a82, roughness: 0.96, metalness: 0.0 })
  );
  trunk.position.y = bottom + 0.04 + (height - 0.08) / 2; tree.add(trunk);
  // exposed root flare
  const root = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.36, 0.44, 12, 1, false), new THREE.MeshStandardMaterial({ map: bark, color: 0xa38a74, roughness: 0.98 }));
  root.position.y = bottom - 0.02; tree.add(root);

  // ── dark inner mass: prevents light leaks and gives solid volume ────────
  const corePts = [];
  for (let i = 0; i <= 22; i++) {
    const h = i / 22;
    corePts.push(new THREE.Vector2(Math.max(0.02, crownRadius(h) * 0.56), bottom + h * height));
  }
  const core = new THREE.Mesh(new THREE.LatheGeometry(corePts, 20), new THREE.MeshLambertMaterial({ color: new THREE.Color(0.018, 0.062, 0.030) }));
  core.scale.z = 0.92; core.position.y = 0; tree.add(core);
  // inner concentric whorls (drawn as dark low cones), layering the silhouette
  const tierGeo = new THREE.ConeGeometry(1, 1, 18, 1, true);
  const tierMat = new THREE.MeshLambertMaterial({ color: new THREE.Color(0.025, 0.095, 0.045), side: THREE.DoubleSide });
  const tiers = new THREE.InstancedMesh(tierGeo, tierMat, 16);
  const dum = new THREE.Object3D();
  for (let i = 0; i < 16; i++) {
    const h = 0.075 + i * 0.057;
    const R = crownRadius(h) * (0.63 + 0.03 * Math.sin(i * 2.1));
    const H = (height / 16) * 2.1;
    dum.position.set(0, bottom + h * height - H * 0.15, 0); dum.scale.set(R, H, R * 0.93); dum.rotation.set(0, i * 1.37, 0); dum.updateMatrix(); tiers.setMatrixAt(i, dum.matrix);
  }
  tree.add(tiers);

  // ── needles: instanced diamond-blade tufts along curved whorls ──────────
  const tuftGeo = buildTuftGeometry(12172026, 19);
  const tuftMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  const instances = [];
  const tmpQ = new THREE.Quaternion(), tmpQ2 = new THREE.Quaternion();
  const Z = new THREE.Vector3(0, 0, 1);
  const TIERS = 25;
  for (let tier = 0; tier < TIERS; tier++) {
    const h = lerp(0.055, 0.988, Math.pow(tier / (TIERS - 1), 0.96));
    const y0 = bottom + h * height;
    const Rbase = crownRadius(h);
    const nb = Math.round(lerp(25, 7.5, Math.pow(h, 0.86)));
    const phase = tier * 2.399963 + 0.4 * Math.sin(tier * 1.3);
    for (let b = 0; b < nb; b++) {
      const theta = phase + (b / nb) * TAU + (rng() - 0.5) * 0.15;
      const outwardR = Rbase * (0.80 + 0.22 * rng()) * (0.95 + 0.07 * Math.sin(theta * 3.0 + tier));
      const r0 = lerp(0.055, 0.018, h);
      const droop = (0.18 + 0.38 * Math.pow(1 - h, 1.05)) * (0.72 + 0.55 * rng());
      const nT = Math.max(4, Math.round(lerp(10, 4.2, h) * (0.85 + 0.32 * rng())));
      const sway = (rng() - 0.5) * 0.12;
      const cosT = Math.cos(theta), sinT = Math.sin(theta);
      for (let j = 0; j < nT; j++) {
        const t = lerp(0.12, 1.0, Math.pow((j + rng() * 0.4) / nT, 0.9));
        const r = lerp(r0, outwardR, t);
        const yy = y0 - droop * Math.pow(t, 1.55) + (rng() - 0.5) * 0.055;
        const ang = theta + sway * t;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const p = new THREE.Vector3(ca * r, yy, sa * r);
        const dr = outwardR - r0;
        const dy = -droop * 1.55 * Math.pow(Math.max(t, 0.02), 0.55);
        const dir = new THREE.Vector3(ca * dr, dy, sa * dr).normalize();
        // jitter the tuft axis: some curl up at the tips like real spruce sprigs
        dir.y += lerp(0.22, -0.1, h) * (t - 0.4) + (rng() - 0.5) * 0.14;
        dir.x += (rng() - 0.5) * 0.12; dir.z += (rng() - 0.5) * 0.12; dir.normalize();
        tmpQ.setFromUnitVectors(Z, dir);
        tmpQ2.setFromAxisAngle(Z, rng() * TAU); tmpQ.multiply(tmpQ2);
        const s = (0.82 + 0.40 * rng()) * (0.82 + 0.3 * (1 - t) * 0.4);
        instances.push({ p, q: tmpQ.clone(), s });
      }
    }
    // a few dark short interior twigs per whorl – fills the outline between boughs
    for (let b = 0; b < Math.round(nb * 0.55); b++) {
      const theta = phase + 1.57 + (b / Math.max(1, Math.round(nb * 0.55))) * TAU + (rng() - 0.5) * 0.3;
      const outwardR = Rbase * (0.48 + 0.25 * rng());
      const droop = (0.1 + 0.25 * (1 - h)) * (0.7 + 0.5 * rng());
      for (let j = 0; j < 2; j++) {
        const t = j === 0 ? 0.35 + rng() * 0.2 : 0.7 + rng() * 0.25;
        const r = outwardR * t, yy = y0 - droop * t - 0.01;
        const p = new THREE.Vector3(Math.cos(theta) * r, yy, Math.sin(theta) * r);
        const dir = new THREE.Vector3(Math.cos(theta), -droop / Math.max(0.1, outwardR) + 0.1, Math.sin(theta)).normalize();
        tmpQ.setFromUnitVectors(Z, dir); tmpQ2.setFromAxisAngle(Z, rng() * TAU); tmpQ.multiply(tmpQ2);
        instances.push({ p, q: tmpQ.clone(), s: 0.70 + 0.26 * rng() });
      }
    }
  }
  const needleMesh = new THREE.InstancedMesh(tuftGeo, tuftMat, instances.length);
  needleMesh.frustumCulled = false;
  const instColor = new THREE.Color();
  for (let i = 0; i < instances.length; i++) {
    const it = instances[i];
    dum.position.copy(it.p); dum.quaternion.copy(it.q); dum.scale.set(it.s, it.s, it.s); dum.updateMatrix();
    needleMesh.setMatrixAt(i, dum.matrix);
    // deep fir green with cool blue-green shadows and occasional new-growth tips
    const cool = rng() < 0.24;
    const hu = cool ? 0.46 + rng() * 0.05 : 0.34 + rng() * 0.07;
    const sat = 0.44 + rng() * 0.27;
    const light = (0.31 + rng() * 0.27) * (cool ? 0.9 : 1.04);
    instColor.setHSL(hu, sat, light);
    // push a little toward emerald/cyan for the rim-lit layers
    instColor.r *= 0.75 + rng() * 0.27; instColor.g *= 0.92 + rng() * 0.20; instColor.b *= 0.74 + rng() * 0.36;
    needleMesh.setColorAt(i, instColor);
  }
  needleMesh.instanceMatrix.needsUpdate = true; if (needleMesh.instanceColor) needleMesh.instanceColor.needsUpdate = true;
  tree.add(needleMesh);

  // ── glass ornaments: ruby, champagne gold, pearl ────────────────────────
  const baubleGeo = new THREE.SphereGeometry(1, 16, 12);
  const baubleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.5, emissive: new THREE.Color(0.055, 0.035, 0.02), emissiveIntensity: 0.5 });
  const ornamentPalette = [
    [0.95, 0.12, 0.13], [0.82, 0.06, 0.10], [0.90, 0.22, 0.18],
    [0.94, 0.66, 0.20], [0.95, 0.78, 0.39], [1.0, 0.88, 0.62],
    [0.82, 0.91, 0.94], [0.55, 0.79, 0.76]
  ];
  const ornaments = [];
  const ORN = 58;
  let guard = 0;
  while (ornaments.length < ORN && guard++ < 500) {
    const h = 0.065 + rng() * 0.865;
    if (h > 0.31 && h < 0.39 && rng() < 0.45) continue;
    const theta = rng() * TAU;
    const ly = bottom + h * height - 0.05 - rng() * 0.16;
    const R = crownRadius(h) * (0.87 + rng() * 0.115);
    const size = (0.09 + Math.pow(rng(), 1.8) * 0.085) * (1 - 0.22 * h);
    const pi = Math.floor(rng() * ornamentPalette.length);
    if (rng() < 0.45) { ornaments.push({ x: Math.cos(theta) * R, y: ly, z: Math.sin(theta) * R, r: size }); }
    // add pairs sometimes for a hand-dressed look
    if (rng() < 0.2) {
      const th2 = theta + 0.14 + rng() * 0.8;
      ornaments.push({ x: Math.cos(th2) * R * 0.96, y: ly - 0.12 - rng() * 0.2, z: Math.sin(th2) * R * 0.96, r: size * (0.72 + rng() * 0.2) });
    }
  }
  const ornMesh = new THREE.InstancedMesh(baubleGeo, baubleMat, ornaments.length);
  const ornColors = []; const ornLights = [];
  for (let i = 0; i < ornaments.length; i++) {
    const o = ornaments[i];
    dum.position.set(o.x, o.y, o.z); dum.quaternion.identity(); dum.scale.setScalar(o.r); dum.updateMatrix(); ornMesh.setMatrixAt(i, dum.matrix);
    const c = ornamentPalette[(i * 7 + 3) % ornamentPalette.length];
    // vary palette deterministically but mix gold/red so both are in every view
    const col = new THREE.Color(c[0], c[1], c[2]);
    // Three r160 Color constructor above treats values as linear working-space values.
    ornMesh.setColorAt(i, col);
    ornColors.push(col);
    // little metal hanger cap
    // (tiny golden bead just above the bauble)
    ornLights.push({ x: o.x, y: o.y, z: o.z, r: o.r, col });
  }
  ornMesh.instanceColor.needsUpdate = true; ornMesh.frustumCulled = false; tree.add(ornMesh);
  // tiny brass caps, one instanced mesh
  const capGeo = new THREE.CylinderGeometry(0.22, 0.30, 0.38, 8);
  const capMat = new THREE.MeshStandardMaterial({ color: new THREE.Color(0.70, 0.50, 0.22), roughness: 0.3, metalness: 0.8 });
  const capMesh = new THREE.InstancedMesh(capGeo, capMat, ornaments.length);
  for (let i = 0; i < ornaments.length; i++) {
    const o = ornaments[i];
    dum.position.set(o.x, o.y + o.r * 0.94, o.z); dum.quaternion.identity(); dum.scale.setScalar(o.r); dum.updateMatrix(); capMesh.setMatrixAt(i, dum.matrix);
  }
  capMesh.frustumCulled = false; tree.add(capMesh);
  // thin curved threads from branch to bauble caps (instanced, very subtle)
  const threadMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.80, 0.65, 0.36), transparent: true, opacity: 0.55, depthWrite: false });
  const threadGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 4);
  const threadMesh = new THREE.InstancedMesh(threadGeo, threadMat, ornaments.length);
  for (let i = 0; i < ornaments.length; i++) {
    const o = ornaments[i]; const tl = 0.12 + rng() * 0.15;
    dum.position.set(o.x, o.y + o.r + tl / 2 - 0.01, o.z); dum.quaternion.identity(); dum.scale.set(1, tl, 1); dum.updateMatrix(); threadMesh.setMatrixAt(i, dum.matrix);
  }
  threadMesh.frustumCulled = false; tree.add(threadMesh);

  // ── fairy lights: two hand-draped spirals + a scatter of tiny stars ─────
  const lightsPos = [], lightsCol = [], lightsSize = [], lightsSeed = [];
  const warmPal = [[1.0, 0.82, 0.48], [1.0, 0.72, 0.36], [1.0, 0.93, 0.76], [1.0, 0.86, 0.61], [1.0, 0.64, 0.37]];
  function addLight(x, y, z, col, size) {
    lightsPos.push(x, y, z); lightsCol.push(col[0], col[1], col[2]); lightsSize.push(size); lightsSeed.push(rng());
  }
  function strand(turns, phase, dir, n, hMin, hMax, offR, size, includeEvery = 1) {
    for (let i = 0; i < n; i++) {
      if (i % includeEvery !== 0) continue;
      const t = i / (n - 1);
      const h = lerp(hMin, hMax, t);
      const theta = phase + dir * t * turns * TAU + 0.18 * Math.sin(t * 29 + phase);
      const R = crownRadius(h) * offR * (0.955 + 0.10 * Math.sin(t * TAU * 7 + phase));
      const y = bottom + h * height - 0.03 + 0.055 * Math.sin(t * 41 + phase);
      const col = warmPal[Math.floor(rng() * warmPal.length)];
      const tw = 0.88 + rng() * 0.26;
      addLight(Math.cos(theta) * R, y, Math.sin(theta) * R, [col[0] * tw, col[1] * tw, col[2] * tw], size * (0.72 + 0.6 * rng()));
    }
  }
  strand(4.6, 0.45, 1, 150, 0.075, 0.965, 1.015, 0.72, 1);
  strand(3.3, 2.2, -1, 105, 0.06, 0.955, 0.985, 0.60, 1);
  strand(2.6, 4.0, 1, 80, 0.085, 0.955, 0.90, 0.48, 1);
  // tiny glints hidden among the needles
  for (let i = 0; i < 85; i++) {
    const h = 0.08 + rng() * 0.86, th = rng() * TAU, R = crownRadius(h) * (0.63 + 0.36 * rng());
    const col = warmPal[Math.floor(rng() * warmPal.length)];
    addLight(Math.cos(th) * R, bottom + h * height - rng() * 0.16, Math.sin(th) * R, col, 0.36 + rng() * 0.33);
  }
  // ornament bloom halos, so the glass balls glow like they do in the reference
  for (const o of ornLights) {
    const c = o.col; addLight(o.x, o.y + o.r * 0.12, o.z, [c.r * 1.35 + 0.08, c.g * 1.15 + 0.03, c.b * 1.10 + 0.02], o.r * (4.2 + rng() * 1.3));
  }
  const lightGeo = new THREE.BufferGeometry();
  lightGeo.setAttribute('position', new THREE.Float32BufferAttribute(lightsPos, 3));
  lightGeo.setAttribute('aCol', new THREE.Float32BufferAttribute(lightsCol, 3));
  lightGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(lightsSize, 1));
  lightGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(lightsSeed, 1));
  const lightsMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 } }, vertexShader: LIGHT_VERT, fragmentShader: LIGHT_FRAG,
    transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending, toneMapped: false
  });
  const lights = new THREE.Points(lightGeo, lightsMat); lights.frustumCulled = false; lights.renderOrder = 5; tree.add(lights);

  // ── ground sparkle dust (tiny static glints on the snow blanket) ────────
  const gp = [], gc = [], gs = [], gseed = [];
  for (let i = 0; i < 190; i++) {
    const a = rng() * TAU, rr = Math.sqrt(rng()) * 3.4;
    gp.push(Math.cos(a) * rr, bottom - 0.055 + rng() * 0.025, Math.sin(a) * rr * 0.62 + 0.15);
    const w = rng() < 0.2;
    gc.push(w ? 1.0 : 0.72, w ? 0.86 : 0.9, w ? 0.58 : 1.0);
    gs.push(0.22 + rng() * 0.68); gseed.push(rng());
  }
  const groundGlintGeo = new THREE.BufferGeometry();
  groundGlintGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3));
  groundGlintGeo.setAttribute('aCol', new THREE.Float32BufferAttribute(gc, 3));
  groundGlintGeo.setAttribute('aSize', new THREE.Float32BufferAttribute(gs, 1));
  groundGlintGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(gseed, 1));
  const glintMat = lightsMat.clone(); glintMat.uniforms = { uTime: { value: 0 }, uPixelRatio: { value: 1 } };
  const glints = new THREE.Points(groundGlintGeo, glintMat); glints.frustumCulled = false; glints.renderOrder = 3; tree.add(glints);

  let strength = 0, target = 0, lastTime = 0;
  let roseMix = 0, pineMix = 0, pineTurn = 0;
  const mix3 = (base, rose, pine, rm, pm) => base.map((v, i) => v + (rose[i] - v) * rm + (pine[i] - v) * pm);

  function resize(w, h, dpr) {
    renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    lightsMat.uniforms.uPixelRatio.value = dpr; glintMat.uniforms.uPixelRatio.value = dpr;
  }

  function update(time, dt, state) {
    dt = Math.min(Math.max(dt, 0.0001), 0.05);
    lastTime = time;
    let t = 0;
    if (state.introT != null) t = 0;                    // 开场是星火弹跳→流光粒子树；实体树留到松雪鎏金里登场
    else if (state.mode === 'greeting') t = 0;
    else if (state.theme === 'pine') t = 1;             // 松雪鎏金：实体树是唯一主角
    // 玫瑰星河 / 极光烟花：永远保持原本的流光粒子圣诞树（t = 0）。
    target = t;
    const rate = t < strength ? 4.2 : (state.introT != null ? 3.0 : 5.0);
    strength += (t - strength) * (1 - Math.exp(-dt * rate));
    if (strength < 0.0012) strength = 0; if (strength > 0.9988) strength = 1;
    if (canvas.style.opacity !== String(strength)) canvas.style.opacity = String(strength);
    if (strength <= 0.002) return;
    // ── 三画风灯光 ────────────────────────────────────────────────
    // aurora: 冷蓝主光 + 翡翠轮廓光；rose: 腮红粉；pine: 鎏金主光 + 暖烛光。
    const rmT = state.theme === 'rose' ? 1 : 0, pmT = state.theme === 'pine' ? 1 : 0;
    roseMix += (rmT - roseMix) * (1 - Math.exp(-dt * 2.6));
    pineMix += (pmT - pineMix) * (1 - Math.exp(-dt * 2.6));
    const K = mix3([0.78, 0.89, 1.0], [1.0, 0.72, 0.85], [1.0, 0.86, 0.61], roseMix, pineMix);
    const R = mix3([0.38, 0.88, 0.72], [0.95, 0.46, 0.76], [0.55, 0.95, 0.60], roseMix, pineMix);
    const W = mix3([1.0, 0.73, 0.45], [1.0, 0.56, 0.60], [1.0, 0.60, 0.24], roseMix, pineMix);
    const S = mix3([1.0, 1.0, 1.0], [1.0, 0.87, 0.94], [0.94, 0.86, 0.70], roseMix, pineMix);
    key.color.setRGB(K[0], K[1], K[2]);
    rim.color.setRGB(R[0], R[1], R[2]);
    warm.color.setRGB(W[0], W[1], W[2]);
    snowMat.color.setRGB(S[0], S[1], S[2]);
    // 松雪鎏金：树会随「手背翻转」/银河盛放加速旋转，其余主题不改朝向。
    if (state.introT == null) pineTurn += dt * state.spin * (state.mode === 'galaxy' ? 0.42 : 0.145) * pineMix;
    // gentle organic sway and breathing
    tree.rotation.y = pineTurn;
    tree.rotation.z = Math.sin(time * 0.31) * 0.010 + Math.sin(time * 0.19 + 1.0) * 0.006;
    tree.scale.setScalar(1 + 0.006 * Math.sin(time * 0.86));
    lightsMat.uniforms.uTime.value = time; glintMat.uniforms.uTime.value = time;
  }

  function render(mainCamera) {
    if (strength <= 0.002) return;
    camera.position.copy(mainCamera.position); camera.quaternion.copy(mainCamera.quaternion);
    camera.fov = mainCamera.fov; camera.aspect = mainCamera.aspect; camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }

  return { renderer, scene, camera, group: tree, update, render, resize, get strength() { return strength; }, get instances() { return instances.length; }, get ornaments() { return ornaments.length; }, get lights() { return lightsPos.length / 3; } };
}
