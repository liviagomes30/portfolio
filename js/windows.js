import { zoomOutline } from './motion.js';
import { createIcon } from './sprites.js';

const MARGIN = 12;
const PERCH = 84;
const windows = [...document.querySelectorAll('.win')];
const taskbar = document.querySelector('.tarefas__janelas');
const openers = new Map();
let top = 10;
let cascade = 0;

const barHeight = () => document.querySelector('.tarefas').offsetHeight;
const isVisible = (win) => win.classList.contains('is-open');
const rectOf = (element) => element?.getBoundingClientRect();
const iconOf = (win) => document.querySelector(`.icones a[href="#${win.id}"]`) ?? document.querySelector('.iniciar');
const taskOf = (win) => taskbar.querySelector(`[data-janela="${win.id}"]`);

function place(win, x, y) {
  const maxX = window.innerWidth - win.offsetWidth - MARGIN;
  const maxY = window.innerHeight - barHeight() - win.offsetHeight - MARGIN;
  win.style.setProperty('--x', `${Math.max(MARGIN, Math.min(x, maxX))}px`);
  win.style.setProperty('--y', `${Math.max(MARGIN, Math.min(y, maxY))}px`);
}

function placeInCascade(win) {
  const step = (cascade++ % 5) * 26;
  const x = 250 + (window.innerWidth - 250 - win.offsetWidth) / 2 - 52 + step;
  const y = (window.innerHeight - barHeight() - win.offsetHeight) / 2 - 40 + step;
  place(win, x, Math.max(y, PERCH));
}

function activate(win) {
  windows.forEach((other) => other.classList.toggle('is-active', other === win));
  if (win) win.style.zIndex = ++top;
  renderTaskbar();
  window.dispatchEvent(new CustomEvent('livos:foco', { detail: win }));
}

function activateTopmost() {
  const [next] = windows.filter(isVisible).sort((a, b) => b.style.zIndex - a.style.zIndex);
  activate(next);
}

function renderTaskbar() {
  const running = windows.filter((win) => win.dataset.running);
  taskbar.replaceChildren(
    ...running.map((win) => {
      const item = document.createElement('li');
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.janela = win.id;
      button.setAttribute('aria-pressed', win.classList.contains('is-active') && isVisible(win));
      const label = document.createElement('span');
      label.textContent = win.querySelector('.win__title').textContent;
      button.append(createIcon(win.querySelector('.win__bar .px').dataset.sprite), label);
      button.addEventListener('click', () => {
        if (win.classList.contains('is-active') && isVisible(win)) minimize(win);
        else openWindow(win.id);
      });
      item.append(button);
      return item;
    }),
  );
}

export function openWindow(id, opener) {
  const win = document.getElementById(id);
  if (!win?.classList.contains('win')) return false;
  const isNew = !win.dataset.running;
  const origin = !isVisible(win) && window.livos.isDesk() ? rectOf(opener?.isConnected ? opener : (taskOf(win) ?? iconOf(win))) : null;
  win.dataset.running = 'true';
  win.classList.add('is-open');
  if (opener && !win.contains(opener)) openers.set(win, opener);
  if (isNew) placeInCascade(win);
  activate(win);
  if (origin) zoomOutline(origin, rectOf(win), 220);
  if (!opener || !win.contains(opener)) win.focus({ preventScroll: true });
  window.dispatchEvent(new CustomEvent('livos:janela', { detail: id }));
  return true;
}

function clearHash(win) {
  if (win.contains(document.getElementById(location.hash.slice(1)))) history.replaceState(null, '', location.pathname);
}

function focusFallback() {
  const active = windows.find((win) => isVisible(win) && win.classList.contains('is-active'));
  (active ?? document.querySelector('.iniciar')).focus({ preventScroll: true });
}

function minimize(win) {
  const from = rectOf(win);
  win.classList.remove('is-open');
  clearHash(win);
  activateTopmost();
  zoomOutline(from, rectOf(taskOf(win)), 150);
  focusFallback();
}

function close(win) {
  zoomOutline(rectOf(win), rectOf(iconOf(win)), 150);
  win.classList.remove('is-open');
  setMax(win, false);
  delete win.dataset.running;
  clearHash(win);
  activateTopmost();
  const opener = openers.get(win);
  openers.delete(win);
  if (opener?.isConnected && opener.offsetParent) opener.focus({ preventScroll: true });
  else focusFallback();
}

function setMax(win, max) {
  win.classList.toggle('is-max', max);
  const title = win.querySelector('.win__title').textContent;
  win.querySelector('[data-win="max"]').setAttribute('aria-label', `${max ? 'Restaurar' : 'Maximizar'} ${title}`);
}

const toggleMax = (win) => setMax(win, !win.classList.contains('is-max'));

function enableDrag(win) {
  const bar = win.querySelector('.win__bar');
  bar.addEventListener('pointerdown', (event) => {
    if (!window.livos.isDesk() || event.button !== 0 || event.target.closest('button') || win.classList.contains('is-max')) return;
    const offsetX = event.clientX - win.offsetLeft;
    const offsetY = event.clientY - win.offsetTop;
    bar.setPointerCapture(event.pointerId);
    const move = (e) => place(win, e.clientX - offsetX, e.clientY - offsetY);
    const stop = () => {
      bar.removeEventListener('pointermove', move);
      bar.removeEventListener('pointerup', stop);
      bar.removeEventListener('pointercancel', stop);
    };
    bar.addEventListener('pointermove', move);
    bar.addEventListener('pointerup', stop);
    bar.addEventListener('pointercancel', stop);
  });
  bar.addEventListener('dblclick', (event) => {
    if (window.livos.isDesk() && !event.target.closest('button')) toggleMax(win);
  });
}

export function goTo(id, opener) {
  const target = document.getElementById(id);
  if (!target) return;
  if (!window.livos.isDesk()) {
    target.scrollIntoView();
    target.focus({ preventScroll: true });
    history.replaceState(null, '', `#${id}`);
    return;
  }
  const win = target.closest('.win');
  if (!win) return;
  openWindow(win.id, opener);
  history.replaceState(null, '', `#${id}`);
  if (target !== win) window.dispatchEvent(new CustomEvent('livos:pasta', { detail: id }));
}

const keepOnScreen = new ResizeObserver((entries) => {
  if (!window.livos.isDesk()) return;
  entries
    .map(({ target }) => target)
    .filter((win) => isVisible(win) && !win.classList.contains('is-max'))
    .forEach((win) => place(win, win.offsetLeft, win.offsetTop));
});

export function startWindows() {
  windows.forEach((win) => {
    enableDrag(win);
    keepOnScreen.observe(win);
    win.addEventListener('pointerdown', () => {
      if (window.livos.isDesk() && isVisible(win) && !win.classList.contains('is-active')) activate(win);
    });
    win.querySelector('[data-win="min"]').addEventListener('click', () => minimize(win));
    win.querySelector('[data-win="max"]').addEventListener('click', () => toggleMax(win));
    win.querySelector('[data-win="close"]').addEventListener('click', () => close(win));
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.hash.slice(1);
    if (!document.getElementById(id)) return;
    event.preventDefault();
    goTo(id, link);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || event.defaultPrevented || !window.livos.isDesk()) return;
    if (document.querySelector('dialog[open]')) return;
    const active = windows.find((win) => isVisible(win) && win.classList.contains('is-active'));
    if (active) close(active);
  });

  window.addEventListener('hashchange', () => goTo(location.hash.slice(1)));
  window.addEventListener('resize', () => {
    if (window.livos.isDesk()) windows.filter((win) => isVisible(win) && !win.classList.contains('is-max')).forEach((win) => place(win, win.offsetLeft, win.offsetTop));
  });

  if (location.hash && window.livos.isDesk()) goTo(location.hash.slice(1));
}
