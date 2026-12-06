import { createAdventure, advanceAdventure } from './world.js';
import { createAdventureRenderer } from './render.js';
import { bindAdventureInput } from './input.js';
import { createSoundscape } from './audio.js';
import { stageScreenshot } from './shots.js';

const canvas = document.querySelector('#scene');
const spoken = document.querySelector('#spoken');
let state = createAdventure();
const audio = createSoundscape();
const render = createAdventureRenderer(canvas);
const parameters = new URLSearchParams(location.search);
stageScreenshot(state, parameters.get('shot'));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function restartAdventure() {
  const muted = state.muted;
  state = createAdventure(); state.muted = muted; audio.mute(muted); audio.pause(false);
  window.__tide.state = state; canvas.focus({ preventScroll: true });
}
bindAdventureInput(canvas, () => state, audio, restartAdventure);
window.__tide = { state, restart: restartAdventure, version: '1.0.0' };
let last = performance.now(), previousSpeech = '';
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (!state.shot) advanceAdventure(state, dt);
  render(reduceMotion && !state.shot ? { ...state, animation: 0 } : state);
  if (state.dialogue.text !== previousSpeech) { spoken.textContent = state.dialogue.speaker + ': ' + state.dialogue.text; previousSpeech = state.dialogue.text; }
  window.__shotReady = !!state.shot;
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
