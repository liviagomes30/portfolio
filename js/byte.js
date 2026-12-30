import { drawByte } from './sprites.js';

const LINES = {
  sobre: 'Essa é a Lívia! Pode desenhar na foto.',
  habilidades: 'Tenta fechar uma aba. Duvido.',
  projetos: 'Tem código aberto em todas as pastas.',
  experiencia: 'Do suporte técnico ao full-stack.',
  merito: '4× a melhor média. Eu só observo, impressionado.',
  formacao: 'Sempre estudando.',
  processo: 'Instalação simples, sem reiniciar.',
  contato: 'Bora conversar?',
  lixeira: 'Aqui não tem nada pra ver...',
};

const TIPS = [
  'Ela começou no suporte técnico e hoje é full-stack.',
  'Microsserviços, DDD e muito café.',
  'O AlocaCreche é um projeto de arquitetura bem completo.',
  'Funciona na minha máquina ¯\\_(ツ)_/¯',
  'Existem 10 tipos de pessoas: as que entendem binário e as que não.',
  'Bug bom é bug que o teste pegou primeiro.',
  'Eu sou feito de quadradinhos e JavaScript.',
  'Commit pequeno, vida longa.',
  'O Cheddar é o verdadeiro dono deste desktop.',
  'Clica no sol lá embaixo para mudar a hora do dia.',
];

const STEP_MS = 140;
const STEP_PX = 5;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

export function startByte() {
  const root = document.querySelector('.byte');
  const button = root.querySelector('.byte__corpo');
  const speech = root.querySelector('.byte__fala');
  const canvas = button.appendChild(document.createElement('canvas'));
  let tips = [];
  let position = window.innerWidth * 0.62;
  let target = position;
  let frame = 0;
  let restUntil = Date.now() + 5000;
  let speechTimer;

  const say = (text) => {
    clearTimeout(speechTimer);
    speech.textContent = text;
    restUntil = Date.now() + 6000;
    target = position;
    speechTimer = setTimeout(() => {
      speech.textContent = '';
    }, 4500);
  };

  const settle = () => {
    const limit = window.innerWidth - 60;
    position = Math.min(position, limit);
    root.style.transform = window.livos.isDesk() ? `translateX(${Math.round(position)}px)` : '';
    root.classList.toggle('byte--direita', position > window.innerWidth / 2);
  };

  setInterval(() => {
    if (document.hidden) return;
    frame++;
    const walking = window.livos.isDesk() && !calm.matches && Math.abs(target - position) > STEP_PX;
    if (walking) {
      position += Math.sign(target - position) * STEP_PX;
      settle();
    } else if (Date.now() > restUntil && !calm.matches) {
      target = 280 + Math.random() * (window.innerWidth - 380);
      restUntil = Date.now() + 9000 + Math.random() * 8000;
    }
    drawByte(canvas, { blink: !calm.matches && frame % 26 === 0, step: walking ? 1 + (frame % 2) : 0 });
  }, STEP_MS);

  button.addEventListener('click', () => {
    if (!tips.length) tips = [...TIPS].sort(() => Math.random() - 0.5);
    say(tips.pop());
  });
  window.addEventListener('livos:janela', (event) => say(LINES[event.detail]));
  window.addEventListener('livos:modo', settle);
  window.addEventListener('resize', settle);

  drawByte(canvas);
  settle();
}
