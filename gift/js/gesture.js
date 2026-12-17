// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · 星愿圣诞 — real webcam hand gestures
//  MediaPipe HandLandmarker (all inference stays in this browser tab)
//  No frame is uploaded, recorded or saved.
// ═══════════════════════════════════════════════════════════════════════════
import { HandLandmarker } from '../vendor/mediapipe/vision_bundle.mjs';

// ── Gesture assets ───────────────────────────────────────────────────────────
// The model + WASM runtime are about 22.5 MB raw. Serving them only through the
// small preview tunnel made first use feel very slow, so the phone fetches the
// two big files in parallel from fast public npm mirrors, then falls back to the
// copies bundled with this site if a mirror is blocked or fails verification.
// Nothing is uploaded: only static, public model files are downloaded.
const MODEL_PATHS = 'ptmaker-vision-models@1.1.0/hand_landmarker.task';
const WASM_PATH = '@mediapipe/tasks-vision@1.4.0/wasm/vision_wasm_internal.wasm';
const CDN_BASES = [
  'https://jsd.onmicrosoft.cn/npm/',   // fastest from mainland China in local tests
  'https://gcore.jsdelivr.net/npm/',
  'https://fastly.jsdelivr.net/npm/',
  'https://cdn.jsdelivr.net/npm/'
];
const MODEL_SOURCES = [
  ...CDN_BASES.map(base => base + MODEL_PATHS),
  new URL('../vendor/hand_landmarker.task', import.meta.url).href
];
const WASM_SOURCES = [
  ...CDN_BASES.map(base => base + WASM_PATH),
  new URL('../vendor/mediapipe/wasm/vision_wasm_internal.wasm', import.meta.url).href
];
const WASM_LOADER_URL = new URL('../vendor/mediapipe/wasm/vision_wasm_internal.js', import.meta.url).href;
const ASSET_RAW_SIZE = { model: 7819105, wasm: 14754812 };
const ASSET_SHA256 = {
  model: 'fbc2a30080c3c557093b5ddfc334698132eb341044ccee322ccf8bcf3607cde1',
  wasm: 'f576c8eb51efd419e700b13c5802cfb9df1d150e1ada442a73eb1194bb2683e3'
};
const ASSET_TOTAL = ASSET_RAW_SIZE.model + ASSET_RAW_SIZE.wasm;

// A mirror could in theory be tampered with or serve a truncated file. Check the
// bytes against the hash of the copy bundled with this site before handing them
// to the WASM runtime. (SubtleCrypto exists on HTTPS and localhost.)
async function verifyAsset(data, expectedHex) {
  if (!expectedHex) return;
  const subtle = globalThis.crypto && globalThis.crypto.subtle;
  if (!subtle) return; // plain-HTTP LAN preview: size check still applies
  const digest = new Uint8Array(await subtle.digest('SHA-256', data));
  let hex = '';
  for (let i = 0; i < digest.length; i++) hex += digest[i].toString(16).padStart(2, '0');
  if (hex !== expectedHex) throw new Error('sha256-mismatch');
}

// Fetch one file as a stream so we can report real download progress. Each
// source has a connect timeout and a stall timeout, so a blocked CDN fails
// over quickly instead of hanging the camera button.
async function fetchAsset(urls, expectedSize, expectedSha256, onBytes) {
  let lastErr;
  for (const url of urls) {
    const ctrl = new AbortController();
    let timer = 0;
    const arm = (ms, msg) => {
      clearTimeout(timer);
      timer = setTimeout(() => { try { ctrl.abort(new Error(msg)); } catch (_) {} }, ms);
    };
    try {
      arm(6000, 'connect-timeout');
      onBytes(0, url);
      const res = await fetch(url, { signal: ctrl.signal, priority: 'high' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      let loaded = 0;
      const chunks = [];
      if (res.body && res.body.getReader) {
        const reader = res.body.getReader();
        for (;;) {
          arm(9000, 'transfer-timeout');
          const { done, value } = await reader.read();
          if (done) break;
          if (value && value.length) {
            chunks.push(value);
            loaded += value.length;
            onBytes(loaded, url);
          }
        }
      } else {
        const ab = await res.arrayBuffer();
        chunks.push(new Uint8Array(ab));
        loaded = ab.byteLength;
        onBytes(loaded, url);
      }
      clearTimeout(timer);
      if (expectedSize && loaded !== expectedSize) throw new Error('bad-size ' + loaded + '/' + expectedSize);
      const out = new Uint8Array(loaded);
      let offset = 0;
      for (const c of chunks) { out.set(c, offset); offset += c.length; }
      await verifyAsset(out, expectedSha256);
      return { data: out, url };
    } catch (err) {
      clearTimeout(timer);
      lastErr = err;
      console.warn('[gesture] asset source failed, trying fallback:', url, err && err.message);
    }
  }
  throw lastErr || new Error('no gesture asset source available');
}

export const GESTURE_TEXT = {
  OPEN_PALM: 'Open palm',
  FIST: 'Fist',
  BACK: 'Back of hand',
  V: 'V SIGN DETECTED',
  PINCH: 'Pinch',
  SWIPE: 'Swipe',
  NONE: 'No gesture',
  NO_HAND: 'No hand'
};

const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17]
];

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z || 0) - (b.z || 0));
const dist2 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

// A calm, responsive gesture recogniser on top of the 21 MediaPipe landmarks.
function classifyLandmarks(lm, handednessLabel, opts = {}) {
  const wrist = lm[0];
  const handScale = Math.max(0.02, dist(lm[0], lm[9]));
  // fingers: [mcp, pip, dip, tip]
  const F = [[5, 6, 7, 8], [9, 10, 11, 12], [13, 14, 15, 16], [17, 18, 19, 20]];
  const ext = F.map(([mcp, pip, dip, tip]) => {
    const tipFar = dist(lm[tip], wrist) > dist(lm[pip], wrist) * 1.08;
    const straight = dist(lm[tip], wrist) > dist(lm[dip], wrist) * 1.035;
    return tipFar && straight;
  });
  const extCount = ext.filter(Boolean).length;

  // palm vs back of the hand. For an anatomically-right hand, index MCP lies on the
  // thumb side; in raw (un-mirrored) webcam coordinates the 2D cross product of
  // wrist→index and wrist→pinky is positive when the palm is facing the camera.
  const vIx = lm[5].x - lm[0].x, vIy = lm[5].y - lm[0].y;
  const vPx = lm[17].x - lm[0].x, vPy = lm[17].y - lm[0].y;
  const cross = vIx * vPy - vIy * vPx;
  // MediaPipe exposes handedness assuming a mirrored image. Our <video> frames are
  // raw, so invert the label for the anatomical side.
  const anatomical = handednessLabel === 'Left' ? 'Right' : 'Left';
  const palmFacing = anatomical === 'Right' ? cross > 0 : cross < 0;

  // thumb tip ↔ index tip pinch
  const pinchDist = dist(lm[4], lm[8]);
  const pinch = pinchDist < handScale * 0.42;

  let gesture = 'NONE';
  // a real fist also brings the thumb tip right next to the curled index tip,
  // so closed fingers must win over the pinch metric here
  if (extCount === 0) {
    gesture = 'FIST';
  } else if (pinch && extCount >= 1) {
    gesture = 'PINCH';
  } else if (ext[0] && ext[1] && !ext[2] && !ext[3]) {
    // V / peace sign, with a little tolerance for a half-curled ring finger
    const spread = Math.abs(lm[8].x - lm[12].x) + Math.abs(lm[8].y - lm[12].y);
    gesture = spread > handScale * 0.16 ? 'V' : (extCount === 2 ? 'V' : 'NONE');
  } else if (extCount >= 3) {
    gesture = palmFacing ? 'OPEN_PALM' : 'BACK';
  } else if (extCount === 2 && !ext[0] && ext[1]) {
    gesture = palmFacing ? 'OPEN_PALM' : 'BACK';
  } else if (extCount <= 1) {
    // ambiguous one-finger posture — don't misfire an action
    gesture = 'NONE';
  } else {
    gesture = 'NONE';
  }
  return { gesture, ext, extCount, pinch, palmFacing, anatomical, pinchDist, handScale };
}

export class GestureController {
  constructor({ video, overlay, onLabel, onGesture, onStatus, onHand, onError, onPreload } = {}) {
    this.video = video;
    this.overlay = overlay;
    this.ctx = overlay ? overlay.getContext('2d') : null;
    this.onLabel = onLabel || (() => {});
    this.onGesture = onGesture || (() => {});
    this.onStatus = onStatus || (() => {});
    this.onHand = onHand || (() => {});
    this.onError = onError || (() => {});
    this.onPreload = onPreload || (() => {});

    this.stream = null;
    this.detector = null;
    this._detectorPromise = null;
    this.preloadState = 'idle'; // idle | loading | ready
    this.running = false;
    this.loading = false;
    this.raf = 0;
    this.lastDetect = 0;
    this.lastVideoTime = -1;

    this.stable = 'NO_HAND';
    this.displayed = 'NO_HAND';
    this.candidate = 'NONE';
    this.candidateFrames = 0;
    this.lastSeen = 0;
    this.handPresent = false;

    this.track = [];
    this.lastSwipeAt = 0;
    this.swipeLabelUntil = 0;
    this.swipeDir = 1;

    this.stats = { frames: 0, detections: 0, gestures: 0 };
    this.lastResult = null;
    this._errCount = 0;
    this._loop = this._loop.bind(this);
  }

  setLabel(label, opts = {}) {
    if (this.displayed === label && !opts.force) return;
    this.displayed = label;
    this.onLabel(label, opts);
  }

  // Load the WASM runtime + hand landmark model once. Every caller (background
  // warm-up and the camera button) shares this same promise, so the work is
  // never duplicated. The result is cached on the instance.
  async _ensureDetector() {
    if (this.detector) return this.detector;
    if (this._detectorPromise) return this._detectorPromise;
    this._detectorPromise = (async () => {
      // 1) Download model + WASM concurrently with progress. jsDelivr normally
      // finishes both in a few seconds; the bundled local copies are the safety net.
      const loaded = { model: 0, wasm: 0 };
      let shownPct = -1;
      const report = (key) => (n, url) => {
        loaded[key] = n;
        const rawPct = Math.floor(Math.min(1, (loaded.model + loaded.wasm) / ASSET_TOTAL) * 100);
        const pct = Math.max(shownPct, rawPct);
        if (pct !== shownPct) {
          shownPct = pct;
          this._assetInfo = { phase: 'assets', percent: pct, loaded: loaded.model + loaded.wasm, total: ASSET_TOTAL, source: url };
          if (this.preloadState === 'loading') this.onPreload('loading', this._assetInfo);
        }
      };
      const [modelAsset, wasmAsset] = await Promise.all([
        fetchAsset(MODEL_SOURCES, ASSET_RAW_SIZE.model, ASSET_SHA256.model, report('model')),
        fetchAsset(WASM_SOURCES, ASSET_RAW_SIZE.wasm, ASSET_SHA256.wasm, report('wasm'))
      ]);
      this.assetSource = { model: modelAsset.url, wasm: wasmAsset.url };
      this._assetInfo = { phase: 'compile', percent: 100, loaded: ASSET_TOTAL, total: ASSET_TOTAL };
      if (this.preloadState === 'loading') this.onPreload('loading', this._assetInfo);

      // 2) Hand the downloaded bytes straight to MediaPipe. Passing a buffer
      // avoids a second network request for the model; the WASM binary is
      // exposed to the local loader through a Blob URL.
      const wasmBlobUrl = URL.createObjectURL(new Blob([wasmAsset.data], { type: 'application/wasm' }));
      const vision = { wasmLoaderPath: WASM_LOADER_URL, wasmBinaryPath: wasmBlobUrl };
      const makeOptions = (delegate) => ({
        baseOptions: { modelAssetBuffer: modelAsset.data.slice(), delegate },
        runningMode: 'VIDEO',
        numHands: 1,
        minHandDetectionConfidence: 0.55,
        minHandPresenceConfidence: 0.55,
        minTrackingConfidence: 0.5
      });
      try {
        try {
          this.detector = await HandLandmarker.createFromOptions(vision, makeOptions('GPU'));
          this.delegateUsed = 'GPU';
        } catch (gpuErr) {
          // some headless / remote-desktop GPUs cannot use the GPU delegate
          this.detector = await HandLandmarker.createFromOptions(vision, makeOptions('CPU'));
          this.delegateUsed = 'CPU';
        }
      } finally {
        try { URL.revokeObjectURL(wasmBlobUrl); } catch (_) {}
      }
      return this.detector;
    })();
    try {
      return await this._detectorPromise;
    } catch (err) {
      this._detectorPromise = null;
      throw err;
    }
  }

  // Quietly download + initialise the model in the background while the intro
  // is playing. When the user later presses the camera button, start() reuses
  // the prepared detector and can go live right away.
  preload() {
    if (this.detector) {
      if (this.preloadState !== 'ready') {
        this.preloadState = 'ready';
        this.onPreload('ready');
      }
      return Promise.resolve(this.detector);
    }
    if (this.preloadState === 'loading') return this._detectorPromise || Promise.resolve(null);
    this.preloadState = 'loading';
    this.onPreload('loading');
    return this._ensureDetector().then(() => {
      this.preloadState = 'ready';
      this.onPreload('ready');
      return this.detector;
    }).catch((err) => {
      this.preloadState = 'idle';
      this.onPreload('idle');
      console.warn('[gesture] background model warm-up failed (will retry on click)', err);
      return null;
    });
  }

  async start() {
    if (this.running || this.loading) return;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      const err = new Error('insecure-context');
      this.onError(err);
      return;
    }
    this.loading = true;
    this.onStatus('loading', '请求摄像头…');
    this.setLabel('NO_HAND', { force: true });
    try {
      // 1) camera first (fast feedback), then the offline model
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: { ideal: 'user' }, width: { ideal: 640 }, height: { ideal: 480 }, frameRate: { ideal: 30, max: 30 } }
      });
      this.video.srcObject = this.stream;
      this.video.muted = true;
      this.video.playsInline = true;
      await this.video.play().catch(() => {});
      if (!this.detector) {
        this.onStatus('loading', this.preloadState === 'loading'
          ? '本机手势模型即将就绪，马上开启…'
          : '正在加载本机手势模型…');
        if (this.preloadState !== 'loading') {
          this.preloadState = 'loading';
          this.onPreload('loading');
        }
        try {
          await this._ensureDetector();
        } finally {
          if (this.detector) {
            this.preloadState = 'ready';
            this.onPreload('ready');
          } else if (this.preloadState === 'loading') {
            this.preloadState = 'idle';
            this.onPreload('idle');
          }
        }
      } else {
        this.onStatus('loading', '模型已就绪，正在开启摄像头…');
      }
      this.running = true;
      this.loading = false;
      this.lastSeen = 0;
      this.stable = 'NO_HAND';
      this.track = [];
      this.onStatus('live', '');
      this.raf = requestAnimationFrame(this._loop);
    } catch (err) {
      this.loading = false;
      this.running = false;
      this._releaseStream();
      this.onStatus('error', '');
      this.onError(err);
    }
  }

  stop() {
    this.running = false;
    this.loading = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
    this._releaseStream();
    this.handPresent = false;
    this.stable = 'NO_HAND';
    this.track = [];
    this._clearOverlay();
    this.setLabel('NO_HAND', { force: true });
    this.onHand(false);
    this.onStatus('off', '');
  }

  _releaseStream() {
    if (this.stream) {
      this.stream.getTracks().forEach(t => { try { t.stop(); } catch (_) {} });
      this.stream = null;
    }
    try { this.video.pause(); } catch (_) {}
    if (this.video.srcObject) this.video.srcObject = null;
  }

  dispose() {
    this.stop();
    if (this.detector) { try { this.detector.close(); } catch (_) {} this.detector = null; }
  }

  _loop(now) {
    if (!this.running) return;
    this.raf = requestAnimationFrame(this._loop);
    if (!this.video || !this.video.videoWidth) return;
    if (this.video.currentTime === this.lastVideoTime && now - this.lastDetect < 120) {
      // still draw current label/swipe state
    }
    // ~30 fps detection (video is typically 30fps)
    if (now - this.lastDetect < 30) return;
    this.lastDetect = now;
    this.stats.frames++;
    try {
      const res = this.detector.detectForVideo(this.video, now);
      this.lastResult = res;
      this.stats.detections++;
      this._handle(res, now);
    } catch (err) {
      this._errCount++;
      if (this._errCount < 3) console.warn('[gesture] detect error', err);
    }
  }

  _handle(res, now) {
    const lm = res && res.landmarks && res.landmarks[0];
    if (!lm) {
      if (this.handPresent) {
        this.handPresent = false;
        this.onHand(false);
      }
      if (now - this.lastSeen > 260) {
        this.track = [];
        this.candidate = 'NONE'; this.candidateFrames = 0;
        if (this.stable !== 'NO_HAND') {
          this.stable = 'NO_HAND';
          this.onLabel; // noop
        }
        if (now > this.swipeLabelUntil) this.setLabel('NO_HAND');
      }
      this._clearOverlay();
      return;
    }
    if (!this.handPresent) {
      this.handPresent = true;
      this.onHand(true);
      this.lastSwipeAt = 0;
      this.track = [];
    }
    this.lastSeen = now;

    const handed = (res.handedness && res.handedness[0] && res.handedness[0][0] && res.handedness[0][0].categoryName) || 'Right';
    const c = classifyLandmarks(lm, handed);

    // lateral swipe tracking (wrist/middle knuckle x displacement in normalized frames)
    const wrist = lm[9];
    this.track.push({ t: now, x: wrist.x, y: wrist.y });
    while (this.track.length && now - this.track[0].t > 420) this.track.shift();
    let swiped = false;
    if (this.track.length > 3 && now - this.lastSwipeAt > 850) {
      const old = this.track[0], cur = this.track[this.track.length - 1];
      const dx = cur.x - old.x, dy = cur.y - old.y, dt = (cur.t - old.t) / 1000;
      if (Math.abs(dx) > 0.18 && Math.abs(dx) > Math.abs(dy) * 1.35 && dt < 0.44) {
        this.lastSwipeAt = now;
        this.swipeLabelUntil = now + 700;
        this.swipeDir = dx > 0 ? 1 : -1;
        this.track = [];
        swiped = true;
        this.onGesture('SWIPE', { dir: this.swipeDir });
      }
    }

    // stabilise the static poses: 2 consistent frames for V/PINCH, 3 for others
    const need = (c.gesture === 'V' || c.gesture === 'PINCH') ? 2 : 3;
    if (c.gesture === this.candidate) this.candidateFrames++;
    else { this.candidate = c.gesture; this.candidateFrames = 1; }
    if (this.candidateFrames >= need) {
      const newStable = this.candidate;
      if (newStable !== this.stable) {
        // debounce rapid flip-flop between e.g. OPEN_PALM and BACK due to noise
        const prevStable = this.stable;
        this.stable = newStable;
        if (newStable !== 'NONE') {
          this.stats.gestures++;
          this.onGesture(newStable, { prev: prevStable, anatomical: c.anatomical, palmFacing: c.palmFacing });
        }
      }
    }

    // UI label: transient swipe indicator > stable gesture
    if (now < this.swipeLabelUntil) {
      if (this.displayed !== 'SWIPE') this.setLabel('SWIPE', { dir: this.swipeDir, force: true });
      else this.onLabel('SWIPE', { dir: this.swipeDir, silent: true });
    } else {
      let shown = this.stable;
      if (shown === 'NONE' || shown === 'NO_HAND') shown = this.handPresent ? 'NONE' : 'NO_HAND';
      if (this.displayed !== shown) this.setLabel(shown, { force: true });
    }

    this._drawOverlay(lm, c.gesture, now);
  }

  _clearOverlay() {
    if (!this.ctx || !this.overlay) return;
    this.ctx.clearRect(0, 0, this.overlay.width, this.overlay.height);
  }

  _drawOverlay(lm, gesture, now) {
    const cv = this.overlay, ctx = this.ctx;
    if (!ctx) return;
    const vw = this.video.videoWidth || 640, vh = this.video.videoHeight || 480;
    if (cv.width !== vw || cv.height !== vh) { cv.width = vw; cv.height = vh; }
    ctx.clearRect(0, 0, vw, vh);
    const pts = lm.map(p => ({ x: p.x * vw, y: p.y * vh }));
    const hot = gesture === 'V' ? 'rgba(255,225,155,1)' : gesture === 'PINCH' ? 'rgba(255,214,170,1)' : 'rgba(150,235,255,1)';
    ctx.save();
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // soft outline for the skeleton
    ctx.shadowColor = 'rgba(90,220,255,.75)'; ctx.shadowBlur = 10;
    ctx.strokeStyle = 'rgba(200,245,255,.86)'; ctx.lineWidth = Math.max(2, vw * 0.0042);
    ctx.beginPath();
    for (const [a, b] of HAND_CONNECTIONS) {
      ctx.moveTo(pts[a].x, pts[a].y);
      // slightly curved connection through the midpoint
      ctx.lineTo(pts[b].x, pts[b].y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
    // joints
    for (let i = 0; i < pts.length; i++) {
      const big = [4, 8, 12, 16, 20].includes(i);
      ctx.beginPath();
      ctx.fillStyle = big ? hot : 'rgba(230,250,255,.9)';
      ctx.arc(pts[i].x, pts[i].y, big ? vw * 0.0075 : vw * 0.0048, 0, Math.PI * 2);
      ctx.fill();
    }
    // pinch ring
    if (gesture === 'PINCH') {
      const cx = (pts[4].x + pts[8].x) / 2, cy = (pts[4].y + pts[8].y) / 2;
      ctx.beginPath(); ctx.strokeStyle = 'rgba(255,224,168,.95)'; ctx.lineWidth = vw * 0.008;
      ctx.arc(cx, cy, vw * 0.035, 0, Math.PI * 2); ctx.stroke();
    }
    // tiny status dot + gesture label in the preview
    ctx.fillStyle = 'rgba(4,16,22,.55)';
    const tagW = Math.min(vw * 0.44, 178), tagH = Math.max(26, vh * 0.085);
    ctx.beginPath(); ctx.roundRect(vw - tagW - 14, 14, tagW, tagH, 10); ctx.fill();
    ctx.font = `${Math.max(13, Math.round(vh * 0.043))}px "Segoe UI", "Microsoft YaHei", sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = hot;
    let txt = GESTURE_TEXT[this.displayed] || GESTURE_TEXT.NONE;
    if (txt.length > 18) txt = 'V SIGN DETECTED';
    ctx.fillText(txt, vw - tagW / 2 - 14, 14 + tagH / 2 + 1);
    ctx.restore();
  }
}

export { classifyLandmarks };
