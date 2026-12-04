(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Destellos, como en el fondo de la app ---------- */
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  $$('.hero, .z-indigo, .z-blue, .z-deep').forEach((zone) => {
    const layer = document.createElement('div');
    layer.className = 'fx sparks';
    layer.setAttribute('aria-hidden', 'true');
    const n = zone.classList.contains('hero') ? 32 : Math.min(24, Math.round(zone.offsetHeight / 110));
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      const star = rnd() < 0.45;
      s.className = star ? 'spark' : 'spark dot';
      const t = Math.round((3 + rnd() * 3) * 10) / 10;
      const size = star ? 14 + rnd() * 22 : 5 + rnd() * 7;
      s.style.cssText = `--x:${(rnd() * 100).toFixed(1)}%;--y:${(rnd() * 100).toFixed(1)}%;--s:${size.toFixed(1)}px;` +
        // el ascenso dura tres parpadeos, así reinicia cuando el destello está apagado
        `--t:${t.toFixed(1)}s;--r:${(t * 3).toFixed(1)}s;--d:${(-rnd() * 10).toFixed(1)}s;` +
        `--dx:${(rnd() * 40 - 20).toFixed(0)}px;--o:${(0.6 + rnd() * 0.4).toFixed(2)}`;
      layer.appendChild(s);
    }
    zone.prepend(layer);
  });

  /* ---------- Cielo según la hora, aurora y luciérnagas, como en la app ---------- */
  const h = new Date().getHours();
  document.documentElement.dataset.part = h < 5 ? 'madrugada' : h < 12 ? 'mañana' : h < 19 ? 'tarde' : 'noche';
  seed = 11;
  $$('.hero, .z-indigo, .z-blue, .z-deep').forEach((zone) => {
    const hero = zone.classList.contains('hero');
    if (!hero) {
      const sky = document.createElement('div');
      sky.className = 'fx aurora';
      sky.setAttribute('aria-hidden', 'true');
      sky.innerHTML = '<i class="aurora-a"></i><i class="aurora-b"></i><i class="aurora-c"></i>';
      zone.prepend(sky);
    }
    const layer = document.createElement('div');
    layer.className = 'fx fireflies';
    layer.setAttribute('aria-hidden', 'true');
    const n = hero ? 12 : Math.min(10, Math.round(zone.offsetHeight / 160));
    for (let i = 0; i < n; i++) {
      const f = document.createElement('span');
      f.className = 'firefly';
      // en la portada suben desde abajo; en los capítulos largos nacen a distintas alturas
      f.style.cssText = `--x:${(3 + rnd() * 94).toFixed(1)}%;--y:${hero ? 100 : (25 + rnd() * 80).toFixed(1)}%;` +
        `--size:${(4 + rnd() * 6).toFixed(1)}px;--rise:${(22 + rnd() * 16).toFixed(1)}s;--sway:${(5 + rnd() * 4).toFixed(1)}s;` +
        `--d:${(-rnd() * 38).toFixed(1)}s;--glow:${(0.45 + rnd() * 0.4).toFixed(2)}`;
      f.appendChild(document.createElement('i'));
      layer.appendChild(f);
    }
    zone.prepend(layer);
  });

  /* El ambiente solo se anima en la zona que está en pantalla: fuera de ella se apaga y no gasta. */
  if ('IntersectionObserver' in window) {
    const awake = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('fx-idle', !e.isIntersecting)), { rootMargin: '200px 0px' });
    $$('.hero, .z-indigo, .z-blue, .z-deep').forEach((z) => awake.observe(z));
  }

  /* ---------- Transiciones al bajar ---------- */
  // Solo con JS y sin «reducir movimiento»: sin ellas, todo se ve desde el principio.
  if (!reduce && 'IntersectionObserver' in window) {
    const groups = '.chips, .board, .prompts, .gallery, .screens, .evidence, .crit, .todo, .refs, .spec';
    const seen = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      seen.unobserve(e.target);
    }), { rootMargin: '0px 0px -10% 0px' });
    const watch = (el, cls) => {
      // lo que ya está en pantalla al cargar (por ejemplo, al abrir un enlace con #) no se anima
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight * 0.9 && r.bottom > 0) return;
      el.classList.add(cls);
      seen.observe(el);
    };
    $$('.chapter .body > *').forEach((el) => {
      if (el.matches(groups)) return;
      watch(el, 'rv');
    });
    $$(groups.split(', ').map((g) => '.chapter ' + g).join(', ')).forEach((g) => {
      [...g.children].forEach((c, i) => c.style.setProperty('--i', i));
      watch(g, 'rv-group');
    });
    $$('.chapter .device').forEach((d) => watch(d, 'rv-shine'));
    $$('.chapter.z-indigo, .chapter.z-blue, .chapter.z-deep').forEach((c) => watch(c, 'rv-sky'));
  }

  /* ---------- Directorio y «Estás aquí» ---------- */
  const chapters = $$('.chapter');
  const links = $$('.dir-list a');
  const hereLabel = $('[data-here]');
  const hereBtn = $('.here-btn');
  const list = $('#dir-list');
  const guide = $('.guide');
  const route = $('.route');
  let current = null;

  hereBtn.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    hereBtn.setAttribute('aria-expanded', open);
  });
  list.addEventListener('click', (e) => {
    if (e.target.closest('a')) { list.classList.remove('is-open'); hereBtn.setAttribute('aria-expanded', 'false'); }
  });

  // las medidas se leen una vez (y al cambiar el tamaño), no en cada cuadro del scroll
  let plateY = 96, starts = [], gTop = 0, gH = 1;
  function measure() {
    plateY = parseFloat(getComputedStyle($('.plate')).top) || 96;
    starts = chapters.map((c) => c.offsetTop + route.offsetTop);
    gTop = route.offsetTop + guide.offsetTop;
    gH = guide.offsetHeight || 1;
  }

  function layoutGuide() {
    const first = $('.plate', chapters[0]);
    const off = chapters[0].offsetTop + first.offsetTop + first.offsetHeight / 2;
    guide.style.setProperty('--guide-top', off + 'px');
    measure();
  }
  // si algo cambia de alto (un prompt que se abre, una imagen, la fuente), se vuelve a medir
  if ('ResizeObserver' in window) new ResizeObserver(() => { layoutGuide(); onScroll(); }).observe(document.body);

  function onScroll() {
    const marker = scrollY + plateY + 27;
    // capítulo actual: el último cuyo inicio ya pasó la placa
    let active = null;
    chapters.forEach((c, i) => { if (starts[i] <= marker + 40) active = c; });
    if (active !== current) {
      current = active;
      chapters.forEach((c) => c.classList.toggle('is-here', c === active));
      links.forEach((a) => a.toggleAttribute('aria-current', !!active && a.getAttribute('href') === '#' + active.id));
      links.forEach((a) => a.hasAttribute('aria-current') && a.setAttribute('aria-current', 'location'));
      hereLabel.textContent = active ? active.dataset.name : 'Inicio';
    }
    const p = Math.min(1, Math.max(0, (marker - gTop) / gH));
    guide.style.setProperty('--p', p.toFixed(4));
  }

  let ticking = false;
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }
  }, { passive: true });
  addEventListener('resize', () => { layoutGuide(); onScroll(); });
  addEventListener('load', () => { layoutGuide(); onScroll(); });
  layoutGuide(); onScroll();

  /* ---------- Pestañas y pasos ---------- */
  $$('[data-tabs]').forEach((box) => {
    const tabs = $$('[role="tab"]', box);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    const track = $('[role="tablist"]', box);
    const prev = $('[data-prev]', box);
    const next = $('[data-next]', box);
    track.style.setProperty('--n', tabs.length);

    function select(i, focus, user = true) {
      // la dirección (adelante o atrás) decide desde qué lado entra el panel nuevo
      const was = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      if (user && was !== -1 && was !== i) box.dataset.dir = i > was ? 'fwd' : 'back';
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        t.classList.toggle('is-done', j < i);
        panels[j].hidden = !on;
      });
      track.style.setProperty('--cur', i);
      if (prev) prev.disabled = i === 0;
      if (next) next.disabled = i === tabs.length - 1;
      if (focus) tabs[i].focus({ preventScroll: true });
      // en carriles con scroll horizontal, centrar la parada sin mover la página
      if (user && track.scrollWidth > track.clientWidth) {
        track.scrollTo({ left: tabs[i].offsetLeft - (track.clientWidth - tabs[i].offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
      }
    }
    const idx = () => tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (k) { e.preventDefault(); select((i + k + tabs.length) % tabs.length, true); }
        if (e.key === 'Home') { e.preventDefault(); select(0, true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs.length - 1, true); }
      });
    });
    prev && prev.addEventListener('click', () => select(Math.max(0, idx() - 1)));
    next && next.addEventListener('click', () => select(Math.min(tabs.length - 1, idx() + 1)));
    select(Math.max(0, idx()), false, false);
  });

  /* ---------- Recorrido como presentación ---------- */
  const tl = $('#recorrido');
  if (tl) {
    const tlTabs = $$('[role="tab"]', tl);
    // las imágenes de las etapas ocultas se cargan antes de llegar, para que no parpadeen
    new IntersectionObserver((es, ob) => {
      if (es.some((e) => e.isIntersecting)) { $$('img[loading="lazy"]', tl).forEach((i) => (i.loading = 'eager')); ob.disconnect(); }
    }, { rootMargin: '800px 0px' }).observe(tl);
    // las miniaturas de la etapa 4 llevan a la alternativa
    $$('[data-go]', tl).forEach((b) => b.addEventListener('click', () => tlTabs[+b.dataset.go].click()));
    // con el recorrido en pantalla, las flechas del teclado (o un control de presentación) avanzan
    document.addEventListener('keydown', (e) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.target.closest('[role="tablist"], input, textarea, select, dialog')) return;
      const r = tl.getBoundingClientRect();
      if (r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
      const btn = e.key === 'ArrowRight' ? $('[data-next]', tl) : e.key === 'ArrowLeft' ? $('[data-prev]', tl) : null;
      if (btn && !btn.disabled) { e.preventDefault(); btn.click(); }
    });
    // #alternativas abre el recorrido en la etapa de las alternativas
    const fromHash = () => {
      if (location.hash !== '#alternativas') return;
      tlTabs[3].click();
      tl.scrollIntoView({ behavior: 'instant' });
    };
    addEventListener('hashchange', fromHash);
    fromHash();
  }

  /* ---------- Pines de la portada ---------- */
  const pins = $$('.pin');
  const items = $$('.legend li');
  let auto = null;
  function light(n) {
    pins.forEach((p) => p.classList.toggle('is-on', p.dataset.pin === n));
    items.forEach((l) => l.classList.toggle('is-on', l.dataset.pin === n));
  }
  function stopAuto() { clearInterval(auto); auto = null; }
  [...pins, ...items].forEach((el) => {
    el.addEventListener('mouseenter', () => { stopAuto(); light(el.dataset.pin); });
    el.addEventListener('focus', () => { stopAuto(); light(el.dataset.pin); });
    el.addEventListener('click', () => { stopAuto(); light(el.dataset.pin); });
  });
  if (!reduce) {
    let n = 0;
    light('1');
    auto = setInterval(() => { n = (n + 1) % pins.length; light(String(n + 1)); }, 2600);
  }

  /* ---------- Vista explotada ---------- */
  const fig = $('.explode-fig');
  const parts = $$('.parts li');
  function part(name) {
    if (name) fig.dataset.active = name; else delete fig.dataset.active;
    parts.forEach((p) => p.classList.toggle('is-on', p.dataset.part === name));
  }
  parts.forEach((p) => {
    p.addEventListener('mouseenter', () => part(p.dataset.part));
    p.addEventListener('focus', () => part(p.dataset.part));
    p.addEventListener('click', () => part(p.dataset.part));
  });
  $('.parts').addEventListener('mouseleave', () => { if (!$('.parts li:focus')) part(null); });
  $$('.part', fig).forEach((g) => g.addEventListener('mouseenter', () => part(g.dataset.part)));
  fig.addEventListener('mouseleave', () => part(null));

  /* ---------- Visor de fotos ---------- */
  const box = $('.lightbox');
  const bImg = $('img', box);
  const bCap = $('figcaption', box);
  let group = [], at = 0;
  function show(i) {
    at = (i + group.length) % group.length;
    const z = group[at];
    bImg.src = z.dataset.zoom;
    bImg.alt = $('img', z).alt;
    bCap.textContent = z.dataset.cap;
    $('.lb-prev', box).hidden = $('.lb-next', box).hidden = group.length < 2;
  }
  $$('.zoom').forEach((z) => z.addEventListener('click', () => {
    group = $$('.zoom', z.closest('.gallery, .screens, .alts, .timeline'));
    show(group.indexOf(z));
    box.showModal();
  }));
  $('.lb-prev', box).addEventListener('click', () => show(at - 1));
  $('.lb-next', box).addEventListener('click', () => show(at + 1));
  $('.lb-close', box).addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
})();
