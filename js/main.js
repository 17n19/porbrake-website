(function () {
  // mobile menu
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); });
  });

  // hero carousel: auto-advance, loops back to slide 1
  var root = document.querySelector('.carousel');
  if (root) {
    var slides = root.querySelectorAll('.slide'), thumbs = root.querySelectorAll('.thumb'),
        dots = root.querySelectorAll('.dots i'), counter = root.querySelector('.counter b'),
        pauseBtn = root.querySelector('.pause'), n = slides.length, i = 0, timer = null,
        paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var go = function (k) {
      i = (k + n) % n;
      slides.forEach(function (s, j) { s.classList.toggle('is-active', j === i); });
      thumbs.forEach(function (t, j) { t.classList.toggle('is-active', j === i); });
      dots.forEach(function (d, j) { d.classList.toggle('on', j === i); });
      counter.textContent = String(i + 1).padStart(2, '0');
    };
    var stop = function () { if (timer) clearInterval(timer); timer = null; };
    var start = function () { stop(); if (!paused) timer = setInterval(function () { go(i + 1); }, 5000); };

    root.querySelector('.prev').addEventListener('click', function () { go(i - 1); start(); });
    root.querySelector('.next').addEventListener('click', function () { go(i + 1); start(); });
    thumbs.forEach(function (t) { t.addEventListener('click', function () { go(+t.dataset.i); start(); }); });
    pauseBtn.addEventListener('click', function () {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', paused);
      pauseBtn.textContent = paused ? '▶' : '❚❚';
      pauseBtn.setAttribute('aria-label', paused ? 'เล่นต่อ' : 'หยุดเลื่อนอัตโนมัติ');
      paused ? stop() : start();
    });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    go(0); start();
  }

  // GA4 click tracking — sends events once the gtag snippet in <head> is enabled (see TODO(GA4))
  document.querySelectorAll('a[href^="tel:"], a[href*="line.me"], a[href*="facebook.com"], a[href*="google.com/maps"]').forEach(function (a) {
    a.addEventListener('click', function () {
      var h = a.href, type = h.indexOf('tel:') === 0 ? 'call' : h.indexOf('line.me') > -1 ? 'line' : h.indexOf('facebook') > -1 ? 'facebook' : 'map';
      if (typeof window.gtag === 'function') window.gtag('event', 'contact_click', { method: type });
    });
  });
})();
