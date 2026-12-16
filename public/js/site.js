/* Talehmen Créa — animations et interactions du site (sans dépendance) */
(function () {
  'use strict';
  var d = document;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasIO = 'IntersectionObserver' in window;
  var mobile = function () { return window.matchMedia('(max-width: 900px)').matches; };

  /* ---------- menu mobile ---------- */
  var hdr = $('.hdr'), burger = $('.burger');
  if (hdr && burger) {
    var setMenu = function (open) {
      hdr.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      d.body.style.overflow = open ? 'hidden' : '';
    };
    burger.addEventListener('click', function () { setMenu(!hdr.classList.contains('open')); });
    $$('.lxnav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hdr.classList.contains('open')) { setMenu(false); burger.focus(); } });
  }

  /* ---------- titres et éléments qui apparaissent au défilement ---------- */
  var rv = $$('[data-rv]');
  if (!reduce && hasIO && rv.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio >= 0.14) { e.target.classList.add('arm', 'in'); io.unobserve(e.target); }
      });
    }, { threshold: [0, 0.15] });
    rv.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.86) el.classList.add('arm');
      io.observe(el);
    });
  }
  window.addEventListener('beforeprint', function () {
    $$('.arm').forEach(function (el) { el.classList.remove('arm'); });
  });

  /* ---------- pastille « devis gratuit » ---------- */
  var pill = $('[data-pill]'), hero = $('[data-hero]');
  if (pill) {
    if (hero && hasIO) {
      new IntersectionObserver(function (entries) {
        var e = entries[entries.length - 1];
        pill.classList.toggle('on', !e.isIntersecting && e.boundingClientRect.top < 0);
      }).observe(hero);
    } else { pill.classList.add('on'); }
  }

  /* ---------- accueil : mot qui change dans le titre ---------- */
  var cws = $$('[data-cw]');
  if (cws.length === 2 && !reduce) {
    var W = ['marques', 'boutiques', 'start-up', 'associations', 'entreprises'], cn = 0;
    var cyc = function () {
      cn++;
      var a = cws[0], b = cws[1];
      var inW = W[cn % W.length], outW = W[(cn + W.length - 1) % W.length];
      var ein = cn % 2 === 0 ? a : b, eout = cn % 2 === 0 ? b : a;
      ein.className = 'cw ci'; ein.textContent = inW;
      eout.className = 'cw co'; eout.textContent = outW;
    };
    setTimeout(function () { cyc(); setInterval(cyc, 2600); }, 3200);
  }

  /* ---------- accueil : notre méthode (la ligne qui éclaire les 4 étapes) ---------- */
  var mth = $('[data-mth]');
  if (mth) {
    var grid = $('[data-mgrid]', mth), steps = $$('.mst', mth);
    var line = $('.mline', mth), head = $('.mhead', mth);
    var stops = [0, 137, 280, 852, 1000], durs = [0, 1100, 1100, 2400, 1300];
    var ms = 0, target = 0, busy = false;
    var allLit = function () { steps.forEach(function (s) { s.classList.add('lit'); }); mth.classList.add('done'); };
    var paint = function () {
      var ease = ms === 3 ? 'linear' : 'cubic-bezier(.45,0,.55,1)';
      line.style.transitionDuration = durs[ms] + 'ms'; line.style.transitionTimingFunction = ease;
      line.style.strokeDashoffset = 1000 - stops[ms];
      head.style.transitionDuration = durs[ms] + 'ms, .4s'; head.style.transitionTimingFunction = ease + ', ease';
      head.style.strokeDashoffset = 12 - stops[ms];
      head.style.opacity = ms > 0 && ms < 4 ? 1 : 0;
      steps.forEach(function (s, i) { s.classList.toggle('lit', i < ms); });
    };
    var advance = function () {
      if (busy || ms >= target) return;
      ms++; busy = true; paint();
      setTimeout(function () { busy = false; if (ms === 4) { head.style.opacity = 0; mth.classList.add('done'); } advance(); }, durs[ms] + 150);
    };
    if (reduce || !hasIO) { allLit(); }
    else if (mobile()) {
      // Sur mobile : chaque étape s'allume quand elle arrive à l'écran
      var io4 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add('lit'); io4.unobserve(e.target);
            if (steps.every(function (s) { return s.classList.contains('lit'); })) mth.classList.add('done');
          }
        });
      }, { threshold: 0.45 });
      steps.forEach(function (s) { io4.observe(s); });
    } else {
      var io3 = new IntersectionObserver(function (entries) {
        var e = entries[entries.length - 1];
        var r = e.isIntersecting ? (e.intersectionRect.bottom - e.boundingClientRect.top) / e.boundingClientRect.height : (e.boundingClientRect.top < 0 ? 1 : 0);
        var T = r >= 0.86 ? 4 : (r >= 0.32 ? 2 : 0);
        if (T > target) { target = T; advance(); }
        if (T === 4) io3.disconnect();
      }, { threshold: Array.from({ length: 21 }, function (_, i) { return i / 20; }) });
      io3.observe(grid);
    }
  }

  /* ---------- accueil : mosaïque « Il suffisait de demander » ----------
     Tous les projets défilent dans un ordre aléatoire. À chaque changement, on choisit un visuel
     réellement visible à l'écran : il passe en couleur au moment où son titre apparaît. */
  var mos = $('[data-mosaic]'), mdata = $('#mosaic-data');
  if (mos && mdata) {
    var M = JSON.parse(mdata.textContent), mt = $$('.pst', mos);
    var shuffle = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    var perm = shuffle(M.map(function (_, i) { return i; }));
    mt.forEach(function (t) { var k = perm[+t.getAttribute('data-c')]; t.setAttribute('data-c', k); $('img', t).src = M[k].img; });
    var capM = $('[data-mcap]', mos), catM = $('[data-mcat]', mos), titM = $('[data-mtitle]', mos), desM = $('[data-mdesc]', mos), lnkM = $('[data-mlink]', mos), numM = $('[data-mnum]', mos);
    var queue = shuffle(M.map(function (_, i) { return i; })), hist = [], hpos = -1, curM = -1, tmr = null, swap = null;
    var escH = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };
    var titleHtml = function (text, hl) {
      var k = 0, w = function (s) { return s.trim() ? s.trim().split(/\s+/) : []; };
      var a = w(text).map(function (x) { return '<span class="tw k' + (k++) + '"><span>' + escH(x) + '</span></span>'; });
      var b = w(hl).map(function (x) { return '<span class="tw h k' + (k++) + '"><span><span class="hl">' + escH(x) + '</span></span></span>'; });
      return a.join(' ') + '<br>' + b.join(' ');
    };
    // part visible d'un visuel (0 à 1) dans la zone de la mosaïque à l'écran, éventuellement après un décalage vertical
    var seen = function (q, r, dy) {
      var top = Math.max(r.top, 0), bot = Math.min(r.bottom, window.innerHeight);
      var h = Math.max(0, Math.min(q.bottom + dy, bot) - Math.max(q.top + dy, top)) / q.height;
      var w = Math.max(0, Math.min(q.right, window.innerWidth) - Math.max(q.left, 0)) / q.width;
      return h * w;
    };
    // niveau 2 : bien visible maintenant et encore visible quand la colonne aura défilé ;
    // niveau 1 : bien visible ; niveau 0 : en partie visible. Dans les niveaux 1 et 2, le visuel est à l'écart du texte.
    var visibleTiles = function (level) {
      var r = mos.getBoundingClientRect();
      if (Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0) < 220) return [];
      var narrow = mobile(), drift = 170;
      return mt.filter(function (t) {
        var q = t.getBoundingClientRect(), dn = t.parentNode.parentNode.classList.contains('dn');
        if (!level) return seen(q, r, 0) >= 0.6;
        if (seen(q, r, 0) < (level === 2 ? 0.85 : 0.7)) return false;
        if (level === 2 && seen(q, r, dn ? drift : -drift) < 0.6) return false;
        if (!narrow && (q.left + q.right) / 2 < r.left + r.width * 0.5) return false;
        if (narrow && (q.top + q.bottom) / 2 > r.top + r.height * (level === 2 ? 0.42 : 0.55)) return false;
        return true;
      });
    };
    var tileFor = function (item) {
      var c = visibleTiles(2).concat(visibleTiles(1), visibleTiles(0)).filter(function (t) { return +t.getAttribute('data-c') === item; });
      return c[0] || null;
    };
    var showM = function (item, tile) {
      curM = item;
      capM.classList.add('out');
      $$('.pst.on', mos).forEach(function (x) { x.classList.remove('on'); });
      clearTimeout(swap);
      swap = setTimeout(function () {
        var m = M[item];
        catM.textContent = m.cat;
        titM.innerHTML = titleHtml(m.text, m.hl);
        titM.classList.toggle('pcap-long', (m.text + m.hl).length > 34);
        desM.textContent = m.desc || ''; desM.hidden = !m.desc;
        lnkM.href = m.href;
        numM.textContent = String((hpos % M.length) + 1).padStart(2, '0');
        [catM, titM].forEach(function (el) { el.classList.remove('late', 'arm', 'in'); void el.offsetWidth; el.classList.add('arm', 'in'); });
        capM.classList.remove('out');
        if (tile) tile.classList.add('on');
        else mt.forEach(function (t) { if (+t.getAttribute('data-c') === item) t.classList.add('on'); });
      }, 360);
    };
    var record = function (item) { hist = hist.slice(0, hpos + 1); hist.push(item); hpos = hist.length - 1; var qi = queue.indexOf(item); if (qi >= 0) queue.splice(qi, 1); if (!queue.length) queue = shuffle(M.map(function (_, i) { return i; }).filter(function (i) { return i !== item; })); };
    var nextM = function () {
      var pool = visibleTiles(2); if (!pool.length) pool = visibleTiles(1); if (!pool.length) pool = visibleTiles(0);
      if (!pool.length) return false;
      var by = {};
      pool.forEach(function (t) { var k = +t.getAttribute('data-c'); if (k !== curM && !by[k]) by[k] = t; });
      var item = -1;
      for (var i = 0; i < queue.length; i++) if (by[queue[i]]) { item = queue[i]; break; }
      if (item < 0) { var keys = Object.keys(by); if (!keys.length) return false; item = +keys[Math.floor(Math.random() * keys.length)]; }
      record(item); showM(item, by[item]);
      return true;
    };
    var startM = function () { clearInterval(tmr); if (!reduce) tmr = setInterval(nextM, 5200); };
    $$('[data-mstep]', mos).forEach(function (b) {
      b.addEventListener('click', function () {
        if (+b.getAttribute('data-mstep') < 0) { if (hpos > 0) { hpos--; showM(hist[hpos], tileFor(hist[hpos])); } }
        else if (hpos < hist.length - 1) { hpos++; showM(hist[hpos], tileFor(hist[hpos])); }
        else nextM();
        startM();
      });
    });
    mt.forEach(function (t) { t.addEventListener('click', function () { var k = +t.getAttribute('data-c'); if (k === curM) return; record(k); showM(k, t); startM(); }); });
    if (hasIO) {
      var ioM = new IntersectionObserver(function (es) {
        if (es[es.length - 1].intersectionRatio >= 0.3 && nextM()) { ioM.disconnect(); startM(); }
      }, { threshold: [0, 0.3, 0.6] });
      ioM.observe(mos);
    } else { nextM(); startM(); }
  }

  /* ---------- réalisations : mosaïque défilante avec légende ---------- */
  $$('[data-car]').forEach(function (car) {
    var n = +car.getAttribute('data-car'), every = +car.getAttribute('data-car-ms') || 5000, cur = 0, timer = null;
    var caps = $$('[data-cap]', car), tiles = $$('[data-c]', car), dots = $$('[data-go]', car), num = $('[data-num]', car);
    var show = function (i) {
      cur = (i + n) % n;
      caps.forEach(function (c) { c.hidden = +c.getAttribute('data-cap') !== cur; });
      tiles.forEach(function (t) { t.classList.toggle('on', +t.getAttribute('data-c') === cur); });
      dots.forEach(function (b) { b.classList.toggle('on', +b.getAttribute('data-go') === cur); });
      if (num) num.textContent = String(cur + 1).padStart(2, '0');
    };
    var start = function () { clearInterval(timer); if (!reduce) timer = setInterval(function () { show(cur + 1); }, every); };
    dots.forEach(function (b) { b.addEventListener('click', function () { show(+b.getAttribute('data-go')); start(); }); });
    $$('[data-step]', car).forEach(function (b) { b.addEventListener('click', function () { show(cur + +b.getAttribute('data-step')); start(); }); });
    start();
  });

  /* ---------- accueil : témoignages ---------- */
  var tq = $$('[data-tq]'), ti = $$('[data-ti]');
  if (tq.length) {
    var tc = 0;
    $$('[data-t]').forEach(function (b) {
      b.addEventListener('click', function () {
        tc = (tc + +b.getAttribute('data-t') + tq.length) % tq.length;
        tq.forEach(function (q, i) { q.hidden = i !== tc; });
        ti.forEach(function (m, i) { m.hidden = i !== tc; });
      });
    });
  }

  /* ---------- offres : faire tourner les packs ---------- */
  var packs = $('[data-packs]');
  if (packs) {
    var cards = $$('[data-pk]', packs), po = 0;
    $$('[data-po]', packs).forEach(function (b) {
      b.addEventListener('click', function () {
        po = (po + +b.getAttribute('data-po') + cards.length) % cards.length;
        cards.forEach(function (c, k) { c.style.order = (k - po + cards.length) % cards.length; });
      });
    });
  }

  /* ---------- visionneuse (page projet) ---------- */
  var lbOpen = function (list, start) {
    var i = start, prevFocus = d.activeElement;
    var box = d.createElement('div');
    box.className = 'lb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Visuel agrandi');
    box.innerHTML = '<img alt=""><p class="lb-cap"></p><button type="button" class="pfz lb-x">Fermer <span aria-hidden="true">×</span></button>' +
      (list.length > 1 ? '<button type="button" class="pfa pfa-l" aria-label="Visuel précédent">‹</button><button type="button" class="pfa pfa-r" aria-label="Visuel suivant">›</button>' : '');
    var img = $('img', box), cap = $('.lb-cap', box);
    var go = function (k) { i = (k + list.length) % list.length; img.src = list[i].src; img.alt = list[i].alt; cap.textContent = list[i].label + (list.length > 1 ? ' — ' + (i + 1) + ' / ' + list.length : ''); };
    var close = function () { box.remove(); d.body.classList.remove('lb-open'); d.removeEventListener('keydown', key); if (prevFocus) prevFocus.focus(); };
    var key = function (e) { if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(i - 1); if (e.key === 'ArrowRight') go(i + 1); };
    box.addEventListener('click', function (e) {
      if (e.target === box) close();
      else if (e.target.closest('.lb-x')) close();
      else if (e.target.closest('.pfa-l')) go(i - 1);
      else if (e.target.closest('.pfa-r')) go(i + 1);
    });
    d.addEventListener('keydown', key);
    d.body.appendChild(box); d.body.classList.add('lb-open'); go(i);
    $('.lb-x', box).focus();
  };
  var gal = $('[data-gal]');
  if (gal) {
    var items = $$('[data-lb]', gal).map(function (a) {
      var im = $('img', a), fc = a.parentNode.querySelector('figcaption');
      return { src: a.getAttribute('href'), alt: im.alt, label: fc ? fc.textContent : '' };
    });
    $$('[data-lb]', gal).forEach(function (a, k) {
      a.addEventListener('click', function (e) { e.preventDefault(); lbOpen(items, k); });
    });
  }

  /* ---------- réalisations : filtres, « afficher plus » et panneau de détail ---------- */
  var gridEl = $('[data-grid]'), dataEl = $('#pf-data');
  if (gridEl && dataEl) {
    var DATA = JSON.parse(dataEl.textContent), T = DATA.types, P = DATA.p;
    var cardsAll = $$('.pfc', gridEl), moreBox = $('[data-more]'), moreBtn = moreBox && $('button', moreBox);
    var panelBox = $('[data-panel]'), countEl = $('[data-count]');
    var st = { cat: 'all', jd: false, lim: 12, op: -1, oi: 0 };
    // Après un premier clic sur « Afficher plus », les projets suivants arrivent seuls pendant le défilement
    var auto = false, grow = false, ioMore = null, sentinel = d.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    gridEl.parentNode.insertBefore(sentinel, gridEl.nextSibling);
    var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
    var match = function () { return P.map(function (p, i) { return i; }).filter(function (i) { var p = P[i]; return (!st.jd || p.jd) && (st.cat === 'all' || p.ty.indexOf(st.cat) >= 0); }); };
    var render = function () {
      var m = match(), vis = m.slice(0, st.lim);
      cardsAll.forEach(function (c) {
        var i = +c.getAttribute('data-i'), pos = vis.indexOf(i), show = pos >= 0;
        if (grow && show && c.hidden && !reduce && c.animate) {
          c.animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }], { duration: 700, delay: Math.max(0, pos - (st.lim - 12)) * 45, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
        }
        c.hidden = !show; c.classList.toggle('on', i === st.op);
      });
      var nImg = m.reduce(function (a, i) { return a + P[i].n; }, 0);
      if (countEl) countEl.textContent = m.length + ' projets · ' + nImg + ' visuels';
      $$('[data-cat]').forEach(function (b) {
        var k = b.getAttribute('data-cat'), on = k === st.cat;
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var cnt = P.filter(function (p) { return (!st.jd || p.jd) && (k === 'all' || p.ty.indexOf(k) >= 0); }).length;
        var chn = $('.chn', b); if (chn) chn.textContent = cnt;
      });
      $$('[data-jdf]').forEach(function (b) { var on = (b.getAttribute('data-jdf') === '1') === st.jd; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      if (moreBox) { moreBox.hidden = auto || m.length <= st.lim; if (moreBtn) moreBtn.textContent = 'Afficher plus de projets (' + (m.length - st.lim) + ')'; }
      renderPanel();
      if (ioMore) { ioMore.unobserve(sentinel); ioMore.observe(sentinel); }
    };
    var loadMore = function () { if (match().length <= st.lim) return; st.lim += 12; grow = true; render(); grow = false; };
    var renderPanel = function () {
      if (st.op < 0) { panelBox.innerHTML = ''; return; }
      var p = P[st.op], k = ((st.oi % p.im.length) + p.im.length) % p.im.length, cur = p.im[k], multi = p.im.length > 1;
      var url = '/realisations/' + p.s + '/';
      panelBox.innerHTML =
        '<div class="pfd" role="region" aria-label="' + esc(p.t) + '" tabindex="-1">' +
          '<div class="pfv"><img src="' + esc(cur[0]) + '" alt="' + esc(cur[2] + ' — ' + p.t) + '">' +
            (multi ? '<button type="button" class="pfa pfa-l" aria-label="Visuel précédent" data-mv="-1">‹</button><button type="button" class="pfa pfa-r" aria-label="Visuel suivant" data-mv="1">›</button>' : '') +
          '</div>' +
          '<div class="pfx">' +
            '<div class="pfx-top"><p class="eyebrow">' + esc(p.ty.map(function (t) { return T[t]; }).join(' · ')) + '</p><button type="button" class="pfz" data-close>Fermer <span aria-hidden="true">×</span></button></div>' +
            '<h3>' + esc(p.t) + '</h3>' +
            (p.c ? '<p class="pfx-c">Client : ' + esc(p.c) + '</p>' : '') +
            (p.d ? '<p class="pfx-d">' + esc(p.d) + '</p>' : '') +
            '<p class="pfx-l">' + esc(cur[2]) + ' <span>— ' + (k + 1) + ' / ' + p.im.length + '</span></p>' +
            (multi ? '<div class="pfg">' + p.im.map(function (m, j) { return '<button type="button" class="pth' + (j === k ? ' on' : '') + '" aria-label="' + esc(m[2]) + '" data-th="' + j + '"><img src="' + esc(m[1]) + '" alt=""></button>'; }).join('') + '</div>' : '') +
            (p.n > p.im.length ? '<p class="pfx-m">Une sélection de ' + p.im.length + ' visuels sur ' + p.n + ' réalisés pour ce projet.</p>' : '') +
            '<div class="pfx-a"><a class="btn btn-y" href="/contact/">Un projet similaire ? Parlons-en</a><a class="lk" href="' + url + '">Voir la page du projet</a></div>' +
          '</div>' +
        '</div>';
    };
    panelBox.addEventListener('click', function (e) {
      var t = e.target;
      if (t.closest('[data-close]')) { var was = st.op; st.op = -1; render(); var c = $('.pfc[data-i="' + was + '"]', gridEl); if (c) c.focus(); return; }
      var mv = t.closest('[data-mv]'); if (mv) { st.oi += +mv.getAttribute('data-mv'); renderPanel(); return; }
      var th = t.closest('[data-th]'); if (th) { st.oi = +th.getAttribute('data-th'); renderPanel(); }
    });
    cardsAll.forEach(function (c) {
      c.addEventListener('click', function (e) {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        st.op = +c.getAttribute('data-i'); st.oi = 0; render();
        var pfd = $('.pfd', panelBox);
        setTimeout(function () { if (pfd) { pfd.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); pfd.focus({ preventScroll: true }); } }, 60);
      });
    });
    $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () { st.cat = b.getAttribute('data-cat'); st.lim = 12; st.op = -1; render(); }); });
    $$('[data-jdf]').forEach(function (b) { b.addEventListener('click', function () { st.jd = b.getAttribute('data-jdf') === '1'; if (st.jd) st.cat = 'all'; st.lim = 12; st.op = -1; render(); }); });
    if (moreBtn) moreBtn.addEventListener('click', function () {
      var first = st.lim;
      if (hasIO && !auto) {
        auto = true;
        ioMore = new IntersectionObserver(function (es) { if (es[es.length - 1].isIntersecting) loadMore(); }, { rootMargin: '0px 0px 700px 0px' });
      }
      loadMore();
      var nxt = cardsAll.filter(function (c) { return !c.hidden; })[first];
      if (nxt) nxt.focus({ preventScroll: true });
    });
    render();
  }

  /* ---------- contact : devis guidé en 4 étapes ---------- */
  var wiz = $('[data-wiz]');
  if (wiz) {
    var steps4 = $$('.wstep', wiz), stepN = 1;
    var names = ['Votre besoin', 'Votre objectif', 'Délai et structure', 'Vos coordonnées'];
    var bar = $('[data-bar]', wiz), nav = $('[data-nav]', wiz), done = $('[data-done]', wiz);
    var bBack = $('[data-back]', wiz), bNext = $('[data-next]', wiz), bSend = $('[data-send]', wiz), note = $('[data-note]', wiz), err = $('[data-err]', wiz);
    var endpoint = wiz.getAttribute('data-endpoint') || '', waNum = wiz.getAttribute('data-wa');
    var NEED = { identite: 1, print: 1, packaging: 1, signaletique: 1, visuels: 1, campagne: 1, site: 1, reseaux: 1, referencement: 1, strategie: 1 };

    // Préselection depuis un lien (?besoin=site)
    var q = new URLSearchParams(location.search).get('besoin');
    if (q && NEED[q]) $$('[data-need]', wiz).forEach(function (c) { c.checked = c.getAttribute('data-need') === q; });

    var val = function (name) { var el = wiz.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; };
    var needsSel = function () { return $$('input[name="Besoins"]:checked', wiz).map(function (c) { return c.value; }); };
    var syncChips = function () { $$('.chip', wiz).forEach(function (l) { var i = $('input', l); if (i) l.classList.toggle('on', i.checked); }); };
    var summary = function () {
      var n = needsSel(), delays = [];
      var keys = $$('input[name="Besoins"]:checked', wiz).map(function (c) { return c.getAttribute('data-need'); });
      var has = function (k) { return keys.indexOf(k) >= 0; };
      if (['identite', 'print', 'packaging', 'signaletique', 'visuels', 'campagne'].some(has)) delays.push('3 à 15 jours par visuel');
      if (has('site')) delays.push('20 à 60 jours pour le site');
      if (has('reseaux')) delays.push('publications sur 30 jours');
      var set = function (k, v) { var el = $('[data-sum="' + k + '"]'); if (el) el.textContent = v; };
      set('needs', n.join(', ') || '—'); set('goal', val('Objectif') || '—'); set('when', val('Échéance') || '—');
      set('delay', delays.length ? delays.join(' · ') : 'Défini ensemble');
    };
    var message = function () {
      var name = (wiz.elements['Nom'].value || '').trim(), first = name.split(' ')[0];
      var lines = ['Bonjour Talehmen ! ' + (first ? 'Je suis ' + name + '. ' : '') + 'Mon projet : ' + (needsSel().join(', ') || 'à définir') + '.'];
      if (val('Objectif')) lines.push('Objectif : ' + val('Objectif') + '.');
      if (val('Échéance')) lines.push('Échéance : ' + val('Échéance') + '.');
      if (val('Structure')) lines.push('Structure : ' + val('Structure') + (wiz.elements['Entreprise'].value ? ' (' + wiz.elements['Entreprise'].value.trim() + ')' : '') + '.');
      if (wiz.elements['Message'].value.trim()) lines.push(wiz.elements['Message'].value.trim());
      var ph = wiz.elements['Téléphone'].value.trim(), em = wiz.elements['email'].value.trim();
      if (ph || em) {
        var chv = val('Recontacter par') || 'WhatsApp';
        lines.push('Me recontacter par ' + (chv === 'Appel' ? 'téléphone' : chv === 'E-mail' ? 'e-mail' : 'WhatsApp') + ' : ' + [ph, em].filter(Boolean).join(' · '));
      }
      return lines.join('\n');
    };
    var waHref = function () { return 'https://wa.me/' + waNum + '?text=' + encodeURIComponent(message()); };
    var show = function (n) {
      stepN = n;
      steps4.forEach(function (s, i) { s.hidden = i !== n - 1; });
      $('[data-step-n]', wiz).textContent = n;
      $('[data-step-name]', wiz).textContent = names[n - 1];
      $('[data-fill]', wiz).style.width = (n * 25) + '%';
      bBack.hidden = n === 1; note.hidden = n !== 1;
      bNext.hidden = n === 4; bSend.hidden = n !== 4;
      err.hidden = true;
    };
    var showDone = function () {
      var name = (wiz.elements['Nom'].value || '').trim().split(' ')[0];
      $('[data-first]', wiz).textContent = name ? ' ' + name : '';
      var ch = val('Recontacter par');
      $('[data-ch]', wiz).textContent = ch === 'E-mail' ? 'e-mail' : ch === 'Appel' ? 'téléphone' : 'WhatsApp';
      $('[data-wa-link]', wiz).href = waHref();
      steps4.forEach(function (s) { s.hidden = true; });
      bar.hidden = true; nav.hidden = true; done.hidden = false;
      done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    };
    var fail = function (msg) { err.innerHTML = msg; err.hidden = false; };
    var top = function () { var y = wiz.getBoundingClientRect().top + window.pageYOffset - 100; if (window.pageYOffset > y) window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' }); };

    wiz.addEventListener('change', function () { syncChips(); summary(); });
    bNext.addEventListener('click', function () { show(Math.min(stepN + 1, 4)); top(); });
    bBack.addEventListener('click', function () { show(Math.max(stepN - 1, 1)); top(); });
    $('[data-restart]', wiz).addEventListener('click', function () { done.hidden = true; bar.hidden = false; nav.hidden = false; show(1); top(); });
    wiz.addEventListener('submit', function (e) {
      e.preventDefault();
      if (stepN !== 4) { show(stepN + 1); return; }
      var name = wiz.elements['Nom'].value.trim(), ph = wiz.elements['Téléphone'].value.trim(), em = wiz.elements['email'].value.trim();
      if (!name) { fail('Indiquez votre nom pour que nous sachions qui vous êtes.'); wiz.elements['Nom'].focus(); return; }
      if (!ph && !em) { fail('Laissez-nous un numéro de téléphone ou une adresse e-mail pour vous répondre.'); wiz.elements['Téléphone'].focus(); return; }
      if (wiz.elements['_gotcha'].value) return;
      if (!endpoint) { window.open(waHref(), '_blank', 'noopener'); showDone(); return; }
      bSend.disabled = true; bSend.textContent = 'Envoi en cours…';
      var fd = new FormData(wiz);
      fd.set('Besoins', needsSel().join(', '));
      fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); showDone(); })
        .catch(function () { fail('L’envoi n’a pas abouti. Réessayez dans un instant, ou <a class="lk" href="' + waHref() + '" target="_blank" rel="noopener">envoyez votre demande sur WhatsApp</a>.'); })
        .then(function () { bSend.disabled = false; bSend.textContent = 'Envoyer ma demande'; });
    });
    syncChips(); summary(); show(1);
  }
})();
