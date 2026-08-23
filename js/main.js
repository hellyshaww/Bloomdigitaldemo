/* ============================================================
   MAISON NUANCE — Interactions
   - Effets d'apparition au scroll (IntersectionObserver)
   - En-tête qui se densifie au scroll
   - Menu mobile
   - Lien de navigation actif selon la section visible
   - Barre d'actions sticky mobile (apparaît après le hero)
   ============================================================ */

(function () {
  'use strict';

  /* ---------- 0. Marqueur « JS actif » ----------
     Active les états initiaux d'animation uniquement quand JS peut les révéler. */
  document.documentElement.classList.add('js');

  /* ---------- 1. Apparition douce des éléments au scroll ---------- */
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target); // une seule animation par élément
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealItems.forEach(function (item) { revealObserver.observe(item); });

    /* Filet de sécurité : si l'observateur n'a rien déclenché (onglet en arrière-plan,
       rendu sans scroll, moteur exotique), on affiche le contenu au bout de 3,5 s. */
    window.setTimeout(function () {
      document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (item) {
        var box = item.getBoundingClientRect();
        var inView = box.top < window.innerHeight * 1.35;
        if (inView) item.classList.add('is-visible');
      });
    }, 3500);
  } else {
    // Repli : tout est visible si l'API n'existe pas
    revealItems.forEach(function (item) { item.classList.add('is-visible'); });
  }

  /* ---------- 2. En-tête : état « scrolled » ---------- */
  var header = document.getElementById('site-header');
  var stickyBar = document.getElementById('sticky-bar');
  var hero = document.getElementById('hero-section');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle('is-scrolled', y > 60);
    }

    // La barre d'actions mobile apparaît dès qu'on quitte le hero
    if (stickyBar) {
      var trigger = hero ? hero.offsetHeight * 0.55 : 400;
      stickyBar.classList.toggle('is-visible', y > trigger);
    }
  }

  // Écoute performante du scroll (requestAnimationFrame)
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        onScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* ---------- 3. Menu mobile ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var mainNav = document.getElementById('main-nav');

  function closeMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('is-open');
    header.classList.remove('is-menu-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Ouvrir le menu');
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('is-open');
      header.classList.toggle('is-menu-open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    });

    // Fermeture au clic sur un lien
    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Fermeture à la touche Échap
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- 4. Lien de navigation actif ---------- */
  var sections = ['services-section', 'values-section', 'gallery-section', 'contact-section']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var navLinks = document.querySelectorAll('.nav-link');

  if ('IntersectionObserver' in window && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle(
            'is-active',
            link.getAttribute('href') === '#' + entry.target.id
          );
        });
      });
    }, { threshold: 0.4 });

    sections.forEach(function (section) { sectionObserver.observe(section); });
  }

  /* ---------- 5. Année courante dans le pied de page ---------- */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
