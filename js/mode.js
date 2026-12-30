(function () {
  const root = document.documentElement;
  const wide = window.matchMedia('(min-width: 900px) and (min-height: 540px)');

  const read = (store, key) => {
    try {
      return store.getItem(key);
    } catch {
      return null;
    }
  };

  const write = (store, key, value) => {
    try {
      store.setItem(key, value);
    } catch {
      return;
    }
  };

  const prefersReading = () => read(localStorage, 'livos-modo') === 'leitura';

  const apply = () => {
    const desk = wide.matches && !prefersReading();
    const changed = root.classList.contains('desk') !== desk;
    root.classList.toggle('desk', desk);
    if (changed) window.dispatchEvent(new CustomEvent('livos:modo'));
  };

  root.classList.add('js');
  apply();
  wide.addEventListener('change', apply);

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const firstVisit = !read(sessionStorage, 'livos-boot');
  if (firstVisit && !calm && !location.hash && root.classList.contains('desk')) {
    root.classList.add('booting');
    setTimeout(() => root.classList.remove('booting'), 1100);
    root.classList.add('entrada');
    setTimeout(() => root.classList.remove('entrada'), 2700);
  }
  write(sessionStorage, 'livos-boot', '1');

  window.livos = {
    isDesk: () => root.classList.contains('desk'),
    prefersReading,
    canUseDesk: () => wide.matches,
    toggleReading() {
      write(localStorage, 'livos-modo', prefersReading() ? 'desktop' : 'leitura');
      apply();
    },
  };
})();
