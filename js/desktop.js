import { goTo } from './windows.js';

function startMenu() {
  const menu = document.getElementById('menu');
  const button = document.querySelector('.iniciar');
  const reading = menu.querySelector('[data-acao="leitura"]');

  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', open);
    if (!open) return;
    reading.hidden = !window.livos.canUseDesk();
    reading.querySelector('[data-leitura-texto]').textContent = window.livos.prefersReading() ? 'Voltar ao desktop' : 'Modo de leitura';
    menu.querySelector('a').focus({ preventScroll: true });
  };

  button.addEventListener('click', () => toggle(menu.hidden));
  document.addEventListener('focusin', ({ target }) => {
    if (!menu.hidden && !target.closest('.menu, .iniciar')) toggle(false);
  });
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a, button')) toggle(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (!menu.hidden && !event.target.closest('.menu, .iniciar')) toggle(false);
  });
  document.addEventListener(
    'keydown',
    (event) => {
      if (event.key !== 'Escape' || menu.hidden) return;
      event.preventDefault();
      toggle(false);
      button.focus();
    },
    true,
  );
  reading.addEventListener('click', () => {
    window.livos.toggleReading();
    window.scrollTo(0, 0);
  });
}

function startShutdown() {
  const dialog = document.querySelector('.desligar');
  const options = [...dialog.querySelectorAll('button')];

  document.querySelector('[data-acao="desligar"]').addEventListener('click', () => {
    dialog.showModal();
    options[0].focus();
  });
  dialog.addEventListener('keydown', (event) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    options[(options.indexOf(document.activeElement) + step + options.length) % options.length].focus();
  });
  options.forEach((option) => {
    option.addEventListener('pointerenter', () => option.focus());
    option.addEventListener('click', () => {
      dialog.close();
      if (option.dataset.destino) goTo(option.dataset.destino);
    });
  });
}

function startClock(scenery) {
  const clock = document.querySelector('.bandeja__hora');
  const tick = () => {
    const now = new Date();
    clock.textContent = now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    scenery.followClock(now.getHours());
  };
  tick();
  setInterval(tick, 10000);
}

export function startDesktop(scenery) {
  startMenu();
  startShutdown();
  startClock(scenery);
}
