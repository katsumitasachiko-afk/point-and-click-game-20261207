import { VIEW, UI, inside } from './config.js';
import { sceneHotspots, interact, walkTo } from './world.js';
import { inventoryAt, inventorySlots, selectItem } from './inventory.js';
import { chapterHint, say } from './dialogue.js';

export function bindAdventureInput(canvas, getState, audio, restart) {
  function point(event) {
    const bounds = canvas.getBoundingClientRect();
    return { x: (event.clientX - bounds.left) * VIEW.width / bounds.width, y: (event.clientY - bounds.top) * VIEW.height / bounds.height };
  }
  function hoverAt(p) {
    const s = getState(); s.pointer = p;
    const item = inventoryAt(s, p.x, p.y), hotspot = sceneHotspots(s).find(h => inside(h, p.x, p.y));
    s.hover = hotspot?.id || (item ? 'item:' + item.id : null);
    canvas.setAttribute('aria-label', hotspot ? `${s.selected ? 'Use selected object on' : hotspot.verb} ${hotspot.label}` : item ? 'Select carried object: ' + item.id : 'Click to walk. Tab explores the room.');
    canvas.style.cursor = s.paused || s.journal || s.flags.won ? 'pointer' : item ? 'pointer' : hotspot ? (s.selected ? 'crosshair' : hotspot.icon === 'eye' ? 'help' : 'pointer') : p.y < VIEW.sceneBottom ? 'default' : 'auto';
  }
  function toggleMute() { const s = getState(); s.muted = !s.muted; audio.mute(s.muted); }
  function feedback(fn) { audio.wake(); const s = getState(); s.effect = null; fn(s); if (s.effect) audio.play(s.effect); }
  function activateId(id) { feedback(s => id.startsWith('item:') ? selectItem(s, id.slice(5)) : interact(s, id)); }
  canvas.addEventListener('pointermove', event => { getState().focus = null; hoverAt(point(event)); });
  canvas.addEventListener('pointerleave', () => { getState().hover = null; canvas.style.cursor = 'default'; });
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    canvas.focus({ preventScroll: true }); const p = point(event), s = getState(); audio.wake();
    if (s.journal) { s.journal = false; audio.pause(false); return; }
    if (s.paused) {
      if (inside({ x: 482, y: 332, w: 316, h: 41 }, p.x, p.y)) { s.paused = false; audio.pause(false); }
      else if (inside({ x: 482, y: 386, w: 316, h: 41 }, p.x, p.y)) toggleMute();
      else if (inside({ x: 482, y: 440, w: 316, h: 41 }, p.x, p.y)) restart();
      return;
    }
    if (inside(UI.mute, p.x, p.y)) { toggleMute(); return; }
    if (inside(UI.journal, p.x, p.y)) { s.journal = true; audio.pause(true); return; }
    if (s.flags.won) { if (inside({ x: 78, y: 333, w: 172, h: 29 }, p.x, p.y)) restart(); return; }
    const slot = inventoryAt(s, p.x, p.y);
    if (slot) { activateId('item:' + slot.id); return; }
    const hotspot = sceneHotspots(s).find(h => inside(h, p.x, p.y));
    if (hotspot) activateId(hotspot.id);
    else if (p.y > 85 && p.y < VIEW.sceneBottom) { walkTo(s, p.x, p.y); s.selected = null; }
    hoverAt(p);
  });
  window.addEventListener('keydown', event => {
    if (!['Tab', 'Enter', ' ', 'Escape', 'm', 'M', 'j', 'J', 'h', 'H', 'r', 'R'].includes(event.key)) return;
    event.preventDefault(); if (event.repeat) return;
    const s = getState();
    if (event.key.toLowerCase() === 'm') { audio.wake(); toggleMute(); return; }
    if (event.key === 'Escape') {
      if (s.journal) { s.journal = false; audio.pause(false); }
      else if (s.selected) s.selected = null;
      else { s.paused = !s.paused; audio.pause(s.paused); }
      return;
    }
    if (s.paused) { if (event.key.toLowerCase() === 'r') restart(); return; }
    if (event.key.toLowerCase() === 'j') { s.journal = !s.journal; audio.pause(s.journal); return; }
    if (s.journal) return;
    if (s.flags.won) { if (['Enter', ' ', 'r', 'R'].includes(event.key)) restart(); return; }
    if (event.key.toLowerCase() === 'h') { s.hintCount++; say(s, 'A LITTLE HELP', chapterHint(s)); return; }
    if (event.key === 'Tab') {
      const ids = [...sceneHotspots(s).map(h => h.id), ...inventorySlots(s).map(i => 'item:' + i.id)];
      const current = ids.indexOf(s.focus || s.hover), direction = event.shiftKey ? -1 : 1;
      s.focus = ids[(current + direction + ids.length) % ids.length]; s.hover = null; return;
    }
    const active = s.focus || s.hover;
    if (active) activateId(active);
  });
  window.addEventListener('blur', () => { const s = getState(); if (!s.shot && !s.flags.won) { s.paused = true; audio.pause(true); } });
  canvas.addEventListener('contextmenu', event => event.preventDefault());
}
