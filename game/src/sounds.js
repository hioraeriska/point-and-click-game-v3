// Synthesized sounds. One job: every noise the game makes, from WebAudio oscillators.
// No audio files, no network: pure synthesis, muted with M.
let audioCtx = null;
function ensureAudio() {
  if (audioCtx) return audioCtx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  } catch (e) {
    audioCtx = null;
  }
  return audioCtx;
}
function tone(freq, dur, type, gain, when) {
  if (game.muted) return;
  const ctx = ensureAudio();
  if (!ctx) return;
  try {
    if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t0 = ctx.currentTime + (when || 0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  } catch (e) {
    // Headless or blocked audio: the game plays on silently.
  }
}
function soundClick() {
  tone(660, 0.07, 'triangle', 0.05, 0);
}
function soundPickup() {
  tone(523, 0.1, 'sine', 0.07, 0);
  tone(784, 0.14, 'sine', 0.07, 0.08);
}
function soundChime() {
  tone(880, 0.25, 'sine', 0.06, 0);
  tone(1174, 0.3, 'sine', 0.05, 0.12);
}
function soundBell() {
  tone(392, 0.9, 'sine', 0.1, 0);
  tone(587, 0.8, 'sine', 0.07, 0.05);
  tone(784, 0.6, 'sine', 0.05, 0.1);
}
function soundWin() {
  const notes = [523, 659, 784, 1046];
  for (let i = 0; i < notes.length; i++) tone(notes[i], 0.4, 'triangle', 0.08, i * 0.16);
  soundBell();
}
function soundWrong() {
  tone(196, 0.18, 'square', 0.04, 0);
}
