import { drawIcon } from './sprites.js';

const WHATSAPP = '5518998122546';
const INKS = ['#17162b', '#fffefa', '#d92f35', '#ff7a66', '#ffa845', '#ffd84d', '#4fae48', '#74e0b4', '#2438c9', '#c6b0fa'];
const INK_NAMES = ['Preto', 'Branco', 'Vermelho', 'Coral', 'Laranja', 'Amarelo', 'Verde', 'Menta', 'Azul', 'Lilás'];

function startPaint() {
  const paint = document.querySelector('.paint');
  const canvas = paint.querySelector('.paint__canvas canvas');
  const colors = paint.querySelector('.paint__colors');
  const tools = [...paint.querySelectorAll('[data-tool]')];
  const ctx = canvas.getContext('2d');
  let tool = null;
  let color = INKS[2];
  let last = null;

  const selectTool = (name) => {
    tool = name;
    paint.classList.toggle('is-drawing', Boolean(name));
    tools.filter((b) => b.dataset.tool !== 'limpar').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === name));
  };

  tools.forEach((button) =>
    button.addEventListener('click', () => {
      if (button.dataset.tool === 'limpar') ctx.clearRect(0, 0, canvas.width, canvas.height);
      else selectTool(tool === button.dataset.tool ? null : button.dataset.tool);
    }),
  );

  INKS.forEach((value, i) => {
    const swatch = document.createElement('button');
    swatch.type = 'button';
    swatch.style.setProperty('--cor-tinta', value);
    swatch.setAttribute('aria-label', INK_NAMES[i]);
    swatch.setAttribute('aria-pressed', value === color);
    swatch.addEventListener('click', () => {
      color = value;
      [...colors.children].forEach((other) => other.setAttribute('aria-pressed', other === swatch));
      if (!tool || tool === 'borracha') selectTool('lapis');
    });
    colors.append(swatch);
  });

  const point = (event) => {
    const box = canvas.getBoundingClientRect();
    return [((event.clientX - box.left) / box.width) * canvas.width, ((event.clientY - box.top) / box.height) * canvas.height];
  };

  const stamp = (x, y) => {
    ctx.fillStyle = color;
    if (tool === 'borracha') ctx.clearRect(Math.round(x) - 7, Math.round(y) - 7, 14, 14);
    if (tool === 'lapis') ctx.fillRect(Math.round(x) - 2, Math.round(y) - 2, 4, 4);
    if (tool === 'spray') {
      for (let i = 0; i < 5; i++) {
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 11;
        ctx.fillRect(Math.round(x + Math.cos(angle) * radius), Math.round(y + Math.sin(angle) * radius), 2, 2);
      }
    }
  };

  const stroke = (event) => {
    const [x, y] = point(event);
    const [fromX, fromY] = last ?? [x, y];
    const steps = Math.max(1, Math.ceil(Math.hypot(x - fromX, y - fromY) / 2));
    for (let i = 1; i <= steps; i++) stamp(fromX + ((x - fromX) * i) / steps, fromY + ((y - fromY) * i) / steps);
    last = [x, y];
  };

  canvas.addEventListener('pointerdown', (event) => {
    if (!tool) return;
    canvas.setPointerCapture(event.pointerId);
    last = null;
    stroke(event);
  });
  canvas.addEventListener('pointermove', (event) => {
    if (tool && canvas.hasPointerCapture(event.pointerId)) stroke(event);
  });

  const matchToolToMode = () => selectTool(window.livos.isDesk() ? 'lapis' : null);
  window.addEventListener('livos:modo', matchToolToMode);
  matchToolToMode();
}

function startFolders() {
  const list = document.querySelector('.fichario__abas');
  const tabs = [...list.children];
  const panels = tabs.map((tab) => document.getElementById(tab.hash.slice(1)));

  const select = (id) => {
    const index = panels.findIndex((panel) => panel.id === id);
    if (index < 0) return;
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].classList.toggle('is-open', i === index);
    });
    list.closest('.win__body').scrollTop = 0;
  };

  const applyRoles = () => {
    const desk = window.livos.isDesk();
    const set = (element, name, value) => (desk ? element.setAttribute(name, value) : element.removeAttribute(name));
    set(list, 'role', 'tablist');
    tabs.forEach((tab, i) => {
      tab.id = `aba-${panels[i].id}`;
      set(tab, 'role', 'tab');
      set(tab, 'aria-controls', panels[i].id);
      set(panels[i], 'role', 'tabpanel');
      set(panels[i], 'aria-labelledby', tab.id);
      if (!desk) {
        tab.removeAttribute('aria-selected');
        tab.removeAttribute('tabindex');
      }
    });
    if (desk) select(panels.find((panel) => panel.classList.contains('is-open'))?.id ?? panels[0].id);
  };

  list.addEventListener('keydown', (event) => {
    const current = tabs.indexOf(document.activeElement);
    const next = {
      ArrowRight: (current + 1) % tabs.length,
      ArrowLeft: (current - 1 + tabs.length) % tabs.length,
      Home: 0,
      End: tabs.length - 1,
    }[event.key];
    if (next === undefined || !window.livos.isDesk()) return;
    event.preventDefault();
    select(panels[next].id);
    tabs[next].focus();
  });

  window.addEventListener('livos:pasta', (event) => select(event.detail));
  window.addEventListener('livos:modo', applyRoles);
  applyRoles();
}

function startTabs() {
  const total = document.querySelector('[data-abas-total]');
  const notice = document.querySelector('[data-abas-aviso]');
  const items = [...document.querySelectorAll('.grupo li')];
  const count = () => {
    total.textContent = items.filter((item) => !item.classList.contains('is-fechada')).length;
  };

  items.forEach((item) => {
    const name = item.textContent;
    const button = document.createElement('button');
    button.type = 'button';
    button.tabIndex = -1;
    button.setAttribute('aria-label', `Fechar aba ${name}`);
    button.addEventListener('click', () => {
      item.classList.add('is-fechada');
      notice.textContent = `Fechando ${name}...`;
      count();
      setTimeout(() => {
        item.classList.remove('is-fechada');
        notice.textContent = `Reabri ${name}. Ainda estou usando.`;
        count();
      }, 1400);
    });
    item.append(button);
  });
}

function startSetup() {
  const root = document.getElementById('processo');
  const steps = [...root.querySelectorAll('.setup__passo')];
  const [back, next, finish] = ['voltar', 'avancar', 'concluir'].map((name) => root.querySelector(`[data-setup="${name}"]`));
  let current = 0;

  const show = (index) => {
    current = Math.max(0, Math.min(index, steps.length - 1));
    const isLast = current === steps.length - 1;
    steps.forEach((step, i) => step.classList.toggle('is-atual', i === current));
    root.querySelector('.barra').style.setProperty('--progresso', `${((current + 1) / steps.length) * 100}%`);
    back.hidden = current === 0;
    next.hidden = isLast;
    finish.hidden = window.livos.isDesk() && !isLast;
  };

  back.addEventListener('click', () => {
    show(current - 1);
    (back.hidden ? next : back).focus();
  });
  next.addEventListener('click', () => {
    show(current + 1);
    (next.hidden ? finish : next).focus();
  });
  window.addEventListener('livos:modo', () => show(current));
  show(0);
}

function startMessage() {
  const form = document.querySelector('.msg');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { assunto, texto } = Object.fromEntries(new FormData(form));
    const message = [assunto, texto].filter(Boolean).join('\n\n');
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
  });
}

export function startApps() {
  document.querySelectorAll('.px[data-sprite]').forEach((holder) => drawIcon(holder));
  startPaint();
  startFolders();
  startTabs();
  startSetup();
  startMessage();
}
