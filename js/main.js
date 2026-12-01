// Portfolio Killian Infante — interactions
(() => {
  const burger = document.querySelector('.burger');
  const list = document.getElementById('nav-list');
  const links = [...document.querySelectorAll('.nav a')];

  // Menu mobile
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    burger.textContent = open ? 'Fermer' : 'Menu';
    list.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Lien actif selon la section visible
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));

  // Réalisations : bandes qui s'ouvrent (onglets accessibles)
  const tabs = [...document.querySelectorAll('.strip__label')];
  const select = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      t.closest('.strip').classList.toggle('is-open', on);
      t.closest('.strip').querySelector('iframe').tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.closest('.strip').addEventListener('click', (e) => { if (e.target === e.currentTarget || e.target.closest('.strip__view')) select(t); });
    t.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
    });
  });

  select(tabs[0]);

  // Aperçus navigables : chaque site est rendu à une largeur réelle (1280 px sur ordinateur,
  // 420 px sur téléphone) puis réduit pour tenir dans le cadre. Seul le projet ouvert est cliquable.
  const fit = (view) => {
    const frame = view.querySelector('iframe');
    const w = view.clientWidth, h = view.clientHeight;
    if (!w || !h) return;
    const virtual = w < 600 ? 420 : 1280;
    const s = w / virtual;
    frame.style.width = virtual + 'px';
    frame.style.height = Math.ceil(h / s) + 'px';
    frame.style.transform = 'scale(' + s + ')';
  };
  const ro = new ResizeObserver((items) => items.forEach(({ target }) => fit(target)));
  document.querySelectorAll('.strip__view').forEach((v) => ro.observe(v));

  document.getElementById('year').textContent = new Date().getFullYear();
})();
