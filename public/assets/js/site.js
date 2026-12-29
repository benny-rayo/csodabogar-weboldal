/* ==========================================================================
   Csodabogár Fejlesztő Műhely · site.js (függőség nélkül, defer-rel töltődik)
   Modulok:
     1. Mobil menü           [aria-controls="mobil-menu"]
     2. Hiányzó adatok        mark.todo elrejtése: #tiszta hash vagy [data-todo-toggle] gomb
     3. Programszűrő          [data-filter-group] gombok + [data-filter-items] > [data-tags]
     4. Lightbox              [data-lightbox] csoport > [data-lightbox-item] gombok
     5. GYIK                  hash alapján nyitja a megfelelő <details>-t
     6. Virág nyílás          .js-bloom (IntersectionObserver)
     7. Űrlapok               form[data-demo-form] (validáció; data-endpoint esetén POST JSON az /api/kapcsolat-ra)
     8. Ragadós szűrősáv      [data-sticky] árnyéka, amikor "odaragad"
     9-12. A fájl második részében (adat másolása, galéria számláló, lightbox fókusz, mobil alsó sáv)
    13. Görgetéskísérő katica a fájl végén, önálló rész (törölhető, semmi más nem épül rá)
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var root = d.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function $(sel, ctx) { return (ctx || d).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }
  function store(key, val) {
    try {
      if (val === undefined) return window.localStorage.getItem(key);
      if (val === null) window.localStorage.removeItem(key); else window.localStorage.setItem(key, val);
    } catch (e) { return null; }
    return null;
  }
  function icon(name) {
    var paths = {
      x: '<path d="M6 6l12 12M18 6L6 18"/>',
      nyil: '<path d="M4 12h15M13 6l6 6-6 6"/>'
    };
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths[name] + '</svg>';
  }

  /* ---------- 1. Mobil menü ---------- */
  function initMenu() {
    var btn = $('.menu-toggle');
    var panel = $('#mobil-menu');
    if (!btn || !panel) return;
    var label = $('.menu-toggle__label', btn);

    function focusables() { return $$('a[href], button:not([disabled])', panel).filter(function (el) { return el.offsetParent !== null; }); }
    function setOpen(open, returnFocus) {
      btn.setAttribute('aria-expanded', String(open));
      panel.classList.toggle('is-open', open);
      root.classList.toggle('menu-open', open);
      if (label) label.textContent = open ? 'Bezárás' : 'Menü';
      if (open) {
        var first = $('[aria-current="page"]', panel) || focusables()[0];
        if (first) first.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    }
    btn.addEventListener('click', function () { setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
    d.addEventListener('keydown', function (e) {
      if (!panel.classList.contains('is-open')) return;
      if (e.key === 'Escape') { setOpen(false, true); return; }
      if (e.key === 'Tab') {
        // fókusz a menüben és a menügombon marad
        var items = [btn].concat(focusables());
        var i = items.indexOf(d.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1080 && panel.classList.contains('is-open')) setOpen(false);
    });
  }

  /* ---------- 2. Hiányzó adatok (sárga cetlik) elrejtése ---------- */
  function initTodos() {
    var KEY = 'csodabogar-todos-hidden';
    var buttons = $$('[data-todo-toggle]');
    function apply(hidden) {
      d.body.classList.toggle('todos-hidden', hidden);
      buttons.forEach(function (b) {
        b.setAttribute('aria-pressed', String(hidden));
        var l = $('[data-todo-toggle-label]', b);
        if (l) l.textContent = hidden ? 'Hiányzó adatok mutatása' : 'Hiányzó adatok elrejtése';
      });
    }
    // Éles (saját) domainen a sárga cetlik mindig rejtve vannak, a kapcsoló gomb is.
    // Előnézeten (localhost, *.vercel.app, claude.ai) látszanak, hogy Margaréta lássa, mi hiányzik.
    var h = location.hostname;
    var isPreview = !h || h === 'localhost' || h === '127.0.0.1' || /\.vercel\.app$/.test(h) || /claude/.test(h) || /^\d+\.\d+\.\d+\.\d+$/.test(h);
    if (!isPreview) {
      d.body.classList.add('todos-hidden', 'is-production');
      buttons.forEach(function (b) { b.hidden = true; });
      return;
    }
    var fromHash = location.hash === '#tiszta';
    apply(fromHash || store(KEY) === '1');
    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        var hidden = !d.body.classList.contains('todos-hidden');
        apply(hidden);
        store(KEY, hidden ? '1' : null);
      });
    });
    window.addEventListener('hashchange', function () { if (location.hash === '#tiszta') apply(true); });
  }

  /* ---------- 3. Programszűrő ---------- */
  function initFilter() {
    $$('[data-filter-group]').forEach(function (group) {
      var list = d.getElementById(group.getAttribute('data-filter-group'));
      if (!list) return;
      var items = $$('[data-tags]', list);
      var count = $('[data-filter-count]');
      var empty = $('[data-filter-empty]');
      var buttons = $$('[data-filter]', group);
      function run(tag) {
        var shown = 0;
        items.forEach(function (it) {
          var ok = tag === 'mind' || (' ' + it.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') > -1;
          it.hidden = !ok;
          if (ok) shown++;
        });
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === tag)); });
        if (count) count.textContent = shown + ' program' + (tag === 'mind' ? '' : ' a választott csoportnak');
        if (empty) empty.hidden = shown > 0;
      }
      buttons.forEach(function (b) {
        b.addEventListener('click', function () { run(b.getAttribute('data-filter')); });
      });
    });
  }

  /* ---------- 4. Lightbox (natív <dialog>) ---------- */
  function initLightbox() {
    var groups = $$('[data-lightbox]');
    if (!groups.length || typeof HTMLDialogElement === 'undefined') return;
    var dlg = d.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Képnézegető');
    dlg.innerHTML =
      '<p class="lightbox__count" aria-live="polite"></p>' +
      '<figure class="lightbox__frame"><div class="lightbox__media"></div><figcaption class="lightbox__cap"></figcaption></figure>' +
      '<button class="lightbox__btn lightbox__close" type="button" aria-label="Bezárás">' + icon('x') + '</button>' +
      '<button class="lightbox__btn lightbox__prev" type="button" aria-label="Előző kép">' + icon('nyil') + '</button>' +
      '<button class="lightbox__btn lightbox__next" type="button" aria-label="Következő kép">' + icon('nyil') + '</button>';
    d.body.appendChild(dlg);
    var media = $('.lightbox__media', dlg), cap = $('.lightbox__cap', dlg), counter = $('.lightbox__count', dlg);
    var current = [], index = 0, opener = null;

    function show(i) {
      index = (i + current.length) % current.length;
      var item = current[index];
      var visual = $('img, .photo-placeholder', item);
      media.innerHTML = '';
      if (visual) {
        var clone = visual.cloneNode(true);
        if (clone.tagName === 'IMG') {
          clone.removeAttribute('loading');
          clone.removeAttribute('sizes');
          if (item.getAttribute('data-full')) { clone.src = item.getAttribute('data-full'); clone.removeAttribute('srcset'); }
        }
        media.appendChild(clone);
      }
      cap.textContent = item.getAttribute('data-caption') || (visual && visual.getAttribute('alt')) || '';
      counter.textContent = (index + 1) + '. kép / ' + current.length;
    }
    groups.forEach(function (g) {
      // a fotóhelyek nem nagyíthatók: amíg nincs valódi kép, a gombjuk inaktív
      var items = $$('[data-lightbox-item]', g).filter(function (it) {
        var ph = !!$('.photo-placeholder', it);
        if (ph) it.disabled = true;
        return !ph;
      });
      items.forEach(function (it, i) {
        it.addEventListener('click', function (e) {
          e.preventDefault();
          current = items.filter(function (x) { return !x.closest('[hidden]'); });
          opener = it;
          dlg.showModal();
          show(current.indexOf(it));
        });
      });
    });
    $('.lightbox__close', dlg).addEventListener('click', function () { dlg.close(); });
    $('.lightbox__prev', dlg).addEventListener('click', function () { show(index - 1); });
    $('.lightbox__next', dlg).addEventListener('click', function () { show(index + 1); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); }); // háttérre kattintás
    dlg.addEventListener('close', function () { if (opener) opener.focus(); });
  }

  /* ---------- 5. GYIK: a hash-re mutató kérdés nyitva ---------- */
  function initFaq() {
    function openFromHash() {
      if (!location.hash || location.hash.length < 2) return;
      var el;
      try { el = d.querySelector(location.hash); } catch (e) { return; }
      if (el && el.tagName === 'DETAILS') el.open = true;
    }
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
  }

  /* ---------- 6. MOZAIK virág nyílása ---------- */
  function initBloom() {
    var flowers = $$('.js-bloom');
    if (!flowers.length) return;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      flowers.forEach(function (f) { f.classList.add('is-open'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-open'); io.unobserve(en.target); }
      });
    }, { threshold: 0.45 });
    flowers.forEach(function (f) { io.observe(f); });
  }

  /* ---------- 7. Bemutató űrlapok ----------
     <form data-demo-form data-require-one="telefon,email"> ... <div class="field"> <label> <input required> </div>
     Opcionális: data-msg-missing (mezőn), data-error (minta / e-mail hiba), data-require-one-msg és data-success="<template id>" (formon).
     A ?program=<slug> URL-paraméter előválasztja a select[name="program"] / input[name="program"][value=<slug>] mezőt. */
  function initForms() {
    var params = new URLSearchParams(location.search);
    var preset = params.get('program');
    $$('form[data-demo-form]').forEach(function (form) {
      form.setAttribute('novalidate', '');
      var tf = form.querySelector('[data-form-time]');
      if (tf) tf.value = String(Date.now());
      if (preset) {
        var sel = form.querySelector('select[name="program"]');
        if (sel) sel.value = preset;
        $$('input[name="program"]', form).forEach(function (inp) { if (inp.value === preset) inp.checked = true; });
      }
      function fieldOf(el) { return el.closest('.field') || el.parentElement; }
      function setError(el, msg) {
        var f = fieldOf(el);
        var err = $('.field__error', f);
        if (msg) {
          if (!err) {
            err = d.createElement('p');
            err.className = 'field__error';
            err.id = (el.id || el.name) + '-hiba';
            f.appendChild(err);
          }
          err.textContent = msg;
          el.setAttribute('aria-invalid', 'true');
          var db = (el.getAttribute('aria-describedby') || '').split(' ').filter(Boolean);
          if (db.indexOf(err.id) < 0) { db.push(err.id); el.setAttribute('aria-describedby', db.join(' ')); }
        } else {
          if (err) err.remove();
          el.removeAttribute('aria-invalid');
        }
      }
      function messageFor(el) {
        if (el.validity.valueMissing) return el.getAttribute('data-msg-missing') || (el.type === 'checkbox' ? 'Kérem, jelölje be.' : 'Kérem, töltse ki ezt a mezőt.');
        if (el.validity.typeMismatch && el.type === 'email') return el.getAttribute('data-error') || 'Kérem, valós e-mail-címet adjon meg (pl. nev@pelda.hu).';
        if (el.validity.patternMismatch) return el.getAttribute('data-error') || 'Kérem, ellenőrizze a formátumot.';
        return el.validationMessage;
      }
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invalid = [];
        $$('input, select, textarea', form).forEach(function (el) {
          if (el.type === 'hidden' || el.disabled) return;
          var bad = !el.checkValidity();
          setError(el, bad ? messageFor(el) : '');
          if (bad) invalid.push(el);
        });
        var one = form.getAttribute('data-require-one');
        if (one) {
          var names = one.split(',');
          var els = names.map(function (n) { return form.elements[n.trim()]; }).filter(Boolean);
          var any = els.some(function (el) { return el.value.trim() !== ''; });
          if (!any && els[0]) { setError(els[0], form.getAttribute('data-require-one-msg') || 'Adjon meg telefonszámot vagy e-mail-címet, hogy vissza tudjuk hívni.'); invalid.push(els[0]); invalid.sort(function (x, y) { return x.compareDocumentPosition(y) & 4 ? -1 : 1; }); }
        }
        if (invalid.length) { invalid[0].focus(); return; }
        var endpoint = form.getAttribute('data-endpoint');
        if (endpoint && !isDemoHost()) { send(endpoint); return; }
        showSuccess(!endpoint || isDemoHost());
      });
      function isDemoHost() { return /claude/.test(location.hostname); }
      function collect() {
        var data = {};
        $$('input, select, textarea', form).forEach(function (el) {
          if (!el.name || el.disabled) return;
          if (el.type === 'checkbox') {
            if (el.name === 'adatkezeles') { data[el.name] = el.checked; return; }
            if (!data[el.name]) data[el.name] = [];
            if (el.checked) data[el.name].push(el.value);
            return;
          }
          if (el.type === 'radio') { if (el.checked) data[el.name] = el.value; return; }
          data[el.name] = el.value.trim();
        });
        data.oldal = location.pathname;
        return data;
      }
      function showError(msg) {
        var box = $('.form-send-error', form);
        if (!box) {
          box = d.createElement('div');
          box.className = 'form-send-error';
          box.setAttribute('role', 'alert');
          var btn = $('[type="submit"]', form);
          btn.parentNode.insertBefore(box, btn);
        }
        box.innerHTML = '<p><strong>Most nem sikerült elküldeni az üzenetet.</strong> ' + (msg || 'Kérem, próbálja újra pár perc múlva, vagy hívjon: <a href="tel:+36306325350">+36 30 632 5350</a>, illetve írjon: <a href="mailto:tataifejlesztes@gmail.com">tataifejlesztes@gmail.com</a>.') + '</p>';
        box.focus && box.setAttribute('tabindex', '-1');
        box.focus();
      }
      function send(endpoint) {
        var btn = $('[type="submit"]', form);
        var label = btn ? btn.innerHTML : '';
        if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); btn.textContent = 'Küldés folyamatban…'; }
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(collect()) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; }); })
          .then(function (res) {
            if (res.ok && res.body && res.body.ok) { showSuccess(false); return; }
            showError(res.body && res.body.uzenet);
          })
          .catch(function () { showError(); })
          .then(function () { if (btn) { btn.disabled = false; btn.removeAttribute('aria-busy'); btn.innerHTML = label; } });
      }
      function showSuccess(demo) {
        var card = d.createElement('div');
        card.className = 'form-success';
        card.setAttribute('role', 'status');
        card.setAttribute('tabindex', '-1');
        var tpl = form.getAttribute('data-success') && d.getElementById(form.getAttribute('data-success'));
        card.innerHTML = tpl ? tpl.innerHTML :
          '<img src="assets/svg/kabala-ulo.svg" alt="" width="120" height="122">' +
          '<h3>Köszönjük! Hamarosan keressük.</h3>' +
          '<p>Megkaptuk az üzenetét. Hamarosan jelentkezünk a megadott elérhetőségen, és megbeszéljük a következő lépést.</p>' +
          '';
        if (demo) card.insertAdjacentHTML('beforeend', '<p class="form-success__demo">Ez egy előnézet, innen az üzenet nem kerül elküldésre.</p>');
        form.hidden = true;
        form.parentNode.insertBefore(card, form.nextSibling);
        card.focus();
      }
      form.addEventListener('input', function (e) {
        if (e.target.getAttribute('aria-invalid') === 'true' && e.target.checkValidity()) setError(e.target, '');
      });
    });
  }

  /* ---------- 8. Ragadós szűrősáv árnyéka ---------- */
  function initSticky() {
    $$('[data-sticky]').forEach(function (bar) {
      if (!('IntersectionObserver' in window)) return;
      var sentinel = d.createElement('div');
      sentinel.setAttribute('aria-hidden', 'true');
      sentinel.style.height = '1px';
      bar.parentNode.insertBefore(sentinel, bar);
      new IntersectionObserver(function (en) {
        bar.classList.toggle('is-stuck', !en[0].isIntersecting && en[0].boundingClientRect.top < 120);
      }, { rootMargin: '-90px 0px 0px 0px' }).observe(sentinel);
    });
  }

  function init() {
    initMenu(); initTodos(); initFilter(); initLightbox(); initFaq(); initBloom(); initForms(); initSticky();
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==========================================================================
   Rólunk / Galéria / Kapcsolat kiegészítések (C)
     9.  Másolás gomb         button[data-copy="szöveg"] (+ data-copy-target="<id>", [data-copy-label])
                               navigator.clipboard, hiba esetén execCommand, végül a szöveg kijelölése
     10. Galéria számláló     [data-gallery-count="<lista id>"]: "N kép" a szűrés után
     11. Lightbox fókusz      Tab / Shift+Tab a nyitott dialog.lightbox gombjai között marad
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || d).querySelectorAll(sel)); }

  var live;
  function announce(msg) {
    if (!live) {
      live = d.createElement('p');
      live.className = 'visually-hidden';
      live.setAttribute('role', 'status');
      live.setAttribute('aria-live', 'polite');
      d.body.appendChild(live);
    }
    live.textContent = '';
    setTimeout(function () { live.textContent = msg; }, 30);
  }

  /* ---------- 9. Másolás gomb ---------- */
  function initCopy() {
    $$('button[data-copy]').forEach(function (btn) {
      var label = btn.querySelector('[data-copy-label]');
      var original = label ? label.textContent : '';
      var timer;
      function feedback(text, ok) {
        if (label) label.textContent = text;
        btn.classList.toggle('is-copied', ok);
        btn.classList.toggle('is-selected', !ok);
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (label) label.textContent = original;
          btn.classList.remove('is-copied', 'is-selected');
        }, 2600);
      }
      function selectTarget() {
        var target = d.getElementById(btn.getAttribute('data-copy-target') || '');
        if (!target || !window.getSelection) return false;
        try {
          var range = d.createRange();
          range.selectNodeContents(target);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          return true;
        } catch (e) { return false; }
      }
      function fallback() {
        var selected = selectTarget();
        var copied = false;
        if (selected) {
          try { copied = d.execCommand && d.execCommand('copy'); } catch (e) { copied = false; }
        }
        if (copied) {
          feedback('Kimásolva!', true);
          announce('Kimásolva a vágólapra: ' + btn.getAttribute('data-copy'));
        } else {
          feedback('Kijelölve, másolható', false);
          announce('A szöveget kijelöltük, a Ctrl+C (Macen Cmd+C) billentyűkkel másolhatja.');
        }
      }
      btn.addEventListener('click', function () {
        var text = btn.getAttribute('data-copy');
        try {
          if (navigator.clipboard && window.isSecureContext !== false) {
            navigator.clipboard.writeText(text).then(function () {
              feedback('Kimásolva!', true);
              announce('Kimásolva a vágólapra: ' + text);
            }, fallback);
            return;
          }
        } catch (e) { /* lent a tartalék megoldás */ }
        fallback();
      });
    });
  }

  /* ---------- 10. Galéria képszámláló ---------- */
  function initGalleryCount() {
    $$('[data-gallery-count]').forEach(function (out) {
      var list = d.getElementById(out.getAttribute('data-gallery-count'));
      var group = d.querySelector('[data-filter-group="' + out.getAttribute('data-gallery-count') + '"]');
      if (!list || !group) return;
      function update() {
        // csak a valódi képek számítanak, a fotóhelyek nem; ha nincs ilyen, a számláló nem látszik
        var shown = $$('[data-tags]', list).filter(function (li) { return !li.hidden && !li.querySelector('.photo-placeholder'); }).length;
        out.textContent = shown ? shown + ' kép' : '';
      }
      // a core szűrő (3.) előbb fut, mert korábban iratkozott fel
      $$('[data-filter]', group).forEach(function (b) { b.addEventListener('click', update); });
      update();
    });
  }

  /* ---------- 11. Lightbox fókuszcsapda (a natív modal mellé, hogy a böngésző-felületre se lépjen ki) ---------- */
  function initLightboxTrap() {
    d.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var dlg = d.querySelector('dialog.lightbox[open]');
      if (!dlg) return;
      var items = $$('button', dlg).filter(function (b) { return !b.disabled && b.offsetParent !== null; });
      if (!items.length) return;
      var i = items.indexOf(d.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
      else if (!e.shiftKey && (i === items.length - 1 || i < 0)) { e.preventDefault(); items[0].focus(); }
    });
  }

  /* ---------- 12. Mobil alsó sáv: elbújik, amíg a hero vagy a CTA-sáv gombjai, illetve az űrlap látszik ---------- */
  function initMobileCta() {
    var bar = d.querySelector('[data-mobile-cta]');
    if (!bar || !('IntersectionObserver' in window)) return;
    var targets = $$('main > section:first-of-type .btn-row, .cta-band .btn-row, .contact-form').filter(function (r) {
      return r.matches('.contact-form') || r.querySelector('a[href*="#urlap"], a[href^="tel:"]');
    });
    if (!targets.length) return;
    var seen = [];
    function apply() { bar.classList.toggle('is-hidden', seen.length > 0); }
    // első állapot átmenet nélkül, hogy betöltéskor ne csússzon ki
    targets.forEach(function (t) {
      var r = t.getBoundingClientRect();
      if (r.top < window.innerHeight - 80 && r.bottom > 0) seen.push(t);
    });
    bar.style.transition = 'none';
    apply();
    window.requestAnimationFrame(function () { window.requestAnimationFrame(function () { bar.style.transition = ''; }); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var i = seen.indexOf(e.target);
        if (e.isIntersecting && i < 0) seen.push(e.target);
        if (!e.isIntersecting && i > -1) seen.splice(i, 1);
      });
      apply();
    }, { rootMargin: '0px 0px -80px 0px' }); // a 80 px a sáv saját helye: alatta a gomb még nem használható
    targets.forEach(function (t) { io.observe(t); });
  }

  function init() { initCopy(); initGalleryCount(); initLightboxTrap(); initMobileCta(); }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();

/* ==========================================================================
   13. Görgetéskísérő katica
   Gépen (1280 px-től): egy kis katica a görgetéssel együtt végigrepül az oldalon, és pöttyös röppályát
   rajzol a füzetlap margójára. Az útvonal a tényleges elrendezésből készül: a szövegek, gombok, képek és
   kártyák tiltott területek, a margóban egy "legolcsóbb út" keresés kerüli ki őket. A másik oldalra csak
   szekcióhatárnál, üres sávban megy át. Ha a margóban nincs hely, a katica kirepül a lap szélén, és lejjebb jön vissza.
   1280 px alatt: a katica a ragadós fejléc alsó élén sétál, a pöttyös vonal az oldal haladását mutatja.
   Csökkentett mozgásnál, JS nélkül és nyomtatásban nincs. A stílusa a site.css végén van (.katica-*).
   ========================================================================== */
(function () {
  'use strict';
  var d = document, w = window, root = d.documentElement;
  if (!w.matchMedia || !w.requestAnimationFrame || !w.ResizeObserver) return;
  var mqReduce = w.matchMedia('(prefers-reduced-motion: reduce)');
  var mqWide = w.matchMedia('(min-width: 1280px)');
  var NS = 'http://www.w3.org/2000/svg';
  var CONTENT = 1136;            // a .container szöveghasábja (1200 px, belső margó nélkül)
  var DASH = 12, STEP = 4, CHUNK = 72; // pötty + köz (px), mintavétel (px), minta egy darabban (a pöttyök így illeszkednek)
  var GX = 6, GY = 8;            // a tiltott területek rácsa (px)
  var active = null;             // az éppen futó változat: { stop: fn }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function el(tag, cls, parent) { var n = d.createElement(tag); if (cls) n.className = cls; if (parent) parent.appendChild(n); return n; }
  function maxScroll() { return Math.max(0, root.scrollHeight - w.innerHeight); }
  function img(src, parent) { var i = el('img', '', parent); i.src = 'assets/svg/' + src; i.alt = ''; i.width = 44; i.height = 44; return i; }

  /* ---- 13.1 Mi hol van az oldalon? (dokumentum-koordináták) ---- */
  function collect() {
    var sx = w.scrollX, sy = w.scrollY, W = root.clientWidth, hard = [], soft = [];
    var REPL = /^(IMG|SVG|VIDEO|CANVAS|IFRAME|INPUT|TEXTAREA|SELECT|BUTTON)$/;
    function add(list, r, c) {
      var l = r.left, t = r.top, rr = r.right, b = r.bottom;
      if (c.clip) { l = Math.max(l, c.clip.left); t = Math.max(t, c.clip.top); rr = Math.min(rr, c.clip.right); b = Math.min(b, c.clip.bottom); }
      if (rr - l < 1 || b - t < 1) return;
      if (c.sticky) { t = Math.min(t, c.sticky.top); b = Math.max(b, c.sticky.bottom); } // a ragadós elem végigcsúszik a szülőjén
      list.push([l + sx - c.px, t + sy - c.py, rr + sx + c.px, b + sy + c.py]);
    }
    function visit(n, c) {
      var cs = w.getComputedStyle(n);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.position === 'fixed') return;
      if (n.classList.contains('divider') || n.classList.contains('visually-hidden')) return;
      var tag = n.tagName.toUpperCase(), r = n.getBoundingClientRect();
      if (cs.position === 'sticky' || n.hasAttribute('data-parallax') || n.classList.contains('float')) {
        c = { clip: c.clip, sticky: c.sticky, px: c.px, py: c.py };
        if (cs.position === 'sticky') c.sticky = n.parentElement.getBoundingClientRect();
        if (n.hasAttribute('data-parallax')) c.py += 38;
        if (n.classList.contains('float')) { c.px += 3; c.py += 10; }
      }
      // felhő, mancs, lebegő betű: ha lehet, ezt is kerüljük
      if (n.classList.contains('deco') || (cs.position === 'absolute' && cs.pointerEvents === 'none' && n.closest('[aria-hidden="true"]'))) { add(soft, r, c); return; }
      if (REPL.test(tag)) { add(hard, r, c); return; }
      var box = r.width < W * 0.94 && (cs.backgroundImage !== 'none' || cs.boxShadow !== 'none' ||
        !/^(transparent|rgba\(0, 0, 0, 0\))$/.test(cs.backgroundColor) || parseFloat(cs.borderTopWidth) + parseFloat(cs.borderLeftWidth) + parseFloat(cs.borderBottomWidth) > 0);
      if (box) add(hard, r, c);
      if (cs.overflowX !== 'visible' && cs.display !== 'inline') c = { clip: r, sticky: c.sticky, px: c.px, py: c.py };
      var text = false;
      for (var k = n.firstChild; k; k = k.nextSibling) {
        if (k.nodeType === 3 && /\S/.test(k.nodeValue)) text = true;
        else if (k.nodeType === 1 && !(tag === 'DETAILS' && !n.open && k.tagName !== 'SUMMARY')) visit(k, c);
      }
      if (text) { var rg = d.createRange(); rg.selectNodeContents(n); add(hard, rg.getBoundingClientRect(), c); }
    }
    Array.prototype.forEach.call(d.body.children, function (n) {
      if (/^(SCRIPT|STYLE|NOSCRIPT|DIALOG|TEMPLATE)$/.test(n.tagName) || /(^| )(site-header|skip-link|katica-reteg)( |$)/.test(n.className)) return;
      visit(n, { clip: null, sticky: null, px: 0, py: 0 });
    });
    return { W: W, hard: hard, soft: soft };
  }

  /* ---- 13.2 Útvonal ---- */
  function buildRoute(H) {
    var map = collect(), W = map.W, margin = (W - CONTENT) / 2, vh = w.innerHeight;
    var size = Math.round(clamp(margin * 0.52, 34, 46)), rad = size * 0.55 + 4;
    var header = d.querySelector('.site-header'), top = header ? header.offsetHeight : 0;
    var foot = d.querySelector('.site-footer'), max = H - vh;
    var cols = Math.ceil(W / GX) + 1, rows = Math.ceil(H / GY) + 1, grid = new Uint8Array(cols * rows);
    function raster(list, bit, pad) {
      list.forEach(function (r) {
        var x0 = clamp(Math.floor((r[0] - pad) / GX), 0, cols), x1 = clamp(Math.ceil((r[2] + pad) / GX) + 1, 0, cols);
        var y0 = clamp(Math.floor((r[1] - pad) / GY), 0, rows), y1 = clamp(Math.ceil((r[3] + pad) / GY) + 1, 0, rows);
        for (var y = y0; y < y1; y++) for (var x = x0; x < x1; x++) grid[y * cols + x] |= bit;
      });
    }
    raster(map.hard, 1, rad); raster(map.soft, 2, rad * 0.8); raster(map.hard, 4, size * 0.48);
    // bitek: 1 = tilos (ráhagyással), 2 = dísz van ott, 4 = tényleg beleérne; a lapon kívül mindig szabad
    function at(x, y) {
      if (x < 0 || x > W) return 0;
      return grid[clamp(Math.round(y / GY), 0, rows - 1) * cols + clamp(Math.round(x / GX), 0, cols - 1)];
    }

    // legolcsóbb út sávonként: p = haladási irány, s = oldalirány; want(p) a kívánt vonal
    function seam(p0, p1, dp, s0, s1, ds, want, cost, steep) {
      var np = Math.round((p1 - p0) / dp) + 1, ns = Math.round((s1 - s0) / ds) + 1, INF = 1e9;
      if (np < 2 || ns < 1) return null;
      var prev = new Float64Array(ns), cur, back = new Int16Array(np * ns), i, j, k;
      for (i = 0; i < np; i++) {
        var p = p0 + i * dp, wish = want(p);
        cur = new Float64Array(ns);
        for (j = 0; j < ns; j++) {
          var c = cost(p, s0 + j * ds), off = (s0 + j * ds - wish) / 10, best = i ? INF : 0, from = j;
          if (i) for (k = -steep; k <= steep; k++) {
            if (j + k < 0 || j + k >= ns) continue;
            var v = prev[j + k] + k * k * 1.6;
            if (v < best) { best = v; from = j + k; }
          }
          cur[j] = Math.min(INF, best + c + off * off * 0.35);
          back[i * ns + j] = from;
        }
        prev = cur;
      }
      var end = 0;
      for (j = 1; j < ns; j++) if (prev[j] < prev[end]) end = j;
      if (prev[end] >= INF) return null;
      var out = [];
      for (i = np - 1; i >= 0; i--) { out.unshift({ p: p0 + i * dp, s: s0 + end * ds }); end = back[i * ns + end]; }
      return out;
    }

    // a margósáv közepe és a hullám nagysága; mirror: a jobb oldal tükörképe
    var mid = margin <= 190 ? margin * 0.5 : margin - Math.min(150, margin * 0.42), amp = clamp(margin * 0.2, 7, 58), turn = clamp(margin * 0.36, 26, 50);
    function px(side, x) { return side < 0 ? x : W - x; }
    function lane(side, y0, y1, free0) {
      var out = seam(y0, y1, GY, -size, Math.max(margin - rad * 0.4, mid), GX, function (y) {
        var ease = Math.min(1, (free0 ? 1 : (y - y0) / 160), (y1 - y) / 160);
        return mid + amp * ease * (Math.sin(y / 118 + side) + 0.35 * Math.sin(y / 47));
      }, function (y, x) {
        if (x < size * 0.5) return x > -size * 0.7 ? 26 : 9;     // a lap széle: csak ha muszáj
        var g = at(px(side, x), y);
        return g & 1 ? 1e9 : g & 2 ? 14 : 0;
      }, 2);
      return out && out.map(function (o) { return { x: px(side, o.s), y: o.p }; });
    }
    function cross(side, yc) {
      var a = px(side, mid + turn), b = px(-side, mid + turn), dir = b > a ? 1 : -1, n = Math.abs(b - a);
      var out = seam(0, n, 12, yc - 104, yc + 104, GY, function (t) {
        return yc + Math.sin(t / n * Math.PI * 2) * 20;
      }, function (t, y) { var g = at(a + dir * t, y); return g & 1 ? 1e9 : g & 2 ? 10 : 0; }, 1);
      return out && out.map(function (o) { return { x: a + dir * o.p, y: o.s }; });
    }

    // hol kezd, hol száll le
    var y0 = Math.min(top + (vh - top) * 0.52, H * 0.3);
    var footTop = foot ? foot.getBoundingClientRect().top + w.scrollY : H, y1 = footTop - 14 - size * 0.42;
    if (y1 - max < top + size || y1 - max > vh - size * 0.6) y1 = max + clamp(vh * 0.6, top + size, vh - size);
    if (y1 - y0 < 260) return null;

    // átkelések: elválasztók, amik nincsenek túl közel egymáshoz, és teljes szélességben van üres sávjuk
    var side = -1, parts = [], legs = [], from = top + 46, last = y0;
    var gap = Math.max(620, vh * 0.8);
    var seams = d.querySelectorAll('.divider'), plain = !seams.length;
    if (plain) seams = d.querySelectorAll('section + section');  // elválasztó nélküli oldalon a szekciók határa
    Array.prototype.forEach.call(seams, function (dv) {
      var r = dv.getBoundingClientRect(), yc = r.top + (plain ? 0 : r.height / 2) + w.scrollY;
      if (yc - last < (last === y0 ? 150 : gap) || y1 - yc < 300) return;
      var c = cross(side, yc);
      if (!c) return;
      var l = lane(side, from, c[0].y - turn, from < y0);
      if (!l) return;
      parts.push(l, c); legs.push(yc);
      side = -side; from = c[c.length - 1].y + turn; last = yc;
    });
    var tail = lane(side, from, y1, from < y0);
    if (!tail) return null;
    parts.push(tail);

    // a rács lépcsőit ritkítással és Catmull-Rom görbével simítjuk
    var ctrl = [], marks = [];
    ctrl.push({ x: px(-1, -size), y: from0(parts[0][0].y) });
    function from0(y) { return y - 26; }
    parts.forEach(function (pt, i) {
      var every = i % 2 ? 4 : 7, n = pt.length;
      if (i % 2) marks.push({ a: ctrl.length });
      for (var k = 0; k < n; k += every) {
        var m = 0, sx = 0, sy = 0;                       // kis mozgóátlag
        for (var q = Math.max(0, k - 3); q <= Math.min(n - 1, k + 3); q++) { sx += pt[q].x; sy += pt[q].y; m++; }
        ctrl.push({ x: sx / m, y: sy / m });
      }
      if (i % 2) marks[marks.length - 1].b = ctrl.length - 1;
    });
    ctrl.push({ x: tail[tail.length - 1].x, y: y1 });
    var fine = [], ends = [];
    for (var i = 0; i < ctrl.length - 1; i++) {
      var p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
      ends[i] = fine.length;
      for (var t = 0; t < 1; t += 1 / 16) {
        var t2 = t * t, t3 = t2 * t;
        fine.push({
          x: 0.5 * (2 * p1.x + (p2.x - p0.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (3 * p1.x - p0.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * (2 * p1.y + (p2.y - p0.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (3 * p1.y - p0.y - 3 * p2.y + p3.y) * t3)
        });
      }
    }
    ends[ctrl.length - 1] = fine.length;
    fine.push(ctrl[ctrl.length - 1]);

    function resample(src, tag) { // egyenletes lépésköz; a tag a forrás indexét viszi tovább
      var out = [{ x: src[0].x, y: src[0].y, i: 0 }], left = STEP;
      for (var i = 1; i < src.length; i++) {
        var a = src[i - 1], b = src[i], len = Math.hypot(b.x - a.x, b.y - a.y), done = 0;
        while (len - done >= left) {
          done += left; left = STEP;
          out.push({ x: a.x + (b.x - a.x) * done / len, y: a.y + (b.y - a.y) * done / len, i: tag ? a.i : i });
        }
        left -= len - done;
      }
      return out;
    }
    var line = resample(fine);
    // ha a simítás belevágott egy sarokba, a vonal ott lágyan félrehúzódik
    for (var round = 0; round < 3; round++) {
      var push = [], any = false;
      line.forEach(function (p, i) {
        if (!(at(p.x, p.y) & 4)) return;
        for (var dist = 4; dist <= 28; dist += 4) for (var a = 0; a < 8; a++) {
          var x = Math.cos(a * Math.PI / 4) * dist, y = Math.sin(a * Math.PI / 4) * dist;
          if (!(at(p.x + x, p.y + y) & 5) && p.x + x > size * 0.4 && p.x + x < W - size * 0.4) { push[i] = { x: x, y: y }; any = true; return; }
        }
      });
      if (!any) break;
      line = line.map(function (p, i) {
        var best = null, f = 0;
        for (var k = -16; k <= 16; k++) {
          var e = (1 + Math.cos(k / 17 * Math.PI)) / 2;
          if (push[i + k] && e > f) { f = e; best = push[i + k]; }
        }
        return best ? { x: p.x + best.x * f, y: p.y + best.y * f, i: p.i } : p;
      });
    }

    // 1-2 hurok: ott, ahol a teljes kör elfér
    var loops = 0, R = clamp(margin * 0.2, 27, 36), span = 14, lastLoop = -1e9;
    function roomy(cx, cy) {
      for (var a = 0; a < 12; a++) {
        var x = cx + Math.cos(a * Math.PI / 6) * R, y = cy + Math.sin(a * Math.PI / 6) * R;
        if (x < size * 0.6 || x > W - size * 0.6 || at(x, y)) return false;
      }
      return !at(cx, cy);
    }
    var bent = [], total = line.length;
    for (i = 0; i < total; i++) {
      var here = line[i], next = line[Math.min(total - 1, i + 3)];
      var inBand = Math.abs(here.x - W / 2) < W * 0.3;   // átkelés közepén mindig jöhet, margóban csak ha tágas
      if (loops < 2 && (inBand || margin >= 140) && i > 60 && i + span < total - 60 && here.y > y0 + 200 && here.y - lastLoop > H * 0.38) {
        var h = Math.hypot(next.x - here.x, next.y - here.y) || 1, tx = (next.x - here.x) / h, ty = (next.y - here.y) / h;
        var far = line[i + span], c = line[i + (span >> 1)], sgn = 0;
        // csak nyugodt, nagyjából egyenes szakaszon
        if (Math.abs((far.x - here.x) * ty - (far.y - here.y) * tx) < 12) {
          if (roomy(c.x - ty * R, c.y + tx * R)) sgn = 1; else if (roomy(c.x + ty * R, c.y - tx * R)) sgn = -1;
        }
        if (sgn) {
          for (var q = 0; q <= span * 5; q++) {
            var u = q / (span * 5), f = u * span, k0 = line[i + Math.floor(f)], k1 = line[Math.min(total - 1, i + Math.floor(f) + 1)], fr = f % 1;
            var sn = Math.sin(u * Math.PI * 2), cn = 1 - Math.cos(u * Math.PI * 2);
            bent.push({ x: k0.x + (k1.x - k0.x) * fr + R * (sn * tx - sgn * cn * ty), y: k0.y + (k1.y - k0.y) * fr + R * (sn * ty + sgn * cn * tx), i: here.i });
          }
          loops++; lastLoop = here.y; i += span; continue;
        }
      }
      bent.push(here);
    }
    var pts = resample(bent, true);
    // végső ellenőrzés a kész vonalon: ha a simítás mégis tiltott helyre vitte, ott se pötty, se katica
    pts.forEach(function (p) { p.hide = !!(at(p.x, p.y) & 4); });

    // görgetés -> úthossz: a margóban egyenletesen, az átkelésnél a szekcióhatár köré sűrítve
    function idx(ci) { var want = ends[ci], lo = 0; while (lo < pts.length - 1 && pts[lo].i < want) lo++; return lo * STEP; }
    var first = 0; while (first < pts.length - 1 && pts[first].y < y0) first++;
    var keys = [{ s: 0, l: first * STEP }];
    // a katica végig nagyjából a képernyő közepén repül, csak az utolsó képernyőnyi görgetésnél közelít a leszállóhelyhez
    var calm = Math.max(0, max - vh * 0.9);
    function when(y) { return y - y0 <= calm ? y - y0 : calm + (y - y0 - calm) / (y1 - y0 - calm) * (max - calm); }
    legs.forEach(function (yc, n) {
      var s = when(yc), half = clamp(W * 0.12, 150, 200), prev = keys[keys.length - 1];
      // alacsony ablakban rövidebb átkelés, hogy a katica a fejléc alatt, a képernyőn maradjon
      var up = clamp(yc - s - top - size - 90, 70, half), down = clamp(vh - size - 12 - (yc - s), 80, half);
      var la = idx(marks[n].a), lb = idx(marks[n].b), sa = Math.max(prev.s + 60, s - down), sb = Math.max(sa + 160, s + up);
      if (la <= prev.l) { keys.push({ s: sb, l: lb }); return; }
      keys.push({ s: sa, l: la }, { s: sb, l: lb });
    });
    var tip = keys[keys.length - 1], ci = Math.round(tip.l / STEP);
    while (ci < pts.length - 1 && pts[ci].y < calm + y0) ci++;
    if (calm > tip.s + 120 && ci * STEP > tip.l) keys.push({ s: calm, l: ci * STEP });
    keys.push({ s: Math.max(max, keys[keys.length - 1].s + 1), l: (pts.length - 1) * STEP });
    return { W: W, H: H, size: size, pts: pts, keys: keys, side: side };
  }

  /* ---- 13.3 Gépi változat: repülés a margóban ---- */
  function startFlight() {
    var layer = el('div', 'katica-reteg'), svg = d.createElementNS(NS, 'svg'), bug = el('div', 'katica'), body, route = null;
    layer.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    layer.appendChild(svg); layer.appendChild(bug);
    body = el('div', 'katica__test', bug);
    body.innerHTML = '<svg class="katica__szarnyak" viewBox="0 0 200 200" focusable="false"><path class="katica__szarny" d="M92,88C60,60 14,48 4,72C-6,98 44,122 90,112z"/><path class="katica__szarny katica__szarny--j" d="M108,88C140,60 186,48 196,72C206,98 156,122 110,112z"/></svg>';
    img('favicon.svg', body);
    d.body.appendChild(layer);

    var chunks = [], cur = 0, ang = 90, raf = 0, before = 0, timer = 0, dirNow = 1, height = 0, alive = true, intro = true, introY = 0;

    function draw() {
      var P = route.pts, n = 0;
      svg.textContent = ''; chunks = [];
      svg.setAttribute('width', route.W); svg.setAttribute('height', route.H);
      bug.style.setProperty('--katica', route.size + 'px');
      function add(a, b) {
        var ds = 'M' + P[a].x.toFixed(1) + ',' + P[a].y.toFixed(1);
        for (var i = a + 2; i <= b; i += 2) ds += 'L' + P[Math.min(i, b)].x.toFixed(1) + ',' + P[Math.min(i, b)].y.toFixed(1);
        var len = (b - a) * STEP, id = 'katica-m' + (n++);
        var m = d.createElementNS(NS, 'mask'), mp = d.createElementNS(NS, 'path'), p = d.createElementNS(NS, 'path');
        m.setAttribute('id', id); m.setAttribute('maskUnits', 'userSpaceOnUse');
        m.setAttribute('x', 0); m.setAttribute('width', route.W);
        var ys = P.slice(a, b + 1).map(function (q) { return q.y; }), lo = Math.min.apply(null, ys) - 8;
        m.setAttribute('y', lo); m.setAttribute('height', Math.max.apply(null, ys) + 8 - lo);
        mp.setAttribute('d', ds); mp.setAttribute('class', 'katica-maszk'); mp.setAttribute('stroke-dasharray', len + ' ' + (len + 20));
        p.setAttribute('d', ds); p.setAttribute('class', 'katica-palya');
        p.style.display = 'none';
        m.appendChild(mp); svg.appendChild(m); svg.appendChild(p);
        chunks.push({ a: a * STEP, len: len, p: p, mp: mp, id: id, st: 0 });
      }
      for (var i = 0; i < P.length - 1; i += CHUNK) { // a tiltott darabok kimaradnak
        var e = Math.min(i + CHUNK, P.length - 1), s = -1;
        for (var k = i; k <= e; k++) {
          if (!P[k].hide && s < 0) s = k;
          if (s >= 0 && (P[k].hide || k === e)) { if (k - s > 1) add(s, k); s = -1; }
        }
      }
    }
    function target() {
      var K = route.keys, s = clamp(w.scrollY, 0, K[K.length - 1].s), i = 1;
      while (i < K.length - 1 && K[i].s < s) i++;
      var a = K[i - 1], b = K[i];
      return a.l + (b.l - a.l) * clamp((s - a.s) / (b.s - a.s || 1), 0, 1);
    }
    function pos(l) {
      var P = route.pts, f = clamp(l / STEP, 0, P.length - 1), i = Math.min(Math.floor(f), P.length - 2), t = f - i;
      return { x: P[i].x + (P[i + 1].x - P[i].x) * t, y: P[i].y + (P[i + 1].y - P[i].y) * t, hide: P[i].hide || P[i + 1].hide };
    }
    function paint(landed) {
      var p = pos(cur), show = cur - route.size * 0.42, h = route.size / 2;
      bug.style.transform = 'translate3d(' + (p.x - h).toFixed(1) + 'px,' + (p.y - h).toFixed(1) + 'px,0) rotate(' + (ang + 90).toFixed(1) + 'deg)';
      bug.classList.toggle('is-rejtve', p.hide);
      bug.classList.toggle('is-leszallt', !!landed);
      chunks.forEach(function (c) {
        var st = show <= c.a ? 0 : show >= c.a + c.len ? 2 : 1;
        if (st !== c.st) {
          c.p.style.display = st ? '' : 'none';
          if (st === 1) c.p.setAttribute('mask', 'url(#' + c.id + ')'); else c.p.removeAttribute('mask');
          c.st = st;
        }
        if (st === 1) c.mp.setAttribute('stroke-dashoffset', (c.len - (show - c.a)).toFixed(1));
      });
    }
    function frame(now) {
      raf = 0;
      if (!route) return;
      var dt = before ? Math.min(400, now - before) : 16, goal = target(), vh = w.innerHeight;
      before = now;
      if (intro && (Math.abs(goal - cur) < 24 || Math.abs(w.scrollY - introY) > 40)) intro = false; // görgetéskor nem késlekedik
      // nagy ugrásnál (horgony, End billentyű) a közelből repül be, nem a lap túlsó végéből
      if (!intro && Math.abs(goal - cur) > vh * 2.2) cur = goal - (goal > cur ? 1 : -1) * vh * 1.3;
      var step = (goal - cur) * (1 - Math.exp(-dt / (intro ? 520 : 110)));
      var still = Math.abs(goal - cur) < 0.4;
      if (still) cur = goal; else cur += step;
      if (Math.abs(step) > 0.25) dirNow = step > 0 ? 1 : -1;
      var last = (route.pts.length - 1) * STEP, landed = still && cur >= last - 1, a = pos(cur - 7), b = pos(cur + 7);
      var want = landed ? -90 + route.side * -10 : Math.atan2((b.y - a.y) * dirNow, (b.x - a.x) * dirNow) * 180 / Math.PI;
      var turn = ((want - ang) % 360 + 540) % 360 - 180;
      ang += turn * (1 - Math.exp(-dt / (landed ? 160 : 80)));
      bug.classList.toggle('is-repul', !still);
      paint(landed);
      if (!still || Math.abs(turn) > 0.6) raf = w.requestAnimationFrame(frame); else before = 0;
    }
    function wake() { if (route && !raf && alive) raf = w.requestAnimationFrame(frame); }

    function rebuild(first) {
      if (!alive) return;
      var H = Math.round(d.body.getBoundingClientRect().height);
      height = H;
      route = H - w.innerHeight > 420 ? buildRoute(H) : null;
      layer.style.height = H + 'px';
      layer.classList.toggle('is-kesz', !!route);
      if (!route) return;
      draw();
      var goal = target();
      introY = w.scrollY;
      if (first && w.scrollY < 80) cur = 0;                       // az oldal tetején berepül a lap széléről
      else { cur = first ? Math.max(0, goal - 260) : goal; intro = intro && first; }
      paint(false);
      wake();
    }
    function later() { w.clearTimeout(timer); timer = w.setTimeout(function () { rebuild(false); }, 180); }
    var ro = new ResizeObserver(function () {
      var H = Math.round(d.body.getBoundingClientRect().height);
      if (route && (Math.abs(H - height) > 1 || root.clientWidth !== route.W)) {
        layer.style.height = H + 'px';                            // a réteg sosem lehet magasabb az oldalnál
        layer.classList.remove('is-kesz');                        // amíg mozog az elrendezés, a pálya nem látszik
        later();
      } else if (!route) later();
    });
    function begin() {
      if (!alive) return;
      rebuild(true);
      ro.observe(d.body);
      w.addEventListener('scroll', wake, { passive: true });
      w.addEventListener('resize', later);
    }
    var ready = d.fonts && d.fonts.ready ? d.fonts.ready : Promise.resolve();
    ready.then(function () { if (d.readyState === 'complete') begin(); else w.addEventListener('load', begin, { once: true }); });
    return { stop: function () {
      alive = false; ro.disconnect(); w.clearTimeout(timer); if (raf) w.cancelAnimationFrame(raf);
      w.removeEventListener('scroll', wake); w.removeEventListener('resize', later); w.removeEventListener('load', begin); layer.remove();
    } };
  }

  /* ---- 13.4 Mobil és táblagép: séta a fejléc alján ---- */
  function startWalk() {
    var header = d.querySelector('.site-header');
    if (!header) return { stop: function () {} };
    var line = el('div', 'katica-sav'), clip = el('div', 'katica-sav__nyom', line), dots = el('div', 'katica-sav__pottyok', clip), bug = el('div', 'katica-setal', line);
    line.setAttribute('aria-hidden', 'true');
    img('logo.svg', bug);
    header.appendChild(line);
    var cur = -1, face = 90, dir = 1, raf = 0, before = 0;
    function frame(now) {
      raf = 0;
      var W = root.clientWidth, max = maxScroll(), dt = before ? Math.min(400, now - before) : 16;
      before = now;
      line.classList.toggle('is-kesz', max > 240);
      if (max <= 240) { before = 0; return; }
      var goal = clamp(w.scrollY / max, 0, 1) * (W - 36) + 18, step;
      if (cur < 0) cur = goal;
      step = (goal - cur) * (1 - Math.exp(-dt / 130));
      var still = Math.abs(goal - cur) < 0.3;
      if (still) cur = goal; else cur += step;
      if (Math.abs(step) > 0.08) dir = step > 0 ? 1 : -1;
      face += (dir * 90 - face) * (1 - Math.exp(-dt / 90));
      if (Math.abs(dir * 90 - face) < 1) face = dir * 90;
      bug.style.transform = 'translate3d(' + (cur - 11).toFixed(1) + 'px,0,0) rotate(' + (face + (still ? 0 : Math.sin(cur / 5) * 7)).toFixed(1) + 'deg)';
      var x = cur - 12 - W;                                       // a két ellentétes eltolás miatt a pöttyök egy helyben állnak
      clip.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      dots.style.transform = 'translate3d(' + (-x).toFixed(1) + 'px,0,0)';
      if (!still || face !== dir * 90) raf = w.requestAnimationFrame(frame); else before = 0;
    }
    function wake() { if (!raf) raf = w.requestAnimationFrame(frame); }
    // alacsonyabb fejlécnél annyival lejjebb sétál, hogy a gombokhoz ne érjen hozzá
    function fit() {
      var low = 0;
      Array.prototype.forEach.call(header.querySelectorAll('.brand, .menu-toggle, .site-header__cta'), function (n) { low = Math.max(low, n.getBoundingClientRect().bottom); });
      bug.style.top = clamp(Math.ceil(low + 5 - line.getBoundingClientRect().top), -7, 1) + 'px';
    }
    var ro = new ResizeObserver(function () { fit(); wake(); });
    ro.observe(d.body); ro.observe(header);
    w.addEventListener('scroll', wake, { passive: true });
    wake();
    return { stop: function () { ro.disconnect(); if (raf) w.cancelAnimationFrame(raf); w.removeEventListener('scroll', wake); line.remove(); } };
  }

  /* ---- 13.5 Melyik változat fusson? ---- */
  function choose() {
    if (active) { active.stop(); active = null; }
    if (mqReduce.matches) return;
    active = mqWide.matches ? startFlight() : startWalk();
  }
  function on(mq) { if (mq.addEventListener) mq.addEventListener('change', choose); else if (mq.addListener) mq.addListener(choose); }
  on(mqReduce); on(mqWide);
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', choose); else choose();
})();
