(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  const plateTop = () => parseFloat(getComputedStyle($('.plate')).top) || 96;

  function layoutGuide() {
    const first = $('.plate', chapters[0]);
    const off = chapters[0].offsetTop + first.offsetTop + first.offsetHeight / 2;
    guide.style.setProperty('--guide-top', off + 'px');
  }

  function onScroll() {
    const marker = scrollY + plateTop() + 27;
    // capítulo actual: el último cuyo inicio ya pasó la placa
    let active = null;
    for (const c of chapters) if (c.offsetTop + route.offsetTop <= marker + 40) active = c;
    if (active !== current) {
      current = active;
      chapters.forEach((c) => c.classList.toggle('is-here', c === active));
      links.forEach((a) => a.toggleAttribute('aria-current', !!active && a.getAttribute('href') === '#' + active.id));
      links.forEach((a) => a.hasAttribute('aria-current') && a.setAttribute('aria-current', 'location'));
      hereLabel.textContent = active ? active.dataset.name : 'Inicio';
    }
    const gTop = route.offsetTop + guide.offsetTop;
    const p = Math.min(1, Math.max(0, (marker - gTop) / guide.offsetHeight));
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
    group = $$('.zoom', z.closest('.gallery, .screens'));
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
