// Web Audio Engine for high-performance synthesized mechanical clicks and fluid page ticks.
// Fits the avant-garde technical vibe of AÉTHER by creating a haptic auditory feel.

let audioCtx: AudioContext | null = null;
let soundEnabled = false;

export function toggleAestheticAudio(enabled: boolean): boolean {
  soundEnabled = enabled;
  if (enabled && !audioCtx) {
    // Lazy initialisation to comply with browser autoplay requirements
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioContextClass();
    } catch (e) {
      console.warn('Web Audio API not supported in this browser', e);
    }
  }
  return soundEnabled;
}

export function isAudioEnabled(): boolean {
  return soundEnabled;
}

function getAudioContext(): AudioContext | null {
  if (soundEnabled && !audioCtx) {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      audioCtx = new AudioContextClass();
    } catch {
      return null;
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// 1. High-precision luxury watch tick (used for hover and subtle changes)
export function playMechanicalTick() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(3200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.005);

  gain.gain.setValueAtTime(0.015, ctx.currentTime); // extremely quiet and refined
  gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.005);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start();
  osc.stop(ctx.currentTime + 0.006);
}

// 2. High-precision heavy click (used for selection or opening cards)
export function playHeavyClick() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;

  // Synthesis of double-tick mechanism (reminiscent of a Leica shutter clicking)
  const runShutter = (delay: number, volume: number) => {
    const time = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, time);
    osc.frequency.exponentialRampToValueAtTime(100, time + 0.015);

    gain.gain.setValueAtTime(volume * 0.04, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.018);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(time);
    osc.stop(time + 0.02);
  };

  runShutter(0, 1.0);
  runShutter(0.008, 0.4); // double slap mechanical click
}

// 3. Fluid glass slide whoosh (used for opening side cart drawers or custom modal popups)
export function playGlideWhoosh() {
  const ctx = getAudioContext();
  if (!ctx || !soundEnabled) return;

  const time = ctx.currentTime;
  const bufferSize = ctx.sampleRate * 0.12; // 120ms
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  // Generate pinkish-white noise for fluid breeze
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noiseSource = ctx.createBufferSource();
  noiseSource.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(400, time);
  filter.frequency.exponentialRampToValueAtTime(1800, time + 0.06);
  filter.frequency.exponentialRampToValueAtTime(200, time + 0.12);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0, time);
  gain.gain.linearRampToValueAtTime(0.02, time + 0.03);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.12);

  noiseSource.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  noiseSource.start(time);
  noiseSource.stop(time + 0.13);
}
