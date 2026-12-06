import { clamp, WALK } from './config.js';
import { say, rememberKeeper, keeperMemory } from './dialogue.js';

export function createAdventure() {
  const state = {
    scene: 'cottage', flags: { talked: false, oilTaken: false, flintTaken: false, oiled: false, lit: false, key: false, book: false, won: false },
    inventory: [], selected: null, player: { x: 655, y: 484, toX: 655, toY: 484, facing: -1, step: 0 },
    dialogue: null, dialogueSerial: 0, hover: null, focus: null, pointer: { x: -100, y: -100 },
    elapsed: 0, animation: 0, paused: false, journal: false, muted: false, chapter: 0,
    journalEntries: ['Dusk. The lighthouse is due to close tomorrow. Mara is still waiting for the dawn boat.'],
    discoveries: [], effect: null, effectTime: 0, endingTime: 0, shot: null, hintCount: 0,
  };
  rememberKeeper(state);
  return state;
}

export function sceneHotspots(state) {
  if (state.scene === 'lantern') return [
    { id: 'burner', x: 696, y: 312, w: 128, h: 126, px: 758, py: 348, verb: state.flags.lit ? 'Inspect' : 'Tend', label: 'Lamp burner', icon: 'use' },
    { id: 'lens', x: 605, y: 137, w: 298, h: 170, px: 870, py: 227, verb: state.flags.lit && !state.flags.key ? 'Take' : 'Look', label: state.flags.lit && !state.flags.key ? 'Revealed brass key' : 'Great lens', icon: 'eye' },
    { id: 'sea', x: 972, y: 190, w: 240, h: 206, px: 1095, py: 309, verb: 'Watch', label: state.flags.won ? 'The dawn boat' : 'The waiting sea', icon: 'eye' },
    { id: 'downstairs', x: 55, y: 361, w: 192, h: 140, px: 147, py: 435, verb: 'Go', label: 'Keeper’s cottage', icon: 'go' },
  ];
  return [
    ...(!state.flags.oilTaken ? [{ id: 'oil', x: 386, y: 327, w: 74, h: 82, px: 420, py: 353, verb: 'Take', label: 'Lamp oil', icon: 'hand' }] : []),
    ...(!state.flags.flintTaken ? [{ id: 'flint', x: 505, y: 366, w: 85, h: 46, px: 548, py: 381, verb: 'Take', label: 'Flint & steel', icon: 'hand' }] : []),
    { id: 'mara', x: 791, y: 351, w: 150, h: 154, px: 858, py: 395, verb: 'Talk to', label: 'Mara', icon: 'talk' },
    { id: 'chest', x: 982, y: 400, w: 177, h: 102, px: 1069, py: 440, verb: state.flags.book ? 'Read' : 'Open', label: 'Sea-chest', icon: 'use' },
    { id: 'upstairs', x: 1118, y: 181, w: 135, h: 218, px: 1179, py: 283, verb: 'Go', label: 'Lantern room', icon: 'go' },
    { id: 'stove', x: 97, y: 274, w: 205, h: 215, px: 196, py: 373, verb: 'Look', label: 'The last embers', icon: 'eye' },
    { id: 'chart', x: 372, y: 146, w: 232, h: 142, px: 493, py: 205, verb: 'Read', label: 'Mara’s tide chart', icon: 'eye' },
  ];
}

export function walkTo(state, x, y) {
  state.player.toX = clamp(x, WALK.minX, WALK.maxX);
  state.player.toY = clamp(y, WALK.minY, WALK.maxY);
  if (Math.abs(state.player.toX - state.player.x) > 1) state.player.facing = Math.sign(state.player.toX - state.player.x);
}

function noteDiscovery(state, name, line) {
  if (state.discoveries.includes(name)) return;
  state.discoveries.push(name);
  state.journalEntries.push(line);
  state.effect = 'success'; state.effectTime = 0;
}

export function enterScene(state, name) {
  state.scene = name;
  state.player.x = name === 'lantern' ? 358 : 1085;
  state.player.y = 490; state.player.toX = state.player.x; state.player.toY = 490;
  state.hover = null; state.focus = null;
  say(state, 'IONA', name === 'lantern' ? 'A whole sea, waiting for one small flame.' : 'The cottage smells of salt, warm iron, and home.');
}

export function interact(state, id) {
  if (state.paused || state.journal || state.flags.won) return false;
  const hotspot = sceneHotspots(state).find(h => h.id === id);
  if (!hotspot) return false;
  walkTo(state, hotspot.px, 484);
  state.effect = 'click'; state.effectTime = 0;
  const f = state.flags, item = state.inventory.includes(state.selected) ? state.selected : null;
  if (item) {
    if (item === 'oil' && id === 'burner' && !f.oiled) {
      f.oiled = true; state.selected = null;
      noteDiscovery(state, 'oil', 'The wick is fed. Mara said: oil first, then a spark.');
      say(state, 'IONA', 'The wick drinks every drop. Now it needs the striker.'); return true;
    }
    if (item === 'flint' && id === 'burner') {
      if (!f.oiled) { say(state, 'IONA', 'A spark, then darkness. Mara said to feed the wick with oil first.'); return false; }
      if (f.lit) { say(state, 'IONA', 'It is already burning. One light is enough.'); return false; }
      f.lit = true; state.chapter = 1; state.selected = null;
      noteDiscovery(state, 'light', 'The lamp burns again. Something brass glints behind the great lens.');
      say(state, 'IONA', 'There. A path across the water… and a key, caught behind the lens!'); return true;
    }
    if (item === 'key' && id === 'chest' && !f.book) {
      f.book = true; state.chapter = 2; state.inventory = state.inventory.filter(i => i !== 'key');
      state.inventory.push('book'); state.selected = null;
      noteDiscovery(state, 'book', 'The sea-chest held the last-watch log. The final page is addressed to Mara.');
      say(state, 'IONA', '“For Mum, on her last watch.” This was never a letter of goodbye.'); return true;
    }
    if (item === 'book' && id === 'mara') {
      f.won = true; state.selected = null; state.inventory = state.inventory.filter(i => i !== 'book');
      state.chapter = 3; state.scene = 'lantern'; state.endingTime = 0;
      state.player.x = 524; state.player.toX = 524; state.player.y = 490; state.player.toY = 490; state.player.facing = 1;
      noteDiscovery(state, 'home', 'Dawn. “I am not coming to replace you, Mum. I am coming to bring you home.”');
      state.hover = null; state.focus = null;
      rememberKeeper(state); return true;
    }
    if (id !== 'upstairs' && id !== 'downstairs') {
      say(state, 'IONA', item === 'oil' && f.oiled ? 'The can is empty. Its oil is in the lamp, where it belongs.' : id === 'mara' ? 'Mara needs the last-watch log, not this. I can put it away and talk to her.' : id === 'chest' ? 'A lighthouse is stamped on the lock. Somewhere there must be a matching key.' : 'That will not help here. The journal keeps Mara’s clues.');
      return false;
    }
  }
  if (id === 'upstairs' || id === 'downstairs') { enterScene(state, id === 'upstairs' ? 'lantern' : 'cottage'); return true; }
  if (id === 'mara') { f.talked = true; rememberKeeper(state); return true; }
  if (id === 'oil' || id === 'flint') {
    f[id === 'oil' ? 'oilTaken' : 'flintTaken'] = true; state.inventory.push(id);
    noteDiscovery(state, id + 'Taken', id === 'oil' ? 'Collected lamp oil from the worktable.' : 'Collected flint and steel beside the oil.');
    state.effect = 'pickup'; rememberKeeper(state); return true;
  }
  if (id === 'lens' && f.lit && !f.key) {
    f.key = true; state.inventory.push('key'); state.selected = null;
    noteDiscovery(state, 'key', 'A brass key was caught in the lens housing. It bears the sea-chest’s lighthouse.');
    say(state, 'IONA', 'A brass key. The little lighthouse on it matches Mara’s sea-chest.'); return true;
  }
  const lines = {
    burner: f.lit ? 'A steady flame. She can keep one last promise.' : f.oiled ? 'The oil has soaked into the wick. All it needs is flint and steel.' : 'An empty reservoir and a dry wick. Oil before fire, just as Mara said.',
    lens: 'The great glass lens magnifies a single flame into a road across the sea.',
    sea: f.lit ? 'A small sail is following our light. Mara was right to wait.' : 'No stars. No shore. Without the lamp, the dawn boat has nothing to steer by.',
    chest: f.book ? 'Inside the lid: “Every arrival is a kind of keeping.”' : 'Locked. A tiny lighthouse is stamped into the brass escutcheon.',
    stove: 'The fire is almost out. Two cups are warming beside it. She expected company.',
    chart: 'Under the tide times, in a different hand: “Dawn, Mum. Keep the light for me.”',
  };
  say(state, 'IONA', lines[id] || keeperMemory(state));
  return true;
}

export function advanceAdventure(state, dt) {
  if (state.paused || state.journal) return;
  state.animation += dt; state.effectTime += dt;
  if (state.flags.won) { state.endingTime += dt; return; }
  state.elapsed += dt;
  const p = state.player, dx = p.toX - p.x, dy = p.toY - p.y, distance = Math.hypot(dx, dy);
  if (distance > 1) { const stride = Math.min(distance, WALK.speed * dt); p.x += dx / distance * stride; p.y += dy / distance * stride; p.step += stride / 18; }
}
