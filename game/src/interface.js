import { CHAPTERS, UI, PALETTE } from './config.js';
import { sceneHotspots } from './world.js';
import { objective, chapterHint } from './dialogue.js';
import { itemLabel } from './inventory.js';
import { panel, text, line, ellipse, glow, polygon, wrapText, gradient, lighthouseMark } from './paint.js';
import { paintSpeakerPortrait } from './characters.js';

export function paintAdventureInterface(ctx, state) {
  // Title stays part of the inhabited world; the adventure starts immediately.
  panel(ctx, 0, 0, 1280, 85, gradient(ctx, 0, 0, 0, 85, [[0, '#0c252ef5'], [0.83, '#0e292fe8'], [1, '#19353200']]));
  lighthouseMark(ctx, 44, 42, 1.08, '#d2b680');
  text(ctx, 'WHEN THE TIDE REMEMBERS', 77, 39, 25, '#f0e4c7', 'Georgia', '400', 1.5);
  text(ctx, state.scene === 'cottage' ? 'THE KEEPER’S COTTAGE' : state.flags.won ? 'THE LANTERN GALLERY · DAWN' : 'THE LANTERN GALLERY', 78, 63, 10, '#acb8a6', 'sans-serif', '500', 2);
  text(ctx, state.flags.won ? 'III · A PROMISE KEPT' : `${['I', 'II', 'III'][state.chapter]} · ${CHAPTERS[state.chapter].toUpperCase()}`, 680, 33, 10, '#d2b680', 'sans-serif', '600', 1.2);
  text(ctx, objective(state), 680, 55, 13, '#c7d2bc', 'Georgia');
  for (const [key, label] of [['journal', 'Journal  J'], ['mute', state.muted ? 'Sound off' : 'Sound on']]) {
    const r = UI[key]; panel(ctx, r.x, r.y, r.w, r.h, '#29423f99', '#63796b80', 4); text(ctx, label, r.x + r.w / 2, r.y + 19, 11, '#d4d4b7', 'sans-serif', '400', 0, 'center');
  }
  paintHotspotCues(ctx, state);
  paintDialogue(ctx, state);
  if (state.flags.won) paintResolution(ctx, state);
  if (state.journal) paintJournal(ctx, state);
  if (state.paused) paintPauseMenu(ctx, state);
}

export function hotspotAction(state, h) {
  return state.selected ? `Use ${itemLabel(state, state.selected)} → ${h.label}` : `${h.verb} ${h.label}`;
}

function paintHotspotCues(ctx, state) {
  if (state.flags.won || state.paused || state.journal) return;
  const current = state.focus || state.hover;
  for (const h of sceneHotspots(state)) {
    const active = current === h.id, pulse = 0.65 + Math.sin(state.animation * 2 + h.px) * 0.15;
    glow(ctx, h.px, h.py, active ? 32 : 18, '#f7daa0', active ? 0.24 : 0.1 * pulse);
    ellipse(ctx, h.px, h.py, active ? 8 : 5, active ? 8 : 5, '#193b3b99', active ? '#f3dab0' : '#d7c28a', 1);
    polygon(ctx, [[h.px, h.py - 3], [h.px + 3, h.py], [h.px, h.py + 3], [h.px - 3, h.py]], '#f2dcaa');
    // All usable objects have a restrained persistent label, not a hidden hunt.
    const label = active ? hotspotAction(state, h) : h.label;
    ctx.font = `${active ? 600 : 400} ${active ? 12 : 10}px sans-serif`;
    const width = Math.min(330, ctx.measureText(label).width + 22);
    let x = Math.min(1259 - width, Math.max(21, h.px - width / 2)), y = h.id === 'mara' ? 308 : h.py - 34;
    if (h.id === 'mara') line(ctx, h.px, y + 23, h.px, 339, '#b1bc9577');
    panel(ctx, x, y, width, 23, active ? '#203d3af5' : '#173532d8', active ? '#dfbf7f' : '#8b997766', 4);
    text(ctx, label, x + width / 2, y + 15, active ? 12 : 10, active ? '#ffe6ad' : '#d6d7b7', 'sans-serif', active ? '600' : '400', 0, 'center');
  }
  const active = sceneHotspots(state).find(h => h.id === current);
  if (active) {
    panel(ctx, 917, 490, 335, 24, '#142e30e8', '#b5a16c80', 6);
    text(ctx, `${active.icon === 'go' ? '↗' : state.selected ? '◇' : '✦'}  ${hotspotAction(state, active)}`, 1084, 506, 12, '#e7d4a5', 'sans-serif', '500', 0, 'center');
  }
}

function paintDialogue(ctx, state) {
  panel(ctx, 0, 518, 1280, 97, gradient(ctx, 0, 518, 1280, 615, [[0, '#203a38'], [0.62, '#142f32'], [1, '#1e3836']]));
  line(ctx, 25, 520, 1255, 520, '#b39b6b', 1);
  paintSpeakerPortrait(ctx, 66, 567, state.dialogue.speaker);
  text(ctx, state.dialogue.speaker, 117, 545, 11, '#ddb97d', 'sans-serif', '600', 1.7);
  wrapText(ctx, '“' + state.dialogue.text + '”', 117, 574, 1080, 25, 20, '#f3e6ca');
}

function paintResolution(ctx, state) {
  panel(ctx, 50, 142, 423, 234, '#17363be8', '#c6ad77', 7);
  text(ctx, 'THE LAST WATCH IS OVER', 78, 178, 11, '#d7bc81', 'sans-serif', '500', 2);
  text(ctx, 'Some lights bring you home.', 78, 215, 25, '#f2dfb7');
  wrapText(ctx, '“I am not coming to replace you, Mum. I am coming to bring you home.”', 78, 250, 360, 25, 18, '#cbd8c4');
  const min = Math.floor(state.elapsed / 60), sec = Math.floor(state.elapsed % 60).toString().padStart(2, '0');
  text(ctx, `3 / 3 chapters complete  ·  ${min}:${sec}`, 78, 316, 12, '#acbfae', 'sans-serif');
  panel(ctx, 78, 333, 172, 29, '#506457', '#adac7d', 4); text(ctx, 'Keep another watch  ↻', 164, 352, 12, '#f3dfb6', 'sans-serif', '500', 0, 'center');
}

function paintJournal(ctx, state) {
  panel(ctx, 0, 0, 1280, 720, '#07191cb3');
  panel(ctx, 309, 104, 662, 500, '#d4c69e', '#f0dfb7', 8);
  line(ctx, 335, 121, 335, 588, '#a88b62', 2);
  text(ctx, 'Notes from the last watch', 365, 153, 27, '#263f37');
  text(ctx, 'A small record of what the night has given us.', 366, 179, 13, '#64735c');
  let y = 217;
  for (const [index, entry] of state.journalEntries.slice(-5).entries()) {
    text(ctx, String(index + 1).padStart(2, '0'), 366, y, 10, '#7a7657', 'sans-serif');
    const end = wrapText(ctx, entry, 397, y, 525, 20, 14, '#3b5044'); y = end + 30;
  }
  panel(ctx, 357, 513, 564, 50, '#b9b38c', '#9c9b71', 4);
  wrapText(ctx, 'A little help: ' + chapterHint(state), 371, 535, 534, 18, 13, '#344e43');
  text(ctx, 'J / ESC / click to return to the night', 640, 586, 12, '#5d6e58', 'sans-serif', '400', 0, 'center');
}

function paintPauseMenu(ctx, state) {
  panel(ctx, 0, 0, 1280, 720, '#081c23bf');
  panel(ctx, 415, 174, 450, 370, '#18383c', '#baa672', 8);
  lighthouseMark(ctx, 640, 220, 1.3);
  text(ctx, 'A moment out of the rain', 640, 273, 28, '#f4e5c3', 'Georgia', '400', 0, 'center');
  text(ctx, 'Nothing is lost while you rest.', 640, 302, 16, '#b5c6b6', 'Georgia', '400', 0, 'center');
  for (const [y, label] of [[332, 'Return to the watch  ·  Esc'], [386, state.muted ? 'Turn sound on  ·  M' : 'Turn sound off  ·  M'], [440, 'Begin again  ·  R']]) {
    panel(ctx, 482, y, 316, 41, '#2e4c47', '#75866a', 4); text(ctx, label, 640, y + 26, 15, '#e7d7b2', 'Georgia', '400', 0, 'center');
  }
  text(ctx, 'Mouse · walk / use    Tab · explore    J · journal', 640, 516, 11, '#9fb2a4', 'sans-serif', '400', 0, 'center');
}
