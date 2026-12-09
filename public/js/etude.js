/* Talehmen Créa — études de cas : anatomie interactive des logos */
(function () {
  'use strict';
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  Array.prototype.forEach.call(document.querySelectorAll('[data-anat]'), function (box) {
    var parts = Array.prototype.slice.call(box.querySelectorAll('[data-part]'));
    var user = false, tmr = null;
    var set = function (k) {
      if (k) box.setAttribute('data-on', k); else box.removeAttribute('data-on');
      parts.forEach(function (b) {
        var on = b.getAttribute('data-part') === k;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      // Repères numérotés posés sur une image, et éléments d'un logo vectoriel
      Array.prototype.forEach.call(box.querySelectorAll('.cs-mk'), function (m) {
        m.classList.toggle('on', !!k && m.getAttribute('data-m') === k);
      });
      Array.prototype.forEach.call(box.querySelectorAll('.cs-svg [data-p]'), function (el) {
        el.classList.toggle('off', !!k && el.getAttribute('data-p') !== k);
      });
    };
    var take = function () { user = true; clearTimeout(tmr); };
    parts.forEach(function (b) {
      b.addEventListener('mouseenter', function () { take(); set(b.getAttribute('data-part')); });
      b.addEventListener('focus', function () { take(); set(b.getAttribute('data-part')); });
      b.addEventListener('click', function () {
        take();
        var k = b.getAttribute('data-part');
        set(box.getAttribute('data-on') === k ? null : k);
      });
    });
    box.addEventListener('mouseleave', function () { if (user) set(null); });
    // À l'arrivée sur la section, un tour guidé des éléments, une seule fois
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        if (!es[es.length - 1].isIntersecting) return;
        io.disconnect();
        var i = 0;
        var step = function () {
          if (user) return;
          if (i < parts.length) { set(parts[i].getAttribute('data-part')); i++; tmr = setTimeout(step, 2000); }
          else set(null);
        };
        tmr = setTimeout(step, 700);
      }, { threshold: 0.45 });
      io.observe(box);
    }
  });
})();
