const INK = '#17162b';
const WHITE = '#fffefa';
const ROYAL = '#2438c9';
const BUTTER = '#ffd84d';
const GOLD = '#e09a1f';
const CORAL = '#ff7a66';
const RED = '#d92f35';
const MINT = '#74e0b4';
const LILAC = '#c6b0fa';
const GRAY = '#a9a4c4';
const LEAF = '#4fae48';

const ICONS = {
  pasta: [
    [GOLD, 1, 3, 6, 3], [BUTTER, 1, 5, 14, 9], ['#ffee9e', 2, 6, 12, 1], [GOLD, 1, 13, 14, 1],
  ],
  retrato: [
    [WHITE, 1, 1, 14, 14], ['#8fd0ff', 2, 2, 12, 12], ['#2b2440', 5, 3, 6, 9], ['#f2b48f', 6, 5, 4, 4],
    ['#2b2440', 6, 5, 4, 1], [INK, 6, 7, 1, 1], [INK, 9, 7, 1, 1], [RED, 4, 11, 8, 3], ['#f2b48f', 7, 9, 2, 2], [WHITE, 4, 2, 8, 1], [GRAY, 3, 5, 2, 4], [GRAY, 11, 5, 2, 4],
  ],
  abas: [
    [CORAL, 1, 1, 6, 4], [BUTTER, 5, 3, 6, 4], [MINT, 1, 6, 7, 3], [WHITE, 1, 8, 14, 7], [GRAY, 3, 10, 10, 1],
    [GRAY, 3, 12, 6, 1], [INK, 8, 7, 7, 1],
  ],
  disquete: [
    [ROYAL, 1, 1, 14, 14], [GRAY, 4, 1, 8, 5], [INK, 9, 2, 2, 3], [WHITE, 3, 8, 10, 7], [CORAL, 4, 10, 8, 1], [GRAY, 4, 12, 6, 1],
  ],
  trofeu: [
    [GOLD, 1, 2, 14, 2], [GOLD, 1, 4, 2, 3], [GOLD, 13, 4, 2, 3], [BUTTER, 4, 1, 8, 8], ['#fff3b8', 5, 2, 1, 5],
    [GOLD, 6, 9, 4, 1], [BUTTER, 7, 10, 2, 2], [RED, 4, 12, 8, 3],
  ],
  livro: [
    ['#7a3fd0', 2, 1, 12, 14], ['#a877f0', 4, 2, 9, 10], [WHITE, 3, 13, 11, 1], [BUTTER, 6, 3, 5, 1], [BUTTER, 10, 4, 1, 2],
    [BUTTER, 8, 6, 2, 1], [BUTTER, 8, 7, 1, 1], [BUTTER, 8, 9, 1, 2],
  ],
  carta: [
    [WHITE, 1, 3, 14, 10], [GRAY, 2, 4, 1, 1], [GRAY, 3, 5, 1, 1], [GRAY, 4, 6, 1, 1], [GRAY, 5, 7, 2, 1], [GRAY, 9, 7, 2, 1],
    [GRAY, 11, 6, 1, 1], [GRAY, 12, 5, 1, 1], [GRAY, 13, 4, 1, 1], [RED, 6, 7, 4, 2], [RED, 7, 9, 2, 1],
  ],
  lixeira: [
    [GRAY, 6, 0, 4, 2], [GRAY, 2, 2, 12, 2], ['#d8d4ea', 3, 5, 10, 10], [GRAY, 5, 6, 1, 8], [GRAY, 8, 6, 1, 8], [GRAY, 11, 6, 1, 8],
  ],
  instalar: [
    [GRAY, 1, 9, 14, 6], [WHITE, 3, 11, 10, 2], [LEAF, 6, 1, 4, 5], [LEAF, 4, 5, 8, 1], [LEAF, 5, 6, 6, 1], [LEAF, 7, 7, 2, 1],
  ],
  papel: [
    [WHITE, 3, 1, 10, 14], [GRAY, 10, 1, 3, 3], [GRAY, 5, 6, 6, 1], [GRAY, 5, 8, 6, 1], [GRAY, 5, 10, 6, 1], [GRAY, 5, 12, 3, 1],
  ],
  desligar: [
    [RED, 1, 1, 14, 14], [WHITE, 7, 3, 2, 5], [WHITE, 4, 5, 1, 5], [WHITE, 11, 5, 1, 5], [WHITE, 5, 10, 1, 1], [WHITE, 10, 10, 1, 1], [WHITE, 6, 11, 4, 1],
  ],
  erro: [
    [RED, 4, 1, 8, 14], [RED, 1, 4, 14, 8], [RED, 2, 2, 12, 12], [CORAL, 4, 2, 5, 1], [CORAL, 2, 4, 1, 4],
    [WHITE, 4, 4, 2, 2], [WHITE, 5, 5, 2, 2], [WHITE, 6, 6, 4, 4], [WHITE, 9, 9, 2, 2], [WHITE, 10, 10, 2, 2],
    [WHITE, 10, 4, 2, 2], [WHITE, 9, 5, 2, 2], [WHITE, 5, 9, 2, 2], [WHITE, 4, 10, 2, 2],
  ],
  lapis: [
    [CORAL, 12, 1, 3, 3], [BUTTER, 10, 3, 3, 3], [BUTTER, 8, 5, 3, 3], [BUTTER, 6, 7, 3, 3], [BUTTER, 4, 9, 3, 3], ['#f2b48f', 2, 11, 3, 3], [INK, 1, 13, 2, 2],
  ],
  spray: [
    [ROYAL, 6, 6, 8, 9], [WHITE, 6, 9, 8, 3], [GRAY, 8, 3, 4, 3], [RED, 4, 3, 1, 1], [RED, 1, 2, 1, 1], [RED, 1, 5, 1, 1],
  ],
  borracha: [
    [CORAL, 1, 6, 9, 7], ['#ffb3a6', 1, 6, 9, 2], [WHITE, 10, 6, 5, 7],
  ],
  girassol: [
    [BUTTER, 5, 1, 6, 14], [BUTTER, 1, 5, 14, 6], [BUTTER, 3, 3, 10, 10], ['#7a431d', 5, 5, 6, 6], [GOLD, 6, 6, 1, 1], [GOLD, 8, 8, 1, 1], [GOLD, 6, 9, 1, 1], [GOLD, 9, 6, 1, 1],
  ],
  sol: [
    [BUTTER, 4, 4, 8, 8], [BUTTER, 7, 1, 2, 2], [BUTTER, 7, 13, 2, 2], [BUTTER, 1, 7, 2, 2], [BUTTER, 13, 7, 2, 2], ['#fff3b8', 5, 5, 3, 2],
  ],
  nota: [
    [INK, 6, 2, 8, 3], [INK, 6, 5, 2, 8], [INK, 12, 5, 2, 7], [INK, 2, 11, 6, 4], [INK, 9, 10, 5, 4],
  ],
  coracao: [
    [CORAL, 2, 3, 5, 3], [CORAL, 9, 3, 5, 3], [CORAL, 1, 5, 14, 4], [CORAL, 3, 9, 10, 2], [CORAL, 5, 11, 6, 2], [CORAL, 7, 13, 2, 2], [WHITE, 3, 5, 2, 2],
  ],
  lua: [
    [WHITE, 5, 1, 7, 14], [WHITE, 2, 4, 12, 8], [GRAY, 4, 5, 2, 2], [GRAY, 9, 9, 3, 2], [GRAY, 9, 4, 1, 1],
  ],
};

const BYTE = [
  [CORAL, 6, 0, 2, 2], [INK, 6, 2, 2, 1], [ROYAL, 1, 3, 12, 10], ['#5b6cf0', 2, 3, 10, 1], [WHITE, 3, 5, 8, 6],
];
const BYTE_FACE = {
  open: [[INK, 4, 6, 2, 3], [INK, 8, 6, 2, 3], [CORAL, 6, 9, 2, 1]],
  closed: [[INK, 4, 8, 2, 1], [INK, 8, 8, 2, 1], [CORAL, 6, 9, 2, 1]],
};
const BYTE_FEET = [
  [[INK, 3, 13, 3, 2], [INK, 8, 13, 3, 2]],
  [[INK, 3, 13, 3, 1], [INK, 8, 13, 3, 2]],
  [[INK, 3, 13, 3, 2], [INK, 8, 13, 3, 1]],
];

function paint(canvas, rects, width, height) {
  canvas.width = width + 2;
  canvas.height = height + 2;
  const ctx = canvas.getContext('2d');
  const draw = (dx, dy, color) =>
    rects.forEach(([fill, x, y, w, h]) => {
      ctx.fillStyle = color ?? fill;
      ctx.fillRect(x + 1 + dx, y + 1 + dy, w, h);
    });
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => draw(dx, dy, INK));
  draw(0, 0);
  return canvas;
}

export function drawIcon(holder, name = holder.dataset.sprite) {
  const canvas = holder.querySelector('canvas') ?? holder.appendChild(document.createElement('canvas'));
  paint(canvas, ICONS[name], 16, 16);
}

export function createIcon(name) {
  const holder = document.createElement('span');
  holder.className = 'px';
  drawIcon(holder, name);
  return holder;
}

export function drawByte(canvas, { blink = false, step = 0 } = {}) {
  paint(canvas, [...BYTE, ...BYTE_FACE[blink ? 'closed' : 'open'], ...BYTE_FEET[step]], 14, 16);
}
