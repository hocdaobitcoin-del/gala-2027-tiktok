/* =====================================================================
 *  CẤU HÌNH DỄ TÙY CHỈNH (BẢN QUAY TIKTOK — MIDNIGHT GALA 2027)
 *  Thiết kế hoàn toàn độc lập với phong cách hiện đại xanh đêm – vàng champagne.
 * ===================================================================== */
const CONFIG = {
  year: 2027,
  prevYear: 2026,
  // Đổi thành @tenkenhtiktok của bạn
  signature: '@NewYear2027 · Gala',
  ribbon1: 'HAPPY NEW YEAR 2027 · BỨT PHÁ RỰC RỠ',
  ribbon2: 'KHỞI ĐẦU MỚI · THÀNH CÔNG & BÌNH AN',
  manifestItems: [
    { icon: '💎', label: 'Thành Công' },
    { icon: '✈️', label: 'Du Lịch' },
    { icon: '💪', label: 'Sức Khỏe' },
    { icon: '💰', label: 'Tài Chính' },
    { icon: '🌟', label: 'Bình An' },
    { icon: '🎯', label: 'Bứt Phá' }
  ],
  captions: [
    'Gửi lại mọi áp lực của năm 2026 theo những vệt sao băng...',
    'Mong 2027 mang đến cho bạn sức khỏe, bình yên và thật nhiều năng lượng mới.',
    'Chúc mọi mục tiêu lớn nhỏ của bạn trong năm nay đều cất cánh rực rỡ.'
  ],
  passPassenger: 'Người đang xem video này',
  passWish: 'Chúc bạn một năm 2027 thật khỏe mạnh, bình yên, mọi dự định đều cất cánh rực rỡ. Lưu lại tấm vé này để giữ vía may mắn cả năm nhé!'
};

/* =====================================================================
 *  DOM BINDING
 * ===================================================================== */
document.title = `Đêm Giao Thừa ${CONFIG.year} · Gala TikTok`;
document.querySelectorAll('[data-bind="year"]').forEach((el) => { el.textContent = CONFIG.year; });
document.getElementById('pass-passenger').textContent = CONFIG.passPassenger;
document.getElementById('pass-wish').textContent = CONFIG.passWish;
document.getElementById('pass-signature').textContent = CONFIG.signature;

// Build 60 orbital clock tick marks
const ticksG = document.getElementById('clock-ticks');
for (let i = 0; i < 60; i++) {
  const ang = (i * 6 * Math.PI) / 180;
  const r1 = i % 5 === 0 ? 74 : 79;
  const r2 = 83;
  const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
  line.setAttribute('x1', (110 + Math.cos(ang) * r1).toFixed(1));
  line.setAttribute('y1', (110 + Math.sin(ang) * r1).toFixed(1));
  line.setAttribute('x2', (110 + Math.cos(ang) * r2).toFixed(1));
  line.setAttribute('y2', (110 + Math.sin(ang) * r2).toFixed(1));
  line.setAttribute('stroke', i % 5 === 0 ? 'rgba(248,220,148,0.72)' : 'rgba(92,232,255,0.28)');
  line.setAttribute('stroke-width', i % 5 === 0 ? '2' : '1');
  ticksG.appendChild(line);
}

// Build 6-tile Manifest Grid
const manifestGrid = document.getElementById('manifest-grid');
CONFIG.manifestItems.forEach((item, idx) => {
  const tile = document.createElement('div');
  tile.className = 'manifest-tile';
  tile.dataset.idx = String(idx);
  const ic = document.createElement('span'); ic.className = 'mt-icon'; ic.textContent = item.icon;
  const lb = document.createElement('span'); lb.className = 'mt-label'; lb.textContent = item.label;
  tile.appendChild(ic); tile.appendChild(lb);
  manifestGrid.appendChild(tile);
});

/* =====================================================================
 *  MODERN ELECTRONIC GALA AUDIO ENGINE (Web Audio API)
 * ===================================================================== */
class GalaAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.noise = null;
    this.bgmTimer = null;
    this.bgmAudio = null;
    this.bgmActive = false;
    this.bgmFallback = false;
    this.step = 0;
    // Modern chill synth-arp progression (C#m -> A -> E -> B feel, crisp & uplifting)
    this.arp = [
      329.63, 493.88, 659.25, 493.88, 392.0, 493.88, 783.99, 659.25,
      261.63, 392.0, 523.25, 659.25, 587.33, 493.88, 392.0, 0,
      293.66, 440.0, 587.33, 739.99, 659.25, 587.33, 440.0, 587.33,
      392.0, 493.88, 659.25, 783.99, 987.77, 783.99, 659.25, 0
    ];
    this.sub = [130.81, 0, 110.0, 0, 146.83, 0, 196.0, 0];
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.85 : 0;
      this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate * 1.4;
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.25));
      this.noise = buf;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }

  initBgmAudio() {
    if (this.bgmAudio) return this.bgmAudio;
    const a = new Audio('bgm.m4a');
    a.loop = true;
    a.preload = 'auto';
    a.volume = 0.74;
    a.muted = !this.enabled;
    a.addEventListener('error', () => {
      if (!this.bgmFallback) {
        this.bgmFallback = true;
        if (this.bgmActive && !this.bgmTimer) {
          this.tickBGM();
          this.bgmTimer = setInterval(() => { if (!document.hidden) this.tickBGM(); }, 255);
        }
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (!this.bgmAudio || this.bgmFallback) return;
      if (document.hidden) this.bgmAudio.pause();
      else if (this.bgmActive && this.enabled) this.bgmAudio.play().catch(() => {});
    });
    this.bgmAudio = a;
    return a;
  }

  setEnabled(val) {
    this.enabled = val;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(val ? 0.85 : 0, this.ctx.currentTime, 0.06);
    if (this.bgmAudio) {
      this.bgmAudio.muted = !val;
      if (val && this.bgmActive && !this.bgmFallback && this.bgmAudio.paused) {
        this.bgmAudio.play().catch(() => {});
      }
    }
  }

  startBGM(restart = false) {
    this.bgmActive = true;
    this.unlock();
    if (!this.bgmFallback) {
      const a = this.initBgmAudio();
      a.muted = !this.enabled;
      if (restart) {
        try { a.currentTime = 0; } catch {}
      }
      if (a.paused) a.play().catch(() => {});
      return;
    }
    if (this.bgmTimer) return;
    this.tickBGM();
    this.bgmTimer = setInterval(() => { if (!document.hidden) this.tickBGM(); }, 255);
  }

  stopBGM() {
    this.bgmActive = false;
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      try { this.bgmAudio.currentTime = 0; } catch {}
    }
    if (this.bgmTimer) { clearInterval(this.bgmTimer); this.bgmTimer = null; }
  }

  tickBGM() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const f = this.arp[this.step % this.arp.length];
    if (f > 0) this.playSynthBell(f, 0.068, 0.65);
    if (this.step % 4 === 0) {
      const s = this.sub[(this.step / 4) % this.sub.length];
      if (s > 0) this.playSubPulse(s, 0.11, 0.42);
    }
    if (this.step % 2 === 1) this.playHat(0.022);
    this.step++;
  }

  playSynthBell(freq, vol = 0.08, dur = 0.8, delay = 0) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime + delay;
    const o = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    const g2 = this.ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t);
    o2.type = 'triangle'; o2.frequency.setValueAtTime(freq * 2, t);
    g2.gain.value = 0.16;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(this.master);
    o.start(t); o2.start(t); o.stop(t + dur + 0.04); o2.stop(t + dur + 0.04);
  }

  playSubPulse(freq = 110, vol = 0.22, dur = 0.45) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq * 1.4, t);
    o.frequency.exponentialRampToValueAtTime(freq * 0.65, t + dur * 0.5);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.04);
  }

  playHat(vol = 0.025) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise) return;
    const t = this.ctx.currentTime;
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 6200;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    s.connect(hp); hp.connect(g); g.connect(this.master);
    s.start(t); s.stop(t + 0.06);
  }

  playTick(accent = false) {
    this.playSynthBell(accent ? 1318.5 : 880.0, accent ? 0.12 : 0.08, 0.18);
  }

  playMidnightBell() {
    [261.63, 392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.playSynthBell(f, 0.1, 2.2, i * 0.055));
    this.playSubPulse(98, 0.34, 0.85);
  }

  playFirework(intensity = 1, crackle = false) {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise) return;
    const t = this.ctx.currentTime;
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass';
    lp.frequency.setValueAtTime(680 + Math.random() * 440, t);
    lp.frequency.exponentialRampToValueAtTime(95, t + 0.72);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.1 * Math.min(1.25, intensity), t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
    s.connect(lp); lp.connect(g); g.connect(this.master);
    s.start(t); s.stop(t + 0.9);
    if (crackle) {
      for (let i = 0; i < 5; i++) {
        const dt = i * 0.06 + Math.random() * 0.03;
        const cs = this.ctx.createBufferSource(); cs.buffer = this.noise;
        const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800 + Math.random() * 1400;
        const cg = this.ctx.createGain();
        cg.gain.setValueAtTime(0.0001, t + dt);
        cg.gain.exponentialRampToValueAtTime(0.065, t + dt + 0.004);
        cg.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.055);
        cs.connect(hp); hp.connect(cg); cg.connect(this.master);
        cs.start(t + dt); cs.stop(t + dt + 0.07);
      }
    }
  }

  playChampagnePop() {
    if (!this.ctx || this.ctx.state !== 'running' || !this.noise) return;
    const t = this.ctx.currentTime;
    // Hollow cork pop
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(320, t);
    o.frequency.exponentialRampToValueAtTime(920, t + 0.055);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.26, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + 0.11);
    // Sparkling fizz hiss
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4200; bp.Q.value = 0.8;
    const fg = this.ctx.createGain();
    fg.gain.setValueAtTime(0.0001, t + 0.04);
    fg.gain.exponentialRampToValueAtTime(0.11, t + 0.09);
    fg.gain.exponentialRampToValueAtTime(0.0001, t + 0.95);
    s.connect(bp); bp.connect(fg); fg.connect(this.master);
    s.start(t + 0.04); s.stop(t + 1.0);
  }

  playWheelBeep(pitch = 660) { this.playSynthBell(pitch, 0.065, 0.18); }

  playJackpotChord() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98].forEach((f, i) => this.playSynthBell(f, 0.08, 1.5, i * 0.06));
  }
}

const audio = new GalaAudio();

/* =====================================================================
 *  60 FPS CANVAS ENGINE:
 *   - Midnight Sapphire + Northern Aurora Sky + Gala Searchlights
 *   - Modern Illuminated City Harbor Skyline + Cable-Stayed Bridge + Water Mirror
 *   - 3,000 Crisp 3D Morphing Particles (Nebula, Razor-Sharp Text, Crystal Time Sphere)
 *   - 6-Style Harbor Fireworks, Champagne Bubbles, Diagonal Meteor Shower, Confetti
 * ===================================================================== */
const stage = document.getElementById('tiktok-stage');
const canvas = document.getElementById('stage-canvas');
const ctx = canvas.getContext('2d');

let W = stage.clientWidth || window.innerWidth;
let H = stage.clientHeight || window.innerHeight;
let DPR = Math.min(window.devicePixelRatio || 1, 2);
let HORIZON = H * 0.77;

function makeGlow(r, g, b, tight = false) {
  const c = document.createElement('canvas');
  c.width = 48; c.height = 48;
  const gc = c.getContext('2d');
  const grad = gc.createRadialGradient(24, 24, 0, 24, 24, 24);
  if (tight) {
    grad.addColorStop(0, 'rgba(255,255,255,0.96)');
    grad.addColorStop(0.18, `rgba(${r},${g},${b},0.85)`);
    grad.addColorStop(0.45, `rgba(${r},${g},${b},0.16)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  } else {
    grad.addColorStop(0, 'rgba(255,255,255,0.98)');
    grad.addColorStop(0.24, `rgba(${r},${g},${b},0.82)`);
    grad.addColorStop(0.55, `rgba(${r},${g},${b},0.18)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  }
  gc.fillStyle = grad;
  gc.fillRect(0, 0, 48, 48);
  return c;
}

const GLOW = {
  champ: makeGlow(248, 220, 148, false),
  cyan: makeGlow(92, 232, 255, false),
  magenta: makeGlow(255, 110, 199, false),
  violet: makeGlow(149, 117, 255, false),
  white: makeGlow(240, 248, 255, false)
};

const PGLOW = {
  champ: makeGlow(248, 220, 148, true),
  cyan: makeGlow(92, 232, 255, true),
  magenta: makeGlow(255, 110, 199, true),
  violet: makeGlow(149, 117, 255, true),
  white: makeGlow(240, 248, 255, true)
};

const PALETTES = [
  { main: [92, 232, 255],  alt: [248, 220, 148], glow: GLOW.cyan },
  { main: [248, 220, 148], alt: [255, 250, 226], glow: GLOW.champ },
  { main: [255, 110, 199], alt: [190, 240, 255], glow: GLOW.magenta },
  { main: [149, 117, 255], alt: [92, 232, 255],  glow: GLOW.violet },
  { main: [240, 248, 255], alt: [248, 220, 148], glow: GLOW.white }
];

const PARTICLE_COUNT = 3000;
const morphParticles = [];
let morphMode = 'nebula';
let currentMorphText = '';
let currentMorphTheme = 'champ';
let rotAngle = 0;
let particleOpacity = 0.58;
let targetParticleOpacity = 0.58;

const stars = [];
const meteors = [];
let meteorShower = false;
let auroraBoost = 0.45;
let targetAurora = 0.45;
const bubbles = [];
const confetti = [];
const rockets = [];
const sparks = [];
const shockwaves = [];
let skyFlash = { r: 92, g: 232, b: 255, alpha: 0 };

const sampler = document.createElement('canvas');
const sctx = sampler.getContext('2d', { willReadFrequently: true });

/* Cached Modern City Harbor Skyline */
let buildings = [];
let spireX = 0;
let bridgeCenterX = 0;

function buildCity() {
  buildings = [];
  const isNarrow = W < 540;
  spireX = isNarrow ? W * 0.22 : W * 0.2;
  bridgeCenterX = isNarrow ? W * 0.72 : W * 0.68;

  let x = -6;
  while (x < W + 12) {
    const bw = isNarrow ? (16 + Math.random() * 20) : (24 + Math.random() * 34);
    const inBridgeGap = Math.abs(x + bw * 0.5 - bridgeCenterX) < (isNarrow ? 64 : 112);
    if (!inBridgeGap) {
      const distSpire = Math.abs(x + bw * 0.5 - spireX);
      const bh = distSpire < 36 ? 0 : (18 + Math.random() * (isNarrow ? 46 : 64));
      if (bh > 0) {
        const wins = [];
        const cols = Math.max(2, Math.floor(bw / 8));
        const rows = Math.max(2, Math.floor(bh / 9));
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            if (Math.random() > 0.42) {
              wins.push({
                rx: 4 + c * ((bw - 8) / Math.max(1, cols - 1 || 1)),
                ry: 5 + r * ((bh - 10) / Math.max(1, rows - 1 || 1)),
                color: Math.random() > 0.38 ? '#ffe8a8' : (Math.random() > 0.5 ? '#8ff0ff' : '#ffb8eb')
              });
            }
          }
        }
        buildings.push({ x, w: bw, h: bh, wins });
      }
    }
    x += bw + (Math.random() * 4 - 1);
  }
}

function resizeStage() {
  W = stage.clientWidth || window.innerWidth;
  H = stage.clientHeight || window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  HORIZON = H * 0.77;
  canvas.width = Math.floor(W * DPR);
  canvas.height = Math.floor(H * DPR);
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  buildCity();
  seedStars();
  if (!morphParticles.length) seedParticles();

  if (morphMode === 'nebula') setNebulaTarget();
  else if (morphMode === 'globe') setGlobeTarget();
  else if (currentMorphText) setTextTarget(currentMorphText, currentMorphTheme);
}

function seedStars() {
  stars.length = 0;
  const n = Math.min(220, Math.floor((W * HORIZON) / 2400));
  for (let i = 0; i < n; i++) {
    stars.push({
      x: Math.random() * W, y: Math.random() * (HORIZON - 16),
      r: 0.45 + Math.random() * 1.35, a: 0.25 + Math.random() * 0.72,
      spd: 0.9 + Math.random() * 2.2, ph: Math.random() * Math.PI * 2,
      tint: i % 3 === 0 ? '#b8f4ff' : (i % 4 === 0 ? '#ffebf8' : '#fff8e2')
    });
  }
}

function seedParticles() {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 40 + Math.random() * 210;
    morphParticles.push({
      x: Math.cos(a) * r, y: Math.sin(a) * r * 0.65, z: (Math.random() - 0.5) * 180,
      vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0,
      size: 1.1 + Math.random() * 0.5,
      glowKey: i % 3 === 0 ? 'cyan' : (i % 4 === 0 ? 'magenta' : 'champ'),
      alpha: 0.65 + Math.random() * 0.25,
      ph: Math.random() * Math.PI * 2,
      stiff: 0.11 + Math.random() * 0.04,
      isText: false
    });
  }
}

function setNebulaTarget() {
  morphMode = 'nebula';
  currentMorphText = '';
  const spread = Math.min(W, H) * 0.4;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    const arm = i % 3;
    const r = Math.pow(Math.random(), 0.78) * spread * 1.15;
    const ang = (arm * Math.PI * 2) / 3 + r * 0.015 + (Math.random() - 0.5) * 0.7;
    p.tx = Math.cos(ang) * r;
    p.ty = Math.sin(ang) * r * 0.44 - H * 0.1;
    p.tz = (Math.random() - 0.5) * spread * 0.7;
    p.glowKey = i % 3 === 0 ? 'cyan' : (i % 5 === 0 ? 'magenta' : (i % 2 === 0 ? 'violet' : 'champ'));
    p.alpha = 0.32 + Math.random() * 0.34;
    p.size = 0.95 + Math.random() * 0.55;
    p.isText = false;
  }
}

/* 3D Rotating Crystal Time Sphere with holographic orbital rings */
function setGlobeTarget() {
  morphMode = 'globe';
  currentMorphText = '';
  const R = Math.min(W, HORIZON) * 0.28;
  const centerY = -H * 0.14;
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    p.isText = false;
    if (i < PARTICLE_COUNT * 0.62) {
      // Fibonacci sphere dots with latitude glow bands
      const idx = i;
      const tot = Math.floor(PARTICLE_COUNT * 0.62);
      const y = 1 - (idx / (tot - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = 2.3999632 * idx;
      p.tx = Math.cos(theta) * radAtY * R;
      p.ty = y * R + centerY;
      p.tz = Math.sin(theta) * radAtY * R;
      const eq = Math.abs(y) < 0.14;
      p.glowKey = eq ? 'champ' : (i % 3 === 0 ? 'cyan' : (i % 5 === 0 ? 'violet' : 'white'));
      p.alpha = eq ? 0.76 : 0.48;
      p.size = eq ? 1.24 : 0.98;
    } else if (i < PARTICLE_COUNT * 0.82) {
      // Inner cyan-champagne orbital ring
      const a = Math.random() * Math.PI * 2;
      const r = R * (1.28 + (Math.random() - 0.5) * 0.05);
      const rx = Math.cos(a) * r;
      const ry = Math.sin(a) * r * 0.24;
      const tilt = 0.34;
      p.tx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
      p.ty = rx * Math.sin(tilt) + ry * Math.cos(tilt) + centerY;
      p.tz = Math.sin(a) * r * 0.72;
      p.glowKey = i % 2 === 0 ? 'cyan' : 'champ';
      p.alpha = 0.66;
      p.size = 1.08;
    } else {
      // Outer magenta-violet counter ring
      const a = Math.random() * Math.PI * 2;
      const r = R * (1.46 + (Math.random() - 0.5) * 0.06);
      const rx = Math.cos(a) * r;
      const ry = Math.sin(a) * r * 0.22;
      const tilt = -0.3;
      p.tx = rx * Math.cos(tilt) - ry * Math.sin(tilt);
      p.ty = rx * Math.sin(tilt) + ry * Math.cos(tilt) + centerY;
      p.tz = Math.sin(a) * r * 0.74;
      p.glowKey = i % 2 === 0 ? 'magenta' : 'violet';
      p.alpha = 0.58;
      p.size = 1.02;
    }
  }
}

function setTextTarget(text, theme = 'champ') {
  currentMorphText = text;
  currentMorphTheme = theme;
  const sw = Math.min(860, Math.floor(W * 0.9));
  const sh = Math.floor(Math.min(340, HORIZON * 0.52));
  sampler.width = sw; sampler.height = sh;
  sctx.clearRect(0, 0, sw, sh);
  sctx.fillStyle = '#ffffff';
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';

  const lines = text.split('\n');
  if (lines.length > 1) {
    const longest = Math.max(...lines.map((l) => l.length));
    const fs = Math.floor(Math.min(sw / (longest * 0.74 + 0.8), sh * 0.34));
    sctx.font = `700 ${fs}px "Be Vietnam Pro", "Segoe UI", Arial, sans-serif`;
    lines.forEach((line, idx) => sctx.fillText(line, sw / 2, sh / 2 + (idx - (lines.length - 1) / 2) * fs * 1.36));
  } else {
    const fs = Math.floor(Math.min(sw * (text.length === 1 ? 0.44 : 0.34), sh * 0.84));
    sctx.font = `700 ${fs}px "Be Vietnam Pro", "Segoe UI", Arial, sans-serif`;
    sctx.fillText(text, sw / 2, sh / 2);
  }

  const img = sctx.getImageData(0, 0, sw, sh).data;
  const coords = [];
  const gap = W < 540 ? 2 : 3;
  for (let y = 0; y < sh; y += gap) {
    for (let x = 0; x < sw; x += gap) {
      if (img[(y * sw + x) * 4 + 3] > 165) coords.push({ x: x - sw / 2, y: y - sh / 2 });
    }
  }
  if (!coords.length) return;
  for (let i = coords.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = coords[i]; coords[i] = coords[j]; coords[j] = tmp;
  }

  const cap = Math.floor(PARTICLE_COUNT * 0.92);
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    if (i < cap) {
      const c = coords[i % coords.length];
      p.tx = c.x + (Math.random() - 0.5) * 0.5;
      p.ty = c.y - H * 0.12 + (Math.random() - 0.5) * 0.5;
      p.tz = (Math.random() - 0.5) * 4;
      p.glowKey = theme === 'cyan'
        ? (i % 3 === 0 ? 'white' : (i % 4 === 0 ? 'magenta' : 'cyan'))
        : (i % 4 === 0 ? 'cyan' : (i % 3 === 0 ? 'white' : 'champ'));
      p.alpha = 0.78 + Math.random() * 0.18;
      p.size = 1.18 + Math.random() * 0.34;
      p.isText = true;
    } else {
      const a = Math.random() * Math.PI * 2;
      p.tx = Math.cos(a) * sw * 0.49;
      p.ty = Math.sin(a) * sh * 0.56 - H * 0.12;
      p.tz = (Math.random() - 0.5) * 80;
      p.glowKey = i % 2 === 0 ? 'cyan' : 'violet';
      p.alpha = 0.22 + Math.random() * 0.2;
      p.size = 0.92;
      p.isText = false;
    }
  }
}

function explodeMorph(str = 14) {
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    const d = Math.hypot(p.x, p.y, p.z) + 1;
    const k = str * (0.45 + Math.random() * 1.1);
    p.vx += (p.x / d) * k + (Math.random() - 0.5) * 2.4;
    p.vy += (p.y / d) * k + (Math.random() - 0.5) * 2.4;
    p.vz += (p.z / d) * k;
  }
}

function spawnConfetti(n = 60) {
  const cols = ['#ffeeb8', '#5ce8ff', '#ff6ec7', '#b89cff', '#ffffff'];
  for (let i = 0; i < n; i++) {
    confetti.push({
      x: Math.random() * W, y: -16 - Math.random() * 110,
      vx: (Math.random() - 0.5) * 2.3, vy: 1.6 + Math.random() * 2.7,
      w: 4.5 + Math.random() * 4.5, h: 2.8 + Math.random() * 2.8,
      rot: Math.random() * Math.PI * 2, rotSpd: (Math.random() - 0.5) * 0.18,
      life: 1, decay: 0.0034 + Math.random() * 0.0024,
      color: cols[Math.floor(Math.random() * cols.length)]
    });
  }
}

function spawnBubbles(cx, cy, n = 65) {
  for (let i = 0; i < n; i++) {
    bubbles.push({
      x: cx + (Math.random() - 0.5) * 18,
      y: cy + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 3.8,
      vy: -(2.6 + Math.random() * 5.2),
      r: 2 + Math.random() * 4.8,
      life: 1,
      decay: 0.0055 + Math.random() * 0.005,
      color: i % 3 === 0 ? '#5ce8ff' : '#fff3c9'
    });
  }
}

function spawnMeteor() {
  const x = Math.random() * W * 0.85;
  const y = Math.random() * HORIZON * 0.34;
  const ang = (22 + Math.random() * 16) * (Math.PI / 180);
  const spd = 9.5 + Math.random() * 5.5;
  meteors.push({
    x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd,
    len: 95 + Math.random() * 85, life: 1, decay: 0.016,
    tint: Math.random() > 0.45 ? '92,232,255' : (Math.random() > 0.5 ? '248,220,148' : '255,148,220')
  });
}

function spawnShockwave(x, y, maxR = 240, color = '92, 232, 255') {
  shockwaves.push({ x, y, r: 12, maxR, alpha: 0.72, color });
}

/* ---------- 6-STYLE MODERN HARBOR FIREWORKS ---------- */
function launchFirework(tx, ty, styleOverride, scaleOverride) {
  const x = tx !== undefined ? tx : W * (0.12 + Math.random() * 0.76);
  const y = ty !== undefined ? Math.min(ty, HORIZON * 0.7) : HORIZON * (0.14 + Math.random() * 0.4);
  const sx = x + (Math.random() - 0.5) * 40;
  const sy = HORIZON + 4;
  const dist = Math.hypot(x - sx, y - sy);
  const spd = 11.5 + Math.random() * 3;
  rockets.push({
    x: sx, y: sy, tx: x, ty: y,
    vx: ((x - sx) / dist) * spd, vy: ((y - sy) / dist) * spd,
    palette: PALETTES[Math.floor(Math.random() * PALETTES.length)],
    style: styleOverride !== undefined ? styleOverride : Math.floor(Math.random() * 6),
    scale: scaleOverride !== undefined ? scaleOverride : ((W < 540 ? 0.74 : 0.96) * (0.86 + Math.random() * 0.34)),
    trail: []
  });
}

function explodeShell(x, y, pal, style, scale = 1) {
  audio.playFirework(scale, style === 3);
  skyFlash.r = pal.main[0]; skyFlash.g = pal.main[1]; skyFlash.b = pal.main[2];
  skyFlash.alpha = Math.min(0.16, skyFlash.alpha + 0.068 * scale);

  const c1 = `rgb(${pal.main[0]},${pal.main[1]},${pal.main[2]})`;
  const c2 = `rgb(${pal.alt[0]},${pal.alt[1]},${pal.alt[2]})`;

  if (style === 0) {
    // Champagne Kamuro Willow
    for (let i = 0; i < Math.floor(80 * scale); i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = (1.4 + Math.pow(Math.random(), 0.56) * 4.4) * scale;
      sparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.977, grav: 0.056, r: 1.45 + Math.random() * 1.1, life: 1, decay: 0.007 + Math.random() * 0.004, color: i % 3 === 0 ? c2 : c1, glow: pal.glow, maxT: 12, trail: [], shim: true });
    }
  } else if (style === 1) {
    // Electric Cyan Peony
    const n = Math.floor(86 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.05;
      const spd = (3.3 + Math.random() * 1.9) * scale;
      sparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.968, grav: 0.04, r: 1.45 + Math.random() * 1.1, life: 1, decay: 0.0095 + Math.random() * 0.0045, color: i % 2 === 0 ? c1 : c2, glow: pal.glow, maxT: 7, trail: [], shim: false });
    }
  } else if (style === 2) {
    // Double Ring Crown
    const oN = Math.floor(54 * scale), iN = Math.floor(30 * scale);
    for (let i = 0; i < oN; i++) {
      const a = (Math.PI * 2 * i) / oN;
      sparks.push({ x, y, vx: Math.cos(a) * 4.6 * scale, vy: Math.sin(a) * 4.6 * scale, drag: 0.97, grav: 0.036, r: 1.65, life: 1, decay: 0.01, color: c1, glow: pal.glow, maxT: 6, trail: [], shim: true });
    }
    for (let i = 0; i < iN; i++) {
      const a = (Math.PI * 2 * i) / iN;
      sparks.push({ x, y, vx: Math.cos(a) * 2.4 * scale, vy: Math.sin(a) * 2.4 * scale, drag: 0.968, grav: 0.032, r: 1.4, life: 1, decay: 0.011, color: c2, glow: GLOW.white, maxT: 5, trail: [], shim: false });
    }
  } else if (style === 3) {
    // Crackling Crossette
    const n = Math.floor(20 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.14;
      const spd = (3.4 + Math.random() * 1.6) * scale;
      sparks.push({ x, y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, drag: 0.966, grav: 0.044, r: 2.0, life: 1, decay: 0.022 + Math.random() * 0.008, color: c2, glow: pal.glow, maxT: 6, trail: [], cross: true, shim: true });
    }
  } else if (style === 4) {
    // Spiral Starburst
    const arms = Math.floor(12 * scale);
    for (let arm = 0; arm < arms; arm++) {
      const a = (Math.PI * 2 * arm) / arms;
      for (let k = 0; k < 6; k++) {
        const spd = (1.6 + k * 0.85) * scale;
        const aa = a + k * 0.08;
        sparks.push({ x, y, vx: Math.cos(aa) * spd, vy: Math.sin(aa) * spd, drag: 0.972, grav: 0.046, r: 1.9 - k * 0.18, life: 1, decay: 0.0085 + Math.random() * 0.003, color: k % 2 === 0 ? c1 : c2, glow: pal.glow, maxT: 8, trail: [], shim: true });
      }
    }
  } else {
    // Diamond Star Burst
    const n = Math.floor(84 * scale);
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * 2 * i) / n;
      const sr = 0.5 + 0.5 * Math.pow(Math.abs(Math.cos(a * 2)), 0.7);
      sparks.push({ x, y, vx: Math.cos(a) * 4.7 * sr * scale, vy: Math.sin(a) * 4.7 * sr * scale, drag: 0.97, grav: 0.036, r: 1.6, life: 1, decay: 0.0095, color: i % 2 === 0 ? '#5ce8ff' : '#ffeeb8', glow: i % 2 === 0 ? GLOW.cyan : GLOW.champ, maxT: 6, trail: [], shim: true });
    }
  }
}

function launchHarborSalute(styleBase = 0) {
  const xs = [0.14, 0.31, 0.5, 0.69, 0.86];
  const ys = [0.34, 0.24, 0.16, 0.24, 0.34];
  const sc = W < 540 ? 0.66 : 0.9;
  xs.forEach((fx, i) => setTimeout(() => launchFirework(W * fx, HORIZON * ys[i], (styleBase + i) % 6, sc), Math.abs(i - 2) * 140));
}

let autoFWTimer = null;
function startAutoFW(ms = 1200) {
  stopAutoFW();
  autoFWTimer = setInterval(() => {
    if (document.hidden) return;
    launchFirework();
    if (Math.random() > 0.5) setTimeout(() => launchFirework(), 260);
  }, ms);
}
function stopAutoFW() { if (autoFWTimer) { clearInterval(autoFWTimer); autoFWTimer = null; } }

/* ---------- MODERN AURORA + SEARCHLIGHTS + CITY HARBOR SKYLINE ---------- */
function drawAurora(t) {
  auroraBoost += (targetAurora - auroraBoost) * 0.04;
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const ribbons = [
    { yBase: HORIZON * 0.32, amp: 28, color: `rgba(92, 232, 255, ${0.09 * auroraBoost})`, spd: 0.55 },
    { yBase: HORIZON * 0.44, amp: 34, color: `rgba(149, 117, 255, ${0.1 * auroraBoost})`, spd: 0.42 },
    { yBase: HORIZON * 0.24, amp: 22, color: `rgba(255, 110, 199, ${0.065 * auroraBoost})`, spd: 0.68 }
  ];
  ribbons.forEach((rb, idx) => {
    const grad = ctx.createLinearGradient(0, rb.yBase - 65, 0, rb.yBase + 65);
    grad.addColorStop(0, 'rgba(0,0,0,0)');
    grad.addColorStop(0.5, rb.color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, rb.yBase + 70);
    for (let x = 0; x <= W; x += 28) {
      const y = rb.yBase + Math.sin(x * 0.005 + t * rb.spd + idx * 1.9) * rb.amp;
      ctx.lineTo(x, y - 56);
    }
    ctx.lineTo(W, rb.yBase + 70);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

function drawSearchlights(t) {
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const beams = [
    { x: W * 0.14, baseAng: -0.22, col: '92,232,255', ph: 0 },
    { x: W * 0.38, baseAng: 0.14, col: '248,220,148', ph: 1.5 },
    { x: W * 0.62, baseAng: -0.15, col: '255,110,199', ph: 3.1 },
    { x: W * 0.86, baseAng: 0.24, col: '92,232,255', ph: 4.4 }
  ];
  beams.forEach((b) => {
    const ang = b.baseAng + Math.sin(t * 0.65 + b.ph) * 0.24;
    const len = HORIZON * 1.15;
    const spread = W < 540 ? 0.075 : 0.06;
    const g = ctx.createLinearGradient(b.x, HORIZON, b.x + Math.sin(ang) * len, HORIZON - Math.cos(ang) * len);
    g.addColorStop(0, `rgba(${b.col}, 0.095)`);
    g.addColorStop(0.55, `rgba(${b.col}, 0.03)`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(b.x - 4, HORIZON);
    ctx.lineTo(b.x + Math.sin(ang - spread) * len, HORIZON - Math.cos(ang - spread) * len);
    ctx.lineTo(b.x + Math.sin(ang + spread) * len, HORIZON - Math.cos(ang + spread) * len);
    ctx.lineTo(b.x + 4, HORIZON);
    ctx.closePath();
    ctx.fill();
  });
  ctx.restore();
}

function drawSpire(cx, baseY, s, isRefl = false, t = 0) {
  ctx.save();
  ctx.translate(cx, baseY);
  if (isRefl) ctx.scale(1, -0.5);
  ctx.fillStyle = isRefl ? 'rgba(8,14,38,0.34)' : '#060c22';
  ctx.beginPath();
  ctx.moveTo(-22 * s, 0);
  ctx.lineTo(-18 * s, -48 * s);
  ctx.lineTo(-11 * s, -86 * s);
  ctx.lineTo(-5 * s, -114 * s);
  ctx.lineTo(0, -138 * s);
  ctx.lineTo(5 * s, -114 * s);
  ctx.lineTo(11 * s, -86 * s);
  ctx.lineTo(18 * s, -48 * s);
  ctx.lineTo(22 * s, 0);
  ctx.closePath();
  ctx.fill();

  // Illuminated glass vertical cyan-gold stripes
  ctx.strokeStyle = isRefl ? 'rgba(92,232,255,0.22)' : 'rgba(92,232,255,0.68)';
  ctx.lineWidth = Math.max(0.8, 1.3 * s);
  ctx.beginPath();
  ctx.moveTo(-10 * s, -4 * s); ctx.lineTo(-3 * s, -112 * s);
  ctx.moveTo(10 * s, -4 * s); ctx.lineTo(3 * s, -112 * s);
  ctx.stroke();

  if (!isRefl) {
    // Pulsing aviation beacon at spire tip
    const pulse = 0.5 + 0.5 * Math.sin(t * 4.5);
    ctx.globalAlpha = 0.4 + 0.6 * pulse;
    ctx.drawImage(GLOW.magenta, -9 * s, -140 * s - 9 * s, 18 * s, 18 * s);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#ff9ee0';
    ctx.beginPath(); ctx.arc(0, -140 * s, 2 * s, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

function drawCableBridge(cx, baseY, s, isRefl = false) {
  ctx.save();
  ctx.translate(cx, baseY);
  if (isRefl) ctx.scale(1, -0.46);
  const hw = 96 * s;
  const deckY = -8 * s;

  // Deck
  ctx.strokeStyle = isRefl ? 'rgba(92,232,255,0.24)' : 'rgba(248,220,148,0.8)';
  ctx.lineWidth = Math.max(2, 3 * s);
  ctx.beginPath(); ctx.moveTo(-hw, deckY); ctx.lineTo(hw, deckY); ctx.stroke();

  // Twin pylons
  [-38 * s, 38 * s].forEach((px) => {
    ctx.strokeStyle = isRefl ? 'rgba(20,30,68,0.34)' : '#101d4a';
    ctx.lineWidth = Math.max(2.5, 4 * s);
    ctx.beginPath(); ctx.moveTo(px - 4 * s, 0); ctx.lineTo(px, -48 * s); ctx.lineTo(px + 4 * s, 0); ctx.stroke();

    // Glowing cables fanning down
    ctx.strokeStyle = isRefl ? 'rgba(92,232,255,0.16)' : 'rgba(92,232,255,0.48)';
    ctx.lineWidth = Math.max(0.7, 0.9 * s);
    [-1, 1].forEach((dir) => {
      for (let k = 1; k <= 4; k++) {
        ctx.beginPath();
        ctx.moveTo(px, -46 * s + k * 4 * s);
        ctx.lineTo(px + dir * (14 + k * 11) * s, deckY);
        ctx.stroke();
      }
    });

    if (!isRefl) {
      ctx.drawImage(GLOW.cyan, px - 9 * s, -48 * s - 9 * s, 18 * s, 18 * s);
    }
  });
  ctx.restore();
}

function drawCitySkyline(t) {
  const s = W < 540 ? 0.62 : Math.min(1.02, W / 980);
  // Distant haze mountain ridge
  ctx.fillStyle = '#08102d';
  ctx.beginPath();
  ctx.moveTo(0, HORIZON);
  ctx.lineTo(0, HORIZON - 14 * s);
  ctx.quadraticCurveTo(W * 0.25, HORIZON - 38 * s, W * 0.5, HORIZON - 16 * s);
  ctx.quadraticCurveTo(W * 0.78, HORIZON - 40 * s, W, HORIZON - 12 * s);
  ctx.lineTo(W, HORIZON + 2);
  ctx.closePath(); ctx.fill();

  // Modern skyscrapers & shimmering windows
  for (let i = 0; i < buildings.length; i++) {
    const b = buildings[i];
    ctx.fillStyle = '#050a1e';
    ctx.fillRect(b.x, HORIZON - b.h, b.w, b.h + 2);
    for (let j = 0; j < b.wins.length; j++) {
      const wn = b.wins[j];
      ctx.fillStyle = wn.color;
      ctx.globalAlpha = 0.65;
      ctx.fillRect(b.x + wn.rx, HORIZON - b.h + wn.ry, 2.5, 3.2);
    }
  }
  ctx.globalAlpha = 1;

  // Iconic glass spire + cable-stayed LED bridge
  drawSpire(spireX, HORIZON + 1, s, false, t);
  drawCableBridge(bridgeCenterX, HORIZON + 1, s, false);
}

/* ---------- MAIN RENDER LOOP ---------- */
let nextAmbientMeteor = performance.now() + 3400;

function render(now) {
  const t = now * 0.001;
  particleOpacity += (targetParticleOpacity - particleOpacity) * 0.07;

  // 1. Midnight Sapphire Cosmic Sky
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#030614');
  sky.addColorStop(0.5, '#0b153a');
  sky.addColorStop(0.86, '#151950');
  sky.addColorStop(1, '#1f215d');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HORIZON + 2);

  const horGlow = ctx.createRadialGradient(W * 0.5, HORIZON, 10, W * 0.5, HORIZON, Math.max(W, H) * 0.58);
  horGlow.addColorStop(0, 'rgba(92, 232, 255, 0.2)');
  horGlow.addColorStop(0.45, 'rgba(149, 117, 255, 0.14)');
  horGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = horGlow;
  ctx.fillRect(0, 0, W, HORIZON);

  drawAurora(t);

  if (skyFlash.alpha > 0.003) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = `rgba(${skyFlash.r},${skyFlash.g},${skyFlash.b},${skyFlash.alpha})`;
    ctx.fillRect(0, 0, W, HORIZON);
    ctx.restore();
    skyFlash.alpha *= 0.9;
  }

  // 2. Twinkling Starfield
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    ctx.globalAlpha = s.a * (0.5 + 0.5 * Math.sin(t * s.spd + s.ph));
    ctx.fillStyle = s.tint;
    ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // 3. Gala Sweeping Sky Searchlights
  drawSearchlights(t);

  // 4. Diagonal Meteor Shower
  if (meteorShower && Math.random() < 0.09) spawnMeteor();
  else if (now > nextAmbientMeteor) { spawnMeteor(); nextAmbientMeteor = now + 4200 + Math.random() * 4200; }

  for (let i = meteors.length - 1; i >= 0; i--) {
    const m = meteors[i];
    m.x += m.vx; m.y += m.vy; m.life -= m.decay;
    if (m.life <= 0 || m.y > HORIZON + 20) { meteors.splice(i, 1); continue; }
    const tx = m.x - m.vx * (m.len / 11);
    const ty = m.y - m.vy * (m.len / 11);
    const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
    g.addColorStop(0, `rgba(255,255,255,${m.life})`);
    g.addColorStop(0.25, `rgba(${m.tint},${m.life * 0.85})`);
    g.addColorStop(1, `rgba(${m.tint},0)`);
    ctx.strokeStyle = g; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.drawImage(GLOW.white, m.x - 8, m.y - 8, 16, 16);
  }

  // 5. Modern Illuminated City Harbor Skyline
  drawCitySkyline(t);

  // 6. 3,000 Crisp 3D Morphing Particles
  if (morphMode === 'nebula') rotAngle += 0.004;
  else if (morphMode === 'globe') rotAngle += 0.008;

  const tiltY = morphMode === 'nebula' || morphMode === 'globe' ? rotAngle : Math.sin(t * 0.48) * 0.06;
  const cosY = Math.cos(tiltY), sinY = Math.sin(tiltY);
  const fov = 560, cx = W * 0.5, cy = H * 0.48;

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p = morphParticles[i];
    p.vx += (p.tx - p.x) * p.stiff;
    p.vy += (p.ty - p.y) * p.stiff;
    p.vz += (p.tz - p.z) * p.stiff;
    p.vy += Math.sin(t * 1.4 + p.ph) * 0.015;
    p.vx *= 0.77; p.vy *= 0.77; p.vz *= 0.77;
    p.x += p.vx; p.y += p.vy; p.z += p.vz;

    if (particleOpacity < 0.04) continue;
    const rx = p.x * cosY - p.z * sinY;
    const rz = p.x * sinY + p.z * cosY;
    const sc = fov / Math.max(120, fov + rz);
    const sx = cx + rx * sc;
    const sy = cy + p.y * sc;
    if (sy > HORIZON + 6) continue;
    const twk = p.isText ? (0.88 + 0.12 * Math.sin(t * 3.8 + p.ph)) : (0.76 + 0.24 * Math.sin(t * 3.2 + p.ph));
    const dr = p.size * sc * (p.isText ? 2.2 : 2.35);
    ctx.globalAlpha = Math.min(0.95, p.alpha * twk * sc * particleOpacity);
    ctx.drawImage(PGLOW[p.glowKey], sx - dr, sy - dr, dr * 2, dr * 2);
  }
  ctx.restore();

  // Subtle luminous crisp core pass for Vietnamese text readability
  if (morphMode !== 'nebula' && morphMode !== 'globe' && particleOpacity > 0.35 && currentMorphText) {
    ctx.save();
    ctx.fillStyle = 'rgba(244, 250, 255, 0.72)';
    for (let i = 0; i < PARTICLE_COUNT; i += 2) {
      const p = morphParticles[i];
      if (!p.isText) continue;
      const rx = p.x * cosY - p.z * sinY;
      const rz = p.x * sinY + p.z * cosY;
      const sc = fov / Math.max(120, fov + rz);
      const sx = cx + rx * sc;
      const sy = cy + p.y * sc;
      if (sy > HORIZON + 4) continue;
      ctx.fillRect(sx - 0.85, sy - 0.85, 1.7, 1.7);
    }
    ctx.restore();
  }

  // Shockwaves, Rockets, Sparks
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = shockwaves.length - 1; i >= 0; i--) {
    const sw = shockwaves[i];
    sw.r += (sw.maxR - sw.r) * 0.09 + 4;
    sw.alpha *= 0.89;
    if (sw.alpha < 0.02) { shockwaves.splice(i, 1); continue; }
    ctx.strokeStyle = `rgba(${sw.color},${sw.alpha})`; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
  }

  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.trail.push({ x: r.x, y: r.y });
    if (r.trail.length > 9) r.trail.shift();
    r.x += r.vx; r.y += r.vy; r.vy += 0.055;
    ctx.globalAlpha = 0.88; ctx.strokeStyle = '#9ceeff'; ctx.lineWidth = 1.9;
    ctx.beginPath();
    r.trail.forEach((pt, idx) => idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y));
    ctx.lineTo(r.x, r.y); ctx.stroke();
    ctx.drawImage(GLOW.white, r.x - 8, r.y - 8, 16, 16);
    if (r.y <= r.ty || r.vy >= 0) { explodeShell(r.x, r.y, r.palette, r.style, r.scale); rockets.splice(i, 1); }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.life -= sp.decay;
    if (sp.life <= 0) {
      if (sp.cross) {
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI * 2 * k) / 6 + Math.random() * 0.4;
          sparks.push({ x: sp.x, y: sp.y, vx: Math.cos(a) * (1.4 + Math.random() * 1.1), vy: Math.sin(a) * (1.4 + Math.random() * 1.1), drag: 0.96, grav: 0.05, r: 1.25, life: 0.85, decay: 0.025, color: '#9ceeff', glow: GLOW.cyan, maxT: 4, trail: [], shim: true });
        }
      }
      sparks.splice(i, 1); continue;
    }
    sp.trail.push({ x: sp.x, y: sp.y });
    if (sp.trail.length > sp.maxT) sp.trail.shift();
    sp.vx *= sp.drag; sp.vy *= sp.drag; sp.vy += sp.grav;
    sp.x += sp.vx; sp.y += sp.vy;
    const flk = sp.shim ? (0.64 + 0.36 * Math.sin(now * 0.036 + i * 2.2)) : 1;
    const a = Math.max(0, sp.life * flk);
    if (sp.trail.length > 1) {
      ctx.globalAlpha = a * 0.56; ctx.strokeStyle = sp.color; ctx.lineWidth = Math.max(0.8, sp.r * 0.78);
      ctx.beginPath(); ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
      for (let j = 1; j < sp.trail.length; j++) ctx.lineTo(sp.trail[j].x, sp.trail[j].y);
      ctx.stroke();
    }
    const gr = sp.r * 3.1;
    ctx.globalAlpha = a * 0.92;
    ctx.drawImage(sp.glow, sp.x - gr, sp.y - gr, gr * 2, gr * 2);
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // 7. RIPPLING HARBOR WATER REFLECTIONS (Bottom 23%)
  const lakeH = H - HORIZON;
  const water = ctx.createLinearGradient(0, HORIZON, 0, H);
  water.addColorStop(0, '#12184a');
  water.addColorStop(0.32, '#070c26');
  water.addColorStop(1, '#02040d');
  ctx.fillStyle = water;
  ctx.fillRect(0, HORIZON, W, lakeH);

  const s = W < 540 ? 0.62 : Math.min(1.02, W / 980);
  drawSpire(spireX, HORIZON + 2, s, true, t);
  drawCableBridge(bridgeCenterX, HORIZON + 2, s, true);

  // Shimmering horizon LED seam
  const horLine = ctx.createLinearGradient(0, 0, W, 0);
  horLine.addColorStop(0, 'rgba(92,232,255,0.12)');
  horLine.addColorStop(0.5, 'rgba(248,220,148,0.58)');
  horLine.addColorStop(1, 'rgba(255,110,199,0.18)');
  ctx.fillStyle = horLine;
  ctx.fillRect(0, HORIZON - 0.5, W, 1.5);

  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  // Building window shimmer streaks on water
  for (let i = 0; i < buildings.length; i += 2) {
    const b = buildings[i];
    ctx.globalAlpha = 0.14;
    ctx.drawImage(i % 4 === 0 ? GLOW.cyan : GLOW.champ, b.x + b.w * 0.5 - 10, HORIZON + 2, 20, 28);
  }
  // Firework reflections
  for (let i = 0; i < sparks.length; i += 2) {
    const sp = sparks[i];
    if (sp.y >= HORIZON || sp.life < 0.2) continue;
    const distY = HORIZON - sp.y;
    const ry = HORIZON + distY * 0.28;
    if (ry > H - 4) continue;
    const rx = sp.x + Math.sin(t * 4.2 + ry * 0.12 + i) * 5;
    ctx.globalAlpha = sp.life * 0.28 * (1 - Math.min(0.84, (ry - HORIZON) / lakeH));
    ctx.drawImage(sp.glow, rx - sp.r * 4.6, ry - sp.r * 1.6, sp.r * 9.2, sp.r * 3.2);
  }
  if (skyFlash.alpha > 0.005) {
    const wf = ctx.createLinearGradient(0, HORIZON, 0, H);
    wf.addColorStop(0, `rgba(${skyFlash.r},${skyFlash.g},${skyFlash.b},${skyFlash.alpha * 0.72})`);
    wf.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = wf;
    ctx.fillRect(0, HORIZON, W, lakeH);
  }
  ctx.restore();

  // Subtle horizontal wave ripples & cyan/champagne glints
  ctx.fillStyle = 'rgba(2, 4, 14, 0.3)';
  for (let y = HORIZON + 5; y < H; y += 7.5) {
    ctx.fillRect(Math.sin(t * 1.6 + y * 0.09) * 9, y, W, 1.3);
  }
  ctx.fillStyle = 'rgba(92, 232, 255, 0.16)';
  for (let y = HORIZON + 11; y < H - 10; y += 19) {
    const gx = (y * 61 + t * 26) % W;
    ctx.fillRect(gx, y, 16 + Math.sin(t * 2 + y) * 10, 1.1);
  }

  // 8. Champagne Bubbles & Holographic Confetti
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i];
    b.x += b.vx + Math.sin(t * 5 + i) * 0.4; b.y += b.vy; b.vy += 0.05; b.life -= b.decay;
    if (b.life <= 0) { bubbles.splice(i, 1); continue; }
    ctx.save();
    ctx.globalAlpha = b.life * 0.9;
    ctx.strokeStyle = b.color; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.28, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  for (let i = confetti.length - 1; i >= 0; i--) {
    const c = confetti[i];
    c.x += c.vx + Math.sin(t * 3 + i) * 0.4; c.y += c.vy; c.rot += c.rotSpd; c.life -= c.decay;
    if (c.life <= 0 || c.y > H + 20) { confetti.splice(i, 1); continue; }
    ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.rot);
    ctx.globalAlpha = c.life; ctx.fillStyle = c.color;
    ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h); ctx.restore();
  }

  requestAnimationFrame(render);
}

window.addEventListener('resize', resizeStage);
resizeStage();
setNebulaTarget();
requestAnimationFrame(render);

/* =====================================================================
 *  8-ACT 54-SECOND MIDNIGHT GALA AUTO-CHOREOGRAPHY (ZERO-CLICK)
 * ===================================================================== */
const preroll = document.getElementById('preroll');
const actBadge = document.getElementById('act-badge');
const actBadgeNum = document.getElementById('act-badge-num');
const actBadgeLabel = document.getElementById('act-badge-label');
const actClock = document.getElementById('act-clock');
const clockArc = document.getElementById('clock-arc');
const clockTime = document.getElementById('clock-time');
const clockDate = document.getElementById('clock-date');
const clockStatus = document.getElementById('clock-status');
const actTransition = document.getElementById('act-transition');
const heroRibbon = document.getElementById('hero-ribbon');
const heroRibbonText = document.getElementById('hero-ribbon-text');
const actChampagne = document.getElementById('act-champagne');
const champagneStatus = document.getElementById('champagne-status');
const actWheel = document.getElementById('act-wheel');
const manifestResult = document.getElementById('manifest-result');
const captionBox = document.getElementById('caption-box');
const captionText = document.getElementById('caption-text');
const finale = document.getElementById('finale');
const passIntro = document.getElementById('pass-intro');
const boardingPass = document.getElementById('boarding-pass');
const toggleRatio = document.getElementById('toggle-ratio');
const ratioLabel = document.getElementById('ratio-label');
const toggleSound = document.getElementById('toggle-sound');
const soundToggleLabel = document.getElementById('sound-toggle-label');
const miniSound = document.getElementById('mini-sound');

const CIRC = 603.19;
let timers = [];
let soundOn = true;
let is916 = false;

function schedule(ms, fn) { const id = setTimeout(fn, ms); timers.push(id); return id; }
function clearTimers() { timers.forEach(clearTimeout); timers = []; }

function setAct(num, label) {
  actBadgeNum.textContent = num;
  actBadgeLabel.textContent = label;
  actBadge.classList.add('show');
}

function showRibbon(txt) {
  heroRibbon.classList.remove('show');
  setTimeout(() => { heroRibbonText.textContent = txt; heroRibbon.classList.add('show'); }, 180);
}
function hideRibbon() { heroRibbon.classList.remove('show'); }

function showCaption(txt) {
  captionBox.classList.remove('show');
  setTimeout(() => { captionText.textContent = txt; captionBox.classList.add('show'); }, 220);
}
function hideCaption() { captionBox.classList.remove('show'); }

function setRatio(enable916) {
  is916 = enable916;
  document.body.classList.toggle('mode-916', is916);
  ratioLabel.textContent = is916 ? '✅ Đang bật 9:16 TikTok' : '📱 Khung dọc 9:16 TikTok';
  toggleRatio.classList.toggle('active', is916);
  setTimeout(resizeStage, 30);
  requestAnimationFrame(() => resizeStage());
}

function setSound(enable) {
  soundOn = enable;
  audio.setEnabled(soundOn);
  soundToggleLabel.textContent = soundOn ? '🔊 Nhạc Gala: Bật' : '🔇 Nhạc Gala: Tắt';
  toggleSound.classList.toggle('active', soundOn);
  miniSound.textContent = soundOn ? '🔊' : '🔇';
}

function resetActs() {
  actBadge.classList.remove('show');
  actClock.classList.remove('active');
  clockArc.setAttribute('stroke-dashoffset', String(CIRC));
  clockTime.textContent = '23:59:55';
  clockDate.textContent = `31 · 12 · ${CONFIG.prevYear}`;
  clockStatus.textContent = `Những giây cuối cùng của năm ${CONFIG.prevYear}...`;

  actTransition.classList.remove('active');
  actChampagne.classList.remove('active', 'popped');
  champagneStatus.textContent = `Chuẩn bị khui sâm-panh chào ${CONFIG.year} 🥂`;

  actWheel.classList.remove('active');
  manifestGrid.classList.remove('hide');
  document.querySelectorAll('.manifest-tile').forEach((t) => t.classList.remove('scan', 'all-lit'));
  manifestResult.classList.remove('show');

  meteorShower = false;
  targetAurora = 0.45;
  hideRibbon();
  hideCaption();
  finale.classList.remove('active');
  passIntro.classList.remove('hide');
  boardingPass.classList.remove('open');
}

function startShow() {
  clearTimers();
  stopAutoFW();
  audio.unlock();
  audio.startBGM(true);

  document.body.classList.add('playing');
  preroll.classList.add('hidden');
  resetActs();
  targetParticleOpacity = 0.28;
  setNebulaTarget();

  const begin = () => {
    // ================= ACT 1 (0.0s - 6.2s): Đồng hồ đếm ngược cuối năm =================
    setAct('01 / 08', 'Đếm ngược cuối năm');
    actClock.classList.add('active');
    const ticks = ['23:59:55', '23:59:56', '23:59:57', '23:59:58', '23:59:59'];
    ticks.forEach((txt, i) => {
      schedule(i * 980 + 250, () => {
        clockTime.textContent = txt;
        clockArc.setAttribute('stroke-dashoffset', String(CIRC * (1 - (i + 1) / 5.2)));
        audio.playTick(i === 4);
      });
    });
    schedule(5200, () => {
      clockTime.textContent = '00:00:00';
      clockDate.textContent = `01 · 01 · ${CONFIG.year}`;
      clockArc.setAttribute('stroke-dashoffset', '0');
      clockStatus.textContent = `CHÍNH THỨC SANG NĂM ${CONFIG.year} ✨`;
      audio.playMidnightBell();
      spawnShockwave(W * 0.5, H * 0.4, Math.min(W, H) * 0.56, '92, 232, 255');
      launchFirework(W * 0.2, HORIZON * 0.26, 1);
      launchFirework(W * 0.8, HORIZON * 0.26, 2);
    });
    schedule(6000, () => actClock.classList.remove('active'));

    // ================= ACT 2 (6.2s - 11.2s): Chuyển giao 2026 -> 2027 =================
    schedule(6200, () => {
      setAct('02 / 08', 'Chuyển giao 2026 → 2027');
      actTransition.classList.add('active');
      spawnConfetti(60);
      launchHarborSalute(0);
      spawnShockwave(W * 0.5, H * 0.42, Math.min(W, H) * 0.5, '248, 220, 148');
    });
    schedule(10800, () => actTransition.classList.remove('active'));

    // ================= ACT 3 (11.2s - 18.0s): Đại tiệc pháo hoa 2027 =================
    schedule(11200, () => {
      setAct('03 / 08', 'Đại tiệc pháo hoa 2027');
      targetParticleOpacity = 1;
      explodeMorph(14);
      morphMode = 'year';
      setTextTarget(String(CONFIG.year), 'champ');
      showRibbon(CONFIG.ribbon1);
      launchHarborSalute(1);
      spawnConfetti(55);
      startAutoFW(1050);
    });
    schedule(14200, () => launchHarborSalute(4));

    // ================= ACT 4 (18.0s - 25.5s): Quả cầu pha lê 3D =================
    schedule(18000, () => {
      setAct('04 / 08', 'Quả cầu pha lê 3D');
      explodeMorph(10);
      setGlobeTarget();
      showRibbon(CONFIG.ribbon2);
      startAutoFW(1450);
    });
    schedule(21000, () => {
      explodeMorph(10);
      morphMode = 'text1';
      setTextTarget('KHỞI ĐẦU\nMỚI', 'cyan');
      launchHarborSalute(2);
    });
    schedule(23200, () => {
      explodeMorph(10);
      morphMode = 'text2';
      setTextTarget('BỨT PHÁ\n2027', 'champ');
    });

    // ================= ACT 5 (25.5s - 32.0s): Khui sâm-panh chào 2027 =================
    schedule(25500, () => {
      setAct('05 / 08', 'Khui sâm-panh chào 2027');
      hideRibbon();
      targetParticleOpacity = 0.22;
      startAutoFW(2100);
      actChampagne.classList.add('active');
    });
    schedule(26800, () => {
      actChampagne.classList.add('popped');
      champagneStatus.textContent = `Cạn ly chào ${CONFIG.year} · Rực rỡ & bình an 🥂`;
      audio.playChampagnePop();
      spawnBubbles(W * 0.5, H * 0.34, 72);
      spawnShockwave(W * 0.5, H * 0.34, Math.min(W, H) * 0.42, '248, 220, 148');
      spawnConfetti(42);
      launchFirework(W * 0.22, HORIZON * 0.22, 0);
      launchFirework(W * 0.78, HORIZON * 0.22, 5);
    });
    schedule(31600, () => actChampagne.classList.remove('active'));

    // ================= ACT 6 (32.0s - 39.2s): Vòng quay Manifest 2027 =================
    schedule(32000, () => {
      setAct('06 / 08', 'Vòng quay Manifest 2027');
      actWheel.classList.add('active');
    });
    const tiles = () => Array.from(document.querySelectorAll('.manifest-tile'));
    const seq = [0, 1, 2, 5, 4, 3, 0, 2, 4, 1];
    seq.forEach((idx, step) => {
      schedule(32350 + step * 220, () => {
        tiles().forEach((t) => t.classList.remove('scan'));
        tiles()[idx]?.classList.add('scan');
        audio.playWheelBeep(520 + step * 48);
      });
    });
    schedule(34750, () => {
      tiles().forEach((t) => { t.classList.remove('scan'); t.classList.add('all-lit'); });
      audio.playJackpotChord();
      spawnConfetti(52);
      spawnShockwave(W * 0.5, H * 0.42, Math.min(W, H) * 0.46, '92, 232, 255');
    });
    schedule(35500, () => {
      manifestGrid.classList.add('hide');
      manifestResult.classList.add('show');
    });
    schedule(38800, () => actWheel.classList.remove('active'));

    // ================= ACT 7 (39.2s - 46.8s): Mưa sao băng & Cực quang =================
    schedule(39200, () => {
      setAct('07 / 08', 'Mưa sao băng ước nguyện');
      targetParticleOpacity = 0.88;
      setGlobeTarget();
      meteorShower = true;
      targetAurora = 1.05;
      startAutoFW(1950);
      showCaption(CONFIG.captions[0]);
    });
    schedule(41800, () => showCaption(CONFIG.captions[1]));
    schedule(44400, () => showCaption(CONFIG.captions[2]));

    // ================= ACT 8 (46.8s - 55.0s): Vé chuyến bay 2027 (VIP Boarding Pass) =================
    schedule(46800, () => {
      setAct('08 / 08', 'Vé chuyến bay 2027');
      hideCaption();
      meteorShower = false;
      targetAurora = 0.72;
      targetParticleOpacity = 0.34;
      finale.classList.add('active');
      spawnMeteor();
    });
    schedule(48300, () => {
      passIntro.classList.add('hide');
      boardingPass.classList.add('open');
      audio.playJackpotChord();
      launchHarborSalute(0);
      spawnConfetti(58);
      spawnShockwave(W * 0.5, H * 0.48, Math.min(W, H) * 0.46, '92, 232, 255');
    });
  };

  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 850))]).then(begin);
  } else {
    begin();
  }
}

/* ---------- UI Controls ---------- */
toggleRatio.addEventListener('click', () => setRatio(!is916));
document.getElementById('mini-ratio').addEventListener('click', () => setRatio(!is916));
toggleSound.addEventListener('click', () => { audio.unlock(); setSound(!soundOn); });
miniSound.addEventListener('click', () => { audio.unlock(); setSound(!soundOn); });
document.getElementById('btn-play').addEventListener('click', startShow);
document.getElementById('mini-replay').addEventListener('click', startShow);

window.addEventListener('keydown', (e) => {
  if (e.key === 'r' || e.key === 'R') startShow();
  else if (e.key === ' ') { e.preventDefault(); if (!document.body.classList.contains('playing')) startShow(); }
});
