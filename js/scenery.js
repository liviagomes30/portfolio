import { drawIcon } from './sprites.js';

const SCALE = 4;
const FRAME_MS = 160;
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((n) => (n + 0.5) / 16);

const SKIES = {
  manha: {
    icon: 'sol',
    sky: ['#4a78dc', '#7ea6ee', '#b9c9f5', '#ffd3b8', '#ffe6b0'],
    cloud: ['#ffffff', '#ffd9cf', '#e3b6cf'],
    hills: [['#8c9fdc', '#7a8bcb'], ['#7fc067', '#5fa556'], ['#58a848', '#3f8c40'], ['#3f8f3a', '#2c7034']],
    orb: ['#fff3b8', 0.7, 0.42],
  },
  tarde: {
    icon: 'sol',
    sky: ['#1f49d0', '#2f66e4', '#4c8df2', '#7fb8fb', '#b9e0ff'],
    cloud: ['#ffffff', '#dcebff', '#a9c8f5'],
    hills: [['#6f93e0', '#5a7dcd'], ['#8fd05c', '#6dba4c'], ['#64b944', '#4a9f3d'], ['#459a3a', '#2f7d35']],
    orb: ['#fff3b8', 0.6, 0.45],
  },
  entardecer: {
    icon: 'sol',
    sky: ['#4030a0', '#7a48bd', '#c45fae', '#ff8f7d', '#ffc56b'],
    cloud: ['#ffd9b0', '#ff9f94', '#a856a8'],
    hills: [['#6a47a3', '#573a90'], ['#7d8a4c', '#5e7446'], ['#4f7d45', '#3a653f'], ['#336440', '#244d38']],
    orb: ['#ffe28a', 0.72, 0.6],
  },
  noite: {
    icon: 'lua',
    sky: ['#12123f', '#1b1f5e', '#28327f', '#38489b', '#4d63b0'],
    cloud: ['#7c8bd0', '#5363ad', '#3a4688'],
    hills: [['#2b3576', '#232b64'], ['#2c6660', '#225350'], ['#20564c', '#184440'], ['#17443c', '#103330']],
    orb: ['#fff6d8', 0.6, 0.45],
  },
};
const ORDER = Object.keys(SKIES);

const skyForHour = (hour) => {
  if (hour >= 5 && hour < 10) return 'manha';
  if (hour >= 10 && hour < 17) return 'tarde';
  if (hour >= 17 && hour < 19) return 'entardecer';
  return 'noite';
};

function seeded(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

const threshold = (x, y) => BAYER[(y % 4) * 4 + (x % 4)];

function buffer(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return [canvas, canvas.getContext('2d')];
}

function drawSky(ctx, width, height, { sky, orb }, isNight) {
  const horizon = height * 0.8;
  for (let y = 0; y < height; y++) {
    const level = Math.min(y / horizon, 0.999) * (sky.length - 1);
    const index = Math.floor(level);
    ctx.fillStyle = sky[index];
    ctx.fillRect(0, y, width, 1);
    ctx.fillStyle = sky[index + 1];
    for (let x = 0; x < width; x++) {
      if (level - index > threshold(x, y)) ctx.fillRect(x, y, 1, 1);
    }
  }
  const random = seeded(77);
  if (isNight) {
    ctx.fillStyle = '#fff6d8';
    for (let i = 0; i < width / 4; i++) {
      const x = Math.floor(random() * width);
      const y = Math.floor(random() * height * 0.6);
      ctx.fillRect(x, y, 1, 1);
      if (i % 9 === 0) {
        ctx.fillRect(x - 1, y, 3, 1);
        ctx.fillRect(x, y - 1, 1, 3);
      }
    }
  }
  const [color, ox, oy] = orb;
  disc(ctx, Math.floor(width * ox), Math.floor(height * oy), 13, color);
}

function disc(ctx, cx, cy, radius, color) {
  ctx.fillStyle = color;
  for (let y = -radius; y <= radius; y++) {
    const half = Math.floor(Math.sqrt(radius * radius - y * y));
    ctx.fillRect(cx - half, cy + y, half * 2 + 1, 1);
  }
}

function createCloud([light, middle, dark], random) {
  const width = 44 + Math.floor(random() * 50);
  const height = 24;
  const [canvas, ctx] = buffer(width, height);
  const puffs = Array.from({ length: 7 }, (_, i) => {
    const t = (i + 0.5) / 7;
    const radius = 4 + Math.sin(t * Math.PI) * 7 * (0.6 + random() * 0.5);
    return [t * (width - 20) + 10, 18 - radius * 0.55, radius];
  });
  const layer = (color, shift, shrink) => {
    ctx.fillStyle = color;
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x < width; x++) {
        if (puffs.some(([px, py, r]) => (x - px) ** 2 + (y - py - shift) ** 2 < (r - shrink) ** 2)) ctx.fillRect(x, y, 1, 1);
      }
    }
  };
  layer(dark, 0, 0);
  layer(middle, -1, 0.6);
  layer(light, -3, 1.6);
  return canvas;
}

function drawLand(ctx, width, height, { hills }) {
  const layers = [
    { base: 0.71, waves: [[0.035, 0.031, 1], [0.02, 0.083, 4]] },
    { base: 0.76, waves: [[0.045, 0.011, 2.4], [0.008, 0.05, 1]] },
    { base: 0.82, waves: [[0.055, 0.0085, 5.2], [0.006, 0.04, 2]] },
    { base: 0.93, waves: [[0.03, 0.012, 0.6], [0.004, 0.06, 0]] },
  ];
  const random = seeded(2026);
  layers.forEach(({ base, waves }, index) => {
    const [light, dark] = hills[index];
    for (let x = 0; x < width; x++) {
      const top = Math.floor(height * (base + waves.reduce((sum, [amp, freq, phase]) => sum + Math.sin(x * freq + phase) * amp, 0)));
      ctx.fillStyle = light;
      ctx.fillRect(x, top, 1, height - top);
      ctx.fillStyle = dark;
      for (let y = top; y < height; y++) {
        if ((y - top) / (height * 0.16) > threshold(x, y)) ctx.fillRect(x, y, 1, 1);
      }
      if (index > 0 && random() < 0.16) {
        ctx.fillStyle = index === 3 ? light : dark;
        ctx.fillRect(x, top - 2, 1, 3);
      }
    }
  });
  for (let i = 0; i < width / 9; i++) {
    const x = Math.floor(random() * width);
    const y = Math.floor(height * (0.88 + random() * 0.1));
    ctx.fillStyle = ['#ffd84d', '#fffefa', '#ff9fb4'][i % 3];
    ctx.fillRect(x, y, 2, 2);
  }
  const count = Math.max(3, Math.round(width / 70));
  for (let i = 0; i < count; i++) {
    drawSunflower(ctx, Math.floor(((i + 0.3 + random() * 0.5) / count) * width), Math.floor(height * 0.95), 15 + Math.floor(random() * 9));
  }
}

function drawSunflower(ctx, x, ground, tall) {
  const top = ground - tall;
  const rects = [
    ['#1d5a33', x, top, 1, tall + 8], ['#4fae48', x + 1, top, 1, tall + 8],
    ['#4fae48', x - 4, ground - 6, 4, 2], ['#4fae48', x + 2, ground - 9, 4, 2],
    ['#e09a1f', x - 3, top - 4, 8, 8], ['#ffd84d', x - 2, top - 5, 6, 10], ['#ffd84d', x - 4, top - 3, 10, 6],
    ['#7a431d', x - 1, top - 2, 4, 4], ['#4e2a14', x, top - 1, 2, 2],
  ];
  rects.forEach(([color, ...area]) => {
    ctx.fillStyle = color;
    ctx.fillRect(...area);
  });
}

export function startScenery() {
  const canvas = document.querySelector('.cenario');
  const button = document.querySelector('.bandeja__ceu');
  const ctx = canvas.getContext('2d');
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let name = skyForHour(new Date().getHours());
  let chosen = false;
  let sky;
  let land;
  let clouds;

  const render = () => {
    const { width, height } = canvas;
    ctx.drawImage(sky, 0, 0);
    clouds.forEach((cloud) => ctx.drawImage(cloud.image, Math.floor(cloud.x), Math.floor(cloud.y * height)));
    ctx.drawImage(land, 0, 0, width, height);
  };

  const build = () => {
    const width = Math.ceil(window.innerWidth / SCALE);
    const height = Math.ceil(window.innerHeight / SCALE);
    canvas.width = width;
    canvas.height = height;
    const theme = SKIES[name];
    let skyCtx;
    let landCtx;
    [sky, skyCtx] = buffer(width, height);
    [land, landCtx] = buffer(width, height);
    drawSky(skyCtx, width, height, theme, name === 'noite');
    drawLand(landCtx, width, height, theme);
    const random = seeded(41);
    const total = Math.max(4, Math.round(width / 50));
    clouds = Array.from({ length: total }, (_, i) => ({
      image: createCloud(theme.cloud, random),
      x: ((i + random() * 0.6) * width) / total - 20,
      y: 0.02 + random() * 0.52,
      speed: 0.12 + random() * 0.2,
    }));
    drawIcon(button.querySelector('.px'), theme.icon);
    render();
  };

  setInterval(() => {
    if (document.hidden || calm.matches) return;
    clouds.forEach((cloud) => {
      cloud.x += cloud.speed;
      if (cloud.x > canvas.width) cloud.x = -cloud.image.width;
    });
    render();
  }, FRAME_MS);

  button.addEventListener('click', () => {
    name = ORDER[(ORDER.indexOf(name) + 1) % ORDER.length];
    chosen = true;
    build();
  });

  let lastWidth = window.innerWidth;
  let timer;
  window.addEventListener('resize', () => {
    if (!window.livos.isDesk() && window.innerWidth === lastWidth) return;
    lastWidth = window.innerWidth;
    clearTimeout(timer);
    timer = setTimeout(build, 120);
  });

  build();

  return {
    followClock(hour) {
      const next = skyForHour(hour);
      if (chosen || next === name) return;
      name = next;
      build();
    },
  };
}
