// ═══════════════════════════════════════════════════════════════════════════
//  NOEL · 星愿圣诞 — a tiny generative winter soundtrack (Web Audio, no files)
//  A warm D-major pad, slow random music-box bells, soft gesture chimes.
// ═══════════════════════════════════════════════════════════════════════════

const PAD_CHORDS = [
  [146.83, 220.0, 329.63, 369.99, 440.0],   // D add9
  [123.47, 185.0, 246.94, 293.66, 369.99],  // Bm7
  [98.0, 146.83, 196.0, 246.94, 369.99],    // Gmaj7
  [110.0, 164.81, 220.0, 293.66, 329.63]    // Asus4
];

const BELL_SCALE = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1479.98];
const padDur = 10.5;

export class Soundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.convolver = null;
    this.wet = null;
    this.enabled = false;
    this.timer = null;
    this.nextChord = 0;
    this.nextBell = 0;
    this.chordIndex = 0;
    this.volume = 0.55;
  }

  async enable() {
    if (this.enabled && this.ctx) { await this.ctx.resume(); return true; }
    try {
      if (!this.ctx) this._build();
      await this.ctx.resume();
      this.enabled = true;
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
      this.master.gain.exponentialRampToValueAtTime(this.volume, t + 2.4);
      this.nextChord = t + 0.15;
      this.nextBell = t + 1.8;
      this.chordIndex = 0;
      if (this.timer) clearInterval(this.timer);
      this.timer = setInterval(() => this._schedule(), 130);
      this._schedule();
      return true;
    } catch (err) {
      console.warn('[sound] could not enable', err);
      return false;
    }
  }

  disable() {
    this.enabled = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.ctx && this.master) {
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
      this.master.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
    }
  }

  async toggle() {
    if (this.enabled) { this.disable(); return false; }
    return await this.enable();
  }

  _build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.master = master;

    // A small, warm hall built from decaying stereo noise.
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

    // A soft noise bed for air / snow.
    const nlen = ctx.sampleRate * 4;
    const noiseBuf = ctx.createBuffer(1, nlen, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < nlen; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; nd[i] = last * 3.2; }
    const noise = ctx.createBufferSource(); noise.buffer = noiseBuf; noise.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'lowpass'; nf.frequency.value = 640; nf.Q.value = 0.3;
    const ng = ctx.createGain(); ng.gain.value = 0.08;
    noise.connect(nf); nf.connect(ng); ng.connect(master); ng.connect(conv);
    noise.start();
    this.noiseGain = ng;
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

  _padChord(t, notes) {
    const ctx = this.ctx;
    const filt = ctx.createBiquadFilter();
    filt.type = 'lowpass'; filt.frequency.value = 540; filt.Q.value = 0.35;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 3.0);
    g.gain.setValueAtTime(0.14, t + padDur - 3.0);
    g.gain.linearRampToValueAtTime(0.0001, t + padDur + 0.2);
    filt.connect(g); g.connect(this.master); g.connect(this.convolver);
    notes.forEach((f, i) => {
      for (let k = 0; k < 2; k++) {
        const osc = ctx.createOscillator();
        osc.type = k === 0 ? 'triangle' : 'sine';
        osc.frequency.value = f;
        osc.detune.value = (k === 0 ? -4 : 4) + i * 1.2;
        const og = ctx.createGain(); og.gain.value = k === 0 ? 0.35 : 0.24;
        osc.connect(og); og.connect(filt);
        osc.start(t); osc.stop(t + padDur + 0.4);
      }
    });
  }

  _schedule() {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx, now = ctx.currentTime;
    while (this.nextChord < now + 1.2) {
      this._padChord(this.nextChord, PAD_CHORDS[this.chordIndex % PAD_CHORDS.length]);
      this.chordIndex++;
      this.nextChord += padDur - 1.4; // overlap a little for a seamless bed
    }
    while (this.nextBell < now + 0.8) {
      const t = this.nextBell;
      if (Math.random() < 0.86) {
        const step = Math.floor(Math.random() * BELL_SCALE.length);
        const f = BELL_SCALE[step];
        const gain = 0.045 + Math.random() * 0.05;
        this._bell(f, t, gain, 3.0 + Math.random() * 1.8, (Math.random() * 2 - 1) * 0.55);
        if (Math.random() < 0.24) this._bell(f * 1.5, t + 0.16, gain * 0.55, 2.6, (Math.random() * 2 - 1) * 0.4);
      }
      const gaps = [0.55, 0.7, 0.85, 1.0, 1.2, 1.5, 1.9, 2.4];
      this.nextBell += gaps[Math.floor(Math.random() * gaps.length)];
    }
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
