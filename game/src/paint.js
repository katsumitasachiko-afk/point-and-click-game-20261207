import { PALETTE } from './config.js';

export function text(ctx, words, x, y, size = 16, color = PALETTE.cream, face = 'Georgia', weight = '400', tracking = 0, align = 'left') {
  ctx.save(); ctx.font = `${weight} ${size}px ${face}`; ctx.fillStyle = color; ctx.textAlign = align;
  if (tracking && 'letterSpacing' in ctx) ctx.letterSpacing = `${tracking}px`;
  ctx.fillText(words, x, y); ctx.restore();
}
export function panel(ctx, x, y, w, h, fill, stroke = null, radius = 0) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.fillStyle = fill; ctx.fill();
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 1; ctx.stroke(); }
}
export function line(ctx, x, y, x2, y2, color, width = 1) {
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
}
export function polygon(ctx, points, fill, stroke = null, width = 1) {
  ctx.beginPath(); points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function ellipse(ctx, x, y, rx, ry, fill, stroke = null, width = 1) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
}
export function gradient(ctx, x, y, x2, y2, stops) {
  const g = ctx.createLinearGradient(x, y, x2, y2);
  stops.forEach(([at, color]) => g.addColorStop(at, color)); return g;
}
export function glow(ctx, x, y, radius, color, strength = 1) {
  ctx.save(); ctx.globalAlpha = strength;
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius); g.addColorStop(0, color); g.addColorStop(1, 'transparent');
  ctx.fillStyle = g; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2); ctx.restore();
}
export function noise(n, salt = 0) { const a = Math.sin(n * 127.1 + salt * 311.7) * 43758.5453; return a - Math.floor(a); }
export function weatheredSurface(ctx, x, y, w, h, count, color = '#f5e2b6', alpha = 0.08) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = 0.7;
  for (let i = 0; i < count; i++) {
    const px = x + noise(i, 2) * w, py = y + noise(i, 9) * h;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 1 + noise(i, 4) * 8, py - noise(i, 5) * 2); ctx.stroke();
  }
  ctx.restore();
}
export function archedPath(ctx, x, y, w, h) {
  ctx.beginPath(); ctx.moveTo(x, y + h); ctx.lineTo(x, y + w / 2);
  ctx.bezierCurveTo(x, y - w / 7, x + w, y - w / 7, x + w, y + w / 2);
  ctx.lineTo(x + w, y + h); ctx.closePath();
}
export function wrapText(ctx, words, x, y, width, height = 25, size = 19, color = PALETTE.cream, face = 'Georgia') {
  ctx.save(); ctx.font = `${size}px ${face}`; ctx.fillStyle = color; ctx.textAlign = 'left';
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  let row = '', currentY = y;
  for (const word of words.split(' ')) {
    const next = row ? row + ' ' + word : word;
    if (ctx.measureText(next).width > width && row) { ctx.fillText(row, x, currentY); row = word; currentY += height; } else row = next;
  }
  if (row) ctx.fillText(row, x, currentY); ctx.restore(); return currentY;
}
export function lighthouseMark(ctx, x, y, scale = 1, color = '#d6b478') {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale);
  polygon(ctx, [[-5, 12], [-3, -6], [3, -6], [6, 12]], color);
  panel(ctx, -5, -10, 10, 4, color); polygon(ctx, [[-7, -11], [0, -17], [7, -11]], color);
  line(ctx, -12, 13, 13, 13, color, 1.4); line(ctx, -9, -7, -16, -10, color); line(ctx, 9, -7, 16, -10, color); ctx.restore();
}
export function itemIcon(ctx, id, x, y, scale = 1, spent = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(scale, scale); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (id === 'oil') {
    ctx.shadowColor = '#0008'; ctx.shadowBlur = 5;
    polygon(ctx, [[-19, -12], [10, -14], [17, 14], [12, 23], [-18, 23], [-24, 14]], gradient(ctx, -22, 0, 19, 0, [[0, '#7b8c7a'], [0.4, '#c3b77c'], [1, '#596958']]), '#e3c48a', 1.4);
    ctx.shadowBlur = 0; polygon(ctx, [[9, -11], [30, -25], [33, -21], [14, -2]], '#bdae73', '#e3cd97');
    ctx.beginPath(); ctx.ellipse(-20, -11, 11, 13, -0.3, 1, 4.9); ctx.strokeStyle = '#c9b985'; ctx.lineWidth = 4; ctx.stroke();
    panel(ctx, -13, -18, 15, 5, '#ccb97f', '#e5d3a5', 1);
    lighthouseMark(ctx, -4, 7, 0.65, spent ? '#666f5b' : '#314e45');
  } else if (id === 'flint') {
    polygon(ctx, [[-24, 12], [-17, -8], [-4, -14], [7, 0], [2, 19], [-15, 23]], '#657e80', '#b0c5bb', 1.4);
    polygon(ctx, [[-17, -8], [-9, 2], [-24, 12]], '#93a9a3');
    ctx.beginPath(); ctx.moveTo(1, 9); ctx.bezierCurveTo(21, 29, 33, -9, 15, -15); ctx.bezierCurveTo(10, -18, 5, -11, 12, -4);
    ctx.strokeStyle = '#c9cbb4'; ctx.lineWidth = 6; ctx.stroke();
    line(ctx, 4, -10, 8, -18, '#f1d494', 1.5);
  } else if (id === 'key') {
    ellipse(ctx, -8, -10, 11, 11, null, '#edc77b', 5); line(ctx, -2, -1, 17, 23, '#d3aa5f', 5);
    line(ctx, 8, 12, 15, 7, '#edc77b', 4); line(ctx, 15, 20, 23, 14, '#edc77b', 4);
  } else if (id === 'book') {
    polygon(ctx, [[-22, -23], [15, -27], [24, -18], [24, 25], [-15, 29], [-23, 21]], '#173e4e', '#b9b896', 1.4);
    polygon(ctx, [[-15, -17], [23, -21], [23, 22], [-15, 26]], '#315966', '#7b9a99');
    line(ctx, -17, -17, -17, 24, '#ddb777', 2); lighthouseMark(ctx, 4, 4, 0.8);
    polygon(ctx, [[8, -23], [13, -24], [13, -9], [10, -13], [8, -9]], '#b7654e');
  }
  ctx.restore();
}
