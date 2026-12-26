// La jugada: el balón avanza según el paso que se está leyendo.
{
  const seccion = document.querySelector('.jugada');
  const pasos = [...seccion.querySelectorAll('.paso')];
  const balon = seccion.querySelector('.balon');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Recorrido del balón para llegar a cada paso (null: se queda donde está)
  const rutas = ['#bote', '#pase1', '#bote2', '#pase2', null, '#tiro'];
  const sitio = [[272, 305], [420, 237], [236, 222], [98, 200], [98, 200], [250, 52]];
  let actual = -1, cuadro = 0;
  seccion.classList.add('con-js');

  const poner = (x, y) => balon.setAttribute('transform', `translate(${x} ${y})`);

  function ir(n) {
    const antes = actual;
    actual = n;
    seccion.querySelectorAll('[data-desde]').forEach(e =>
      e.classList.toggle('visto', n >= Number(e.dataset.desde)));
    cancelAnimationFrame(cuadro);
    const ruta = n === antes + 1 && rutas[n] && seccion.querySelector(rutas[n]);
    if (!ruta || quieto) return poner(...sitio[n]);
    const largo = ruta.getTotalLength(), inicio = performance.now(), dura = 950;
    const mover = t => {
      const k = Math.min(1, (t - inicio) / dura), s = k * k * (3 - 2 * k);
      const p = ruta.getPointAtLength(largo * s);
      const fin = sitio[n], q = Math.max(0, (k - .85) / .15);
      poner(p.x + (fin[0] - p.x) * q, p.y + (fin[1] - p.y) * q);
      if (k < 1) cuadro = requestAnimationFrame(mover);
    };
    cuadro = requestAnimationFrame(mover);
  }

  const vigia = new IntersectionObserver(entradas => {
    for (const e of entradas) if (e.isIntersecting) ir(pasos.indexOf(e.target));
  }, { rootMargin: '-55% 0px -44% 0px' });
  pasos.forEach(p => vigia.observe(p));
  ir(0);
}
// Capítulos del vídeo
{
  const video = document.querySelector('video');
  document.querySelectorAll('.capitulos button').forEach(b => b.addEventListener('click', () => {
    video.currentTime = Number(b.dataset.s);
    video.play().catch(() => {});
    video.scrollIntoView({ block: 'center' });
  }));
}
