import { panel, polygon, ellipse, line, gradient, glow } from './paint.js';

export function paintIona(ctx, player, time, lit = false) {
  const moving = Math.hypot(player.x - player.toX, player.y - player.toY) > 2;
  const step = moving ? Math.sin(player.step) : Math.sin(time * 1.6) * 0.08;
  ctx.save(); ctx.translate(player.x, player.y); ctx.scale(player.facing || 1, 1);
  ellipse(ctx, 0, 1, 34, 7, '#071b1c66');
  // Boots and coat: a readable long triangular oilskin silhouette.
  polygon(ctx, [[-16, -31], [-5, -31], [-8 - step * 7, -4], [-22 - step * 7, -4]], '#203b3b', '#7b8b72');
  polygon(ctx, [[7, -31], [17, -31], [23 + step * 7, -3], [7 + step * 7, -3]], '#153235', '#819480');
  polygon(ctx, [[-23 - step * 7, -7], [-8 - step * 7, -7], [-7 - step * 7, 0], [-28 - step * 7, 0]], '#14292c', '#aa9c78');
  polygon(ctx, [[8 + step * 7, -7], [23 + step * 7, -7], [30 + step * 7, 0], [8 + step * 7, 0]], '#152b2e', '#b4a27a');
  polygon(ctx, [[-19, -109], [11, -112], [29, -87], [19, -64], [32, -28], [-30, -29], [-23, -65], [-31, -85]], gradient(ctx, -30, -30, 27, -100, [[0, '#7e493a'], [0.45, '#b96447'], [1, '#de9462']]), '#e6b17a', 1.2);
  polygon(ctx, [[-15, -100], [-1, -92], [4, -33], [-11, -32]], '#cf7952');
  line(ctx, 5, -88, 9, -39, '#6f3c30', 1.5);
  for (let i = 0; i < 4; i++) ellipse(ctx, 7 + i * 0.8, -82 + i * 12, 1.6, 1.8, '#e4be7d');
  polygon(ctx, [[-26, -99], [-17, -96], [-16 - step * 5, -60], [-24 - step * 5, -54], [-31 - step * 5, -63]], '#a45b40', '#d59061');
  ellipse(ctx, -22 - step * 5, -55, 5, 7, '#d3ab7c');
  polygon(ctx, [[15, -102], [25, -91], [31 + step * 4, -63], [20 + step * 4, -59], [11, -83]], '#ce7d50', '#e5ac75');
  ellipse(ctx, 25 + step * 4, -60, 5, 7, '#e0b985');
  // Satchel, scarf and profile provide small scale identity.
  line(ctx, 17, -105, -24, -47, '#2c4b47', 5);
  panel(ctx, -31, -61, 21, 26, '#365c55', '#b8b082', 4); line(ctx, -29, -53, -13, -53, '#8ea184');
  panel(ctx, -6, -126, 16, 21, '#d5ad7b', null, 4);
  ellipse(ctx, 1, -132, 17, 22, '#dabb8c');
  polygon(ctx, [[5, -144], [15, -141], [20, -128], [14, -125], [13, -116], [5, -113]], '#ebc995');
  polygon(ctx, [[-17, -136], [-16, -148], [-3, -157], [14, -151], [15, -142], [0, -141], [-5, -121], [-16, -119]], '#243d3c', '#7c8b6c');
  line(ctx, 10, -135, 14, -134, '#2c4e46', 1.4);
  polygon(ctx, [[-15, -112], [7, -115], [20, -104], [2, -98], [-15, -103]], '#ded4ac', '#f1e5bd');
  polygon(ctx, [[-10, -105], [-24, -106], [-38 - Math.sin(time) * 4, -85], [-23, -90]], '#b8c5a8', '#e0dbb5');
  if (lit) { ctx.globalAlpha = 0.23; polygon(ctx, [[17, -144], [23, -119], [31, -78], [27, -39], [16, -30], [14, -104]], '#ffe0a0'); }
  ctx.restore();
}

export function paintMara(ctx, x, y, time, standing = false) {
  ctx.save(); ctx.translate(x, y);
  ellipse(ctx, 0, 2, 55, 9, '#081f2055');
  if (!standing) {
    // Curved wooden keeper's chair, clearly separate from her blue shawl.
    for (const side of [-1, 1]) {
      line(ctx, side * 30, -16, side * 38, -112, '#9b8058', 6);
      ctx.beginPath(); ctx.moveTo(side * 47, 2); ctx.quadraticCurveTo(side * 9, 14, side * -20, 1); ctx.strokeStyle = '#b29a68'; ctx.lineWidth = 4; ctx.stroke();
    }
    for (let i = 0; i < 6; i++) line(ctx, -30 + i * 12, -109, -26 + i * 10, -32, '#8c8459', 2);
    panel(ctx, -34, -41, 73, 10, '#9c8960', '#d0b280', 3);
    line(ctx, -40, -61, 38, -62, '#a38b60', 5);
  }
  polygon(ctx, [[-24, -96], [13, -102], [32, -60], [40, -20], [-29, -14], [-36, -48]], gradient(ctx, -29, 0, 33, 0, [[0, '#263f55'], [0.5, '#426475'], [1, '#77908c']]), '#9fb4a0', 1.2);
  for (let i = 0; i < 9; i++) line(ctx, -27 + i * 7, -71, -29 + i * 8, -25, '#96ae9e33');
  polygon(ctx, [[-22, -31], [22, -34], [28, -6], [-18, -4]], '#243f4a', '#7b9290');
  ellipse(ctx, -9, -5, 15, 5, '#233634', '#b5a07d'); ellipse(ctx, 20, -5, 15, 5, '#243634', '#bba984');
  // Face turned toward Iona, white bun and fine spectacles.
  ellipse(ctx, -1, -116, 16, 20, '#d9c398'); ellipse(ctx, 11, -133, 11, 12, '#cdd3bd', '#f0e5c6');
  polygon(ctx, [[-16, -124], [-11, -137], [4, -141], [17, -129], [12, -123], [0, -129], [-13, -116]], '#dce0c7', '#f3e7c8');
  polygon(ctx, [[-15, -121], [-21, -113], [-14, -109], [-13, -99], [-3, -97], [4, -111]], '#ddc49a');
  ellipse(ctx, -11, -116, 6, 4, null, '#8c8e73', 1); line(ctx, -16, -116, -21, -115, '#8c8e73');
  polygon(ctx, [[-20, -103], [-5, -97], [13, -103], [5, -85], [-12, -91]], '#aab7a4');
  const breath = Math.sin(time * 1.6) * 0.7;
  polygon(ctx, [[-25, -87], [-34, -64], [-9, -54 + breath], [5, -62], [-11, -69]], '#426170', '#8ba395');
  ellipse(ctx, 0, -59 + breath, 9, 5, '#d1b58a');
  if (!standing) { line(ctx, 44, -71, 50, 4, '#a59465', 4); ellipse(ctx, 43, -72, 7, 5, '#c9b886'); }
  ctx.restore();
}

export function paintSpeakerPortrait(ctx, x, y, speaker) {
  ctx.save(); ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2); ctx.clip();
  panel(ctx, x - 32, y - 32, 64, 64, '#36534e');
  ctx.translate(x, y + 49); ctx.scale(0.66, 0.66);
  if (speaker.startsWith('MARA')) paintMara(ctx, 0, 42, 0, true);
  else paintIona(ctx, { x: 0, y: 58, toX: 0, toY: 58, facing: -1, step: 0 }, 0);
  ctx.restore(); ellipse(ctx, x, y, 31, 31, null, '#b39b6b', 1.3);
}
