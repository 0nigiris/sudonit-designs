// Сцены: у [data-scene] высота больше экрана, внутри sticky-кадр. --p от 0 до 1 с мягкой пружиной.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js', still ? 'still' : 'live');
  const scenes = [...document.querySelectorAll('[data-scene]')].map(el => ({ el, p: 0, t: 0 }));
  const measure = () => {
    const vh = innerHeight;
    for (const s of scenes) {
      const r = s.el.getBoundingClientRect(), len = r.height - vh;
      s.t = len > 0 ? Math.min(1, Math.max(0, -r.top / len)) : (r.top < vh * .5 ? 1 : 0);
    }
  };
  const loop = () => {
    measure();
    for (const s of scenes) {
      s.p += (s.t - s.p) * (still ? 1 : .12);
      if (Math.abs(s.t - s.p) < .0005) s.p = s.t;
      s.el.style.setProperty('--p', s.p.toFixed(4));
      s.el.dispatchEvent(new CustomEvent('p', { detail: s.p }));
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('[data-in]').forEach(el => io.observe(el));
  // Шаг внутри сцены: какой из n кусков сейчас активен
  window.step = (p, n) => Math.min(n - 1, Math.floor(p * n * 0.9999));
})();
