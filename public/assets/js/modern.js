/* ==========================================================================
   Csodabogár Fejlesztő Műhely · modern.js (függőség nélkül, defer)
   Progresszív kiegészítés a modern.css-hez (az elevated.js mechanizmusaira építve).
   JS nélkül és csökkentett mozgásnál is teljes, olvasható az oldal. Csak transform/opacity mozgás.
   Modulok:
     1. Fejléc           .site-header.is-scrolled görgetéskor (a kapszula kompaktabb)
     2. Megjelenés       [data-reveal] / [data-reveal-stagger] (IntersectionObserver, egyszer)
     3. Számolás         .m-stat__num, .stat__num számai 0-tól a célig (a felolvasó a végleges számot kapja)
     4. Hero repülés     .m-hero__visual: a pálya kirajzolódik, a katica végigrepül rajta és leszáll
     5. Parallax         [data-parallax="0.1"] (széles nézetben, finoman)
     6. Mobil alsó sáv   [data-mobile-cta] elbújik, amíg a hero vagy a CTA-blokk gombjai látszanak
     7. GYIK             .faq details sima nyitás/zárás (Web Animations)
     8. Mágneses gomb    [data-magnetic] finoman a mutató felé húzódik (csak egérnél)
     9. Szalag           .m-marquee megáll, ha nem látszik (CPU-kímélés)
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var w = window;
  var root = d.documentElement;
  var reduce = !!(w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var hasIO = 'IntersectionObserver' in w;

  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function byDocOrder(a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; }
  function now() { return w.performance && w.performance.now ? w.performance.now() : Date.now(); }

  /* ---------- 1. Fejléc ---------- */
  function initHeader() {
    var header = d.querySelector('.site-header');
    if (!header) return;
    var on = null, queued = false;
    function update() {
      queued = false;
      var s = w.scrollY > 24;
      if (s !== on) { on = s; header.classList.toggle('is-scrolled', s); }
    }
    w.addEventListener('scroll', function () {
      if (!queued) { queued = true; w.requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 2. Görgetéses megjelenés ---------- */
  function initReveal() {
    $$('[data-reveal-stagger]').forEach(function (parent) {
      var kind = parent.getAttribute('data-reveal-stagger') || '';
      Array.prototype.forEach.call(parent.children, function (child) {
        if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', kind);
      });
    });
    var items = $$('[data-reveal]');
    if (!items.length || reduce || !hasIO) return;
    root.classList.add('m-reveal');
    var io = new IntersectionObserver(function (entries) {
      var batch = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
      batch.sort(byDocOrder);
      batch.forEach(function (el, i) {
        el.style.setProperty('--reveal-delay', Math.min(i, 6) * 85 + 'ms');
        el.classList.add('is-revealed');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    var vh = w.innerHeight;
    items.forEach(function (el) {
      var r = el.getBoundingClientRect();
      // ami betöltéskor már látszik, az azonnal a helyén van (nincs villanás)
      if (r.top < vh * 0.92 && r.bottom > 0) { el.classList.add('is-revealed', 'is-instant'); return; }
      io.observe(el);
    });
  }

  /* ---------- 3. Számolás ---------- */
  function initCount() {
    $$('.m-stat__num, .stat__num').forEach(function (el) {
      var tn = null;
      for (var n = el.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3 && /\d/.test(n.nodeValue)) { tn = n; break; }
      }
      if (!tn) return;
      var m = tn.nodeValue.match(/^(\s*)(\d+)(\s*)$/);
      if (!m) return;
      var target = parseInt(m[2], 10);
      // a látható, számoló szám aria-hidden; a felolvasó a végleges számot kapja
      var shown = d.createElement('span');
      shown.className = 'count';
      shown.setAttribute('aria-hidden', 'true');
      shown.textContent = m[2];
      var real = d.createElement('span');
      real.className = 'visually-hidden';
      real.textContent = m[2];
      tn.nodeValue = m[1];
      el.insertBefore(shown, tn.nextSibling);
      el.insertBefore(real, shown.nextSibling);
      if (m[3]) el.insertBefore(d.createTextNode(m[3]), real.nextSibling);
      if (reduce || !hasIO || target < 2) return;
      shown.style.display = 'inline-block';
      shown.style.minWidth = Math.ceil(shown.getBoundingClientRect().width) + 'px'; // nincs elrendezés-ugrás
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var start = null, dur = target > 100 ? 1700 : 1200;
        function step(ts) {
          if (start === null) start = ts;
          var t = clamp((ts - start) / dur, 0, 1);
          var e = 1 - Math.pow(1 - t, 3);
          shown.textContent = String(Math.round(e * target));
          if (t < 1) w.requestAnimationFrame(step);
        }
        shown.textContent = '0';
        w.requestAnimationFrame(step);
      }, { threshold: 0.6 });
      io.observe(el);
    });
  }

  /* ---------- 4. Hero repülés ---------- */
  function initFlight() {
    var vis = d.querySelector('.m-hero__visual');
    if (!vis) return;
    var layer = vis.querySelector('.m-flight');
    var svg = layer && layer.querySelector('svg');
    var trail = svg && svg.querySelector('.m-flight__trail');
    var reveal = svg && svg.querySelector('.m-flight__reveal');
    var bug = vis.querySelector('.m-hero__bug');
    if (!bug) return;
    function land() { vis.classList.remove('is-flying'); vis.classList.add('is-landed'); bug.style.opacity = ''; }
    if (reduce || !root.classList.contains('m-motion')) return;
    var narrow = !trail || !reveal || !svg.getScreenCTM || w.getComputedStyle(layer).display === 'none';
    var t0 = now();
    if (narrow) {
      // keskeny nézet: nincs pálya, a katica a fotó belépője után rugósan leszáll
      w.setTimeout(function () { vis.classList.add('is-drop'); land(); }, Math.max(0, 1400 - (now() - t0)));
      return;
    }

    var total = trail.getTotalLength();
    var DUR = 2500;
    function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
    function toClient(p, ctm) { var q = svg.createSVGPoint(); q.x = p.x; q.y = p.y; return q.matrixTransform(ctm); }

    function fly() {
      vis.classList.add('is-flying');
      bug.style.opacity = '0';
      bug.style.transform = 'none';
      var r = bug.getBoundingClientRect();
      var rest = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      var ctm = svg.getScreenCTM();
      var start = null, tilt = 0;
      // a pálya vége és a katica nyugalmi helye közti apró eltérést a repülés utolsó harmadában simán eltüntetjük
      var end = toClient(trail.getPointAtLength(total), ctm);
      var dx = rest.x - end.x, dy = rest.y - end.y;
      function frame(ts) {
        if (start === null) start = ts;
        var t = clamp((ts - start) / DUR, 0, 1);
        var e = ease(t);
        var len = e * total;
        var p = trail.getPointAtLength(len);
        var a = trail.getPointAtLength(Math.min(total, len + 3));
        var b = trail.getPointAtLength(Math.max(0, len - 3));
        var ang = Math.atan2(a.y - b.y, a.x - b.x);
        tilt += (clamp(Math.sin(ang) * 20 + Math.cos(ang) * 6, -22, 22) - tilt) * 0.16;
        var c = toClient(p, ctm);
        var k = clamp((e - 0.66) / 0.34, 0, 1); k = k * k * (3 - 2 * k);
        c.x += dx * k; c.y += dy * k;
        bug.style.opacity = String(clamp(t / 0.06, 0, 1));
        bug.style.transform = 'translate3d(' + (c.x - rest.x).toFixed(1) + 'px,' + (c.y - rest.y).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(2) + 'deg)';
        reveal.style.strokeDashoffset = (1 - e).toFixed(4);
        if (t < 1) { w.requestAnimationFrame(frame); return; }
        bug.style.transform = '';
        land();
      }
      w.requestAnimationFrame(frame);
    }

    var started = false;
    function go() {
      if (started) return;
      started = true;
      w.setTimeout(fly, Math.max(0, 1000 - (now() - t0)));
    }
    if (!hasIO) { go(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); go(); }
    }, { threshold: 0.35 });
    io.observe(vis);
  }

  /* ---------- 5. Parallax ---------- */
  function initParallax() {
    var els = $$('[data-parallax]');
    if (!els.length || reduce) return;
    var mq = w.matchMedia('(min-width: 720px)');
    var items = els.map(function (el) {
      return { el: el, speed: parseFloat(el.getAttribute('data-parallax')) || 0.1, ref: el.closest('section, .m-hero') || el.parentElement };
    });
    var queued = false;
    function update() {
      queued = false;
      var vh = w.innerHeight;
      if (!mq.matches) { items.forEach(function (it) { it.el.style.transform = ''; }); return; }
      var reads = items.map(function (it) { return it.ref.getBoundingClientRect(); });
      items.forEach(function (it, i) {
        var r = reads[i];
        if (r.bottom < -200 || r.top > vh + 200) return;
        var y = clamp(-(r.top + r.height / 2 - vh / 2) * it.speed, -32, 32);
        it.el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
      });
    }
    function queue() { if (!queued) { queued = true; w.requestAnimationFrame(update); } }
    w.addEventListener('scroll', queue, { passive: true });
    w.addEventListener('resize', queue);
    update();
  }

  /* ---------- 6. Mobil alsó sáv ---------- */
  function initMobileCta() {
    var bar = d.querySelector('[data-mobile-cta]');
    if (!bar || !hasIO) return;
    var targets = $$('main > section:first-of-type .btn-row, .cta-band .btn-row');
    if (!targets.length) return;
    var seen = [];
    function apply() { bar.classList.toggle('is-hidden', seen.length > 0); }
    var vh = w.innerHeight;
    targets.forEach(function (t) { var r = t.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) seen.push(t); });
    bar.style.transition = 'none';
    apply();
    w.requestAnimationFrame(function () { w.requestAnimationFrame(function () { bar.style.transition = ''; }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = seen.indexOf(e.target);
        if (e.isIntersecting && i < 0) seen.push(e.target);
        if (!e.isIntersecting && i > -1) seen.splice(i, 1);
      });
      apply();
    });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- 7. GYIK: sima nyitás és zárás ---------- */
  function initFaq() {
    if (reduce || !Element.prototype.animate) return;
    $$('.faq details').forEach(function (det) {
      var sum = det.querySelector('summary');
      var body = sum && sum.nextElementSibling;
      if (!body) return;
      var anim = null;
      function done() { body.style.overflow = ''; anim = null; }
      sum.addEventListener('click', function (e) {
        e.preventDefault();
        if (anim) { anim.cancel(); anim = null; }
        var pb = w.getComputedStyle(body).paddingBottom;
        body.style.overflow = 'hidden';
        if (!det.open || det.classList.contains('is-closing')) {
          det.classList.remove('is-closing');
          det.open = true;
          var h = body.offsetHeight;
          anim = body.animate([
            { height: '0px', paddingBottom: '0px', opacity: 0, transform: 'translateY(-6px)' },
            { height: h + 'px', paddingBottom: pb, opacity: 1, transform: 'none' }
          ], { duration: 460, easing: 'cubic-bezier(.16,1,.3,1)' });
          anim.onfinish = done;
        } else {
          var h2 = body.offsetHeight;
          det.classList.add('is-closing');
          anim = body.animate([
            { height: h2 + 'px', paddingBottom: pb, opacity: 1 },
            { height: '0px', paddingBottom: '0px', opacity: 0 }
          ], { duration: 320, easing: 'cubic-bezier(.65,0,.35,1)' });
          anim.onfinish = function () { det.open = false; det.classList.remove('is-closing'); done(); };
        }
      });
    });
  }

  /* ---------- 8. Mágneses gomb (finom, csak egérrel) ---------- */
  function initMagnetic() {
    if (reduce || !w.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('[data-magnetic]').forEach(function (el) {
      var raf = 0, mx = 0, my = 0;
      function set() { raf = 0; el.style.setProperty('--mx', mx.toFixed(1) + 'px'); el.style.setProperty('--my', my.toFixed(1) + 'px'); }
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        mx = clamp((e.clientX - (r.left + r.width / 2)) * 0.18, -7, 7);
        my = clamp((e.clientY - (r.top + r.height / 2)) * 0.28, -5, 5);
        if (!raf) raf = w.requestAnimationFrame(set);
      });
      el.addEventListener('pointerleave', function () { mx = 0; my = 0; if (!raf) raf = w.requestAnimationFrame(set); });
    });
  }

  /* ---------- 9. Szalag: csak akkor fut, ha látszik ---------- */
  function initMarquee() {
    if (!hasIO) return;
    $$('.m-marquee').forEach(function (m) {
      var io = new IntersectionObserver(function (entries) { m.classList.toggle('is-paused', !entries[0].isIntersecting); });
      io.observe(m);
    });
  }

  function init() {
    initHeader(); initReveal(); initCount(); initFlight(); initParallax(); initMobileCta(); initFaq(); initMagnetic(); initMarquee();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
