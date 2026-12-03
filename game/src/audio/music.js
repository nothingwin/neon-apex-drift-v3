// NEON APEX DRIFT v3 — audio/music.js
// A tiny step sequencer: 132 BPM bass line, hats, kick and a sparse lead,
// all synthesized and scheduled a bar ahead with a lookahead timer. Two
// patterns — 'race' (driving, minor) and 'menu' (sparse, major) — so the
// title screen hums quietly and the race pounds.

import { ensureAudio, audioReady, audioNow, blip, noiseBurst } from './synth.js';

const BPM = 132;
const STEP = 60 / BPM / 2; // eighth notes

// A-minor driving bass, 16 steps (two bars of eighths).
const RACE_BASS = [55, 0, 55, 65.4, 55, 0, 49, 55, 55, 0, 55, 65.4, 82.4, 0, 73.4, 65.4];
const RACE_LEAD = [220, 0, 0, 261.6, 0, 0, 329.6, 0, 220, 0, 0, 261.6, 392, 0, 329.6, 0];
const MENU_BASS = [110, 0, 0, 0, 87.3, 0, 0, 0, 98, 0, 0, 0, 82.4, 0, 0, 0];

export function createMusic() {
  return {
    mode: 'menu', // 'menu' | 'race'
    step: 0,
    nextTime: 0,
    timer: null,
    playing: false,
  };
}

function scheduleStepAt(music, step, delay) {
  const at = Math.max(0, delay);
  const bass = music.mode === 'race' ? RACE_BASS : MENU_BASS;
  const b = bass[step % 16];
  if (b) blip({ type: 'sawtooth', from: b, dur: STEP * 0.9, gain: music.mode === 'race' ? 0.14 : 0.09, when: at });
  if (music.mode === 'race') {
    if (step % 2 === 1) noiseBurst({ dur: 0.04, gain: 0.05, freq: 6000, q: 1, type: 'highpass', when: at });
    const l = RACE_LEAD[step % 16];
    if (l) blip({ type: 'square', from: l, dur: STEP * 0.8, gain: 0.045, when: at });
    if (step % 4 === 0) blip({ type: 'sine', from: 130, to: 42, dur: 0.14, gain: 0.22, when: at });
  }
}

export function startMusic(music, mode) {
  ensureAudio();
  if (!audioReady()) {
    music.mode = mode;
    return;
  }
  music.mode = mode;
  if (music.playing) return;
  music.step = 0;
  music.nextTime = audioNow() + 0.05;
  music.playing = true;
  const tick = () => {
    if (!music.playing) return;
    const now = audioNow();
    while (music.nextTime < now + 0.18) {
      scheduleStepAt(music, music.step, music.nextTime - now);
      music.nextTime += STEP;
      music.step = (music.step + 1) % 16;
    }
  };
  music.timer = setInterval(tick, 40);
  tick();
}

export function setMusicMode(music, mode) {
  music.mode = mode;
}

export function stopMusic(music) {
  music.playing = false;
  if (music.timer) {
    clearInterval(music.timer);
    music.timer = null;
  }
}
