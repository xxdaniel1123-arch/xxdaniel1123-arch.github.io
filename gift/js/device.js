// ─────────────────────────────────────────────────────────────────────────────
//  NOEL · viewport + device profile
//  The scene decides its framing from BOTH the kind of device and the real
//  viewport: a phone portrait frames the tree by its width, while a computer
//  frames it by its height. The result is cached on <html data-device="…">
//  so CSS, diagnostics and both renderers all agree on the same decision.
// ─────────────────────────────────────────────────────────────────────────────

const MOBILE_UA = /Android|iPhone|iPad|iPod|Mobile|HarmonyOS|Windows Phone|BlackBerry/i;

/**
 * @returns {{kind:'phone'|'desktop', touch:boolean, uaMobile:boolean,
 *            portraitPhone:boolean, width:number, height:number, aspect:number}}
 */
export function getDeviceProfile(win = window, nav = navigator) {
  const width = win.innerWidth || 1280;
  const height = win.innerHeight || 720;
  const aspect = width / height;
  const ua = nav.userAgent || '';
  const uaMobile = MOBILE_UA.test(ua);
  // iPadOS 13+ reports a Macintosh UA; a multi-touch Macintosh is an iPad.
  const iPadOS = /Macintosh/.test(ua) && (nav.maxTouchPoints || 0) > 1;
  let coarse = false;
  try { coarse = !!(win.matchMedia && win.matchMedia('(pointer: coarse)').matches); } catch (_) {}
  const touch = (nav.maxTouchPoints || 0) > 0 || coarse;
  // Small touch devices that hide their phone UA (some in-app browsers) still
  // count as phones; touch laptops keep their fine pointer and stay desktops.
  const touchPhone = coarse && touch && Math.min(width, height) <= 820;
  const kind = (uaMobile || iPadOS || touchPhone) ? 'phone' : 'desktop';
  const portraitPhone = kind === 'phone' && aspect < 1.15 && width <= 1024;
  return { kind, touch, uaMobile, portraitPhone, width, height, aspect };
}

/** Camera distances in world units. Phone portrait = fit the crown to the width;
 *  computer / landscape = fit the whole tree to the height. */
export function getFraming(profile, fov = 34) {
  const aspect = Math.max(0.3, profile.aspect || 1);
  const tan = Math.tan((fov * Math.PI) / 360);
  // The physical pine's widest boughs span ≈ 4.95 world units, with its halo
  // extending a little further. 0.77 fills the phone's width without clipping.
  const phoneCompact = 4.95 / (2 * tan * aspect * 0.77);
  const desktopCompact = 15.4 * Math.max(1, 1.55 / aspect);
  return {
    mobile: profile.portraitPhone,
    compactZ: profile.portraitPhone ? Math.min(25.0, Math.max(21.2, phoneCompact)) : desktopCompact,
    // Wide framing for the shooting-star + heart title, then a smooth push-in.
    introWideZ: profile.portraitPhone ? Math.min(31.0, Math.max(17.0, 15.2 * Math.max(1, 1.58 / aspect))) : 15.4 * Math.max(1, 1.58 / aspect),
    galaxyZ: profile.portraitPhone ? 18.6 / aspect : (15.4 + 0.75) * Math.max(1, 1.58 / aspect),
    memoryZ: profile.portraitPhone ? 11.8 / aspect : (15.4 + 0.32) * Math.max(1, 1.58 / aspect),
    greetingZ: profile.portraitPhone ? 13.8 / aspect : (15.4 + 0.05) * Math.max(1, 1.58 / aspect),
    label: `${profile.kind} · ${profile.width}×${profile.height}`
  };
}

/** Apply the same classification to the DOM for CSS and for tests. */
export function applyDeviceProfile(profile = getDeviceProfile()) {
  const root = document.documentElement;
  root.dataset.device = profile.kind;
  root.dataset.framing = profile.portraitPhone ? 'portrait' : 'landscape';
  return profile;
}
