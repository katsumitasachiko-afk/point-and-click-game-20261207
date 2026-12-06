import { panel, line, polygon, ellipse, gradient, glow, weatheredSurface, archedPath, text, noise, lighthouseMark, itemIcon } from './paint.js';

export function paintKeepersCottage(ctx, flags) {
  panel(ctx, 0, 0, 1280, 518, gradient(ctx, 0, 0, 1150, 520, [[0, '#263c38'], [0.44, '#62604b'], [0.7, '#384c47'], [1, '#122f36']]));
  glow(ctx, 208, 356, 480, '#e5a858', 0.36);
  for (let y = 98; y < 440; y += 47) {
    line(ctx, 0, y, 1270, y + 8, '#1f35315c', 2);
    for (let x = (y % 2) * 90; x < 1280; x += 190) line(ctx, x, y, x + 4, y + 47, '#253d3435');
  }
  weatheredSurface(ctx, 0, 80, 1280, 360, 2800, '#f1d4a0', 0.065);
  // Exposed oak beams frame the lamp-lit interior.
  polygon(ctx, [[0, 65], [1280, 78], [1280, 105], [0, 87]], '#29372c', '#7c7050', 2);
  for (const x of [23, 325, 685, 1080]) {
    panel(ctx, x, 86, 24, 361, gradient(ctx, x, 0, x + 26, 0, [[0, '#233a33'], [0.6, '#666045'], [1, '#27362b']]));
    line(ctx, x + 7, 100, x + 10, 440, '#9b875b55');
  }
  paintArchedWindow(ctx, flags);
  paintStairDoor(ctx);
  paintCottageFloor(ctx);
  // Shelves: old jars, tide clocks, hand-bound books, and the unlit spare lamp.
  panel(ctx, 48, 201, 258, 14, '#3b3727', '#a5905d');
  panel(ctx, 66, 277, 224, 12, '#3c3929', '#85764f');
  for (let i = 0; i < 8; i++) {
    const x = 75 + i * 17, h = 24 + noise(i, 2) * 24;
    panel(ctx, x, 201 - h, 12, h, ['#52675b', '#9b7955', '#845c46', '#bab28a'][i % 4], '#1d312b', 1);
    line(ctx, x + 3, 201 - h + 7, x + 10, 201 - h + 7, '#c7ad76');
  }
  ellipse(ctx, 253, 173, 24, 29, '#243b35', '#b9a06c', 3);
  ellipse(ctx, 253, 173, 19, 24, '#b3ad82');
  line(ctx, 253, 173, 254, 157, '#34473a', 2); line(ctx, 253, 173, 267, 177, '#34473a', 2);
  for (const [x, h] of [[89, 35], [129, 27], [173, 42], [223, 31]]) {
    panel(ctx, x, 277 - h, 25, h, '#637970', '#a6b398', 5); panel(ctx, x - 2, 274 - h, 29, 6, '#a79569', '#c0b17b', 1);
    line(ctx, x + 5, 282 - h, x + 5, 268, '#c6d6ba66');
  }
  paintStove(ctx);
  paintTideChart(ctx);
  paintWorktable(ctx, flags);
  paintSeaChest(ctx, flags.book);
  // A worn ticking calendar marks this particular final night.
  panel(ctx, 629, 274, 49, 62, '#b7aa7c', '#d2c194', 2);
  panel(ctx, 629, 274, 49, 13, '#81593e');
  text(ctx, 'DEC', 653, 284, 8, '#f0dbb2', 'sans-serif', '500', 1, 'center');
  text(ctx, '6', 653, 313, 23, '#445342', 'Georgia', '400', 0, 'center');
  text(ctx, 'last watch', 653, 328, 7, '#5a6349', 'Georgia', '400', 0, 'center');
  // Coat pegs, rope and a small family photograph make the room worth inspecting.
  for (const x of [1018, 1045]) { ellipse(ctx, x, 191, 4, 4, '#c3b078'); line(ctx, x, 195, x - 4, 213, '#9a8253', 2); }
  polygon(ctx, [[1016, 206], [1037, 220], [1042, 317], [1001, 312]], '#586259', '#8a8c6d');
  panel(ctx, 640, 179, 39, 54, '#a58b5c', '#dac28b', 2); panel(ctx, 645, 184, 29, 43, '#54675c');
  ellipse(ctx, 654, 197, 5, 6, '#c4b795'); ellipse(ctx, 665, 201, 4, 5, '#ceb892');
  polygon(ctx, [[648, 206], [662, 205], [669, 224], [646, 224]], '#233d3a');
  // Broad light pools and subtle grain soften the geometric construction.
  glow(ctx, 215, 395, 220, '#ffb455', 0.13);
  weatheredSurface(ctx, 0, 88, 1280, 426, 3300, '#d2c59e', 0.035);
}

function paintArchedWindow(ctx, flags) {
  ctx.save(); archedPath(ctx, 737, 114, 288, 254); ctx.fillStyle = '#182e30'; ctx.fill(); ctx.lineWidth = 15; ctx.strokeStyle = '#2b3930'; ctx.stroke();
  archedPath(ctx, 745, 121, 272, 239); ctx.clip();
  panel(ctx, 740, 117, 280, 249, gradient(ctx, 0, 120, 0, 368, [[0, '#174151'], [0.65, '#517c7b'], [1, '#233e48']]));
  glow(ctx, 857, 183, 135, '#b8cbbb', 0.33); ellipse(ctx, 858, 169, 30, 32, '#c1c7ad');
  polygon(ctx, [[742, 291], [800, 260], [831, 274], [870, 248], [898, 291], [937, 264], [1018, 286], [1028, 370], [738, 370]], '#20434a');
  // The distant lighthouse repeats the etched mark on the chest and key.
  polygon(ctx, [[948, 305], [958, 192], [977, 192], [991, 309]], '#a6b2a0', '#d0cdb2');
  panel(ctx, 953, 183, 29, 13, flags.lit ? '#ffe4a1' : '#2a555d', '#c6c19d', 1);
  polygon(ctx, [[949, 181], [968, 165], [987, 181]], '#263c3a', '#b7baa2');
  for (let y = 205; y < 300; y += 22) line(ctx, 957, y, 978, y + 2, '#6d8b80', 1);
  if (flags.lit) { polygon(ctx, [[965, 190], [743, 140], [743, 226]], '#ffe3a326'); glow(ctx, 967, 190, 68, '#f6cf7a', 0.6); }
  for (let i = 0; i < 45; i++) {
    const y = 298 + noise(i, 6) * 63, x = 741 + noise(i, 8) * 280;
    line(ctx, x, y, x + 10 + noise(i, 1) * 40, y - 2, '#9cbbb044', 1);
  }
  ctx.restore();
  archedPath(ctx, 737, 114, 288, 254); ctx.strokeStyle = '#a1996a'; ctx.lineWidth = 3; ctx.stroke();
  line(ctx, 881, 120, 881, 368, '#283e35', 9); line(ctx, 741, 245, 1022, 245, '#293e37', 8);
  line(ctx, 877, 126, 877, 366, '#b2af8166', 1.5);
  panel(ctx, 720, 369, 324, 14, '#807653', '#af9e72', 2);
  // A potted sprig leans toward the cold window light.
  polygon(ctx, [[748, 345], [774, 345], [769, 369], [754, 369]], '#9b6948', '#b8976a');
  for (let i = 0; i < 5; i++) { line(ctx, 760, 348, 750 + i * 5, 308 - i * 2, '#a0ad71', 1.5); ellipse(ctx, 748 + i * 5, 314 - i * 2, 4, 9, '#7b996d'); }
}

function paintStairDoor(ctx) {
  ctx.save(); archedPath(ctx, 1117, 158, 126, 272); ctx.fillStyle = '#111f25'; ctx.fill(); ctx.clip();
  panel(ctx, 1118, 159, 123, 275, gradient(ctx, 0, 160, 0, 430, [[0, '#152c34'], [1, '#365657']]));
  for (let i = 0; i < 8; i++) {
    const y = 288 + i * 18;
    polygon(ctx, [[1120, y], [1245, y - 39], [1245, y - 26], [1120, y + 14]], '#52645b', '#1e3a3c');
  }
  line(ctx, 1132, 286, 1237, 204, '#ad9a67', 4);
  ctx.restore(); archedPath(ctx, 1117, 158, 126, 272); ctx.strokeStyle = '#a09669'; ctx.lineWidth = 6; ctx.stroke();
  text(ctx, 'LANTERN', 1180, 145, 11, '#c8c3a1', 'sans-serif', '500', 2, 'center');
}

function paintCottageFloor(ctx) {
  polygon(ctx, [[0, 433], [1280, 422], [1280, 518], [0, 518]], gradient(ctx, 0, 430, 0, 520, [[0, '#4d4d38'], [1, '#25392f']]));
  for (let i = -4; i < 14; i++) line(ctx, 450 + i * 82, 431, 375 + i * 152, 518, '#101e1c88', 2);
  for (const y of [455, 485, 514]) line(ctx, 0, y, 1280, y - 5, '#87907125');
  weatheredSurface(ctx, 0, 436, 1280, 79, 650, '#f0c68b', 0.12);
  polygon(ctx, [[465, 460], [797, 456], [891, 516], [393, 516]], '#675747', '#ac9570', 2);
  for (let y = 468; y < 518; y += 7) line(ctx, 449 - (y - 468), y, 812 + (y - 468), y - 3, '#c1976c22', 2);
}

function paintStove(ctx) {
  panel(ctx, 168, 94, 37, 224, gradient(ctx, 169, 0, 207, 0, [[0, '#172c29'], [0.4, '#4e5a43'], [0.6, '#33463b'], [1, '#142924']]), '#7c7a58', 7);
  for (const y of [108, 189, 280]) line(ctx, 168, y, 205, y, '#99936b', 2);
  polygon(ctx, [[111, 327], [132, 309], [261, 310], [282, 330]], '#283a2e', '#a18b5e', 2);
  panel(ctx, 114, 328, 163, 131, gradient(ctx, 115, 330, 277, 440, [[0, '#3d4c38'], [0.5, '#223a30'], [1, '#132b27']]), '#939366', 8);
  panel(ctx, 140, 353, 106, 78, '#101f20', '#9b915e', 9);
  panel(ctx, 150, 365, 86, 53, gradient(ctx, 0, 366, 0, 422, [[0, '#281f15'], [0.6, '#9f5e2f'], [1, '#e49c4d']]), '#736742', 8);
  for (let i = 0; i < 6; i++) line(ctx, 153 + i * 15, 368, 153 + i * 15, 417, '#283326', 3);
  for (const x of [134, 250]) { line(ctx, x, 454, x - 6, 477, '#172c26', 10); line(ctx, x - 6, 475, x + 9, 475, '#a5905d', 2); }
  ellipse(ctx, 230, 332, 31, 8, '#223b30', '#a69d6b', 2);
  panel(ctx, 207, 307, 44, 24, '#7d8b67', '#bdb58a', 8);
  ctx.beginPath(); ctx.arc(229, 310, 17, Math.PI, Math.PI * 2); ctx.strokeStyle = '#b7b086'; ctx.lineWidth = 3; ctx.stroke();
  polygon(ctx, [[248, 313], [264, 306], [265, 312], [250, 323]], '#9f9f72');
  for (const x of [114, 143]) { panel(ctx, x, 312, 22, 15, '#b2ad81', '#d2c696', 3); ellipse(ctx, x + 10, 313, 10, 3, '#384f3e'); }
}

function paintTideChart(ctx) {
  polygon(ctx, [[375, 151], [605, 159], [597, 286], [368, 280]], '#2d3c2c', '#242d21', 4);
  polygon(ctx, [[385, 161], [596, 168], [588, 277], [378, 271]], '#b0a277', '#dbc69a');
  text(ctx, 'MORROWGLASS · TIDES', 489, 184, 11, '#435746', 'Georgia', '600', 0.8, 'center');
  for (let i = 0; i < 4; i++) line(ctx, 395, 201 + i * 15, 576, 207 + i * 15, '#65765a55');
  ctx.beginPath(); ctx.moveTo(397, 236);
  for (let i = 0; i < 180; i++) ctx.lineTo(397 + i, 229 + Math.sin(i / 18) * 15 + i / 35);
  ctx.strokeStyle = '#4f7066'; ctx.lineWidth = 2; ctx.stroke();
  text(ctx, 'Dawn, Mum. Keep the light for me.', 488, 265, 10, '#5b4d36', 'Georgia', '400', 0, 'center');
  for (const [x, y] of [[383, 159], [595, 167]]) ellipse(ctx, x, y, 3, 3, '#e0cf9e', '#574d30');
}

function paintWorktable(ctx, flags) {
  polygon(ctx, [[354, 402], [610, 397], [624, 413], [340, 419]], '#8f7950', '#c5a36c', 2);
  polygon(ctx, [[346, 419], [616, 414], [611, 440], [352, 445]], '#504b33', '#9f8454');
  for (const x of [364, 584]) polygon(ctx, [[x, 440], [x + 15, 439], [x + 11, 500], [x - 3, 500]], '#3a402e', '#7d7149');
  panel(ctx, 455, 424, 64, 15, '#5f5c3c', '#a28d59', 2); ellipse(ctx, 489, 432, 3, 2, '#d5b77b');
  polygon(ctx, [[465, 380], [495, 377], [510, 398], [473, 401]], '#c9bf92', '#e0cca1');
  for (let i = 0; i < 4; i++) line(ctx, 474, 384 + i * 4, 493, 383 + i * 4, '#6c775c', 0.8);
  if (!flags.oilTaken) itemIcon(ctx, 'oil', 420, 373, 1);
  if (!flags.flintTaken) itemIcon(ctx, 'flint', 547, 387, 0.65);
  weatheredSurface(ctx, 353, 404, 251, 12, 100, '#efd09c', 0.16);
}

function paintSeaChest(ctx, opened) {
  panel(ctx, 987, 439, 166, 61, gradient(ctx, 987, 438, 1153, 500, [[0, '#5f6a52'], [1, '#243c35']]), '#b39a64', 5);
  polygon(ctx, [[987, 438], [1004, opened ? 384 : 414], [1151, opened ? 393 : 417], [1153, 440]], opened ? '#233832' : '#718064', '#baa773', 2);
  for (const x of [1015, 1120]) { panel(ctx, x, 441, 9, 57, '#b2a16d', '#dbc38c', 1); line(ctx, x, 438, x + 7, opened ? 388 : 419, '#bfab73', 5); }
  panel(ctx, 1058, 441, 24, 29, '#b69e5e', '#e4c882', 3); lighthouseMark(ctx, 1070, 455, 0.55, '#3b5949');
  for (const y of [460, 479]) line(ctx, 994, y, 1147, y, '#9ba17a30');
  if (opened) { itemIcon(ctx, 'book', 1075, 421, 0.52); text(ctx, 'THE LAST WATCH', 1070, 489, 8, '#dfc88c', 'serif', '400', 1, 'center'); }
}

export function paintCottageWeather(ctx, state) {
  const t = state.animation;
  ctx.save(); archedPath(ctx, 745, 121, 272, 239); ctx.clip();
  for (let i = 0; i < 55; i++) {
    const x = 745 + noise(i, 1) * 274, y = 121 + (noise(i, 3) * 240 + t * (24 + i % 5)) % 240;
    line(ctx, x, y, x - 5, y + 16, '#c3e0d557', 0.8);
  }
  ctx.restore();
  glow(ctx, 193, 393, 62 + Math.sin(t * 4) * 3, '#ffb65a', 0.25);
  for (let i = 0; i < 4; i++) {
    const x = 163 + i * 18, y = 397 + Math.sin(t * 5 + i) * 5;
    polygon(ctx, [[x - 4, 414], [x - 1, y], [x + 4, y - 12 - Math.sin(t * 7 + i) * 7], [x + 8, 413]], '#f7b85a94');
  }
}
