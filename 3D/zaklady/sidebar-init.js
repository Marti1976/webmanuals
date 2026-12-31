/* sidebar-init.js · r2026-12-28 */
// ============================================================
// sidebar-init.js — mechanika sidebaru
// ------------------------------------------------------------
// NEUPRAVOVAT RUČNĚ. Soubor je stejný ve všech webech (možnosti a, b);
// u možnosti c je stejný kód vložený v HTML mezi značky
// SIDEBAR-INIT - začátek / konec.
// Měnit jen výměnou za novou verzi ze segmentu Sidebar (_NASTROJE/).
// Data a texty jsou v sidebar-config.js (u c v HTML):
//   sidebarLayout — kód možnosti (a2-1, b2-1, c1-1, c2-1) a popis; volitelně
//                   leadingZero: false (čísla bez úvodní nuly: 1, 5a, 1.1),
//                   u b pageNumbers: false (stránky bez čísel)
//   site          — texty a odkazy webu, šířka, extras, patička
//   chapters      — seznam stránek (pod-díly v parts)
//
// Pořadí skriptů na konci <body>:
//   sidebar-config.js → search-data.js → sidebar-init.js → search-engine.js → toolkit.js
//
// Kontejnery ve stránce (prázdné, plní je tento skript; chybějící se přeskočí):
//   #sidebar  #sidebar-pager  footer.site-footer   (c: jen #sidebar a footer)
//   jen index (a, b): #sidebar-index-cards
// Vykreslí #sidebar-tools (místo pro ☾ a ⚙; naplní toolkit.js).
//
// Rozhraní pro Search: #sidebar-search-input (jen a, b a jen když je na stránce
//   skript s atributem data-search-mode), window.sidebarClose(), chapters.
// Rozhraní pro Style: názvy v _NASTROJE/names_registry.md segmentu Sidebar;
//   hranice mobil/PC = site.breakpoint.
// Skrývání menu i nad touto hranicí (tablet sám, PC podle čtenáře): funguje, jen když
//   ho style.css umí (--sidebar-autohide: 1). Stav = třída sidebar-autohide na <body>.
// Rozhraní pro Toolkit (háček v ⚙): window.sidebarAutohide() vrátí true / false,
//   window.sidebarAutohide(true / false) nastaví; když funkce není, háček se nekreslí.
// Čísla: stránky .page-number, kapitoly .chapter-number (vzhled dává Style).
// V textu webu se neodkazuje čísly kapitol (čísla se dopočítávají).
// ============================================================
(function () {
  'use strict';

  var SCRIPT = document.currentScript;
  // Kořen webu = složka, ze které je načtený tento skript (u vloženého
  // skriptu složka stránky). Díky tomu sedí odkazy i z podsložky (možnost b).
  var ROOT = new URL('.', (SCRIPT && SCRIPT.src) || location.href);

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function href(file) { return esc(new URL(file, ROOT).href); }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }
  function folderOf(file) { var i = String(file).lastIndexOf('/'); return i < 0 ? '' : file.slice(0, i); }
  function err(msg) { if (window.console) console.error('sidebar-init: ' + msg); }
  // id z adresy (#kotva); vadný zápis (např. #100%) nesmí shodit celou stránku
  function hashId() { try { return decodeURIComponent(location.hash.slice(1)); } catch (e) { return ''; } }
  function extLink(h) { return /^https?:/.test(h) ? ' target="_blank" rel="noopener"' : ''; }

  function start() {
    if (typeof sidebarLayout === 'undefined' || typeof site === 'undefined' || typeof chapters === 'undefined') {
      err('chybí sidebarLayout, site nebo chapters – web nemá nastavení podle segmentu Sidebar (nutná rekonstrukce)');
      return;
    }
    // kód možnosti: písmeno = možnost, číslice = počet úrovní v sidebaru
    // (a2-1, b2-1: stránka + h2; c1-1: h2; c2-1: h2 + h3)
    var code = String(sidebarLayout.option || '');
    var option = code.charAt(0);
    if (!/^(a2|b2|c1|c2)-1$/.test(code)) { err('neznámý kód možnosti „' + code + '“ (povolené: a2-1, b2-1, c1-1, c2-1)'); return; }
    var isC = option === 'c';
    var depth = isC ? parseInt(code.charAt(1), 10) : 1;     // kolik úrovní nadpisů je v sidebaru
    var T = site.texts || {};
    // čísla stránek: u b je lze vypnout (pageNumbers: false) – stránky, karty a předchozí/další
    // jsou bez čísla, kapitoly se číslují 01, 02 … (num v chapters zůstává jako označení stránky)
    var pageNums = !(option === 'b' && sidebarLayout.pageNumbers === false);
    // úvodní nula: jedno nastavení pro celý web (leadingZero: false → 1, 5a, 1.1, N1.1); num se nemění
    var zeros = sidebarLayout.leadingZero !== false;
    function shown(n) { return zeros ? String(n) : String(n).replace(/(^|[^0-9])0+(?=[0-9])/g, '$1'); }
    // vnitřní <span> = text čísla; Style ho u šikmého tvaru narovná
    function number(n, cls) { return '<span class="' + cls + '">' + (n ? '<span>' + esc(shown(n)) + '</span>' : '') + '</span>'; }
    function numSpan(n, cls) { return pageNums ? number(n, cls) : ''; }
    var bp = site.breakpoint || 900;
    var desktop = window.matchMedia('(min-width: ' + bp + 'px)');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ---------- seznam stránek (plochý: rodič-stránka, pak její pod-díly) ----------
    var pages = [];
    chapters.forEach(function (c) {
      if (c.file) pages.push({ num: c.num, name: c.name, file: c.file, desc: c.desc, ch: c, part: null });
      (c.parts || []).forEach(function (p) {
        pages.push({ num: c.num + p.letter, name: p.name, file: p.file, desc: p.desc, ch: c, part: p });
      });
    });
    var currentNum = document.body.getAttribute('data-page');
    var cur = null;
    pages.forEach(function (p) { if (p.num === currentNum) cur = p; });
    if (!cur) { err('stránka data-page="' + currentNum + '" není v chapters – sidebar se nevykreslí'); return; }
    var index = pages[0];
    var isIndex = cur === index;

    if (site.title) document.title = site.title;            // záloha: stejný text je v <title> ve stránce

    // ---------- kapitoly otevřené stránky z nadpisů ----------
    // a2-1, b2-1, c1-1: h2.  c2-1: h2 a h3.
    var main = document.querySelector('main.main-content') || document.body;
    var tags = isC && depth === 2 ? ['h2', 'h3'] : ['h2'];
    function headingName(h) {
      var short = h.getAttribute('data-sidebar-label');
      if (short) return short;
      var clone = h.cloneNode(true);
      var old = clone.querySelector('.chapter-number');
      if (old) old.remove();
      return clone.textContent.replace(/\s+/g, ' ').trim();
    }
    var tree = [];                                         // [{h, id, name, num, kids:[…]}]
    var last1 = null;
    Array.prototype.forEach.call(main.querySelectorAll(tags.join(',')), function (h) {
      if (h.closest('#sidebar, .search-panel, .site-footer, #sidebar-index-cards')) return;
      var tag = h.tagName.toLowerCase();
      if (tag === 'h3' && !last1) return;
      if (!h.id) { err('nadpis bez id se do sidebaru nedá: „' + h.textContent.trim() + '“'); return; }
      var node = { h: h, id: h.id, name: headingName(h), kids: [] };
      if (tag === 'h2') {
        node.num = isC ? pad2(tree.length + 1) : isIndex ? '' : (pageNums ? cur.num + '.' : '') + pad2(tree.length + 1);   // index se nečísluje
        tree.push(node); last1 = node;
      } else {
        node.num = last1.num + '.' + pad2(last1.kids.length + 1);
        last1.kids.push(node);
      }
    });

    // číslo stránky u nadpisu stránky (h1) – z data-page, nikdy ručně; index bez čísla
    var h1 = main.querySelector('h1');
    if (h1 && !isIndex && pageNums && !h1.querySelector('.page-number')) {
      var pn1 = document.createElement('span');
      pn1.className = 'page-number';
      pn1.innerHTML = '<span>' + esc(shown(cur.num)) + '</span>';
      h1.insertBefore(pn1, h1.firstChild);
    }

    // odznak čísla u nadpisu (jen u nadpisů zobrazených v sidebaru)
    (function badge(list) {
      list.forEach(function (n) {
        if (n.num && !n.h.querySelector('.chapter-number')) {
          var s = document.createElement('span');
          s.className = 'chapter-number';
          s.innerHTML = '<span>' + esc(shown(n.num)) + '</span>';
          n.h.insertBefore(s, n.h.firstChild);
        }
        badge(n.kids);
      });
    })(tree);

    // ---------- HTML seznamu kapitol ----------
    // úroveň 1 = .sidebar-chapter-1 (h2), úroveň 2 = .sidebar-chapter-2 (h3, jen c2-1)
    function chaptersHtml(list, level) {
      if (!list.length) return '';
      return '<ul class="sidebar-chapter-' + level + '">' + list.map(function (n) {
        return '<li data-sidebar-id="' + esc(n.id) + '"><a class="sidebar-chapter-link" href="#' + esc(n.id) + '">' +
          (n.num ? number(n.num, 'chapter-number') : '') + '<span class="sidebar-text">' + esc(n.name) + '</span></a>' +
          chaptersHtml(n.kids, level + 1) + '</li>';
      }).join('') + '</ul>';
    }
    function pageLink(p, isPart) {
      var active = p === cur;
      var cls = (isPart ? 'sidebar-sublink' : 'sidebar-link') + (active ? ' is-active' : '');
      return '<a class="' + cls + '" href="' + href(p.file) + '"' + (active ? ' aria-current="page"' : '') + '>' +
        numSpan(p.num, 'page-number') + '<span class="sidebar-text">' + esc(p.name) + '</span></a>' +
        (active ? chaptersHtml(tree, 1) : '');
    }

    var listHtml = '';
    if (isC) {
      listHtml = chaptersHtml(tree, 1);
    } else {
      chapters.forEach(function (c) {
        if (c.group) listHtml += '<li class="sidebar-group">' + esc(c.group) + '</li>';
        var own = c.file ? pages.filter(function (p) { return p.ch === c && !p.part; })[0] : null;
        var subs = pages.filter(function (p) { return p.ch === c && p.part; });
        if (!subs.length) { listHtml += '<li class="sidebar-item">' + pageLink(own, false) + '</li>'; return; }
        // sekce s pod-díly: se stranou (má file) nebo bez strany (jen nápis, bez file)
        listHtml += '<li class="sidebar-item sidebar-parent">' + (own ? pageLink(own, false)
          : '<span class="sidebar-label">' + numSpan(c.num, 'page-number') + '<span class="sidebar-text">' + esc(c.name) + '</span></span>') +
          '<ul class="sidebar-sublist">' + subs.map(function (p) { return '<li>' + pageLink(p, true) + '</li>'; }).join('') + '</ul></li>';
      });
      (site.extras || []).forEach(function (x) {
        if (x.group) listHtml += '<li class="sidebar-group">' + esc(x.group) + '</li>';
        listHtml += '<li class="sidebar-item"><a class="sidebar-link sidebar-extra" href="' + href(x.href) + '">' +
          '<span class="sidebar-extra-label">' + esc(x.badge || '') + '</span><span class="sidebar-text">' + esc(x.name) + '</span></a></li>';
      });
    }

    // ---------- sidebar ----------
    var box = document.getElementById('sidebar');
    var hasSearch = !isC && !!document.querySelector('script[data-search-mode]');
    var brand = site.brand || {};
    if (box) {
      box.innerHTML = '<nav class="sidebar" aria-label="Navigace">' +
        '<div class="sidebar-brand">' + (brand.badge ? '<span class="sidebar-badge">' + esc(brand.badge) + '</span>' : '') +
        '<span class="sidebar-brand-name">' + esc(brand.name || site.title || '') +
        (brand.sub ? '<small class="sidebar-brand-sub">' + esc(brand.sub) + '</small>' : '') + '</span>' +
        '<div id="sidebar-tools"></div></div>' +
        '<a class="sidebar-portal" href="' + href(site.portalHref || '../index.html') + '">' + esc(T.portal || '← Zpět na rozcestník') + '</a>' +
        (hasSearch ? '<div class="sidebar-search"><input type="text" id="sidebar-search-input" placeholder="' +
          esc(T.searchPlaceholder || '🔍 Hledat…') + '" autocomplete="off"></div>' : '') +
        '<ul class="sidebar-list">' + listHtml + '</ul></nav>';
    }
    var sidebar = box && box.querySelector('.sidebar');

    // ---------- zvýraznění kapitoly: proměnné (používá je i klik) ----------
    var flat = [];
    (function walk(list, parent) { list.forEach(function (n) { n.parent = parent; flat.push(n); walk(n.kids, n); }); })(tree, null);
    var byId = {};
    flat.forEach(function (n) { byId[n.id] = n; });
    var picked = null;                                     // kapitola vybraná klikem; platí, dokud uživatel neposune

    // ---------- skrývání menu nad hranicí mobil/PC ----------
    // Výchozí: dotykové zařízení (tablet) skrývá, PC ne; volba čtenáře se pamatuje pro celý web.
    // Pod hranicí je menu skryté vždy.
    var hideKey = (site.shortName || 'web') + '-sidebar-autohide';
    var canHide = getComputedStyle(document.body).getPropertyValue('--sidebar-autohide').trim() === '1';
    var touch = window.matchMedia('(hover: none) and (pointer: coarse)');
    var choice = null;                                       // '1' skrývat, '0' neskrývat, null = podle zařízení
    try { choice = localStorage.getItem(hideKey); } catch (e) { /* bez úložiště */ }
    function autohide() { return canHide && (choice === '1' || (choice !== '0' && touch.matches)); }
    var hides = autohide();
    function overlay() { return !desktop.matches || hides; }  // menu se vysouvá přes stránku

    // ---------- vysouvací menu: hamburger, zatmavení, Esc ----------
    var burger = null, backdrop = null;
    function menuState(open) {
      sidebar.classList.toggle('is-open', open);
      document.body.classList.toggle('sidebar-open', open);
      sidebar.inert = overlay() && !open;                    // schované menu přeskočí klávesa Tab i čtečka
      if (backdrop) backdrop.classList.toggle('is-visible', open);
      if (burger) {
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Zavřít menu' : 'Otevřít menu');
        burger.textContent = open ? '✕' : '☰';
      }
    }
    function closeSidebar() { if (sidebar) menuState(false); }
    function openSidebar() { menuState(true); }
    window.sidebarClose = closeSidebar;
    if (sidebar) {
      burger = document.createElement('button');
      burger.type = 'button';
      burger.className = 'sidebar-hamburger';
      burger.setAttribute('aria-label', 'Otevřít menu');
      burger.setAttribute('aria-expanded', 'false');
      burger.textContent = '☰';
      backdrop = document.createElement('div');
      backdrop.className = 'sidebar-backdrop';
      burger.addEventListener('click', function () { sidebar.classList.contains('is-open') ? closeSidebar() : openSidebar(); });
      backdrop.addEventListener('click', closeSidebar);
      document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape' || !sidebar.classList.contains('is-open')) return;
        closeSidebar(); burger.focus();
      });
      sidebar.addEventListener('click', function (e) {
        var a = e.target.closest('a');
        if (!a) return;
        var hash = a.getAttribute('href');
        if (hash && hash.charAt(0) === '#') {                 // kapitola na stejné stránce: skok + aktivace
          var target = document.getElementById(hash.slice(1));
          if (target) {
            e.preventDefault();
            picked = byId[target.id] || null;
            mark(picked);
            target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
            if (history.pushState) history.pushState(null, '', hash);
          }
        }
        if (overlay()) closeSidebar();
      });
      document.body.appendChild(burger);
      document.body.appendChild(backdrop);
      document.body.classList.toggle('sidebar-autohide', hides);
      closeSidebar();
      // přechod přes hranici (otočení tabletu, změna okna): zavřít, ať nezůstane zatmavení
      if (desktop.addEventListener) desktop.addEventListener('change', closeSidebar);
    }

    // ---------- šířka (jen stále viditelné menu): tažítko, šipky, dvojklik = výchozí ----------
    // a, c: jedna šířka pro celý web; b: šířka pro každou stránku zvlášť
    var W = site.width || {};
    var wDef = W.default || 300, wMin = W.min || 220, wMax = W.max || 520;
    var key = (site.shortName || 'web') + '-sidebar-width' + (option === 'b' ? '-' + cur.num : '');
    var width = null;
    try { var sv = parseInt(localStorage.getItem(key), 10); if (sv >= wMin && sv <= wMax) width = sv; } catch (e) { /* bez úložiště */ }
    function clamp(w) { return Math.round(Math.max(wMin, Math.min(wMax, Math.min(w, window.innerWidth * 0.6)))); }
    function applyWidth() {
      var root = document.body;                             // Style má --sidebar-width na <body>
      if (!overlay()) root.style.setProperty('--sidebar-width', (width ? clamp(width) : wDef) + 'px');
      else root.style.removeProperty('--sidebar-width');
    }
    function saveWidth() { try { if (width) localStorage.setItem(key, String(width)); else localStorage.removeItem(key); } catch (e) { /* bez úložiště */ } }
    if (sidebar) {
      var rz = document.createElement('div');
      rz.className = 'sidebar-resizer';
      rz.setAttribute('role', 'separator');
      rz.setAttribute('aria-orientation', 'vertical');
      rz.setAttribute('aria-label', 'Změnit šířku menu');
      rz.title = 'Tažením změníte šířku menu, dvojklik = výchozí šířka';
      rz.tabIndex = 0;
      var move = function (e) { width = clamp(e.clientX); applyWidth(); };
      var up = function () {
        document.removeEventListener('pointermove', move);
        document.removeEventListener('pointerup', up);
        document.body.classList.remove('sidebar-resizing');
        saveWidth();
      };
      rz.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        document.body.classList.add('sidebar-resizing');
        document.addEventListener('pointermove', move);
        document.addEventListener('pointerup', up);
      });
      rz.addEventListener('dblclick', function () { width = null; saveWidth(); applyWidth(); });
      rz.addEventListener('keydown', function (e) {
        if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
        e.preventDefault();
        width = clamp((width || wDef) + (e.key === 'ArrowRight' ? 20 : -20));
        applyWidth(); saveWidth();
      });
      sidebar.appendChild(rz);
    }
    applyWidth();
    window.addEventListener('resize', applyWidth);
    if (desktop.addEventListener) desktop.addEventListener('change', applyWidth);
    if (sidebar && canHide) {
      var setHide = function (value) {
        choice = value;
        try { if (value) localStorage.setItem(hideKey, value); else localStorage.removeItem(hideKey); } catch (e) { /* bez úložiště */ }
        hides = autohide();
        document.body.classList.toggle('sidebar-autohide', hides);
        closeSidebar(); applyWidth();
      };
      window.sidebarAutohide = function (on) {
        if (on !== undefined) setHide(on ? '1' : '0');
        return hides;
      };
      document.addEventListener('toolkit-reset', function () { setHide(null); });   // ⚙ › Vymazat uložená nastavení
    }

    // aktivní stránka viditelná v sidebaru
    var act = sidebar && sidebar.querySelector('.is-active');
    if (act && act.offsetTop > sidebar.clientHeight - 80) sidebar.scrollTop = act.offsetTop - 140;

    // ---------- zvýraznění kapitoly ----------
    // Klik v sidebaru (nebo odkaz s #kotvou při načtení) kapitolu zvýrazní hned
    // a zvýraznění drží, dokud uživatel sám neposune (kolečko, dotyk, klávesy,
    // posuvník). Pak zvýraznění sleduje posun: hranice je ve 30 % výšky okna;
    // v posledním úseku stránky (nejvýš 60 % okna, u krátké stránky jen skutečná
    // délka posunu) se plynule posouvá ke spodnímu okraji, aby šly zvýraznit
    // i krátké kapitoly na konci. Před první kapitolou je zvýrazněná první.
    // Nadřazená položka (h2 nad zvýrazněnou h3) dostane is-open,
    // kapitoly nad zvýrazněnou is-read (postup čtení; vzhled dává Style).
    var links = {};
    var lastId = null;
    function mark(current) {
      if (!current || current.id === lastId) return;
      lastId = current.id;
      Object.keys(links).forEach(function (id) {
        var li = links[id];
        li.classList.remove('is-current', 'is-open', 'is-read');
        if (li.firstChild) li.firstChild.removeAttribute('aria-current');
      });
      for (var n = current; n; n = n.parent) {
        var li = links[n.id];
        if (!li) continue;
        li.classList.add(n === current ? 'is-current' : 'is-open');
        if (n === current && li.firstChild) li.firstChild.setAttribute('aria-current', 'location');
      }
      flat.slice(0, flat.indexOf(current)).forEach(function (n) {
        var li = links[n.id];
        if (li && !li.classList.contains('is-open')) li.classList.add('is-read');
      });
      var li2 = links[current.id];
      if (li2 && sidebar) {
        var r = li2.getBoundingClientRect(), s = sidebar.getBoundingClientRect();
        if (r.top < s.top + 60) sidebar.scrollTop += r.top - s.top - 60;
        else if (r.bottom > s.bottom - 20) sidebar.scrollTop += r.bottom - s.bottom + 20;
      }
    }
    function spy() {
      if (picked) { mark(picked); return; }
      var doc = document.documentElement;
      var H = window.innerHeight;
      var maxScroll = doc.scrollHeight - H;                 // jak daleko jde stránka posunout
      var rest = maxScroll - window.scrollY;                 // kolik zbývá do konce
      var zone = Math.min(H * 0.6, maxScroll);
      var line = H * 0.3;
      if (zone > 4 && rest < zone) line += (1 - Math.max(0, rest) / zone) * (H - line - 8);
      var current = flat[0];
      flat.forEach(function (n) { if (n.h.getBoundingClientRect().top <= line) current = n; });
      mark(current);
    }
    function release() { if (picked) { picked = null; spy(); } }
    if (sidebar && flat.length) {
      Array.prototype.forEach.call(sidebar.querySelectorAll('li[data-sidebar-id]'), function (li) { links[li.getAttribute('data-sidebar-id')] = li; });
      var hashNode = byId[hashId()];
      if (hashNode) picked = hashNode;                       // příchod na #kotvu = jako klik
      window.addEventListener('scroll', spy, { passive: true });
      window.addEventListener('resize', spy);
      window.addEventListener('load', spy);                  // obrázky mění výšku stránky
      ['wheel', 'touchstart'].forEach(function (ev) { window.addEventListener(ev, release, { passive: true }); });
      document.addEventListener('keydown', function (e) {
        if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| )$/.test(e.key) && !e.target.closest('input, textarea')) release();
      });
      document.addEventListener('pointerdown', function (e) {   // posuvník okna / klik do obsahu
        if (!e.target.closest('#sidebar')) release();
      });
      window.addEventListener('hashchange', function () {
        var n = byId[hashId()];
        if (n) { picked = n; mark(n); } else { picked = null; spy(); }   // Zpět na začátek stránky: podle skutečného místa
      });
      setTimeout(spy, 0);                                    // až po vykreslení karet a patičky
    }

    // ---------- index (a, b): karty dílů ----------
    if (!isC && isIndex) {
      var cards = document.getElementById('sidebar-index-cards');
      if (cards) {
        var out = '';
        var card = function (p) {
          return '<a class="sidebar-card" href="' + href(p.file) + '">' +
            numSpan(p.num, 'page-number') +
            '<span class="sidebar-card-title">' + esc(p.name) + '</span>' +
            (p.desc ? '<span class="sidebar-card-desc">' + esc(p.desc) + '</span>' : '') + '</a>';
        };
        chapters.forEach(function (c) {
          if (c.file === index.file) return;
          if (c.group) out += '<div class="sidebar-cards-group">' + esc(c.group) + '</div>';
          var own = pages.filter(function (p) { return p.ch === c && !p.part; })[0];
          var subs = pages.filter(function (p) { return p.ch === c && p.part; });
          if (!subs.length) { out += card(own); return; }
          // skupina: vždy nadpis, pod ním karty; díl s vlastní stránkou má kartu první (sidebar-card-main)
          out += '<div class="sidebar-card-family"><div class="sidebar-card-family-head">' + numSpan(c.num, 'page-number') +
            '<span class="sidebar-card-title">' + esc(c.name) + '</span></div><div class="sidebar-card-family-parts">' +
            (own ? card(own).replace('class="sidebar-card"', 'class="sidebar-card sidebar-card-main"') : '') + subs.map(card).join('') + '</div></div>';
        });
        cards.innerHTML = out;
      }
    }

    // ---------- předchozí / další ----------
    // a: index → 01 → … → poslední → „Zpět na obsah“ (index).
    // b: jen uvnitř jedné části (složky); poslední stránka části → „Zpět na rozcestník webu“; na rozcestníku nic.
    // c: není.
    var pn = document.getElementById('sidebar-pager');
    if (pn && !isC && !(option === 'b' && isIndex)) {
      var seq = option === 'b' ? pages.filter(function (p) { return p !== index && folderOf(p.file) === folderOf(cur.file); }) : pages;
      var i = seq.indexOf(cur);
      var prev = isIndex ? null : seq[i - 1] || null;
      var next = seq[i + 1] || null;
      var link = function (p, cls, text) { return '<a class="' + cls + '" href="' + href(p.file) + '">' + text + '</a>'; };
      var named = function (p) { return numSpan(p.num, 'page-number') + '<span class="sidebar-text">' + esc(p.name) + '</span>'; };
      var homeText = T.lastNext || (option === 'b' ? 'Zpět na rozcestník webu' : 'Zpět na obsah');
      pn.innerHTML = '<nav class="sidebar-pager" aria-label="Předchozí a další díl">' +
        (prev ? link(prev, 'sidebar-pager-prev', '← ' + named(prev)) : '<span></span>') +
        (next ? link(next, 'sidebar-pager-next', named(next) + ' →')
              : link(index, 'sidebar-pager-next sidebar-pager-home', esc(homeText) + ' →')) +
        '</nav>';
    }

    // ---------- patička (jedna řádka: vlevo · střed · vpravo) ----------
    var f = document.querySelector('footer.site-footer');
    var F = site.footer;
    if (f && F) {
      var fl = (F.links || []).map(function (l) {
        var ext = extLink(l.href);
        return '<a href="' + (ext ? esc(l.href) : href(l.href)) + '"' + ext + '>' + esc(l.text) + '</a>';
      }).join(' · ');
      f.innerHTML =
        '<span class="footer-left">© ' + esc(F.year) + ' · verze ' + esc(F.version) + ' · vytvořeno ' + esc(F.created) + '</span>' +
        '<span class="footer-center">' + esc(F.text || site.title || '') + (fl ? ' · ' + fl : '') + '</span>' +
        '<span class="footer-right">aktualizováno ' + esc(F.updated) + '</span>';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

// ===== UKAZATEL-CTENI - začátek =====
/* reading-progress.js · r2026-12-24 */
// NEUPRAVOVAT RUČNĚ. Měnit jen výměnou celého bloku za originál ze segmentu Ukazatel čtení (_NASTROJE/).
// Proužek průběhu čtení: zapisuje do prvku #reading-progress, kolik stránky je přečteno
// (proměnná --reading-progress, 0 až 1); délku z ní počítá styl.
// Samostatný blok: nesahá na nic jiného; bez prvku #reading-progress ve stránce nic nedělá.
(function () {
  'use strict';
  function readingProgress() {
    var bar = document.getElementById('reading-progress');
    if (!bar) return;
    function update() {
      var d = document.documentElement;
      var h = d.scrollHeight - d.clientHeight;          // jak daleko jde stránka posunout
      bar.style.setProperty('--reading-progress', h > 0 ? Math.min(1, d.scrollTop / h) : 0);
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', readingProgress);
  else readingProgress();
})();
// ===== UKAZATEL-CTENI - konec =====
