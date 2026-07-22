/* Elektro Schaible V2 — Scroll-Erlebnis: Reveals, Zeilen-Masken, Zähler, Parallax */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Jahr im Footer */
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());

  /* Scroll-Fortschritt (rote Haarlinie) */
  var prog = document.getElementById('progress');
  var nav = document.getElementById('nav');
  function onScrollUi() {
    var st = window.scrollY;
    if (nav) nav.classList.toggle('scrolled', st > 40);
    if (prog && !reduce) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (h > 0 ? (st / h) * 100 : 0) + '%';
    }
  }
  onScrollUi();
  window.addEventListener('scroll', onScrollUi, { passive: true });

  /* Mobile-Menü */
  var burger = document.getElementById('burger');
  var links = document.getElementById('navLinks');
  function closeMenu() {
    if (!links) return;
    links.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Menü öffnen');
  }
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });
    Array.prototype.forEach.call(document.querySelectorAll('.js-close'), function (a) {
      a.addEventListener('click', closeMenu);
    });
  }

  /* Reveals: .reveal, .reveal-img, .line — gestaffelt */
  var revs = document.querySelectorAll('.reveal, .reveal-img, .line');
  function markIn(el) { el.classList.add('is-in'); }
  if (reduce || !('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revs, markIn);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var idx = parseInt(el.getAttribute('data-stagger') || '0', 10);
        if (idx) {
          setTimeout(function () { markIn(el); }, idx * 90);
        } else {
          markIn(el);
        }
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    Array.prototype.forEach.call(revs, function (el) { io.observe(el); });
  }

  /* Zahlen hochzählen: <b class="num" data-to="50" data-dec="0" data-suffix="+"> */
  var nums = document.querySelectorAll('.num');
  function animateNum(el) {
    var to = parseFloat(el.getAttribute('data-to') || '0');
    var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduce) {
      el.textContent = (dec ? to.toFixed(dec).replace('.', ',') : String(Math.round(to))) + suffix;
      return;
    }
    var t0 = null, dur = 1600;
    function frame(t) {
      if (!t0) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 3); /* ease-out cubic */
      var v = to * e;
      el.textContent = (dec ? v.toFixed(dec).replace('.', ',') : String(Math.round(v))) + suffix;
      if (p < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  if (nums.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nums, animateNum);
    } else {
      var nio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { animateNum(e.target); nio.unobserve(e.target); }
        });
      }, { threshold: 0.4 });
      Array.prototype.forEach.call(nums, function (el) { nio.observe(el); });
    }
  }

  /* Leichter Parallax auf Fotoebenen */
  var layers = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  if (!reduce && layers.length) {
    var ticking = false;
    function apply() {
      var vh = window.innerHeight;
      layers.forEach(function (el) {
        var host = el.classList.contains('hero-bg') ? el : el.parentElement;
        var r = host.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        var speed = parseFloat(el.getAttribute('data-parallax')) || 0.1;
        var offset = (r.top + r.height / 2 - vh / 2) * -speed;
        var target = el.tagName === 'IMG' ? el : el.querySelector('img');
        if (target) target.style.translate = '0 ' + offset.toFixed(1) + 'px';
      });
      ticking = false;
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(apply); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', apply);
    apply();
  }

  /* Bild-Slots: Bild laden, wenn Datei existiert — sonst gestylter Platzhalter */
  Array.prototype.forEach.call(document.querySelectorAll('img[data-slot]'), function (img) {
    img.addEventListener('error', function () {
      var wrap = img.parentElement;
      if (wrap) { wrap.classList.add('slot-empty'); img.style.visibility = 'hidden'; }
    });
    /* src ist bereits gesetzt — bei vorhandener Datei lädt sie einfach */
  });

  /* Kontaktformular — Demo-Handling (kein Backend im Entwurf) */
  var form = document.getElementById('contactForm');
  var note = document.getElementById('formNote');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = (document.getElementById('vorname') || {}).value || '';
      note.textContent = 'Danke' + (name ? ', ' + name : '') + '! Diese Vorschau versendet noch nicht – zum Livegang binden wir das Formular an Ihr Postfach an.';
      note.style.color = 'var(--red)';
    });
  }
})();
