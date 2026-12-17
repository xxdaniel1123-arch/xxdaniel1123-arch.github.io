// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · 星愿圣诞 — the WebGL world
//  A snowfield of 30k particles, an ice-blue crystal tree, woven light ribbons,
//  a shooting-star heart, fireworks, photo memories and a "noel.js" intro.
// ═══════════════════════════════════════════════════════════════════════════
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { createEvergreen } from './evergreen.js';
import { getDeviceProfile, getFraming, applyDeviceProfile } from './device.js';

const TAU = Math.PI * 2;
export const TREE_BOTTOM = -3.3;
export const TREE_TOP = 3.25;
export const TREE_H = TREE_TOP - TREE_BOTTOM;
export const STAR_Y = 3.64;
export const MEMORY_SCALE = 4.55;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const easeOutBack = (t) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Radius of the stylised Christmas tree at normalised height h (0 bottom → 1 top).
// Five-and-a-bit sawtooth tiers give the tree its characteristic layered skirts.
function treeRadius(h) {
  h = clamp(h, 0, 1);
  const base = 2.28 * Math.pow(1 - h, 0.93) + 0.13;
  const tier = ((h * 5.15 + 0.08) % 1 + 1) % 1;
  const skirt = 0.86 + 0.19 * Math.pow(tier, 0.72);
  return base * skirt;
}

// ─────────────────────────────── GLSL ───────────────────────────────
const POINT_FRAG = /* glsl */`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    float halo = smoothstep(0.5, 0.10, d) * 0.26;
    float a = (pow(core, 2.3) * 0.96 + halo) * vAlpha;
    vec3 col = vColor * (0.55 + 0.95 * core);
    gl_FragColor = vec4(col * a, a);
  }
`;

const TREE_VERT = /* glsl */`
  uniform float uTime, uExpansion, uSpin, uAssemble, uPulse, uPixelRatio, uTreeDim;
  uniform vec3 uTint;
  attribute vec3 aGal, aCol, aRand;
  attribute float aSize, aSeed;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    if (uAssemble < 0.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    float h = clamp((position.y - (${TREE_BOTTOM.toFixed(3)})) / ${TREE_H.toFixed(3)}, 0.0, 1.0);

    // organic breathing of the tree
    vec3 treePos = position;
    treePos.x += sin(uTime * 0.62 + aSeed * 5.0 + h * 5.0) * 0.035;
    treePos.y += cos(uTime * 0.55 + aSeed * 7.0) * 0.025;
    treePos.z += cos(uTime * 0.58 + aSeed * 4.0) * 0.030;

    // galaxy/orbit position, rotating at a radius-dependent speed
    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aSeed * 2.0) * 0.18;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aSeed * 3.0);

    float e = uExpansion;
    vec3 pos = mix(treePos, gp, e);

    // intro: burst out of a swirling cloud and condense into the tree
    float reveal = 1.0;
    if (uAssemble < 0.9999) {
      float asm1 = clamp(uAssemble, 0.0, 1.0);
      vec3 cloud = vec3(aRand.x * 3.9, aRand.y * 2.6 + 0.25, aRand.z * 1.6);
      float sw = uTime * 0.9 + asm1 * 4.0;
      cloud.xz = mat2(cos(sw), -sin(sw), sin(sw), cos(sw)) * cloud.xz;
      vec3 q = mix(cloud, pos, smoothstep(0.12, 1.0, asm1));
      q += normalize(vec3(aRand.x, aRand.y + 0.001, aRand.z)) * sin(asm1 * 3.14159) * 0.62;
      pos = q;
      reveal = smoothstep(0.0, 0.06, asm1);
    }

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;

    float tw = 0.62 + 0.38 * sin(uTime * 1.8 + aSeed * 24.0);
    float ps = aSize * (300.0 / max(1.0, -mv.z)) * (0.8 + 0.32 * tw)
      * (1.0 + 0.30 * e) * (1.0 + uPulse * 1.5) * uPixelRatio;
    gl_PointSize = clamp(ps, 1.0, 46.0 * uPixelRatio);

    vColor = aCol * uTint * (1.04 + 0.30 * e);
    vAlpha = reveal * (0.58 + 0.42 * tw) * (1.0 - 0.12 * e) * uTreeDim * 0.50;
  }
`;

const RIBBON_VERT = /* glsl */`
  uniform float uTime, uExpansion, uSpin;
  attribute vec3 aGal, aCol;
  attribute vec2 aUv;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    vec3 b = position;
    b.y += sin(uTime * 1.25 + aUv.y * 22.0) * 0.028;
    b.x += sin(uTime * 0.5 + aUv.y * 9.0) * 0.020;
    b.z += cos(uTime * 0.45 + aUv.y * 7.0) * 0.018;

    vec3 gp = aGal;
    float r = length(gp.xz);
    float ang = uTime * (0.055 + 0.06 * r) * uSpin;
    float c = cos(ang), s = sin(ang);
    gp.xz = vec2(c * gp.x - s * gp.z, s * gp.x + c * gp.z);
    gp.y += sin(uTime * 0.7 + atan(gp.z, gp.x) * 3.0 + aUv.y * 12.0) * 0.16;
    gp *= 1.0 + 0.035 * sin(uTime * 0.8 + aUv.y * 9.0);

    vec3 pos = mix(b, gp, uExpansion);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    vUv = aUv;
    vColor = aCol;
  }
`;

const RIBBON_FRAG = /* glsl */`
  uniform float uTime, uRibbonAlpha;
  uniform vec3 uTint;
  varying vec2 vUv;
  varying vec3 vColor;
  void main() {
    float x = vUv.x;
    float edge = smoothstep(0.0, 0.34, x) * smoothstep(1.0, 0.66, x);
    float core = pow(edge, 3.0);
    float flow = 0.74 + 0.26 * sin(vUv.y * 80.0 - uTime * 3.2);
    vec3 col = vColor * uTint * (0.58 + 0.92 * core) * flow;
    float a = edge * (0.55 + 0.45 * core) * uRibbonAlpha;
    gl_FragColor = vec4(col * a, a);
  }
`;

const TRACE_VERT = /* glsl */`
  uniform float uProgress, uFade, uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aOffset, aSize;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    if (aOffset > uProgress || uFade <= 0.002) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vColor = vec3(0.0);
      vAlpha = 0.0;
      return;
    }
    vec3 pos = position + vec3(
      sin(uTime * 2.1 + aOffset * 220.0),
      cos(uTime * 1.7 + aOffset * 160.0),
      sin(uTime * 1.3 + aOffset * 90.0)
    ) * 0.014;
    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    float head = smoothstep(uProgress - 0.05, uProgress, aOffset);
    float tw = 0.64 + 0.36 * sin(uTime * 4.0 + aOffset * 640.0);
    gl_PointSize = clamp(aSize * (290.0 / max(1.0, -mv.z)) * (1.0 + head * 0.7) * uPixelRatio, 1.0, 30.0 * uPixelRatio);
    vColor = mix(aCol, vec3(1.0), head * 0.55) * uTint;
    // 星屑尾迹只保留星火身后短短一段：远处的旧弧线会自然暗下去，
    // 这样弹跳看起来是一颗会呼吸的流星，而不是一幅留在屏上的亮线画。
    float tailVis = 1.0 - smoothstep(0.025, 0.235, max(0.0, uProgress - aOffset));
    vAlpha = uFade * (0.62 + 0.38 * tw) * (0.7 + head * 0.6) * tailVis;
  }
`;

const SNOW_VERT = /* glsl */`
  uniform float uTime, uPixelRatio, uSizeMul, uSpreadX;
  uniform vec3 uTint;
  attribute float aSize, aSeed, aShape;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    float fall = mod(position.y - uTime * (0.30 + aSeed * 0.48) + 6.2, 12.4) - 6.2;
    float baseX = position.x * uSpreadX;
    float x = baseX + sin(uTime * (0.18 + aSeed * 0.25) + aSeed * 40.0) * 0.85
      + sin(uTime * 0.11 + aSeed * 6.0) * 0.35;
    float z = position.z + cos(uTime * 0.21 + aSeed * 30.0) * 0.35;
    vec4 mv = modelViewMatrix * vec4(x, fall, z, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (170.0 / max(1.0, -mv.z)) * uPixelRatio * uSizeMul, 1.0, 16.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (1.2 + aSeed * 2.0) + aSeed * 60.0);
    vColor = aCol * uTint;
    vAlpha = (0.28 + 0.5 * aSeed) * tw;
    vShape = aShape;
  }
`;

const SNOW_FRAG = /* glsl */`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShape;
  void main() {
    vec2 p = gl_PointCoord - 0.5;
    if (vShape > 0.72) {
      float m = max(abs(p.x), abs(p.y));
      if (m > 0.44) discard;
      float core = smoothstep(0.44, 0.12, m);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    } else {
      float d = length(p);
      if (d > 0.5) discard;
      float core = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(vColor * vAlpha * core, vAlpha * core);
    }
  }
`;

const STAR_VERT = /* glsl */`
  uniform float uTime, uPixelRatio;
  uniform vec3 uTint;
  attribute float aSize, aSeed;
  attribute vec3 aCol;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (92.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 4.0 * uPixelRatio);
    float tw = 0.55 + 0.45 * sin(uTime * (0.8 + aSeed * 1.8) + aSeed * 55.0);
    vColor = aCol * uTint;
    vAlpha = (0.25 + 0.55 * aSeed) * tw;
  }
`;

const FW_VERT = /* glsl */`
  uniform float uPixelRatio;
  uniform vec3 uTint;
  attribute vec3 aCol;
  attribute float aSize;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = clamp(aSize * (300.0 / max(1.0, -mv.z)) * uPixelRatio, 1.0, 42.0 * uPixelRatio);
    vColor = aCol * uTint;
    vAlpha = 1.0;
  }
`;

// ─────────────────────────────── helpers ───────────────────────────────
function makeGlowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.16, 'rgba(255,255,255,.85)');
  grd.addColorStop(0.4, 'rgba(255,255,255,.28)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function makeFrameTexture() {
  // a small warm Polaroid-like frame with rounded corners, draw in 2x
  const W = 1024, H = 772;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = 24;
  function rr(x, y, w, h, rad) {
    g.beginPath();
    g.moveTo(x + rad, y); g.arcTo(x + w, y, x + w, y + h, rad); g.arcTo(x + w, y + h, x, y + h, rad);
    g.arcTo(x, y + h, x, y, rad); g.arcTo(x, y, x + w, y, rad); g.closePath();
  }
  rr(4, 4, W - 8, H - 8, r);
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, '#fbf2dd'); grd.addColorStop(.5, '#f4e8cd'); grd.addColorStop(1, '#e7d7b6');
  g.fillStyle = grd; g.fill();
  g.lineWidth = 5; g.strokeStyle = 'rgba(132,105,58,.42)'; g.stroke();
  rr(17, 17, W - 34, H - 34, r - 8);
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,.55)'; g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function makeCaptionTexture(text, isCn = false) {
  const W = 1024, H = 128;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  let size = isCn ? 64 : 62;
  const font = isCn ? `${size}px "KaiTi","STKaiti","SimSun",serif` : `italic 500 ${size}px Georgia,"Times New Roman",serif`;
  g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
  while (g.measureText(text).width > 940 && size > 30) { size -= 4; g.font = isCn ? `${size}px "KaiTi","STKaiti","SimSun",serif` : `italic 500 ${size}px Georgia,"Times New Roman",serif`; }
  g.fillStyle = '#58482e';
  g.fillText(text, W / 2, H / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function glowTextureFromCanvas() { return makeGlowTexture(); }

// ─────────────────────────────── main factory ───────────────────────────────
export function createTreeScene(canvas, options = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const DPR_CAP = 1.55;

  // The solid evergreen lives on its own transparent canvas *under* the
  // particle theatre. Both cameras run in lock-step, so the needles, glass
  // baubles and snow blanket inherit every zoom, pan and mode of the scene.
  const evergreenCanvas = document.getElementById('evergreenCanvas') || options.evergreenCanvas || null;
  let evergreen = null;
  if (evergreenCanvas) {
    try { evergreen = createEvergreen(evergreenCanvas); }
    catch (err) { console.warn('NOEL evergreen unavailable:', err); }
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 90);
  camera.position.set(0, 0.05, 15.2);

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(1);
  const renderPass = new RenderPass(scene, camera);
  composer.addPass(renderPass);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(1280, 720), 0.42, 0.34, 0.80);
  composer.addPass(bloomPass);
  composer.addPass(new OutputPass());

  const glowTex = makeGlowTexture();
  const frameTex = makeFrameTexture();
  const textureLoader = new THREE.TextureLoader();
  const rng = mulberry32(20251225);

  // global uniform holders
  const tintUniform = { value: new THREE.Color(1, 1, 1) };
  const themeTintTarget = new THREE.Color(1, 1, 1);
  const ROSE_TINT = new THREE.Color(1.26, 0.56, 1.08);
  const AURORA_TINT = new THREE.Color(1, 1, 1);
  const PINE_TINT = new THREE.Color(1.30, 1.04, 0.70);

  // ── atmosphere: snow + background stars ────────────────────────────────
  function createSnow() {
    const N = 4200;
    const pos = new Float32Array(N * 3), size = new Float32Array(N), seed = new Float32Array(N), shape = new Float32Array(N), col = new Float32Array(N * 3);
    const palette = [[0.78, 0.9, 1.0], [1, 1, 1], [0.66, 0.88, 1.0], [0.88, 0.96, 1.0], [0.78, 0.96, 0.94]];
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (rng() - 0.5) * 23;
      pos[i * 3 + 1] = (rng() - 0.5) * 12.4;
      pos[i * 3 + 2] = -4 + rng() * 6.2;
      size[i] = 0.36 + Math.pow(rng(), 2.4) * 2.2;
      seed[i] = rng();
      shape[i] = rng() < 0.45 ? 0.76 + rng() * 0.2 : 0.0;
      const c = palette[Math.floor(rng() * palette.length)];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aShape', new THREE.BufferAttribute(shape, 1));
    geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 50);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uTint: tintUniform, uSizeMul: { value: 1 }, uSpreadX: { value: 1 } },
      vertexShader: SNOW_VERT, fragmentShader: SNOW_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
    });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 2;
    scene.add(pts); return { pts, mat };
  }
  const snow = createSnow();

  function createBgStars() {
    const N = 1700;
    const pos = new Float32Array(N * 3), size = new Float32Array(N), seed = new Float32Array(N), col = new Float32Array(N * 3);
    const palette = [[0.75, 0.87, 1], [1, 1, 1], [1, 0.9, 0.72], [0.62, 0.85, 1], [0.72, 1, 0.9]];
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (rng() - 0.5) * 28; pos[i * 3 + 1] = (rng() - 0.5) * 11.5; pos[i * 3 + 2] = -12 + rng() * 9;
      size[i] = 0.35 + Math.pow(rng(), 3.0) * 1.2; seed[i] = rng();
      const c = palette[Math.floor(rng() * palette.length)];
      col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 60);
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uTint: tintUniform },
      vertexShader: STAR_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
    });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 1;
    scene.add(pts); return { pts, mat };
  }
  const bgStars = createBgStars();

  // ── the crystal particle tree ────────────────────────────────────────────
  const treeUniforms = {
    uTime: { value: 0 }, uExpansion: { value: 0 }, uSpin: { value: 1 }, uAssemble: { value: 1 },
    uPulse: { value: 0 }, uPixelRatio: { value: 1 }, uTint: tintUniform, uTreeDim: { value: 1 }
  };
  const treeMaterial = new THREE.ShaderMaterial({
    uniforms: treeUniforms, vertexShader: TREE_VERT, fragmentShader: POINT_FRAG,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
  });

  function buildTreePoints() {
    const NEEDLES = 24000, GOLD = 1500, TINSEL = 0;
    const N = NEEDLES + GOLD + TINSEL;
    const pos = new Float32Array(N * 3), gal = new Float32Array(N * 3), col = new Float32Array(N * 3), rnd = new Float32Array(N * 3);
    const size = new Float32Array(N), seed = new Float32Array(N);
    const cool = [[0.78, 0.94, 1.0], [0.52, 0.80, 1.0], [0.93, 0.98, 1.0], [0.60, 0.95, 0.92], [0.74, 0.86, 1.0], [0.86, 0.93, 1.0]];
    const warm = [[1.0, 0.86, 0.62], [1.0, 0.78, 0.48], [1.0, 0.93, 0.78], [1.0, 0.66, 0.52], [1.0, 0.76, 0.84]];
    let i = 0;
    function setGal(idx, h, theta) {
      const gr = 0.95 + (1 - h) * 4.55 + Math.pow(rng(), 2.0) * 0.9;
      const ga = theta + (rng() - 0.5) * 0.32;
      gal[idx * 3] = Math.cos(ga) * gr;
      gal[idx * 3 + 1] = (h - 0.52) * 1.95 + Math.sin(ga * 3.0 + h * 6.0) * 0.24 + (rng() - 0.5) * 0.45;
      gal[idx * 3 + 2] = Math.sin(ga) * gr * 0.55;
    }
    function setRand(idx) {
      rnd[idx * 3] = rng() * 2 - 1; rnd[idx * 3 + 1] = rng() * 2 - 1; rnd[idx * 3 + 2] = rng() * 2 - 1;
    }
    for (let n = 0; n < NEEDLES; n++, i++) {
      const h = Math.pow(rng(), 1.5);
      const theta = rng() * TAU;
      const R = treeRadius(h);
      const q = 0.22 + 0.80 * Math.pow(rng(), 0.42);
      const r = R * q;
      const yy = TREE_BOTTOM + h * TREE_H + (rng() - 0.5) * 0.07;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = yy;
      pos[i * 3 + 2] = Math.sin(theta) * r * 0.92;
      setGal(i, h, theta);
      setRand(i);
      const isWarm = rng() < 0.09;
      const c = (isWarm ? warm : cool)[Math.floor(rng() * (isWarm ? warm.length : cool.length))];
      const br = 0.62 + rng() * 0.5;
      col[i * 3] = c[0] * br; col[i * 3 + 1] = c[1] * br; col[i * 3 + 2] = c[2] * br;
      size[i] = 0.12 + Math.pow(rng(), 2.1) * 0.32;
      seed[i] = rng();
    }
    for (let n = 0; n < GOLD; n++, i++) {
      // glowing ornaments & warm fairy lights sampled on the outer silhouette
      const h = 0.05 + rng() * 0.86;
      const theta = rng() * TAU;
      const R = treeRadius(h) * (0.95 + rng() * 0.07);
      const yy = TREE_BOTTOM + h * TREE_H + (rng() - 0.5) * 0.05;
      pos[i * 3] = Math.cos(theta) * R;
      pos[i * 3 + 1] = yy;
      pos[i * 3 + 2] = Math.sin(theta) * R * 0.92;
      setGal(i, h, theta);
      setRand(i);
      const c = warm[Math.floor(rng() * warm.length)];
      const br = 0.82 + rng() * 0.5;
      col[i * 3] = c[0] * br; col[i * 3 + 1] = c[1] * br; col[i * 3 + 2] = c[2] * br;
      size[i] = 0.40 + Math.pow(rng(), 1.8) * 0.78;
      seed[i] = rng();
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aGal', new THREE.BufferAttribute(gal, 3));
    geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rnd, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 30);
    const pts = new THREE.Points(geo, treeMaterial); pts.frustumCulled = false; pts.renderOrder = 10;
    scene.add(pts); return pts;
  }
  const treePoints = buildTreePoints();

  // ── light ribbons weaving around the tree ────────────────────────────────
  const ribbonUniforms = {
    uTime: { value: 0 }, uExpansion: { value: 0 }, uSpin: { value: 1 }, uRibbonAlpha: { value: 1 }, uTint: tintUniform
  };
  const ribbonMaterial = new THREE.ShaderMaterial({
    uniforms: ribbonUniforms, vertexShader: RIBBON_VERT, fragmentShader: RIBBON_FRAG,
    transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
  });
  const RIBBON_SPECS = [
    { turns: 4.5, dir: 1, bottom: -3.24, top: 3.12, phase: 0.5, width: 0.060, a: [0.78, 0.94, 1.0], b: [0.55, 0.84, 1.0] },
    { turns: 3.25, dir: -1, bottom: -3.28, top: 3.10, phase: 2.2, width: 0.046, a: [0.72, 0.94, 1.0], b: [0.80, 0.98, 0.92] },
    { turns: 5.2, dir: 1, bottom: -3.2, top: 3.06, phase: 4.1, width: 0.034, a: [1.0, 0.86, 0.62], b: [1.0, 0.76, 0.50] },
    { turns: 2.45, dir: -1, bottom: -3.25, top: 3.08, phase: 5.2, width: 0.031, a: [0.78, 0.78, 1.0], b: [0.9, 0.8, 1.0] }
  ];
  function buildRibbon(spec) {
    const segs = 440;
    const verts = (segs + 1) * 2;
    const pos = new Float32Array(verts * 3), gal = new Float32Array(verts * 3), col = new Float32Array(verts * 3), uv = new Float32Array(verts * 2);
    const index = [];
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const y = lerp(spec.bottom, spec.top, t);
      const h = clamp((y - TREE_BOTTOM) / TREE_H, 0, 1);
      const R = Math.max(treeRadius(h) * 1.012, 0.085);
      const ang = spec.phase + spec.dir * t * spec.turns * TAU + 0.13 * Math.sin(t * 11 + spec.phase * 1.7);
      const cx = Math.cos(ang) * R, cz = Math.sin(ang) * R * 0.93;
      const cy = y + Math.sin(t * 26 + spec.phase) * 0.035;
      const half = spec.width * 0.5;
      const idx0 = s * 2, idx1 = s * 2 + 1;
      pos[idx0 * 3] = cx; pos[idx0 * 3 + 1] = cy - half; pos[idx0 * 3 + 2] = cz;
      pos[idx1 * 3] = cx; pos[idx1 * 3 + 1] = cy + half; pos[idx1 * 3 + 2] = cz;
      const gr = 0.95 + (1 - h) * 4.55;
      const ga = ang * 0.94 + 0.25;
      for (const idx of [idx0, idx1]) {
        gal[idx * 3] = Math.cos(ga) * gr;
        gal[idx * 3 + 1] = (h - 0.52) * 1.95 + Math.sin(ga * 3.0 + h * 6.0) * 0.24;
        gal[idx * 3 + 2] = Math.sin(ga) * gr * 0.55;
      }
      const mixv = 0.5 + 0.5 * Math.sin(t * TAU * 2.2 + spec.phase * 2);
      const ca = spec.a, cb = spec.b;
      const cc = [lerp(ca[0], cb[0], mixv), lerp(ca[1], cb[1], mixv), lerp(ca[2], cb[2], mixv)];
      for (const idx of [idx0, idx1]) {
        col[idx * 3] = cc[0]; col[idx * 3 + 1] = cc[1]; col[idx * 3 + 2] = cc[2];
      }
      uv[idx0 * 2] = 0; uv[idx0 * 2 + 1] = t; uv[idx1 * 2] = 1; uv[idx1 * 2 + 1] = t;
      if (s < segs) index.push(idx0, idx1, idx0 + 2, idx1, idx1 + 2, idx0 + 2);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aGal', new THREE.BufferAttribute(gal, 3));
    geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aUv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(index);
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 30);
    const m = new THREE.Mesh(geo, ribbonMaterial); m.frustumCulled = false; m.renderOrder = 11; scene.add(m); return m;
  }
  const ribbons = RIBBON_SPECS.map(buildRibbon);

  // ── top star ─────────────────────────────────────────────────────────────
  const starGroup = new THREE.Group();
  function starShape(outer, inner) {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 === 0 ? outer : inner;
      const a = Math.PI / 2 + i * Math.PI / 5;
      const x = Math.cos(a) * rad, y = Math.sin(a) * rad;
      if (i === 0) shape.moveTo(x, y); else shape.lineTo(x, y);
    }
    shape.closePath(); return shape;
  }
  {
    const geo = new THREE.ShapeGeometry(starShape(0.55, 0.225));
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 1.05, 0.68), transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
    const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 14; starGroup.add(mesh);
    const geo2 = new THREE.ShapeGeometry(starShape(0.68, 0.28));
    const mat2 = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.48, 0.42, 0.28), transparent: true, opacity: 0.32, side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
    const mesh2 = new THREE.Mesh(geo2, mat2); mesh2.rotation.z = Math.PI / 5; mesh2.renderOrder = 14; starGroup.add(mesh2);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.0, 0.86, 0.6), transparent: true, opacity: 0.36, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
    halo.scale.set(2.7, 2.7, 1); halo.renderOrder = 13; starGroup.add(halo);
    starGroup.position.set(0, STAR_Y, 0.12);
    scene.add(starGroup);
  }

  // ── ground halo rings ────────────────────────────────────────────────────
  const ringUniforms = [];
  function makeRing(radius, tube, opacity, color) {
    const geo = new THREE.RingGeometry(radius, radius + tube, 140, 1);
    const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color[0], color[1], color[2]), transparent: true, opacity, side: THREE.DoubleSide, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
    const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.y = -3.72; m.renderOrder = 3; scene.add(m); return m;
  }
  const rings = [makeRing(1.65, 0.012, 0.24, [0.55, 0.88, 1.0]), makeRing(2.25, 0.01, 0.13, [0.7, 0.85, 1.0]), makeRing(2.95, 0.008, 0.08, [0.8, 0.78, 1.0])];
  const ringBase = [1.65, 2.25, 2.95];

  // ── photo memories ───────────────────────────────────────────────────────
  const PHOTO_W = 1.0, PHOTO_H = 2 / 3;
  const TOTAL_W = 1.17, TOTAL_H = 0.882;
  const PHOTO_CY = 0.0475, CAPTION_Y = -0.360;
  const photos = [];
  const photoGroup = new THREE.Group(); scene.add(photoGroup);

  // Layout is the NOEL signature; captions and images come from the gift doc.
  const MEMORY_LAYOUT = [
    { caption: 'Winter at the cabin', src: 'assets/photos/photo-1.jpg', x: -2.30, y: 0.34, rot: 0.10, s: 0.86 },
    { caption: 'Christmas market', src: 'assets/photos/photo-2.jpg', x: 1.66, y: 1.63, rot: -0.10, s: 0.80 },
    { caption: 'By the fireplace', src: 'assets/photos/photo-3.jpg', x: 2.02, y: -0.87, rot: 0.09, s: 0.85 },
    { caption: 'First snow wish', src: 'assets/photos/photo-4.jpg', x: -2.26, y: -1.62, rot: -0.11, s: 0.88 },
    { caption: 'Christmas Eve feast', src: 'assets/photos/photo-5.jpg', x: -0.30, y: -2.37, rot: 0.06, s: 0.83 },
    { caption: 'Reindeer in the pines', src: 'assets/photos/photo-6.jpg', x: 2.20, y: -2.24, rot: -0.08, s: 0.85 },
    { caption: 'A walk in the snow', src: 'assets/photos/photo-7.jpg', x: -1.52, y: 2.13, rot: -0.07, s: 0.76 },
    { caption: 'Gifts & wonder', src: 'assets/photos/photo-8.jpg', x: 2.26, y: 0.42, rot: 0.11, s: 0.82 },
    // Four extra outer-arc portraits turn the original octet into a fuller
    // twelve-photo halo. They sit between the existing cards, never on the star.
    { caption: 'Snowlight', src: 'assets/photos/photo-7.jpg', x: -3.08, y: 1.30, rot: -0.05, s: 0.72 },
    { caption: 'Golden hour', src: 'assets/photos/photo-2.jpg', x: 3.08, y: 1.30, rot: 0.05, s: 0.72 },
    { caption: 'Warm wishes', src: 'assets/photos/photo-3.jpg', x: -3.08, y: -0.78, rot: 0.05, s: 0.72 },
    { caption: 'Winter glow', src: 'assets/photos/photo-6.jpg', x: 3.08, y: -1.56, rot: -0.05, s: 0.72 }
  ];
  const supplied = Array.isArray(options.photos) && options.photos.length
    ? options.photos.slice(0, 12)
    : MEMORY_LAYOUT.map(m => ({ src: m.src, caption: m.caption, isCn: false }));
  const DEFAULT_MEMORIES = supplied.map((p, i) => ({
    ...MEMORY_LAYOUT[i],
    src: p.src || MEMORY_LAYOUT[i].src,
    caption: p.caption || MEMORY_LAYOUT[i].caption,
    isCn: !!p.isCn
  }));

  const haloColors = [[0.7, 0.9, 1.0], [1.0, 0.88, 0.62], [0.8, 0.9, 1.0], [1.0, 0.86, 0.66]];

  function createPhoto({ src, caption, cn = '', compact, gal, isCn = false }) {
    const index = photos.length;
    const group = new THREE.Group();
    const haloColor = haloColors[index % haloColors.length];
    const haloMat = new THREE.MeshBasicMaterial({ map: glowTex, color: new THREE.Color(...haloColor), transparent: true, opacity: 0.5, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending });
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2.5), haloMat); halo.position.z = -0.035; group.add(halo);

    const bgMat = new THREE.MeshBasicMaterial({ map: frameTex, transparent: true, opacity: 1, depthTest: false, depthWrite: false });
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(TOTAL_W, TOTAL_H), bgMat); bg.position.z = 0.0; group.add(bg);

    const photoMat = new THREE.MeshBasicMaterial({ color: 0x1c2c34, transparent: true, opacity: 1, depthTest: false, depthWrite: false });
    const photoMesh = new THREE.Mesh(new THREE.PlaneGeometry(PHOTO_W, PHOTO_H), photoMat); photoMesh.position.set(0, PHOTO_CY, 0.005); group.add(photoMesh);

    const capTex = makeCaptionTexture(caption || 'A memory to keep', isCn);
    const capMat = new THREE.MeshBasicMaterial({ map: capTex, transparent: true, opacity: 1, depthTest: false, depthWrite: false });
    const capMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.115), capMat); capMesh.position.set(0, CAPTION_Y, 0.007); group.add(capMesh);

    group.visible = false; group.scale.setScalar(compact.s);
    photoGroup.add(group);

    // async photo texture
    let loaded = false;
    const tex = textureLoader.load(src, () => {
      loaded = true;
      tex.colorSpace = THREE.SRGBColorSpace;
      photoMat.map = tex; photoMat.color.set(0xffffff); photoMat.needsUpdate = true;
    }, undefined, () => { /* fallback solid colour remains */ });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.repeat.set(1, 0.8889); tex.offset.set(0, 0.0556);
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    const baseOrder = 100 + index * 6;
    halo.renderOrder = baseOrder; bg.renderOrder = baseOrder + 1; photoMesh.renderOrder = baseOrder + 2; capMesh.renderOrder = baseOrder + 3;

    const p = {
      index, group, halo, bg, photoMesh, capMesh, haloMat, bgMat, photoMat, capMat, tex,
      meta: { src, caption, cn },
      compact, gal,
      alpha: 0, targetAlpha: 0,
      curPos: new THREE.Vector3(compact.x, compact.y, 0.55),
      curScale: compact.s, curRot: compact.rot,
      order: baseOrder, isSelected: false, loaded: false
    };
    photos.push(p);
    return p;
  }

  function buildDefaultPhotos() {
    DEFAULT_MEMORIES.forEach((m, i) => {
      const gal = {
        r: 2.9 + ((i * 7 + 3) % 5) * 0.40,
        ang: 0.75 + i * 2.399,
        y: (i % 2 === 0 ? -1 : 1) * (0.35 + (i % 4) * 0.32),
        phase: i * 1.37
      };
      createPhoto({ src: m.src, caption: m.caption, isCn: m.isCn, compact: { x: m.x, y: m.y, rot: m.rot, s: m.s }, gal });
    });
  }
  buildDefaultPhotos();

  function extraCompact(index) {
    const slot = MEMORY_LAYOUT[index % MEMORY_LAYOUT.length];
    return { x: slot.x, y: slot.y, rot: slot.rot, s: slot.s };
  }

  function addPhoto({ src, caption, cn = '', isCn = false }) {
    if (photos.length >= MEMORY_LAYOUT.length) return null;
    const index = photos.length;
    const compact = extraCompact(index);
    const gal = { r: 2.8 + ((index * 3) % 5) * 0.42, ang: index * 2.399 + 0.5, y: ((index * 0.618) % 1 - 0.5) * 2.2, phase: index * 1.13 };
    return createPhoto({ src, caption, cn, compact, gal, isCn });
  }

  // ── intro: shooting star, heart trace, burst ─────────────────────────────
  const HEART_S = 0.122, HEART_CY = 0.62;
  function heartXY(t) {
    const st = Math.sin(t), ct = Math.cos(t);
    const x = 16 * st * st * st;
    const y = 13 * ct - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    // mirror horizontally so the star zips clockwise from the top dip
    return { x: -x * HEART_S, y: y * HEART_S + HEART_CY };
  }
  function buildTraceFromCurve(curve, count, opts) {
    const pos = new Float32Array(count * 3), off = new Float32Array(count), size = new Float32Array(count), col = new Float32Array(count * 3);
    const palette = opts.palette;
    for (let i = 0; i < count; i++) {
      const u = rng();
      const p = curve.getPointAt(u);
      const p2 = curve.getPointAt(Math.min(1, u + 0.004));
      const dx = p2.x - p.x, dy = p2.y - p.y;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const j = (rng() + rng() + rng() - 1.5) / 1.5; // triangular-ish fuzz
      const jitterZ = (rng() - 0.5) * 0.14;
      pos[i * 3] = p.x + nx * j * opts.thickness + (rng() - 0.5) * 0.025;
      pos[i * 3 + 1] = p.y + ny * j * opts.thickness + (rng() - 0.5) * 0.025;
      pos[i * 3 + 2] = jitterZ;
      off[i] = clamp(u + (rng() - 0.5) * 0.006, 0, 1);
      size[i] = opts.size * (0.5 + Math.pow(rng(), 2.0) * 1.5);
      const c = palette[Math.floor(rng() * palette.length)];
      const br = 0.68 + rng() * 0.5;
      col[i * 3] = c[0] * br; col[i * 3 + 1] = c[1] * br; col[i * 3 + 2] = c[2] * br;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aOffset', new THREE.BufferAttribute(off, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aCol', new THREE.BufferAttribute(col, 3));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 30);
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uProgress: { value: 0 }, uFade: { value: 1 }, uTime: { value: 0 }, uPixelRatio: { value: 1 },
        uTint: { value: new THREE.Color(1, 1, 1) }
      },
      vertexShader: TRACE_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
    });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 15; scene.add(pts);
    return { pts, mat };
  }

  class HeartCurve extends THREE.Curve {
    getPoint(t, target = new THREE.Vector3()) {
      const p = heartXY(t * TAU); return target.set(p.x, p.y, 0.15);
    }
  }
  const heartCurve = new HeartCurve();
  const HEART_COUNT = 5600;
  const heart = buildTraceFromCurve(heartCurve, HEART_COUNT, {
    thickness: 0.095, size: 0.85,
    palette: [[0.72, 0.92, 1.0], [0.92, 0.98, 1.0], [0.58, 0.80, 1.0], [0.80, 1.0, 0.97], [0.85, 0.82, 1.0]]
  });

  // ✦ NOEL 原创开场「星跃成林」
  // 一枚星火像在无形的雪地上蹦跳：落下、弹起、再落下，每一脚都溅起
  // 一圈星辉；它沿着夜色一路跳到右侧，再纵身跃回画面中央化作星种。
  // 星种化作漫天星屑，星屑旋转着凝成原本那棵流光粒子圣诞树。
  // （以下轨迹为归一化世界坐标，时间单位秒。）
  const BOUNCE_START = 0.12, BOUNCE_END = 4.22, BOUNCE_GROUND = -1.55;
  const BOUNCE_TIMES = [0.12, 0.86, 1.575, 2.272, 2.969, 3.646, 4.22];
  const BOUNCE_GROUND_X = [-3.05, -1.55, -0.05, 1.50, 3.05];
  const BOUNCE_ARCS = [0, 2.70, 2.95, 2.65, 3.00, 0];

  function bounceAtTime(t, target = new THREE.Vector3()) {
    const tt = clamp(t, BOUNCE_START, BOUNCE_END);
    let i = 0;
    while (i < BOUNCE_TIMES.length - 2 && tt > BOUNCE_TIMES[i + 1]) i++;
    const a = BOUNCE_TIMES[i], b = BOUNCE_TIMES[i + 1];
    const u = clamp((tt - a) / (b - a), 0, 1);
    let x, y;
    if (i === 0) {
      // 从左上角轻轻坠下，第一脚落在左侧雪面
      x = lerp(-4.05, -3.05, u);
      y = lerp(3.25, BOUNCE_GROUND, u * u);
    } else if (i <= 4) {
      // 四次干脆的弹跳：横向匀速，高度是干净的抛物线
      x = lerp(BOUNCE_GROUND_X[i - 1], BOUNCE_GROUND_X[i], u);
      y = BOUNCE_GROUND + BOUNCE_ARCS[i] * Math.sin(Math.PI * u);
    } else {
      // 最后一跃：从最右端跳回树心上方，变成发光的星种
      const e = u * u * (3 - 2 * u);
      x = lerp(3.05, 0, e);
      y = lerp(BOUNCE_GROUND, 2.65, u) + 1.30 * Math.sin(Math.PI * u);
    }
    return target.set(x, y, 0.12);
  }

  class BounceCurve extends THREE.Curve {
    getPoint(u, target = new THREE.Vector3()) {
      return bounceAtTime(BOUNCE_START + clamp(u, 0, 1) * (BOUNCE_END - BOUNCE_START), target);
    }
    // 星屑沿弹跳轨迹按时间均匀铺开：顶点处速度慢，光点自然更密
    getPointAt(u, target = new THREE.Vector3()) { return this.getPoint(u, target); }
  }
  const flightCurve = new BounceCurve();
  const flightTrail = buildTraceFromCurve(flightCurve, 2600, {
    thickness: 0.043, size: 1.05,
    palette: [[1.0, 0.96, 0.82], [1.0, 0.82, 0.47], [0.70, 0.94, 1.0], [0.84, 0.89, 1.0], [1.0, 0.90, 0.63], [0.74, 1.0, 0.94]]
  });

  const ascPts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const ang = Math.PI * 0.22 + t * TAU * 2.55;
    const rr = lerp(2.42, 0.26, Math.pow(t, 0.8));
    ascPts.push(new THREE.Vector3(Math.cos(ang) * rr, lerp(2.72, TREE_BOTTOM + 0.10, t), Math.sin(ang) * rr * 0.62));
  }
  const ascCurve = new THREE.CatmullRomCurve3(ascPts, false, 'catmullrom', 0.4);
  const ascTrail = buildTraceFromCurve(ascCurve, 2600, {
    thickness: 0.06, size: 0.94,
    palette: [[1.0, 0.92, 0.7], [0.78, 0.95, 1.0], [0.7, 0.9, 1.0], [1.0, 0.79, 0.46]]
  });
  ascTrail.pts.visible = false;
  flightTrail.pts.visible = false;

  const flightSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1.8, 1.9, 2.0), transparent: true, opacity: 0.95, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  flightSprite.scale.set(1.15, 1.15, 1); flightSprite.renderOrder = 17; flightSprite.visible = false; scene.add(flightSprite);
  const flightCore = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(3.0, 3.0, 3.2), transparent: true, opacity: 0.9, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  flightCore.scale.set(0.42, 0.42, 1); flightCore.renderOrder = 18; flightCore.visible = false; flightSprite.add(flightCore);
  // The core child scale is local to the parent (which is already scaled 1.15) — good enough.

  // a transient soft flash (for bursts & star birth)
  const flashSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: new THREE.Color(1, 1, 1), transparent: true, opacity: 0, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending }));
  flashSprite.scale.set(1, 1, 1); flashSprite.visible = false; flashSprite.renderOrder = 20; scene.add(flashSprite);
  const flashState = { life: 0, max: 1, size: 5, r: 1, g: 1, b: 1 };

  // ── fireworks (CPU-simulated spark points) ───────────────────────────────
  const FW_MAX = 9000;
  const fwPos = new Float32Array(FW_MAX * 3), fwCol = new Float32Array(FW_MAX * 3), fwSize = new Float32Array(FW_MAX);
  const fwGeo = new THREE.BufferGeometry();
  fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3).setUsage(THREE.DynamicDrawUsage));
  fwGeo.setAttribute('aCol', new THREE.BufferAttribute(fwCol, 3).setUsage(THREE.DynamicDrawUsage));
  fwGeo.setAttribute('aSize', new THREE.BufferAttribute(fwSize, 1).setUsage(THREE.DynamicDrawUsage));
  fwGeo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 40);
  const fwMat = new THREE.ShaderMaterial({
    uniforms: { uPixelRatio: { value: 1 }, uTint: tintUniform },
    vertexShader: FW_VERT, fragmentShader: POINT_FRAG, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending
  });
  const fwPoints = new THREE.Points(fwGeo, fwMat); fwPoints.frustumCulled = false; fwPoints.renderOrder = 16; scene.add(fwPoints);
  const fwParticles = [];
  const HEART_PALETTE = ['#9fe8ff', '#ffffff', '#ffe2a0', '#c6b1ff', '#8fdfff'];
  const GOLD_PALETTE = ['#ffe1a4', '#ffd07a', '#fff3d4', '#ffbf86'];
  const ROSE_PALETTE = ['#ffa7d6', '#ffd0e8', '#ffe5c2', '#c7b2ff'];
  const parseColors = (hexes) => hexes.map(h => new THREE.Color(h));

  const COLOR = {
    ice: parseColors(['#9fe8ff', '#e8f8ff', '#74d8ff', '#b8edff']),
    white: parseColors(['#ffffff', '#e8f4ff', '#d6e6ff']),
    gold: parseColors(GOLD_PALETTE),
    rose: parseColors(ROSE_PALETTE),
    lilac: parseColors(['#c7b1ff', '#e5d0ff', '#9fb8ff', '#ffffff']),
    teal: parseColors(['#8fffe3', '#c9fff4', '#6fdfff', '#ffffff'])
  };

  function spawnBurst(opts) {
    const { x = 0, y = 0, z = 0, count = 400, speed = 2.2, colors = COLOR.ice, life = 1.8, gravity = 0.45, drag = 1.1, size = 0.22, ring = 0, spread = 0.3 } = opts;
    for (let i = 0; i < count; i++) {
      if (fwParticles.length >= FW_MAX) break;
      let vx, vy, vz;
      if (Math.random() < ring) {
        // a tilted circular ring
        const a = Math.random() * TAU, tilt = Math.random() * 0.9 + 0.25, roll = Math.random() * TAU;
        const cx = Math.cos(a), cy = Math.sin(a) * tilt;
        vx = cx * Math.cos(roll) - cy * Math.sin(roll); vy = cx * Math.sin(roll) + cy * Math.cos(roll); vz = (Math.random() - 0.5) * 0.18;
      } else {
        const theta = Math.random() * TAU, phi = Math.acos(2 * Math.random() - 1), rr = Math.sin(phi);
        vx = rr * Math.cos(theta); vy = Math.cos(phi) * 0.92; vz = rr * Math.sin(theta) * 0.62;
      }
      const sp = speed * (0.28 + Math.pow(Math.random(), 0.62) * 0.78);
      const c = colors[Math.floor(Math.random() * colors.length)];
      const br = 0.72 + Math.random() * 0.6;
      const l = life * (0.62 + Math.random() * 0.44);
      fwParticles.push({
        x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread, z: z + (Math.random() - 0.5) * spread * 0.8,
        vx: vx * sp, vy: vy * sp, vz: vz * sp,
        life: l, maxLife: l, gravity, drag,
        r: c.r * br, g: c.g * br, b: c.b * br,
        size: size * (0.5 + Math.pow(Math.random(), 1.5) * 1.35)
      });
    }
  }

  let ambientTimer = 1.2;
  function spawnAmbient() {
        const rose = this.theme === 'rose';
        const pine = this.theme === 'pine';
        const greeting = this.mode === 'greeting';
        const pal = greeting ? COLOR.gold : (rose ? ROSE_PALETTE : (pine ? GOLD_PALETTE : (Math.random() < 0.5 ? GOLD_PALETTE : ['#9fe8ff', '#d8f2ff', '#ffe2a0'])));
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = side * (2.8 + Math.random() * 2.2);
    const y = 1.35 + Math.random() * 1.85;
    spawnBurst({ x, y, z: -0.4 - Math.random(), count: 300 + Math.floor(Math.random() * 120), speed: 1.35 + Math.random() * 0.75, colors: greeting ? pal : parseColors(pal), life: 1.7 + Math.random() * 0.5, gravity: 0.32, drag: 1.25, size: 0.17, ring: 0.18 });
  }

  function updateFireworks(dt) {
    let n = fwParticles.length;
    for (let i = n - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.life -= dt;
      if (p.life <= 0) {
        fwParticles[i] = fwParticles[n - 1]; fwParticles.pop(); n--; continue;
      }
      const d = Math.exp(-p.drag * dt);
      p.vx *= d; p.vy *= d; p.vz *= d;
      p.vy -= p.gravity * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    }
    n = fwParticles.length;
    for (let i = 0; i < n; i++) {
      const p = fwParticles[i];
      const k = clamp(p.life / p.maxLife, 0, 1);
      const fade = Math.pow(k, 0.72);
      // little late flicker
      const fl = 0.86 + 0.14 * Math.sin(p.life * 40 + i * 1.7);
      fwPos[i * 3] = p.x; fwPos[i * 3 + 1] = p.y; fwPos[i * 3 + 2] = p.z;
      fwCol[i * 3] = p.r * fade * fl; fwCol[i * 3 + 1] = p.g * fade * fl; fwCol[i * 3 + 2] = p.b * fade * fl;
      fwSize[i] = p.size * (0.45 + 0.55 * k);
    }
    fwGeo.setDrawRange(0, n);
    fwGeo.attributes.position.needsUpdate = true;
    fwGeo.attributes.aCol.needsUpdate = true;
    fwGeo.attributes.aSize.needsUpdate = true;
  }
  function clearFireworks() { fwParticles.length = 0; fwGeo.setDrawRange(0, 0); }

  function spawnFlash(x, y, z, size, r, g, b, duration = 0.6) {
    flashSprite.position.set(x, y, z);
    flashState.life = duration; flashState.max = duration; flashState.size = size; flashState.r = r; flashState.g = g; flashState.b = b;
    flashSprite.visible = true;
  }

  // ── public state ─────────────────────────────────────────────────────────
  const state = {
    mode: 'intro', introT: null, introPrev: -1,
    expansion: 0, expansionTarget: 0, spin: 1, spinTarget: 1,
    selected: -1, theme: 'aurora', turbo: false, memoryZoom: 1,
    pointerX: 0, pointerY: 0, hoverIndex: -1,
    time: 0, greetDim: 1, startTime: 0,
    ambientTimer: 1.2, introEventIdx: 0,
    distanceScale: 1, viewAspect: 1.777, width: 1280, height: 720, dpr: 1, phone: false,
    device: 'desktop', touch: false, frame: null
  };

  const BOUNCE_HITS = [
    { t: 0.86, x: -3.05, colors: COLOR.gold.concat(COLOR.white, COLOR.ice) },
    { t: 1.575, x: -1.55, colors: COLOR.white.concat(COLOR.teal, COLOR.gold) },
    { t: 2.272, x: -0.05, colors: COLOR.ice.concat(COLOR.lilac, COLOR.white) },
    { t: 2.969, x: 1.50, colors: COLOR.white.concat(COLOR.gold, COLOR.rose) },
    { t: 3.646, x: 3.05, colors: COLOR.gold.concat(COLOR.white, COLOR.teal) }
  ];
  const INTRO_BURSTS = [
    { t: BOUNCE_START, x: -4.05, y: 3.25, z: 0.25, count: 70, speed: 0.72, colors: COLOR.white.concat(COLOR.gold), life: 0.8, gravity: 0.015, drag: 1.8, size: 0.15, ring: 0.05, spread: 0.03 },
    ...BOUNCE_HITS.map((h, i) => ({
      // 每一次落地都溅开一朵扁平的星环：像有弹性的星屑涟漪
      t: h.t, x: h.x, y: BOUNCE_GROUND, z: 0.25 - i * 0.02, count: 230 + i * 35,
      speed: 1.55 + i * 0.10, colors: h.colors, life: 1.12, gravity: 0.12, drag: 1.6,
      size: 0.17, ring: 0.74, spread: 0.04
    })),
    { t: BOUNCE_END, x: 0, y: 2.65, z: 0.25, count: 1150, speed: 3.05, colors: COLOR.gold.concat(COLOR.white, COLOR.ice, COLOR.teal), life: 1.85, gravity: 0.10, drag: 1.32, size: 0.20, ring: 0.44, spread: 0.08 },
    { t: 4.38, x: 0, y: 2.65, z: 0.1, count: 600, speed: 2.2, colors: COLOR.lilac.concat(COLOR.ice, COLOR.white), life: 1.8, gravity: 0.11, drag: 1.36, size: 0.18, ring: 0.68, spread: 0.05 },
    { t: 5.32, x: 0, y: TREE_BOTTOM + 0.16, z: 0.3, count: 560, speed: 1.65, colors: COLOR.gold.concat(COLOR.white, COLOR.teal), life: 1.7, gravity: 0.16, drag: 1.3, size: 0.18, ring: 0.55, spread: 0.35 },
    { t: 6.58, x: 0, y: STAR_Y, z: 0.6, count: 400, speed: 1.45, colors: COLOR.gold.concat(COLOR.white, COLOR.teal), life: 1.45, gravity: 0.04, drag: 1.5, size: 0.19, ring: 0.16 }
  ];
  const INTRO_FLASHES = [
    { t: BOUNCE_START, x: -4.05, y: 3.25, z: 0.2, size: 1.9, r: 0.93, g: 0.97, b: 1.0, dur: 0.38 },
    ...BOUNCE_HITS.map((h, i) => ({ t: h.t, x: h.x, y: BOUNCE_GROUND, z: 0.15, size: 2.8, r: 1.0, g: 0.93 - i * 0.015, b: 0.72 + i * 0.04, dur: 0.25 })),
    { t: BOUNCE_END, x: 0, y: 2.65, z: 0.2, size: 8.2, r: 1.0, g: 0.91, b: 0.68, dur: 0.62 },
    { t: 4.38, x: 0, y: 2.65, z: 0.1, size: 5.0, r: 0.65, g: 0.92, b: 1.0, dur: 0.5 },
    { t: 5.32, x: 0, y: TREE_BOTTOM + 0.4, z: 0.2, size: 5.8, r: 1.0, g: 0.86, b: 0.6, dur: 0.7 },
    { t: 6.58, x: 0, y: STAR_Y, z: 0.8, size: 3.8, r: 1.0, g: 0.9, b: 0.65, dur: 0.65 }
  ];

  function resetIntro() {
    state.introT = 0; state.introPrev = -1; state.introEventIdx = 0;
    state.expansion = 0; state.expansionTarget = 0; state.spin = 1; state.spinTarget = 1;
    state.selected = -1; state.mode = 'intro'; state.ambientTimer = 1.2;
    clearFireworks(); flashState.life = 0; flashSprite.visible = false;
    heart.mat.uniforms.uProgress.value = 0; heart.mat.uniforms.uFade.value = 0;
    flightTrail.mat.uniforms.uProgress.value = 0; flightTrail.mat.uniforms.uFade.value = 0;
    flightTrail.pts.visible = false; flightSprite.visible = false; flightCore.visible = false;
    ascTrail.mat.uniforms.uProgress.value = 0; ascTrail.mat.uniforms.uFade.value = 0;
    ascTrail.pts.visible = false;
    treeUniforms.uAssemble.value = -1;
    ribbonUniforms.uRibbonAlpha.value = 0;
    rings.forEach(r => { r.visible = false; });
    photos.forEach(p => { p.alpha = 0; p.targetAlpha = 0; p.group.visible = false; });
  }

  function setMode(mode) {
    state.mode = mode;
    if (mode === 'memory' && state.selected < 0) state.selected = photos.length ? 0 : -1;
    if (mode !== 'memory') {
      if (mode !== 'greeting' && mode !== 'galaxy') state.selected = -1;
    }
  }

  function setSelected(index) {
    if (index === state.selected) return;
    state.selected = index;
    if (index < 0) { photos.forEach(p => { p.isSelected = false; }); return; }
    photos.forEach(p => { p.isSelected = p.index === index; });
    const sel = photos[index];
    if (sel) {
      const base = 2000;
      sel.halo.renderOrder = base; sel.bg.renderOrder = base + 1; sel.photoMesh.renderOrder = base + 2; sel.capMesh.renderOrder = base + 3;
    }
  }

  function clearSelectedOrder(p) {
    if (p === photos[state.selected]) return;
    const base = p.order;
    p.halo.renderOrder = base; p.bg.renderOrder = base + 1; p.photoMesh.renderOrder = base + 2; p.capMesh.renderOrder = base + 3;
  }

  // ── resize ───────────────────────────────────────────────────────────────
  function resize() {
    const w = window.innerWidth, h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
    state.width = w; state.height = h; state.dpr = dpr; state.viewAspect = w / h;
    // Device detection is capability + UA based and drives the framing, not
    // just a width breakpoint: portrait phones fit the crown to their narrow
    // screen, computers and landscape screens fit the whole tree to height.
    const profile = applyDeviceProfile(getDeviceProfile());
    state.profile = profile;
    state.device = profile.kind;
    state.touch = profile.touch;
    state.phone = profile.portraitPhone;
    state.frame = getFraming(profile);
    state.distanceScale = Math.max(1, 1.58 / state.viewAspect);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(w, h);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    if (evergreen) evergreen.resize(w, h, dpr);
    [treeMaterial, ribbonMaterial].forEach(m => { if (m.uniforms.uPixelRatio) m.uniforms.uPixelRatio.value = dpr; });
    snow.mat.uniforms.uPixelRatio.value = dpr;
    bgStars.mat.uniforms.uPixelRatio.value = dpr;
    fwMat.uniforms.uPixelRatio.value = dpr;
    heart.mat.uniforms.uPixelRatio.value = dpr;
    flightTrail.mat.uniforms.uPixelRatio.value = dpr;
    ascTrail.mat.uniforms.uPixelRatio.value = dpr;
    bloomPass.strength = state.viewAspect < 1 ? 0.34 : 0.42;
  }
  window.addEventListener('resize', resize);
  resize();

  function setTheme(theme) {
    state.theme = theme;
    themeTintTarget.copy(theme === 'rose' ? ROSE_TINT : (theme === 'pine' ? PINE_TINT : AURORA_TINT));
  }

  function setPointer(nx, ny) { state.pointerX = nx; state.pointerY = ny; }
  function setIntroTime(t) { state.introT = t; }
  function skipIntro() {
    state.introT = null; state.mode = 'compact';
    heart.mat.uniforms.uFade.value = 0; heart.pts.visible = false;
    flightTrail.pts.visible = false; flightTrail.mat.uniforms.uFade.value = 0;
    flightSprite.visible = false; flightCore.visible = false;
    ascTrail.pts.visible = false; ascTrail.mat.uniforms.uFade.value = 0;
    treeUniforms.uAssemble.value = 1; ribbonUniforms.uRibbonAlpha.value = 1;
    state.expansion = 0; state.expansionTarget = 0;
    clearFireworks();
  }
  function setExpansionTarget(v) { state.expansionTarget = clamp(v, 0, 1); }
  function snapExpansion(v) { state.expansion = clamp(v, 0, 1); state.expansionTarget = state.expansion; }
  function setSpin(v) { state.spinTarget = v; }
  function getExpansion() { return state.expansion; }
  function pulse(strength = 0.25) { state.pulse = Math.max(state.pulse || 0, strength); }
  function getPhotoCount() { return photos.length; }
  function getPhotoMeta(index) { return photos[index] ? photos[index].meta : null; }
  function getPhotos() { return photos.map(p => ({ index: p.index, caption: p.meta.caption, cn: p.meta.cn, src: p.meta.src })); }

  // ── update loop ──────────────────────────────────────────────────────────
  const tmpV = new THREE.Vector3();
  const tempCamTarget = new THREE.Vector3(0, 0.05, 15.2);

  function update(time, dt) {
    const s = state;
    s.time = time;
    dt = Math.min(Math.max(dt, 0.0001), 0.05);

    // mode-specific targets
    let expT = s.expansionTarget, spinT = s.spinTarget;
    if (s.mode === 'intro') { expT = 0; spinT = 1; }
    else if (s.mode === 'galaxy') { expT = 1; spinT = s.turbo ? 3.9 : 1; }
    else if (s.mode === 'memory') { expT = 1; spinT = 0.55; }
    else if (s.mode === 'greeting') { expT = 0; spinT = 0.35; }
    else { expT = 0; spinT = 1; }
    s.expansionTarget = expT;
    s.spinTarget = spinT;

    const expRate = s.mode === 'greeting' ? 4.5 : (s.mode === 'memory' || s.mode === 'galaxy' ? 4.4 : 4.8);
    s.expansion += (expT - s.expansion) * (1 - Math.exp(-dt * expRate));
    if (Math.abs(expT - s.expansion) < 0.0006) s.expansion = expT;
    s.spin += (spinT - s.spin) * (1 - Math.exp(-dt * 3.2));

    // theme tint transition
    tintUniform.value.lerp(themeTintTarget, 1 - Math.exp(-dt * 3.6));

    // greeting dims the solid particle tree so the calligraphy dominates
    const dimT = s.mode === 'greeting' ? 0.28 : 1;
    s.greetDim += (dimT - s.greetDim) * (1 - Math.exp(-dt * 3.0));

    // intro timing
    const introT = s.introT;
    let assemble = 1, ribbonAlpha = 1;
    if (introT != null) {
      // ── 星跃成林 ────────────────────────────────────────────────
      // ① 一枚星火踩着无形的雪面蹦蹦跳跳，每一脚溅起星环与金尘；
      // ② 最后一跃到画面中央，散成漫天星屑；
      // ③ 星屑旋舞着凝成原本的流光粒子圣诞树，灯带、顶星、相片依次就位。
      // 注意：开场始终收束到粒子树；实体松树只属于「松雪鎏金」。
      assemble = introT < 4.08 ? -1 : clamp((introT - 4.08) / 3.00, 0, 1);
      assemble = assemble < 0 ? -1 : smooth(0, 1, assemble);
      ribbonAlpha = smooth(5.55, 7.25, introT);
      if (s.introPrev < 0) s.introPrev = -0.001;
      for (const ev of INTRO_BURSTS) {
        if (s.introPrev < ev.t && introT >= ev.t) {
          spawnBurst(ev);
        }
      }
      for (const fl of INTRO_FLASHES) {
        if (s.introPrev < fl.t && introT >= fl.t) {
          spawnFlash(fl.x, fl.y, fl.z, fl.size, fl.r, fl.g, fl.b, fl.dur);
        }
      }
      s.introPrev = introT;
      // 旧的心形星轨已退役，只保留对象以满足旧资源的释放。
      heart.pts.visible = false;
      heart.mat.uniforms.uProgress.value = 0;
      heart.mat.uniforms.uFade.value = 0;

      // ① 弹跳星火的金色尾迹：随着小星一路向前，一点点被点亮
      const bounceP = clamp((introT - BOUNCE_START) / (BOUNCE_END - BOUNCE_START), 0, 1);
      flightTrail.mat.uniforms.uProgress.value = bounceP;
      flightTrail.mat.uniforms.uFade.value = 1 - smooth(4.30, 5.68, introT);
      flightTrail.pts.visible = introT >= BOUNCE_START && introT < 5.68;
      // 旧的第二段星尘轨迹已经退役，不再绘制
      ascTrail.mat.uniforms.uProgress.value = 0;
      ascTrail.mat.uniforms.uFade.value = 0;
      ascTrail.pts.visible = false;

      // ② 亮星本体：沿着弹跳曲线走，落地瞬间略微一缩再弹开；
      //    到中央后稍作悬浮，随后升上树顶、融入大星。
      if (introT >= BOUNCE_START && introT < 6.95) {
        const pos = new THREE.Vector3();
        let scale;
        if (introT <= BOUNCE_END) {
          bounceAtTime(introT, pos);
          let impact = 0;
          for (const h of BOUNCE_HITS) {
            const d = (introT - h.t) / 0.070;
            impact = Math.max(impact, Math.exp(-d * d));
          }
          // 平时 1 左右；落地时一闪、一胀，再顺势弹起
          scale = 1.03 + 0.07 * Math.sin(time * 12) + 0.46 * impact;
        } else {
          const lift = smooth(5.52, 6.58, introT);
          pos.set(0, 2.65 + 0.09 * Math.sin((introT - BOUNCE_END) * 2.8) + lift * (STAR_Y - 2.65), 0.14);
          scale = (1.16 + 0.09 * Math.sin(time * 9)) * (1 - 0.55 * smooth(6.3, 6.95, introT));
        }
        const fadeOut = 1 - smooth(6.45, 6.95, introT);
        flightSprite.position.copy(pos);
        flightSprite.visible = true; flightCore.visible = true;
        flightSprite.scale.setScalar(Math.max(0.06, scale));
        flightSprite.material.opacity = 0.95 * fadeOut;
        flightCore.material.opacity = 0.90 * fadeOut;
      } else {
        flightSprite.visible = false; flightCore.visible = false;
      }
    } else {
      if (heart.pts.visible) { heart.pts.visible = false; heart.mat.uniforms.uFade.value = 0; }
      if (flightTrail.pts.visible) { flightTrail.pts.visible = false; flightTrail.mat.uniforms.uFade.value = 0; }
      if (ascTrail.pts.visible) { ascTrail.pts.visible = false; ascTrail.mat.uniforms.uFade.value = 0; }
      if (flightSprite.visible) { flightSprite.visible = false; flightCore.visible = false; }
    }
    treeUniforms.uAssemble.value = introT == null ? 1 : (assemble < 0 ? -1 : assemble);
    // 只有「松雪鎏金」才会让实体松树登场；玫瑰星河与极光烟花保持
    // 原本的流光粒子树。开场期间 evergreen 的目标强度为 0，不抢戏。
    if (evergreen) evergreen.update(time, dt, s);
    const solid = evergreen ? evergreen.strength : 0;
    if (introT == null) ribbonAlpha = s.mode === 'greeting' ? 1 : smooth(0.02, 0.45, s.expansion);
    // 松雪鎏金里，暖金丝带会一直缠绕在实体松树上；粒子主题用原来的光带。
    const keepRibbon = s.theme === 'pine' && introT == null && s.mode !== 'greeting';
    ribbonUniforms.uRibbonAlpha.value = keepRibbon ? 1 : ribbonAlpha * (1 - smooth(0.0, 0.6, solid) * (introT == null ? 1 : 0.25));

    // ambient fireworks outside intro
    if (introT == null && s.mode !== 'memory') {
      s.ambientTimer -= dt;
      if (s.ambientTimer <= 0) {
        const base = s.mode === 'galaxy' ? 1.9 : (s.mode === 'greeting' ? 2.5 : 3.2);
        s.ambientTimer = base + Math.random() * 2.3;
        if (fwParticles.length < 3500) spawnAmbient.call(s);
      }
    }

    // pulse decay
    s.pulse = Math.max(0, (s.pulse || 0) - dt * 3.0);

    // camera: distance by mode + slight pointer parallax
    let targetZ;
    if (s.phone) {
      // targetZ = K / aspect keeps the horizontal framing consistent across
      // portrait phone sizes. The intro first keeps the wide framing for the
      // heart and fireworks, then glides in while the tree is woven.
      // Clamp the distance on short screens too: keeping the zoom fixed in
      // world units keeps the tree from swallowing the bottom controls.
      const compactZ = s.frame.compactZ;
      if (s.mode === 'intro') {
        const wideZ = s.frame.introWideZ;
        const k = smooth(4.6, 6.2, s.introT == null ? 99 : s.introT);
        targetZ = lerp(wideZ, compactZ, k);
      } else if (s.mode === 'galaxy') targetZ = s.frame.galaxyZ;
      else if (s.mode === 'memory') targetZ = s.frame.memoryZ;
      else if (s.mode === 'greeting') targetZ = s.frame.greetingZ;
      else targetZ = compactZ;
    } else {
      const camScale = s.distanceScale;
      let modeZoom = 0;
      if (s.mode === 'galaxy') modeZoom = 0.75;
      else if (s.mode === 'memory') modeZoom = 0.32;
      else if (s.mode === 'greeting') modeZoom = 0.05;
      targetZ = s.frame.compactZ + modeZoom * camScale;
    }
    camera.position.z += (targetZ - camera.position.z) * (1 - Math.exp(-dt * 2.6));
    const px = s.pointerX * 0.34, py = s.pointerY * 0.22;
    camera.position.x += (px - camera.position.x) * (1 - Math.exp(-dt * 2.0));
    camera.position.y += (0.05 + py - camera.position.y) * (1 - Math.exp(-dt * 2.0));
    tempCamTarget.set(0, 0.05, 0);
    camera.lookAt(tempCamTarget);

    // uniforms
    treeUniforms.uTime.value = time;
    treeUniforms.uExpansion.value = s.expansion;
    treeUniforms.uSpin.value = s.spin;
    treeUniforms.uPulse.value = s.pulse || 0;
    treeUniforms.uTreeDim.value = s.greetDim * (1 - solid);
    ribbonUniforms.uTime.value = time;
    ribbonUniforms.uExpansion.value = s.expansion;
    ribbonUniforms.uSpin.value = s.spin;
    snow.mat.uniforms.uTime.value = time;
    if (s.phone) {
      // Keep the snowfall filling the narrower screen and keep flakes fine:
      // both factors follow the camera so the zoom does not blow them up.
      const viewW = 2 * Math.tan(Math.PI / 180 * 17) * s.viewAspect * camera.position.z;
      const compactZ = s.frame.compactZ;
      snow.mat.uniforms.uSpreadX.value = clamp(viewW / 23 * 1.04, 0.2, 0.78);
      snow.mat.uniforms.uSizeMul.value = 0.36 * (camera.position.z / compactZ);
    } else {
      snow.mat.uniforms.uSpreadX.value = 1;
      snow.mat.uniforms.uSizeMul.value = 1;
    }
    bgStars.mat.uniforms.uTime.value = time;
    heart.mat.uniforms.uTime.value = time;
    flightTrail.mat.uniforms.uTime.value = time;
    ascTrail.mat.uniforms.uTime.value = time;
    // trace shaders use per-material white tint but let them follow theme partially
    heart.mat.uniforms.uTint.value.copy(tintUniform.value);
    flightTrail.mat.uniforms.uTint.value.copy(tintUniform.value);
    ascTrail.mat.uniforms.uTint.value.copy(tintUniform.value);

    // star: materialise late in the intro, then breathe
    let starScale;
    if (introT != null) {
      const st = clamp((introT - 6.42) / 0.85, 0, 1);
      starScale = st <= 0 ? 0 : easeOutBack(st);
    } else {
      starScale = 1 + 0.045 * Math.sin(time * 1.9);
    }
    starGroup.visible = starScale > 0.002;
    starGroup.scale.setScalar(Math.max(0.0001, starScale));
    starGroup.rotation.z = 0.04 * Math.sin(time * 0.55) + (introT != null ? (1 - clamp((introT - 6.42) / 0.85, 0, 1)) * 1.5 : 0);
    starGroup.position.y = STAR_Y + 0.025 * Math.sin(time * 0.9);

    // rings respond to expansion / intro
    rings.forEach((r, i) => {
      const base = ringBase[i];
      const rr = base * (1 + 1.25 * s.expansion) * (0.95 + 0.04 * Math.sin(time * 0.7 + i));
      r.scale.setScalar(rr / base);
      const vis = introT != null ? smooth(5.55, 6.8, introT) : 1;
      r.visible = vis > 0.01;
      r.material.opacity = (i === 0 ? 0.22 : i === 1 ? 0.12 : 0.07) * vis * (1 - 0.45 * s.expansion);
      r.rotation.z = time * (0.05 + i * 0.02);
    });

    // photos
    const inGreeting = s.mode === 'greeting';
    const photoVisibility = introT != null ? smooth(6.5, 7.95, introT) : (inGreeting ? 0 : 1);
    for (const p of photos) {
      const i = p.index;
      let tx, ty, tz, ts, tr, alphaT = photoVisibility;
      // On phones the four outer-arc portraits tuck in slightly so all twelve
      // stay inside the narrow frame; desktop keeps the wider halo.
      const compactX = s.phone && i >= 8 ? p.compact.x * 0.86 : p.compact.x;
      const compactY = p.compact.y;
      const compactS = s.phone && i >= 8 ? p.compact.s * 0.88 : p.compact.s;
      const hover = s.hoverIndex === i && (s.mode === 'compact' || s.mode === 'galaxy');
      if (s.mode === 'memory' && i === s.selected) {
        tx = 0; ty = 0.06; tz = 1.6; ts = MEMORY_SCALE * (s.memoryZoom || 1); tr = 0; alphaT = 1;
      } else if (s.mode === 'memory') {
        // the other photos keep orbiting the galaxy
        const rg = p.gal.r;
        const ang = p.gal.ang + time * (0.055 + 0.06 * rg) * s.spin;
        tx = Math.cos(ang) * rg; ty = p.gal.y + Math.sin(time * 0.7 + ang * 3 + p.gal.phase) * 0.2; tz = Math.sin(ang) * rg * 0.55;
        ts = 0.80 + 0.07 * Math.sin(time * 0.8 + i); tr = p.compact.rot * 0.6; alphaT = 1;
      } else if (s.expansion > 0.02 && s.mode !== 'greeting') {
        const rg = p.gal.r;
        const ang = p.gal.ang + time * (0.055 + 0.06 * rg) * s.spin;
        const gx = Math.cos(ang) * rg, gy = p.gal.y + Math.sin(time * 0.7 + ang * 3 + p.gal.phase) * 0.2, gz = Math.sin(ang) * rg * 0.55;
        const e = s.expansion;
        tx = lerp(compactX, gx, e); ty = lerp(compactY, gy, e); tz = lerp(0.55, gz, e);
        ts = lerp(compactS, 0.84 + 0.07 * Math.sin(time * 0.8 + i), e) * (hover ? 1.07 : 1);
        tr = p.compact.rot * (1 - e);
      } else {
        tx = compactX; ty = compactY + Math.sin(time * 0.8 + i * 1.7) * 0.028; tz = 0.55;
        ts = compactS * (hover ? 1.09 : 1) + 0.006 * Math.sin(time * 0.9 + i);
        tr = p.compact.rot + 0.012 * Math.sin(time * 0.7 + i * 1.1);
      }
      const aRate = 1 - Math.exp(-dt * (alphaT > p.alpha ? 2.6 : 3.8));
      p.alpha += (alphaT - p.alpha) * aRate;
      const pRate = s.mode === 'memory' && i === s.selected ? 1 - Math.exp(-dt * 5.2) : 1 - Math.exp(-dt * 4.2);
      p.curPos.x += (tx - p.curPos.x) * pRate; p.curPos.y += (ty - p.curPos.y) * pRate; p.curPos.z += (tz - p.curPos.z) * pRate;
      p.curScale += (ts - p.curScale) * pRate;
      p.curRot += (tr - p.curRot) * pRate;
      p.group.position.copy(p.curPos);
      p.group.scale.setScalar(p.curScale);
      p.group.rotation.z = p.curRot;

      const visible = p.alpha > 0.006;
      p.group.visible = visible;
      if (visible) {
        p.bgMat.opacity = p.alpha; p.photoMat.opacity = p.alpha; p.capMat.opacity = p.alpha;
        const isSel = s.mode === 'memory' && i === s.selected;
        p.haloMat.opacity = p.alpha * (isSel ? 0.16 : (hover ? 0.62 : 0.44)) * (0.85 + 0.15 * Math.sin(time * 1.7 + i));
        // restore standard ordering when no longer selected
        if (!isSel && p.halo.renderOrder >= 2000) {
          p.halo.renderOrder = p.order; p.bg.renderOrder = p.order + 1; p.photoMesh.renderOrder = p.order + 2; p.capMesh.renderOrder = p.order + 3;
        } else if (isSel && p.halo.renderOrder < 2000) {
          p.halo.renderOrder = 2000; p.bg.renderOrder = 2001; p.photoMesh.renderOrder = 2002; p.capMesh.renderOrder = 2003;
        }
        if (isSel) {
          const b = 1.0;
          p.bgMat.color.setRGB(b, b, b); p.photoMat.color.setRGB(1, 1, 1); p.capMat.color.setRGB(1, 1, 1);
        } else {
          p.bgMat.color.setRGB(1, 1, 1); p.photoMat.color.setRGB(1, 1, 1); p.capMat.color.setRGB(1, 1, 1);
        }
      }
    }

    // pointer hover for photos (only in interactive modes)
    if (introT == null && (s.mode === 'compact' || s.mode === 'galaxy')) {
      let best = -1, bestD = 0.055 * 0.055 * (16 / 9) / s.viewAspect;
      for (const p of photos) {
        if (p.alpha < 0.4) continue;
        tmpV.copy(p.group.position).project(camera);
        const dx = tmpV.x - s.pointerX, dy = tmpV.y - s.pointerY;
        const d = dx * dx + dy * dy * 0.56;
        if (d < bestD) { bestD = d; best = p.index; }
      }
      s.hoverIndex = best;
    } else s.hoverIndex = -1;

    // flash decay
    if (flashState.life > 0) {
      flashState.life -= dt;
      const k = clamp(flashState.life / flashState.max, 0, 1);
      flashSprite.visible = flashState.life > 0;
      const sc = flashState.size * (1.15 - 0.55 * k + 0.08 * Math.sin((1 - k) * 10));
      flashSprite.scale.set(sc, sc, 1);
      flashSprite.material.color.setRGB(flashState.r, flashState.g, flashState.b);
      flashSprite.material.opacity = 0.62 * Math.pow(k, 1.2) * (0.85 + 0.15 * Math.sin(time * 30));
    } else flashSprite.visible = false;

    updateFireworks(dt);

    // bloom follows pulse / mode
    const bloomTarget = s.mode === 'greeting' ? 0.50 : (s.mode === 'galaxy' ? 0.46 : 0.42);
    bloomPass.strength += (bloomTarget - bloomPass.strength) * (1 - Math.exp(-dt * 2.0));
  }

  function render() { if (evergreen) evergreen.render(camera); composer.render(); }

  // ✦ 三种画风的手势“立体回响”。主粒子树负责结构变化；这里给每种画风
  // 补上各自不同颜色、运动方向与节奏的 3D 星屑，让触发的瞬间也有辨识度。
  function playThemeGesture(name, info = {}) {
    if (!name || !COLOR) return;
    const dir = info.dir || 1;
    const gold = COLOR.gold, white = COLOR.white, ice = COLOR.ice, teal = COLOR.teal, lilac = COLOR.lilac, rose = COLOR.rose;
    if (state.theme === 'rose') {
      if (name === 'OPEN_PALM') {
        spawnBurst({ x: 0, y: 0.12, z: 0.4, count: 660, speed: 3.5, colors: rose.concat(gold, white), life: 2.0, gravity: 0.18, drag: 1.42, size: 0.19, ring: 0.24, spread: 0.7 });
        spawnFlash(0, 0.25, 0.6, 6.8, 1.0, 0.62, 0.78, 0.7);
      } else if (name === 'FIST') {
        spawnBurst({ x: 0, y: 0.2, z: 0.3, count: 380, speed: 1.9, colors: rose.concat(gold), life: 1.55, gravity: -0.03, drag: 1.75, size: 0.18, ring: 0.32, spread: 0.75 });
        spawnFlash(0, 0.3, 0.6, 3.2, 1.0, 0.55, 0.72, 0.5);
      } else if (name === 'BACK') {
        spawnBurst({ x: 0, y: 0.2, z: -0.2, count: 520, speed: 2.7, colors: rose.concat(gold, white), life: 1.9, gravity: 0.08, drag: 1.02, size: 0.18, ring: 0.78, spread: 1.3 });
      } else if (name === 'V') {
        spawnBurst({ x: -1.55, y: 1.05, z: 0.25, count: 360, speed: 1.95, colors: rose.concat(gold), life: 1.95, gravity: 0.1, drag: 1.3, size: 0.18, ring: 0.28 });
        spawnBurst({ x: 1.55, y: 1.05, z: 0.25, count: 360, speed: 1.95, colors: rose.concat(gold), life: 1.95, gravity: 0.1, drag: 1.3, size: 0.18, ring: 0.28 });
        spawnFlash(0, 0.55, 0.6, 5.6, 1.0, 0.6, 0.76, 0.7);
      } else if (name === 'PINCH') {
        spawnBurst({ x: 0, y: 0.1, z: 1.2, count: 360, speed: 1.55, colors: rose.concat(gold, white), life: 1.75, gravity: 0.18, drag: 1.35, size: 0.18, ring: 0.25 });
        spawnFlash(0, 0.25, 1.2, 4.2, 1.0, 0.66, 0.8, 0.55);
      } else if (name === 'SWIPE') {
        spawnBurst({ x: dir * 2.8, y: 0.5, z: -0.2, count: 460, speed: 2.1, colors: rose.concat(gold, white), life: 1.75, gravity: 0.08, drag: 1.18, size: 0.19, ring: 0.4, spread: 0.9 });
        spawnFlash(dir * 2.1, 0.95, 0.5, 3.2, 1.0, 0.66, 0.8, 0.5);
      } else if (name === 'THEME') {
        spawnBurst({ x: 0, y: 0.2, z: 0.2, count: 520, speed: 2.7, colors: rose.concat(gold), life: 1.8, gravity: 0.1, drag: 1.32, size: 0.18, ring: 0.55 });
        spawnFlash(0, 0.35, 0.5, 4.8, 1.0, 0.68, 0.8, 0.6);
      }
    } else if (state.theme === 'pine') {
      if (name === 'OPEN_PALM') {
        spawnBurst({ x: 0, y: 0.12, z: 0.35, count: 720, speed: 3.35, colors: gold.concat(white, teal), life: 2.15, gravity: 0.24, drag: 1.35, size: 0.2, ring: 0.3, spread: 0.75 });
        spawnFlash(0, 0.25, 0.6, 6.8, 1.0, 0.86, 0.58, 0.75);
      } else if (name === 'FIST') {
        spawnBurst({ x: 0, y: 2.55, z: 0.15, count: 560, speed: 1.62, colors: gold.concat(white), life: 2.15, gravity: 0.7, drag: 1.3, size: 0.19, ring: 0.08, spread: 2.5 });
        spawnFlash(0, 1.98, 0.4, 2.8, 1.0, 0.84, 0.58, 0.5);
      } else if (name === 'BACK') {
        spawnBurst({ x: 0, y: 0.25, z: -0.2, count: 680, speed: 2.55, colors: gold.concat(white, teal), life: 1.95, gravity: 0.12, drag: 1.1, size: 0.19, ring: 0.8, spread: 1.0 });
        spawnFlash(0, 0.6, 0.5, 3.6, 1.0, 0.86, 0.55, 0.6);
      } else if (name === 'V') {
        spawnBurst({ x: 0, y: 0.8, z: 0.2, count: 680, speed: 2.35, colors: gold.concat(white, teal), life: 2.25, gravity: -0.18, drag: 1.02, size: 0.2, ring: 0.12, spread: 1.4 });
        spawnFlash(0, 1.25, 0.7, 5.2, 1.0, 0.85, 0.55, 0.7);
      } else if (name === 'PINCH') {
        spawnBurst({ x: 0, y: 0.1, z: 1.2, count: 330, speed: 1.5, colors: gold.concat(white), life: 1.85, gravity: 0.16, drag: 1.32, size: 0.19, ring: 0.22 });
        spawnFlash(0, 0.25, 1.2, 4.4, 1.0, 0.86, 0.56, 0.55);
      } else if (name === 'SWIPE') {
        spawnBurst({ x: dir * 2.7, y: 0.3, z: -0.2, count: 540, speed: 2.2, colors: gold.concat(white), life: 1.8, gravity: 0.1, drag: 1.2, size: 0.2, ring: 0.36, spread: 1.0 });
        spawnFlash(dir * 2.1, 0.8, 0.55, 3.4, 1.0, 0.85, 0.55, 0.5);
      } else if (name === 'THEME') {
        spawnBurst({ x: 0, y: 0.2, z: 0.2, count: 560, speed: 2.6, colors: gold.concat(white), life: 1.85, gravity: 0.14, drag: 1.3, size: 0.19, ring: 0.5 });
        spawnFlash(0, 0.35, 0.5, 4.8, 1.0, 0.86, 0.56, 0.6);
      }
    } else {
      // aurora · 极光烟花
      if (name === 'OPEN_PALM') {
        spawnBurst({ x: 0, y: 0.2, z: 0.25, count: 820, speed: 3.8, colors: teal.concat(lilac, ice, white), life: 2.3, gravity: 0.05, drag: 1.68, size: 0.19, ring: 0.66, spread: 0.55 });
        spawnBurst({ x: 0, y: 0.2, z: 0.25, count: 240, speed: 2.1, colors: white.concat(teal), life: 2.0, gravity: 0.02, drag: 1.55, size: 0.17, ring: 0.86, spread: 0.3 });
        spawnFlash(0, 0.3, 0.5, 7.4, 0.58, 0.96, 1.0, 0.8);
      } else if (name === 'FIST') {
        spawnBurst({ x: 0, y: 0.2, z: 0.2, count: 560, speed: 2.85, colors: ice.concat(teal, lilac), life: 1.7, gravity: 0.08, drag: 1.7, size: 0.18, ring: 0.68, spread: 0.45 });
        spawnFlash(0, 0.3, 0.5, 3.4, 0.56, 0.94, 1.0, 0.5);
      } else if (name === 'BACK') {
        spawnBurst({ x: 0, y: 0.2, z: -0.1, count: 800, speed: 3.15, colors: teal.concat(lilac, ice, white), life: 1.95, gravity: 0.03, drag: 1.03, size: 0.18, ring: 0.9, spread: 1.1 });
        spawnFlash(0, 0.35, 0.5, 4.2, 0.5, 0.92, 1.0, 0.55);
      } else if (name === 'V') {
        spawnBurst({ x: -1.85, y: 1.35, z: 0.1, count: 380, speed: 2.2, colors: teal.concat(ice), life: 1.95, gravity: 0.15, drag: 1.42, size: 0.18, ring: 0.28 });
        spawnBurst({ x: 1.85, y: 1.35, z: 0.1, count: 360, speed: 2.15, colors: lilac.concat(gold, white), life: 1.95, gravity: 0.15, drag: 1.42, size: 0.18, ring: 0.28 });
        spawnFlash(0, 1.25, 0.5, 4.6, 0.68, 0.88, 1.0, 0.65);
      } else if (name === 'PINCH') {
        spawnBurst({ x: 0, y: 0.1, z: 1.2, count: 380, speed: 1.65, colors: ice.concat(teal, lilac, white), life: 1.8, gravity: 0.1, drag: 1.42, size: 0.18, ring: 0.42 });
        spawnFlash(0, 0.3, 1.2, 5.2, 0.6, 0.92, 1.0, 0.55);
      } else if (name === 'SWIPE') {
        spawnBurst({ x: dir * 2.5, y: 0.4, z: -0.2, count: 540, speed: 2.35, colors: teal.concat(lilac, ice), life: 1.95, gravity: 0.04, drag: 1.24, size: 0.18, ring: 0.72, spread: 0.6 });
        spawnBurst({ x: dir * 3.4, y: 1.0, z: -0.5, count: 180, speed: 1.75, colors: ice.concat(white), life: 1.5, gravity: -0.06, drag: 1.5, size: 0.16, ring: 0.25, spread: 0.4 });
        spawnFlash(dir * 2.2, 0.8, 0.5, 3.8, 0.6, 0.93, 1.0, 0.55);
      } else if (name === 'THEME') {
        spawnBurst({ x: 0, y: 0.2, z: 0.2, count: 600, speed: 2.9, colors: teal.concat(lilac, ice, white), life: 1.95, gravity: 0.06, drag: 1.45, size: 0.19, ring: 0.58 });
        spawnFlash(0, 0.35, 0.5, 4.8, 0.58, 0.94, 1.0, 0.6);
      }
    }
  }

  resetIntro();

  return {
    scene, camera, renderer, composer, bloomPass, state, treeUniforms, ribbonUniforms,
    resetIntro, setMode, setSelected, setIntroTime, skipIntro, setExpansionTarget, snapExpansion,
    setSpin, getExpansion, setTheme, setPointer, pulse, addPhoto, getPhotoCount, getPhotoMeta, getPhotos,
    update, render, resize, spawnBurst, spawnFlash, playThemeGesture, photos, evergreen,
    _clearFireworks: clearFireworks
  };
}
