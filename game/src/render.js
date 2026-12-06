import { VIEW } from './config.js';
import { paintKeepersCottage, paintCottageWeather } from './cottage.js';
import { paintLanternGallery, paintLanternLight } from './lantern.js';
import { paintIona, paintMara } from './characters.js';
import { paintAdventureInterface } from './interface.js';
import { paintInventory } from './inventory.js';
import { glow, noise, panel, gradient } from './paint.js';

export function createAdventureRenderer(canvas) {
  const ctx = canvas.getContext('2d', { alpha: false });
  const backdrops = new Map();
  function backdrop(state) {
    const key = `${state.scene}:${state.flags.oilTaken}:${state.flags.flintTaken}:${state.flags.oiled}:${state.flags.lit}:${state.flags.key}:${state.flags.book}:${state.flags.won}`;
    if (!backdrops.has(key)) {
      const layer = document.createElement('canvas'); layer.width = VIEW.width; layer.height = VIEW.height;
      const brush = layer.getContext('2d');
      if (state.scene === 'cottage') paintKeepersCottage(brush, state.flags); else paintLanternGallery(brush, state.flags);
      if (backdrops.size > 12) backdrops.clear(); backdrops.set(key, layer);
    }
    return backdrops.get(key);
  }
  return function renderAdventure(state) {
    // Opaque reset keeps antialiased edges from accumulating across frozen shots.
    ctx.fillStyle = '#10262b'; ctx.fillRect(0, 0, VIEW.width, VIEW.height);
    ctx.drawImage(backdrop(state), 0, 0);
    ctx.save(); ctx.beginPath(); ctx.rect(0, 82, VIEW.width, 436); ctx.clip();
    if (state.scene === 'cottage') {
      paintCottageWeather(ctx, state);
      if (state.player.y < 484) paintIona(ctx, state.player, state.animation);
      paintMara(ctx, 858, 490, state.animation);
      if (state.player.y >= 484) paintIona(ctx, state.player, state.animation);
    } else {
      paintLanternLight(ctx, state);
      paintIona(ctx, state.player, state.animation, state.flags.lit);
      if (state.flags.won) paintMara(ctx, 618, 490, state.animation, true);
    }
    for (let i = 0; i < 22; i++) {
      const x = 86 + noise(i, 5) * 1020 + Math.sin(state.animation * 0.2 + i) * 12;
      const y = 145 + (noise(i, 3) * 330 - state.animation * (1 + i % 3) + 1000) % 330;
      glow(ctx, x, y, 2, '#f2d8a0', 0.17 + Math.sin(i + state.animation) * 0.07);
    }
    panel(ctx, 0, 430, 1280, 88, gradient(ctx, 0, 430, 0, 518, [[0, '#06232a00'], [1, '#0a252536']]));
    ctx.restore();
    paintInventory(ctx, state); paintAdventureInterface(ctx, state);
  };
}
