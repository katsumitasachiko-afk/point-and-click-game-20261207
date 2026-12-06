import { interact, advanceAdventure } from './world.js';
import { rememberKeeper } from './dialogue.js';
import { SHOT_NAMES } from './config.js';

export function stageScreenshot(state, name) {
  if (!SHOT_NAMES.includes(name)) return false;
  const act = id => { interact(state, id); advanceAdventure(state, 1); };
  const use = (item, target) => { state.selected = item; act(target); };
  act('mara'); act('oil'); act('flint');
  if (name !== 'start') {
    act('upstairs'); use('oil', 'burner'); use('flint', 'burner'); act('lens');
    if (name !== 'puzzle') { act('downstairs'); use('key', 'chest'); }
    if (name === 'solved') use('book', 'mara');
  }
  state.shot = name; state.animation = 13.25; state.elapsed = name === 'solved' ? 237 : 96;
  state.endingTime = name === 'solved' ? 8 : 0; state.effectTime = 0.4;
  state.player.x = name === 'start' ? 650 : name === 'puzzle' ? 530 : name === 'discovery' ? 715 : 524;
  state.player.toX = state.player.x; state.player.y = 492; state.player.toY = 492; state.player.step = 0; state.player.facing = 1;
  state.hover = name === 'puzzle' ? 'burner' : name === 'discovery' ? 'chest' : 'mara';
  state.pointer = { x: name === 'start' ? 858 : 760, y: 410 };
  if (name === 'start') rememberKeeper(state);
  if (state.inventory.length < 2 || (name === 'solved' && !state.flags.won)) throw new Error('Screenshot replay did not reach its real puzzle state.');
  return true;
}
