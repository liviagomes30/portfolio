import { createIcon } from './sprites.js';
import { goTo } from './windows.js';

const PURRS = ['prrr...', 'miau!', 'ronron', 'chega de carinho.'];
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
const PERCH_HEIGHT = 87;
const BAR_OVERLAP = 40;

const frame = (name, pose, type) => `img/${name}-${pose}.${type}`;

function preload(...sources) {
  sources.forEach((source) => {
    new Image().src = source;
  });
}

function float(host, icon, className) {
  const particle = createIcon(icon);
  particle.classList.add('particula', className);
  particle.setAttribute('aria-hidden', 'true');
  host.append(particle);
  setTimeout(() => particle.remove(), 1400);
}

function createActor(image, name, type) {
  let turned = false;
  const show = (pose) => {
    image.src = frame(name, pose, type);
  };

  preload(frame(name, 'pisca', type), frame(name, 'costas', type));

  return {
    turn(back) {
      turned = back;
      show(back ? 'costas' : 'frente');
    },
    blink() {
      if (turned || calm.matches || document.hidden) return;
      show('pisca');
      setTimeout(() => !turned && show('frente'), 170);
    },
  };
}

export function startDupla() {
  const home = document.querySelector('.dupla');
  const person = home.querySelector('.livia');
  const cat = document.querySelector('.gato');
  const speech = cat.querySelector('.gato__fala');
  const livia = createActor(person.querySelector('img'), 'livia', 'webp');
  const pet = createActor(cat.querySelector('img'), 'cheddar', 'png');
  let pets = 0;
  let speechTimer;
  let sulking = false;

  let active;

  const fitOnWindow = (win) => {
    const height = Math.min(PERCH_HEIGHT, win.offsetTop + BAR_OVERLAP);
    cat.style.setProperty('--altura', `${height}px`);
    cat.style.setProperty('--topo', `${2 - Math.min(height, win.offsetTop)}px`);
  };

  const perch = (win) => {
    active = window.livos.isDesk() ? win : undefined;
    const target = active ?? home;
    if (cat.parentElement !== target) target.prepend(cat);
    if (active) fitOnWindow(active);
    livia.turn(Boolean(active));
  };

  person.addEventListener('click', () => goTo('sobre', person));
  cat.querySelector('button').addEventListener('click', () => {
    if (sulking) return;
    speech.textContent = PURRS[pets % PURRS.length];
    pets++;
    clearTimeout(speechTimer);
    speechTimer = setTimeout(() => {
      speech.textContent = '';
    }, 2200);
    if (pets % PURRS.length) {
      float(cat, 'coracao', 'particula--coracao');
      return;
    }
    sulking = true;
    pet.turn(true);
    setTimeout(() => {
      sulking = false;
      pet.turn(false);
    }, 2600);
  });

  window.addEventListener('livos:foco', (event) => perch(event.detail));
  window.addEventListener('livos:modo', () => perch());
  document.addEventListener('pointerup', () => active && fitOnWindow(active));

  setInterval(livia.blink, 3600);
  setInterval(() => !sulking && pet.blink(), 5200);
  setInterval(() => {
    if (!calm.matches && !document.hidden) float(person, 'nota', 'particula--nota');
  }, 2600);
}
