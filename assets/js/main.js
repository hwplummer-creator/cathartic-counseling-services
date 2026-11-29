// Cathartic Counseling Services, PLLC: small interactive touches.
(function () {
  // Mobile menu
  var toggle = document.querySelector('[data-menu-toggle]');
  if (toggle) {
    var setOpen = function (open) {
      document.querySelectorAll('[data-when-open]').forEach(function (el) { el.hidden = !open; });
      document.querySelectorAll('[data-when-closed]').forEach(function (el) { el.hidden = open; });
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () { setOpen(toggle.getAttribute('aria-expanded') !== 'true'); });
    document.querySelectorAll('[data-close-menu]').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // Breathing butterfly: pause / resume
  var breathe = document.querySelector('[data-breathe-toggle]');
  if (breathe) {
    breathe.addEventListener('click', function () {
      var paused = document.body.classList.toggle('paused');
      breathe.textContent = paused ? 'Breathe with me' : 'Pause the breathing';
    });
  }

  // "What's weighing on you?" picker
  var dataEl = document.getElementById('feelings-data');
  if (dataEl) {
    var feels = JSON.parse(dataEl.textContent);
    var chips = document.querySelectorAll('[data-feel]');
    var area = document.querySelector('[data-feel-area]');
    var words = document.querySelector('[data-feel-words]');
    var help = document.querySelector('[data-feel-help]');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = feels[+chip.getAttribute('data-feel')];
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        area.textContent = f.area; words.textContent = f.words; help.textContent = f.help;
      });
    });
  }
})();

// Background videos: lazy-load below-the-fold clips, respect "reduce motion",
// and pause anything scrolled off-screen to save battery and data.
(function () {
  var vids = document.querySelectorAll('video.bgvid');
  if (!vids.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function load(v) {
    if (v.dataset.loaded) return;
    if (v.dataset.poster) v.poster = v.dataset.poster;
    if (!reduce) {
      v.querySelectorAll('source[data-src]').forEach(function (s) { s.src = s.dataset.src; });
      v.load();
    }
    v.dataset.loaded = '1';
  }
  function play(v) { if (reduce) return; var p = v.play(); if (p && p.catch) p.catch(function () {}); }

  vids.forEach(function (v) {
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
    if (!hasIO) { load(v); play(v); return; }
    // start fetching a little before the clip scrolls into view
    new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (e) { if (e.isIntersecting) { load(v); obs.disconnect(); } });
    }, { rootMargin: '400px 0px' }).observe(v);
    // play only while visible
    new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { load(v); play(v); } else v.pause(); });
    }).observe(v);
  });
})();
