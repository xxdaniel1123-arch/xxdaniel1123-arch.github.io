// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · 星愿圣诞 — 《赴空的信》(胡茄子) as looping background music,
//  with soft Web Audio gesture chimes layered on top. The page tries to start
//  the song with the opening film; if the browser blocks autoplay, main.js
//  resumes it on the first tap / key press anywhere (or via the ♪ button / S).
// ═══════════════════════════════════════════════════════════════════════════

export class Soundscape {
  constructor({ bgmElement = null, bgmVolume = 0.85 } = {}) {
    this.ctx = null;
    this.master = null;
    this.convolver = null;
    this.wet = null;
    this.enabled = false;
    this.bgm = bgmElement;
    this.bgmVolume = bgmVolume;
    if (this.bgm) {
      this.bgm.loop = true;
      this.bgm.volume = bgmVolume;
    }
    this.volume = 0.34; // chime bus; the recorded song itself stays prominent
  }

  async enable({ quiet = false } = {}) {
    if (this.enabled) {
      if (this.ctx && this.ctx.state === 'suspended') await this.ctx.resume().catch(() => {});
      if (this.bgm && this.bgm.paused) await this.bgm.play();
      return true;
    }
    try {
      if (!this.bgm) throw new Error('background music element is missing');
      if (!this.ctx) this._build();
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      this.bgm.loop = true;
      this.bgm.volume = this.bgmVolume;
      if (this.bgm.ended) this.bgm.currentTime = 0;
      await this.bgm.play();
      this.enabled = true;
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
      this.master.gain.exponentialRampToValueAtTime(this.volume, t + 0.9);
      return true;
    } catch (err) {
      if (!quiet) console.warn('[sound] could not start background music', err);
      this.enabled = false;
      if (this.bgm && !this.bgm.paused) this.bgm.pause();
      return false;
    }
  }

  disable() {
    this.enabled = false;
    if (this.bgm && !this.bgm.paused) this.bgm.pause();
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
      this.master.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    }
  }

  async toggle() {
    if (this.enabled) { this.disable(); return false; }
    return await this.enable();
  }

  _build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('Web Audio is unavailable');
    const ctx = new AC();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.master = master;

    // A small, warm hall for the gesture chimes (the song brings its own mix).
    const len = Math.floor(ctx.sampleRate * 3.4);
    const ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const t = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.8) * (1 - Math.exp(-i / 140));
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.42;
    conv.connect(wet); wet.connect(master);
    this.convolver = conv; this.wet = wet;
  }

  _tone(freq, t, { type = 'sine', gain = 0.08, dur = 3.0, attack = 0.012, detune = 0, wet = true, pan = 0 } = {}) {
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    osc.type = type; osc.frequency.value = freq; osc.detune.value = detune;
    const g = ctx.createGain();
    const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    if (p) { p.pan.value = pan; osc.connect(g); g.connect(p); p.connect(this.master); if (wet) p.connect(this.convolver); }
    else { osc.connect(g); g.connect(this.master); if (wet) g.connect(this.convolver); }
    osc.start(t); osc.stop(t + dur + 0.1);
  }

  _bell(freq, t, gain = 0.12, dur = 3.4, pan = 0) {
    // glassy music-box: fundamental + warm octave + tiny inharmonic shimmer
    this._tone(freq, t, { type: 'sine', gain, dur, attack: 0.008, wet: true, pan });
    this._tone(freq * 2.001, t, { type: 'sine', gain: gain * 0.26, dur: dur * 0.62, attack: 0.004, wet: true, pan });
    this._tone(freq * 3.012, t, { type: 'sine', gain: gain * 0.07, dur: dur * 0.36, attack: 0.002, wet: true, pan });
  }

  // called by main.js when a gesture or mode is triggered
  chime(kind = 'pinch') {
    if (!this.enabled || !this.ctx) return;
    const t = this.ctx.currentTime + 0.03;
    if (kind === 'open') {
      [587.33, 739.99, 880.0, 1174.66, 1479.98].forEach((f, i) => this._bell(f, t + i * 0.075, 0.095 - i * 0.006, 3.6, -0.25 + i * 0.12));
    } else if (kind === 'fist') {
      [440.0, 369.99, 293.66, 220.0].forEach((f, i) => this._bell(f, t + i * 0.07, 0.065, 2.2, 0.2 - i * 0.1));
    } else if (kind === 'back') {
      [440.0, 587.33, 739.99, 880.0].forEach((f, i) => this._bell(f * 1.5, t + i * 0.055, 0.05, 1.8, (i % 2 ? 0.4 : -0.4)));
    } else if (kind === 'v') {
      [880.0, 1108.73, 1318.51, 1760.0].forEach((f, i) => this._bell(f, t + i * 0.06, 0.08, 3.8, -0.2 + i * 0.13));
      this._tone(293.66, t, { type: 'sine', gain: 0.06, dur: 2.8, attack: 0.2, wet: true });
    } else if (kind === 'pinch') {
      this._bell(1174.66, t, 0.11, 3.4, 0.15);
      this._bell(1760.0, t + 0.08, 0.055, 2.6, -0.15);
    } else if (kind === 'swipe') {
      this._bell(987.77, t, 0.085, 1.7, -0.3);
      this._bell(1318.51, t + 0.075, 0.075, 1.8, 0.3);
    } else if (kind === 'memory') {
      [739.99, 1108.73, 1479.98].forEach((f, i) => this._bell(f, t + i * 0.08, 0.075, 3.8, 0));
    } else if (kind === 'star') {
      [1174.66, 1479.98, 1760.0, 2349.32].forEach((f, i) => this._bell(f, t + i * 0.045, 0.045, 2.3, -0.25 + i * 0.16));
    } else if (kind === 'night') {
      this._bell(587.33, t, 0.05, 4.6, 0);
      this._bell(739.99, t + 0.25, 0.045, 4.4, 0.3);
      this._bell(880.0, t + 0.52, 0.04, 4.0, -0.3);
    }
  }
}
