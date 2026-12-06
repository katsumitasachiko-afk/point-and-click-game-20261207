export const VIEW = Object.freeze({ width: 1280, height: 720, sceneBottom: 510, dialogueY: 518, inventoryY: 615 });
export const PALETTE = Object.freeze({ ink: '#10292e', cream: '#f5e7ca', gold: '#d3ac68', muted: '#a7b8ad', teal: '#6ca4a1', rust: '#bd6246' });
export const WALK = Object.freeze({ minX: 50, maxX: 1230, minY: 430, maxY: 500, speed: 380 });
export const CHAPTERS = ['Wake the light', 'Find the last watch', 'Bring the keeper home'];
export const SHOT_NAMES = Object.freeze(['start', 'puzzle', 'discovery', 'solved']);
export const ITEMS = Object.freeze({
  oil: { name: 'Lamp oil', spent: 'Empty oil can', detail: 'Whale-free lamp oil. Enough for one last watch.' },
  flint: { name: 'Flint & steel', detail: 'A spark is a beginning. A dry wick is not.' },
  key: { name: 'Brass key', detail: 'A tiny lighthouse is stamped into its bow.' },
  book: { name: 'Last-watch log', detail: 'The last page is addressed to Mara.' },
});
export const UI = Object.freeze({ journal: { x: 1040, y: 25, w: 102, h: 30 }, mute: { x: 1155, y: 25, w: 88, h: 30 }, slotsX: 238, slotW: 160, slotGap: 12, slotY: 630, slotH: 68 });
export function inside(rect, x, y) { return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h; }
export function clamp(value, low, high) { return Math.max(low, Math.min(high, value)); }
