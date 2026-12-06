import { ITEMS, UI, PALETTE, inside } from './config.js';
import { panel, text, line, itemIcon } from './paint.js';
import { say } from './dialogue.js';

export function itemLabel(state, id) { return id === 'oil' && state.flags.oiled ? ITEMS.oil.spent : ITEMS[id].name; }
export function inventorySlots(state) {
  return state.inventory.map((id, i) => ({ id, x: UI.slotsX + i * (UI.slotW + UI.slotGap), y: UI.slotY, w: UI.slotW, h: UI.slotH }));
}
export function selectItem(state, id) {
  if (!state.inventory.includes(id)) return;
  state.selected = state.selected === id ? null : id;
  state.focus = null;
  if (state.selected) say(state, 'IONA', id === 'oil' && state.flags.oiled ? 'Empty now. The oil is keeping its last watch in the lantern.' : ITEMS[id].detail);
  state.effect = 'click'; state.effectTime = 0;
}
export function inventoryAt(state, x, y) { return inventorySlots(state).find(slot => inside(slot, x, y)); }

export function paintInventory(ctx, state) {
  panel(ctx, 0, 615, 1280, 105, '#10262b');
  line(ctx, 25, 615, 1255, 615, '#8d7953', 1);
  text(ctx, 'YOUR SATCHEL', 34, 647, 13, PALETTE.gold, 'sans-serif', '600', 1.7);
  text(ctx, state.selected ? 'Choose where to use it' : 'Little things. One last promise.', 34, 672, 13, '#aeb7a9');
  const slots = inventorySlots(state);
  for (let i = 0; i < 4; i++) {
    const x = UI.slotsX + i * (UI.slotW + UI.slotGap), slot = slots[i];
    const active = slot && (state.selected === slot.id || state.focus === 'item:' + slot.id);
    panel(ctx, x, UI.slotY, UI.slotW, UI.slotH, active ? '#334a43' : '#193137', active ? '#e5c684' : '#3c5350', 6);
    if (slot) {
      itemIcon(ctx, slot.id, x + 30, 658, 0.82, state.flags.oiled);
      text(ctx, itemLabel(state, slot.id), x + 59, 660, 13, '#f4e6c8', 'sans-serif', '500');
      if (state.selected === slot.id) text(ctx, 'SELECTED', x + 59, 680, 9, '#e4c681', 'sans-serif', '600', 1.3);
    } else text(ctx, '·', x + 74, 667, 20, '#61706a', 'serif', '400', 0, 'center');
  }
  text(ctx, 'CLICK TO WALK & USE', 1239, 647, 11, '#c4cbbd', 'sans-serif', '500', 0.8, 'right');
  text(ctx, 'TAB explore   ESC pause   M sound', 1239, 672, 11, '#8fa8a2', 'sans-serif', '400', 0, 'right');
  text(ctx, 'J journal  ·  H a little help', 1239, 690, 10, '#8fa8a2', 'sans-serif', '400', 0, 'right');
}
