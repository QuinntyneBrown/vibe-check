/* Vibe Check — tiny slide engine.
   Keys: ← → Space PageUp PageDown Home End, F = fullscreen. Swipe on touch. URL hash = slide number. */
(function () {
  'use strict';

  // Logo wall
  var list = document.getElementById('projects');
  if (list && window.PROJECTS) {
    list.innerHTML = window.PROJECTS.map(function (p, i) {
      return (
        '<li style="--i:' + i + ';--c:var(--' + p.color + ')">' +
        '<a href="https://github.com/QuinntyneBrown/' + p.repo + '" target="_blank" rel="noopener">' +
        '<span class="logo__mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        p.icon + '</svg></span>' +
        '<span class="logo__text"><b>' + p.name + '</b><small>' + p.tag + '</small></span></a></li>'
      );
    }).join('');
    var count = document.getElementById('project-count');
    if (count) count.textContent = window.PROJECTS.length;
  }

  // Waveform bars (tip 1)
  var BARS = [30, 60, 45, 90, 70, 40, 85, 55, 100, 65, 35, 75, 50, 95, 60, 30, 80, 45, 70, 40, 90, 55, 35, 65];
  document.querySelectorAll('.wave').forEach(function (w) {
    w.innerHTML = BARS.map(function (h, i) {
      return '<i style="--h:' + h + '%;--t:' + (0.9 + (i % 5) * 0.12) + 's;--dl:' + i * 0.03 + 's"></i>';
    }).join('');
  });

  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  var label = document.getElementById('label');
  var count = document.getElementById('count');
  var progress = document.getElementById('progress');
  var root = document.documentElement;
  var current = -1;
  var pad = function (n) { return String(n).padStart(2, '0'); };

  function go(n, fromHash) {
    n = Math.max(0, Math.min(slides.length - 1, n));
    if (n === current) return;
    slides.forEach(function (s, i) {
      var on = i === n;
      s.classList.toggle('is-active', on);
      s.classList.toggle('is-before', i < n);
      s.setAttribute('aria-hidden', on ? 'false' : 'true');
      s.inert = !on;
      if (on) s.scrollTop = 0;
    });
    current = n;
    var s = slides[n];
    root.dataset.accent = s.dataset.accent || 'lime';
    label.textContent = s.getAttribute('aria-label');
    count.textContent = pad(n) + ' / ' + pad(slides.length - 1);
    progress.style.width = ((n + 1) / slides.length) * 100 + '%';
    if (!fromHash) history.replaceState(null, '', '#' + (n + 1));
  }

  function fromHash() {
    var n = parseInt(location.hash.slice(1), 10);
    go(isNaN(n) ? 0 : n - 1, true);
  }

  document.getElementById('prev').addEventListener('click', function () { go(current - 1); });
  document.getElementById('next').addEventListener('click', function () { go(current + 1); });
  window.addEventListener('hashchange', fromHash);

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter': e.preventDefault(); go(current + 1); break;
      case 'ArrowLeft': case 'PageUp': case 'Backspace': e.preventDefault(); go(current - 1); break;
      case 'Home': go(0); break;
      case 'End': go(slides.length - 1); break;
      case 'f': case 'F':
        if (document.fullscreenElement) document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
        break;
    }
  });

  // Swipe (horizontal only, so vertical scrolling inside tall slides still works on phones)
  var sx = 0, sy = 0;
  document.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  fromHash();
})();
