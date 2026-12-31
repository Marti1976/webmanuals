/* toolkit.js · r2026-12-28 · STAV: FINAL */
/* Vlastní soubor webu 3d-zaklady */
/* toolkit.js – pomocné funkce stránky. Funguje samo: prvky si najde sám,
   značka (data-toolkit-…) jen pro funkce, které se zapínají u prvku.
   Stránka musí jít číst i bez tohoto skriptu.
   Každá funkce = samostatný oddíl se značkou; stejné značky má oddíl TOOLKIT ve style.css.
   Vypnutí u prvku: data-toolkit-off (vše) nebo data-toolkit-off="copy zoom" (vybrané),
   důvod: data-toolkit-off-reason="…". */

/* ===== TOOLKIT: NASTAVENI ===== */
var TOOLKIT_SETTINGS = {
  site: '3d-zaklady',              // zkratka webu malými písmeny, stejná jako shortName v sidebar-config.js (klíče paměti <site>-toolkit-…)
  fontRange: [-5, 5],           // rozsah A− / A+ v px
  topPosition: 'right',         // tlačítko Nahoru: 'left' | 'right' | 'center'
  printPage: false,             // tlačítko „Tisk / PDF celé stránky“ nahoře na stránce
  keepLongWords: false,         // true = při zalomení se nerozdělí ani dlouhý název s pomlčkou, název souboru a název v běžném textu
  texts: {
    copy: 'Kopírovat',
    copied: 'Zkopírováno ✓',
    copyName: 'Kopírovat název',
    imageSearch: 'Hledat obrázek',
    imageMissing: 'Obrázek zatím chybí – ulož ho pod tímto názvem:',
    clearAll: 'Vymazat vše',
    reset: '⟲ Vymazat uložená nast.',
    hideMenu: 'Skrývat menu',
    font: 'Písmo',
    theme: 'Noc / den',
    settings: 'Nastavení',
    wrap: '↩',
    expandAll: 'Rozbalit vše',
    collapseAll: 'Sbalit vše',
    printPart: 'Tisk této části',
    printPage: 'Tisk / PDF celé stránky',
    save: '💾 Uložit kopii',
    printSheet: 'Tisk listu',
    understood: 'Rozumím',
    yes: 'ANO',
    no: 'NE',
    confirmTitle: 'Pokračovat?',
    top: '↑',
    link: '🔗',
    linkCopied: '✓'
  }
};

(function () {
  'use strict';
  var S = TOOLKIT_SETTINGS, T = S.texts;
  var PREFIX = String(S.site || 'web').toLowerCase() + '-toolkit-';
  var root = document.documentElement;

  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(PREFIX + key);
      if (value === null) localStorage.removeItem(PREFIX + key); else localStorage.setItem(PREFIX + key, value);
    } catch (e) { return null; }
    return null;
  }
  function off(el, name) {
    var n = el.closest('[data-toolkit-off]');
    if (!n) return false;
    var v = n.getAttribute('data-toolkit-off');
    return !v || v.split(/\s+/).indexOf(name) !== -1;
  }
  function button(text, cls, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'toolkit-button' + (cls ? ' ' + cls : '');
    b.textContent = text;
    if (label) { b.setAttribute('aria-label', label); b.title = label; }
    return b;
  }
  function copyText(text, btn, doneText) {
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = doneText || T.copied;
      btn.classList.add('is-done');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('is-done'); }, 1500);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { /* nic */ }
      ta.remove();
    }
  }
  function each(sel, fn, scope) { Array.prototype.forEach.call((scope || document).querySelectorAll(sel), fn); }
  function onEsc(fn) { document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fn(); }); }

  /* ===== TOOLKIT: THEME ===== */
  // Noc / den a A− / A+ (pamatuje volbu); ☾ / ☀ + ⚙ (menu: písmo, vymazat uložená nastavení).
  // Místo: #sidebar-tools (vykreslí Sidebar); bez něj roh stránky vpravo nahoře.
  var defaultTheme = getComputedStyle(root).getPropertyValue('--web-theme-default').trim() || 'night';
  function applyTheme(t) {
    if (t && t !== defaultTheme) root.setAttribute('data-toolkit-theme', t); else root.removeAttribute('data-toolkit-theme');
  }
  function currentTheme() { return root.getAttribute('data-toolkit-theme') || defaultTheme; }
  applyTheme(store('theme'));
  var shift = parseInt(store('font'), 10) || 0;
  function applyFont() {
    shift = Math.max(S.fontRange[0], Math.min(S.fontRange[1], shift));
    if (shift) root.style.setProperty('--toolkit-font-shift', shift + 'px'); else root.style.removeProperty('--toolkit-font-shift');
  }
  applyFont();

  function buildTools() {
    var place = document.getElementById('sidebar-tools');
    var box = document.createElement('div');
    box.className = 'toolkit-tools' + (place ? '' : ' toolkit-tools-corner');
    var themeBtn = button(currentTheme() === 'day' ? '☀' : '☾', 'toolkit-button-theme', T.theme);
    var gear = button('⚙', 'toolkit-button-settings', T.settings);
    gear.setAttribute('aria-expanded', 'false');
    var menu = document.createElement('div');
    menu.className = 'toolkit-menu';
    menu.hidden = true;
    menu.innerHTML = '<div class="toolkit-menu-row"><span>' + T.font + '</span><span>' +
      '<button type="button" class="toolkit-button toolkit-button-font-down" aria-label="Menší písmo">A−</button> ' +
      '<span class="toolkit-font-size"></span> ' +
      '<button type="button" class="toolkit-button toolkit-button-font-up" aria-label="Větší písmo">A+</button></span></div>' +
      '<div class="toolkit-menu-row"><button type="button" class="toolkit-button toolkit-button-reset">' + T.reset + '</button></div>';
    box.appendChild(themeBtn); box.appendChild(gear); box.appendChild(menu);
    (place || document.body).appendChild(box);
    var sizeEl = menu.querySelector('.toolkit-font-size');
    function showSize() { sizeEl.textContent = Math.round(parseFloat(getComputedStyle(root).fontSize)) + ' px'; }
    function close() { menu.hidden = true; gear.setAttribute('aria-expanded', 'false'); }
    themeBtn.addEventListener('click', function () {
      var t = currentTheme() === 'day' ? 'night' : 'day';
      applyTheme(t); store('theme', t === defaultTheme ? null : t);
      themeBtn.textContent = t === 'day' ? '☀' : '☾';
    });
    gear.addEventListener('click', function (e) {
      e.stopPropagation();
      menu.hidden = !menu.hidden; gear.setAttribute('aria-expanded', String(!menu.hidden)); showSize();
    });
    menu.addEventListener('click', function (e) { e.stopPropagation(); });
    menu.querySelector('.toolkit-button-font-down').addEventListener('click', function () { shift--; applyFont(); store('font', shift ? String(shift) : null); showSize(); });
    menu.querySelector('.toolkit-button-font-up').addEventListener('click', function () { shift++; applyFont(); store('font', shift ? String(shift) : null); showSize(); });
    // Vymazat uložená nastavení: smaže hned všechny uložené volby tohoto webu (bez dotazu)
    menu.querySelector('.toolkit-button-reset').addEventListener('click', function () {
      try {
        Object.keys(localStorage).forEach(function (k) { if (k.indexOf(PREFIX) === 0) localStorage.removeItem(k); });
      } catch (e) { /* bez úložiště */ }
      shift = 0; applyFont(); applyTheme(null); themeBtn.textContent = currentTheme() === 'day' ? '☀' : '☾';
      each('.checklist > li.is-checked', function (li) { li.classList.remove('is-checked'); });
      document.dispatchEvent(new CustomEvent('toolkit-reset'));
      close();
    });
    // háček „Skrývat menu“: jen když ho umí sidebar (window.sidebarAutohide) i styl
    if (typeof window.sidebarAutohide === 'function') {
      var hideRow = document.createElement('div');
      hideRow.className = 'toolkit-menu-row';
      hideRow.innerHTML = '<label class="toolkit-menu-check"><span>' + T.hideMenu + '</span><input type="checkbox"></label>';
      menu.insertBefore(hideRow, menu.lastElementChild);
      var hideBox = hideRow.querySelector('input');
      hideBox.checked = window.sidebarAutohide();
      hideBox.addEventListener('change', function () { window.sidebarAutohide(hideBox.checked); close(); });
      document.addEventListener('toolkit-reset', function () { hideBox.checked = window.sidebarAutohide(); });
    }
    document.addEventListener('click', close);
    onEsc(close);
  }

  /* ===== TOOLKIT: COPY ===== */
  // Kopírovat blok: samo u .code-block, .command (bez výzvy) a .ai-prompt; u .output ne.
  // Úsek ve větě: .toolkit-copy (klik zkopíruje); s data-toolkit-copy-number="1" dostane číslo
  // a pod odstavcem vznikne číslované tlačítko.
  function setupCopy() {
    each('.code-block, .command, .ai-prompt', function (box) {
      if (off(box, 'copy')) return;
      var pre = box.querySelector('pre');
      if (!pre) return;
      var b = button(T.copy, 'toolkit-button-copy');
      b.addEventListener('click', function () {
        var clone = pre.cloneNode(true);
        each('.command-prompt', function (p) { p.remove(); }, clone);
        copyText(clone.textContent.replace(/\n$/, ''), b);
      });
      box.appendChild(b);
    });
    each('.toolkit-copy', function (span) {
      if (off(span, 'copy')) return;
      span.setAttribute('role', 'button');
      span.tabIndex = 0;
      span.title = T.copy;
      var go = function () { copyText(span.textContent.trim(), null); span.classList.add('is-done'); setTimeout(function () { span.classList.remove('is-done'); }, 1200); };
      span.addEventListener('click', go);
      span.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      var n = span.getAttribute('data-toolkit-copy-number');
      if (!n) return;
      var mark = document.createElement('span');
      mark.className = 'toolkit-copy-number';
      mark.textContent = n;
      span.insertAdjacentElement('afterend', mark);
      var para = span.closest('p, li, td') || span.parentNode;
      var bar = para.nextElementSibling && para.nextElementSibling.classList.contains('toolkit-copy-buttons') ? para.nextElementSibling : null;
      if (!bar) { bar = document.createElement('div'); bar.className = 'toolkit-copy-buttons'; para.insertAdjacentElement('afterend', bar); }
      var b = button(n + ' · ' + T.copy, 'toolkit-button-copy-part');
      b.addEventListener('click', function () { copyText(span.textContent.trim(), b); });
      bar.appendChild(b);
    });
  }

  /* ===== TOOLKIT: WRAP ===== */
  // Dlouhé řádky kódu: když se nevejdou, přepínač zalomení. Tabulka v .table-scroll:
  // když se nevejde, pod ní čtvereček – zalomí ji na celou šířku a zpět.
  // Příkaz (.command) se zalamuje sám; přepínače a názvy s pomlčkou (--name, Get-Process) se přitom nerozdělí.
  // Zapnutá volba keepLongWords = bez hranice délky, i s tečkou (seznam-aplikaci.json) a i v .syntax, b, strong a code.
  var KEEP = S.keepLongWords ? /^[\w.-]*-[\w.-]*\w[=:]?$/ : /^[\w-]*-[\w-]*\w[=:]?$/;
  function keepWords(code) {
    var texts = [], n, walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
    while ((n = walker.nextNode())) if (n.data.indexOf('-') > -1 && !n.parentNode.closest('.command-prompt')) texts.push(n);
    texts.forEach(function (node) {
      var part = document.createDocumentFragment();
      node.data.split(/(\s+)/).forEach(function (word) {
        if (KEEP.test(word) && (S.keepLongWords || word.length < 25)) {
          var s = document.createElement('span');
          s.className = S.keepLongWords ? 'toolkit-keep-long-word' : 'toolkit-keep-word';
          s.textContent = word;
          part.appendChild(s);
        } else part.appendChild(document.createTextNode(word));
      });
      node.parentNode.replaceChild(part, node);
    });
  }
  function setupWrap() {
    each('.command pre', function (pre) { if (!off(pre.parentNode, 'wrap')) keepWords(pre); });
    if (S.keepLongWords) each('.syntax, .main-content b, .main-content strong, .main-content :not(pre) > code', function (el) {
      if (!off(el, 'wrap') && !el.parentNode.closest('pre, .syntax, b, strong, code')) keepWords(el);
    });
    function check() {
      each('.code-block pre, .command pre, .output pre', function (pre) {
        var box = pre.parentNode;
        if (off(box, 'wrap') || box.classList.contains('code-block-text')) return;
        var b = box.querySelector('.toolkit-button-wrap');
        var over = pre.scrollWidth > pre.clientWidth + 2 || pre.classList.contains('is-wrapped');
        if (over && !b) {
          b = button(T.wrap, 'toolkit-button-wrap', 'Zalomit dlouhé řádky');
          b.addEventListener('click', function () { var w = pre.classList.toggle('is-wrapped'); b.classList.toggle('is-active', w); });
          box.appendChild(b);
        } else if (b) b.hidden = !over;
      });
      each('.table-scroll', function (wrap) {
        if (off(wrap, 'wrap')) return;
        var next = wrap.nextElementSibling;
        var has = next && next.classList.contains('toolkit-table-toggle');
        var over = wrap.scrollWidth > wrap.clientWidth + 2 || wrap.classList.contains('is-wrapped');
        if (over && !has) {
          var bar = document.createElement('div');
          bar.className = 'toolkit-table-toggle';
          var b = button('×', 'toolkit-button-table', 'Zalomit tabulku na šířku');
          b.addEventListener('click', function () { var w = wrap.classList.toggle('is-wrapped'); b.classList.toggle('is-active', w); });
          bar.appendChild(b);
          wrap.insertAdjacentElement('afterend', bar);
        } else if (has) next.hidden = !over;
      });
    }
    check();
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
  }

  /* ===== TOOLKIT: IMAGES ===== */
  // Chybí obrázek → zástupce s názvem souboru a „Kopírovat název“ (+ hledání obrázku).
  // Je obrázek → zvětšení po kliknutí (zavře klik nebo Esc); hledání jen s .toolkit-image-search.
  // Obrázek v kartě (.card-image) má jen zástupce, zvětšení ne: karta bývá celá odkaz.
  function setupImages() {
    var zoom = null;
    function closeZoom() { if (zoom) { zoom.remove(); zoom = null; } }
    onEsc(closeZoom);
    function searchButton(name, alt) {
      var b = button(T.imageSearch, 'toolkit-button-image-search');
      b.addEventListener('click', function () {
        window.open('https://www.google.com/search?tbm=isch&q=' + encodeURIComponent(alt || name.replace(/[_-]+/g, ' ').replace(/\.[a-z]+$/i, '')), '_blank', 'noopener');
      });
      return b;
    }
    each('.image img, .card-image img', function (img) {
      var fig = img.closest('.image, .card-image');
      if (off(fig, 'image')) return;
      var name = (img.getAttribute('src') || '').split('/').pop();
      function missing() {
        if (fig.querySelector('.image-placeholder')) return;
        var ph = document.createElement('div');
        ph.className = 'image-placeholder';
        ph.innerHTML = '<span>' + T.imageMissing + '</span><span class="image-placeholder-name"></span>';
        ph.querySelector('.image-placeholder-name').textContent = img.getAttribute('src') || '';
        var bar = document.createElement('span');
        var b = button(T.copyName, 'toolkit-button-copy-name');
        b.addEventListener('click', function () { copyText(name, b); });
        bar.appendChild(b); bar.appendChild(document.createTextNode(' '));
        bar.appendChild(searchButton(name, img.getAttribute('alt')));
        bar.addEventListener('click', function (e) { e.preventDefault(); });   // tlačítko v kartě-odkazu neotevře odkaz
        ph.appendChild(bar);
        img.replaceWith(ph);
      }
      if (img.complete && img.naturalWidth === 0) missing(); else img.addEventListener('error', missing);
      if (!fig.matches('.image')) return;
      img.addEventListener('click', function () {
        if (off(fig, 'zoom')) return;
        zoom = document.createElement('div');
        zoom.className = 'toolkit-zoom';
        zoom.setAttribute('role', 'dialog');
        var big = document.createElement('img');
        big.src = img.currentSrc || img.src; big.alt = img.alt;
        zoom.appendChild(big);
        zoom.addEventListener('click', closeZoom);
        document.body.appendChild(zoom);
      });
      if (fig.classList.contains('toolkit-image-search')) {
        var cap = fig.querySelector('.image-caption') || fig;
        cap.appendChild(document.createTextNode(' '));
        cap.appendChild(searchButton(name, img.getAttribute('alt')));
      }
    });
    each('.image-placeholder[data-toolkit-image]', function (ph) {
      var name = ph.getAttribute('data-toolkit-image');
      var b = button(T.copyName, 'toolkit-button-copy-name');
      b.addEventListener('click', function () { copyText(name, b); });
      ph.appendChild(b);
    });
  }

  /* ===== TOOLKIT: BAR-CHART ===== */
  // .bar-chart-row s data-toolkit-value="42": délka pruhu v poměru k největší hodnotě v grafu.
  function setupBarChart() {
    each('.bar-chart', function (chart) {
      var rows = chart.querySelectorAll('[data-toolkit-value]');
      var max = 0;
      Array.prototype.forEach.call(rows, function (r) { max = Math.max(max, parseFloat(r.getAttribute('data-toolkit-value')) || 0); });
      Array.prototype.forEach.call(rows, function (r) {
        var bar = r.querySelector('.bar-chart-bar');
        if (bar && max) bar.style.setProperty('--bar-width', (parseFloat(r.getAttribute('data-toolkit-value')) / max * 100) + '%');
      });
    });
  }

  /* ===== TOOLKIT: LINK ===== */
  // 🔗 u nadpisů kapitol (h2 s id) – zkopíruje adresu přímo na kapitolu.
  function setupLink() {
    each('.main-content h2[id]', function (h) {
      if (off(h, 'link')) return;
      var b = button(T.link, 'toolkit-button-link', 'Kopírovat odkaz na kapitolu');
      b.addEventListener('click', function () { copyText(location.href.split('#')[0] + '#' + h.id, b, T.linkCopied); });
      h.appendChild(b);
    });
  }

  /* ===== TOOLKIT: TOGGLE-ALL ===== */
  // Nad skupinou 2 a více rozbalovacích bloků vedle sebe: Rozbalit vše / Sbalit vše.
  function setupToggleAll() {
    each('details', function (d) {
      if (d.previousElementSibling && d.previousElementSibling.tagName === 'DETAILS') return;
      var group = [d], n = d.nextElementSibling;
      while (n && n.tagName === 'DETAILS') { group.push(n); n = n.nextElementSibling; }
      if (group.length < 2 || off(d, 'toggle')) return;
      var bar = document.createElement('div');
      bar.className = 'toolkit-toggle-all';
      var b = button(T.expandAll, 'toolkit-button-toggle-all');
      b.addEventListener('click', function () {
        var open = !group.every(function (x) { return x.open; });
        group.forEach(function (x) { x.open = open; });
        b.textContent = open ? T.collapseAll : T.expandAll;
      });
      bar.appendChild(b);
      d.insertAdjacentElement('beforebegin', bar);
    });
  }

  /* ===== TOOLKIT: OPEN-TARGET ===== */
  // Odkaz nebo hledání vede na kotvu v rozbalovacím bloku: blok (i ty kolem něj) se otevře a stránka na cíl najede.
  function setupOpenTarget() {
    function openTarget() {
      var id = location.hash.slice(1), el = null, opened = false;
      try { el = id && document.getElementById(decodeURIComponent(id)); } catch (e) { return; }   // vadná kotva
      if (!el) return;
      for (var d = el.closest('details'); d; d = d.parentElement && d.parentElement.closest('details')) {
        if (!d.open) { d.open = true; opened = true; }
      }
      if (opened) el.scrollIntoView({ block: 'start' });
    }
    openTarget();
    window.addEventListener('hashchange', openTarget);
  }

  /* ===== TOOLKIT: PRINT ===== */
  // data-toolkit-print u části = tlačítko „Tisk této části“; TOOLKIT_SETTINGS.printPage = tlačítko celé stránky.
  function setupPrint() {
    each('[data-toolkit-print]', function (part) {
      var bar = document.createElement('div');
      bar.className = 'toolkit-print-bar';
      var b = button(T.printPart, 'toolkit-button-print');
      b.addEventListener('click', function () {
        part.classList.add('toolkit-print-target');
        document.body.classList.add('toolkit-printing-part');
        window.print();
        part.classList.remove('toolkit-print-target');
        document.body.classList.remove('toolkit-printing-part');
      });
      bar.appendChild(b);
      part.insertAdjacentElement('beforebegin', bar);
    });
    if (S.printPage) {
      var main = document.querySelector('.main-content');
      if (main) {
        var bar = document.createElement('div');
        bar.className = 'toolkit-print-bar';
        var b = button(T.printPage, 'toolkit-button-print-page');
        b.addEventListener('click', function () { window.print(); });
        bar.appendChild(b);
        main.insertBefore(bar, main.firstChild);
      }
    }
  }

  /* ===== TOOLKIT: TOP ===== */
  // Tlačítko Nahoru: objeví se po posunu o víc než výšku okna.
  function setupTop() {
    var b = button(T.top, 'toolkit-button-top' + (S.topPosition === 'left' ? ' toolkit-button-top-left' : S.topPosition === 'center' ? ' toolkit-button-top-center' : ''), 'Nahoru');
    b.classList.remove('toolkit-button');
    b.hidden = true;
    b.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    document.body.appendChild(b);
    var check = function () { b.hidden = window.scrollY < window.innerHeight; };
    window.addEventListener('scroll', check, { passive: true });
    check();
  }

  /* ===== TOOLKIT: START ===== */
  function start() {
    [buildTools, setupCopy, setupWrap, setupImages, setupBarChart, setupLink, setupToggleAll, setupOpenTarget, setupPrint, setupTop].forEach(function (fn) {
      try { fn(); } catch (e) { if (window.console) console.error('toolkit: ' + fn.name + ' – ' + e.message); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
