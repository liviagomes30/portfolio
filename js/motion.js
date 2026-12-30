const COUNT_STEPS = 12;
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

const frameOf = ({ left, top, width, height }) => ({
  left: `${left}px`,
  top: `${top}px`,
  width: `${width}px`,
  height: `${height}px`,
});

export function zoomOutline(from, to, duration) {
  if (calm.matches || !from?.width || !to?.width) return;
  const outline = document.createElement('div');
  outline.className = 'contorno';
  outline.setAttribute('aria-hidden', 'true');
  document.body.append(outline);
  outline.animate([frameOf(from), frameOf(to)], { duration, easing: 'steps(8)', fill: 'both' }).onfinish = () => outline.remove();
}

function countUp() {
  if (calm.matches) return;
  document.querySelectorAll('.numeros dd').forEach((number) => {
    number.dataset.final ??= number.textContent;
    const [, prefix, value, suffix] = number.dataset.final.match(/^(\D*)(\d+)(\D*)$/);
    let step = 0;
    clearInterval(number.timer);
    number.timer = setInterval(() => {
      step++;
      number.textContent = `${prefix}${Math.round((value * step) / COUNT_STEPS)}${suffix}`;
      if (step === COUNT_STEPS) clearInterval(number.timer);
    }, 60);
  });
}

function revealOnScroll() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach(({ target }) => {
          observer.unobserve(target);
          target.classList.replace('espera', 'chega');
          if (target.id === 'experiencia') countUp();
        }),
    { rootMargin: '0px 0px -10% 0px' },
  );

  const reset = () => {
    observer.disconnect();
    document.querySelectorAll('.win').forEach((win) => {
      win.classList.remove('espera', 'chega');
      if (window.livos.isDesk() || calm.matches || win.getBoundingClientRect().top < window.innerHeight) return;
      win.classList.add('espera');
      observer.observe(win);
    });
  };

  window.addEventListener('livos:modo', reset);
  reset();
}

export function startMotion() {
  window.addEventListener('livos:janela', (event) => event.detail === 'experiencia' && countUp());
  revealOnScroll();
}
