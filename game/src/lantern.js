import { panel, line, polygon, ellipse, gradient, glow, weatheredSurface, text, noise, itemIcon } from './paint.js';

export function paintLanternGallery(ctx, flags) {
  const dawn = flags.won;
  panel(ctx, 0, 0, 1280, 518, gradient(ctx, 0, 10, 0, 518, dawn ? [[0, '#304e58'], [0.4, '#8f9b8c'], [0.7, '#d6b88b'], [1, '#496d6a']] : [[0, '#102f40'], [0.48, '#3d6974'], [0.72, '#7a9995'], [1, '#163d4b']]));
  paintOpenSea(ctx, dawn, flags.lit);
  // Panoramic glazing: the brass machinery sits against an uninterrupted sea.
  polygon(ctx, [[0, 79], [1280, 81], [1280, 111], [0, 100]], '#1d383a', '#9a9f7d', 2);
  for (const x of [35, 282, 526, 970, 1239]) {
    polygon(ctx, [[x, 94], [x + 15, 94], [x + 26, 438], [x + 2, 438]], gradient(ctx, x, 0, x + 24, 0, [[0, '#162e32'], [0.6, '#698a80'], [1, '#1a383c']]), '#9bb1a054', 1.3);
    line(ctx, x + 7, 116, x + 12, 421, '#b5c3a64d');
  }
  line(ctx, 0, 316, 1280, 306, '#223f43', 6); line(ctx, 0, 312, 1280, 302, '#b3bc9c70', 1);
  // Weathered masonry base and gallery floor.
  polygon(ctx, [[0, 422], [1280, 417], [1280, 518], [0, 518]], gradient(ctx, 0, 420, 0, 518, [[0, '#375b59'], [1, '#193738']]));
  for (let i = -3; i < 15; i++) line(ctx, 652 + i * 68, 422, 616 + i * 158, 518, '#0d2a2f80', 2);
  for (const y of [448, 479, 514]) line(ctx, 0, y, 1280, y - 3, '#9ab2a335');
  weatheredSurface(ctx, 0, 424, 1280, 92, 1000, '#e0c89b', 0.1);
  paintStairwell(ctx);
  paintLensMachinery(ctx, flags);
  // Spare wicks and the keeper's measuring instruments.
  panel(ctx, 1041, 402, 140, 13, '#49685f', '#9fa983', 2);
  for (const x of [1054, 1160]) line(ctx, x, 415, x, 467, '#2a4742', 8);
  ellipse(ctx, 1114, 395, 34, 8, '#b3b69a', '#e0d4ac', 1.5);
  for (let i = 0; i < 5; i++) ellipse(ctx, 1114, 391 - i * 3, 31 - i * 2, 7, null, '#c4b99a', 2);
  panel(ctx, 1049, 377, 24, 24, '#7b987f', '#d2c69c', 4);
  text(ctx, 'MORROWGLASS · 1897', 759, 493, 9, '#a9ac87', 'serif', '400', 1.8, 'center');
  if (flags.lit) {
    glow(ctx, 760, 301, 330, '#e8c27c', dawn ? 0.16 : 0.12);
    // Broken reflections spread across the floor beneath the great lamp.
    for (let i = 0; i < 17; i++) {
      const x = 615 + noise(i, 15) * 296, y = 439 + noise(i, 12) * 69;
      line(ctx, x, y, x + 10 + noise(i, 4) * 29, y - 2, '#e9cc8a38', 1.3);
    }
  }
  weatheredSurface(ctx, 0, 100, 1280, 414, 2500, '#b2c5b3', 0.035);
}

function paintOpenSea(ctx, dawn, lit) {
  if (dawn) {
    glow(ctx, 1090, 271, 205, '#ffdd9e', 0.9); ellipse(ctx, 1090, 269, 40, 40, '#f3d3a0');
    polygon(ctx, [[0, 326], [1280, 306], [1280, 430], [0, 432]], '#638b89');
  } else {
    for (let i = 0; i < 7; i++) {
      const y = 145 + i * 20, x = 70 + noise(i, 4) * 360;
      ctx.save(); ctx.globalAlpha = 0.22; ellipse(ctx, x, y, 180 + i * 17, 12 + i, '#aac4bd'); ctx.restore();
    }
    polygon(ctx, [[0, 328], [1280, 310], [1280, 434], [0, 434]], gradient(ctx, 0, 310, 0, 434, [[0, '#487b82'], [1, '#1c4554']]));
  }
  polygon(ctx, [[0, 350], [69, 338], [117, 341], [179, 317], [218, 322], [265, 295], [301, 321], [351, 328], [402, 356], [456, 371], [0, 415]], dawn ? '#476c6d' : '#264e59');
  polygon(ctx, [[0, 399], [55, 373], [87, 388], [133, 361], [190, 390], [226, 383], [289, 417], [0, 432]], '#163b48');
  for (let i = 0; i < 115; i++) {
    const x = noise(i, 4) * 1280, y = 325 + noise(i, 6) * 101;
    line(ctx, x, y, x + 12 + noise(i, 9) * 50, y - 1.5, dawn ? '#e9d9b348' : '#b8d9cf42', 0.8 + noise(i, 5));
  }
  if (lit) {
    const x = dawn ? 1069 : 1092, y = dawn ? 353 : 360;
    line(ctx, x, y - 48, x, y, '#decaa0', 2);
    polygon(ctx, [[x - 2, y - 46], [x - 2, y - 5], [x - 30, y - 6]], '#d3cead', '#e3dfc7');
    polygon(ctx, [[x + 3, y - 39], [x + 22, y - 9], [x + 3, y - 8]], '#8aafa4', '#d8d7b8');
    polygon(ctx, [[x - 34, y], [x + 31, y - 2], [x + 20, y + 11], [x - 22, y + 11]], '#1e484d', '#b7baa0', 1.3);
    for (let i = 0; i < 5; i++) line(ctx, x - 30 - i * 8, y + 14 + i * 5, x + 28 - i * 8, y + 13 + i * 5, '#cfddc754');
  }
}

function paintStairwell(ctx) {
  ellipse(ctx, 150, 469, 112, 33, '#0e292f', '#9eaa86', 3);
  for (let i = 0; i < 5; i++) {
    const y = 453 + i * 9;
    polygon(ctx, [[61 + i * 9, y], [242 - i * 7, y - 5], [232 - i * 9, y + 3], [68 + i * 8, y + 8]], '#547167', '#253f3c');
  }
  for (const x of [61, 108, 211, 247]) line(ctx, x, 409, x + 2, 471, '#97a98b', 4);
  ctx.beginPath(); ctx.ellipse(154, 407, 105, 27, 0, Math.PI, Math.PI * 2); ctx.strokeStyle = '#b4bd9a'; ctx.lineWidth = 7; ctx.stroke();
  text(ctx, 'TO THE COTTAGE', 153, 504, 10, '#b8c5ad', 'sans-serif', '500', 1.3, 'center');
}

function paintLensMachinery(ctx, flags) {
  // A broad base, tapered pillar, copper fuel reservoir and optical rings.
  ellipse(ctx, 760, 466, 128, 24, '#193736', '#a89b67', 2);
  polygon(ctx, [[688, 453], [710, 366], [811, 366], [836, 453]], gradient(ctx, 687, 0, 837, 0, [[0, '#46584b'], [0.4, '#9e9b69'], [0.6, '#66795f'], [1, '#243f39']]), '#b4ac77', 2);
  ellipse(ctx, 760, 454, 76, 15, '#445b4b', '#c2b781', 3);
  for (const x of [704, 720, 799, 816]) line(ctx, x, 382, x - (760 - x) / 4, 446, '#d5bf8577', 2);
  ellipse(ctx, 760, 365, 85, 16, '#aaa16a', '#e1cd91', 2);
  panel(ctx, 718, 327, 84, 40, gradient(ctx, 719, 0, 803, 0, [[0, '#705a36'], [0.45, '#d2b679'], [1, '#655835']]), '#e4c990', 6);
  ellipse(ctx, 760, 329, 42, 10, '#c6b577', '#ebd295', 2);
  panel(ctx, 750, 309, 20, 17, '#cbb57a', '#f1d9a1', 3);
  // Outer barrel silhouette and the layered Fresnel lens.
  ellipse(ctx, 758, 230, 151, 116, '#183e435c', '#7f987f', 8);
  ellipse(ctx, 758, 230, 139, 106, gradient(ctx, 605, 150, 900, 340, [[0, '#8ab3a14d'], [0.35, '#d4d5a380'], [0.55, '#255e6699'], [1, '#88ae9355']]), '#c0c5a1', 2);
  for (let i = 0; i < 11; i++) {
    const rx = 126 - i * 9, ry = 98 - i * 7.1;
    ellipse(ctx, 758, 230, rx, ry, null, i % 2 ? '#719e99' : '#c2cfa666', 2.5);
  }
  ellipse(ctx, 758, 230, 32, 26, '#aed0bb44', '#d6ddbc', 1.5);
  for (const x of [621, 894]) {
    panel(ctx, x, 173, 10, 157, '#a69d65', '#e1c58c', 2); ellipse(ctx, x + 5, 165, 7, 8, '#d3bb7f');
    ellipse(ctx, x + 5, 334, 9, 4, '#bdb57c');
  }
  ellipse(ctx, 759, 334, 150, 12, '#495f4d', '#c8bd84', 3);
  ellipse(ctx, 759, 131, 149, 14, '#6e8060', '#d0c38c', 3);
  polygon(ctx, [[644, 125], [665, 102], [848, 102], [874, 126]], '#36584f', '#a9b088', 2);
  if (flags.lit && !flags.key) { itemIcon(ctx, 'key', 861, 266, 0.6); glow(ctx, 858, 257, 43, '#f7d78a', 0.5); }
  if (!flags.lit) { ellipse(ctx, 760, 309, 6, 3, '#334139'); text(ctx, flags.oiled ? 'WICK FED · AWAITING SPARK' : 'DRY WICK · EMPTY RESERVOIR', 759, 471, 9, '#d6c595', 'sans-serif', '500', 1, 'center'); }
}

export function paintLanternLight(ctx, state) {
  const t = state.animation;
  if (state.flags.lit) {
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    polygon(ctx, [[758, 227], [1280, 135], [1280, 315]], gradient(ctx, 758, 227, 1280, 227, [[0, '#ffe8a350'], [1, '#ffe3a208']]));
    polygon(ctx, [[758, 230], [0, 184], [0, 253]], gradient(ctx, 0, 0, 758, 0, [[0, '#e9ce7e02'], [1, '#ffe1a447']]));
    glow(ctx, 758, 230, 144, '#f8d78d', 0.6); glow(ctx, 758, 230, 57, '#fff1ba', 0.68);
    ctx.restore();
    ellipse(ctx, 758, 230, 13, 18, '#ffe9af');
    polygon(ctx, [[751, 313], [755, 290 + Math.sin(t * 8) * 3], [761, 281], [768, 313]], '#ffdf8c');
    glow(ctx, 760, 304, 46, '#ffc879', 0.65);
  }
  if (!state.flags.won) {
    for (let i = 0; i < 67; i++) {
      const x = noise(i, 1) * 1280, y = 100 + (noise(i, 8) * 316 + t * 35) % 316;
      line(ctx, x, y, x - 7, y + 21, '#c2ded42b', 0.7);
    }
  } else {
    for (let i = 0; i < 6; i++) {
      const x = 312 + i * 43, y = 178 + Math.sin(i * 3.7 + t * 0.3) * 35;
      ctx.beginPath(); ctx.moveTo(x - 6, y + 2); ctx.quadraticCurveTo(x - 3, y - 4, x, y); ctx.quadraticCurveTo(x + 3, y - 4, x + 7, y + 2); ctx.strokeStyle = '#425f61'; ctx.lineWidth = 1.4; ctx.stroke();
    }
  }
}
