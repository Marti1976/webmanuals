/* search-engine.js · r2026-12-24 */
// ============================================================
// search-engine.js — logika fulltextového hledání
// ------------------------------------------------------------
// NEUPRAVOVAT RUČNĚ. Soubor je stejný ve všech webech; měnit jen
// výměnou za novou verzi ze segmentu Search (_NASTROJE/).
// U možnosti c se kód vkládá do HTML – proto v něm nesmí být text
// uzavírací značky skriptu (ani v komentáři).
//
// Režim se nastaví v HTML atributem skriptu:
//   script src="search-engine.js" data-search-mode="panel"
//     → píše se do pole v sidebaru na kterékoli stránce, výsledky se
//       ukážou jako karty v panelu přes obsah stránky (možnosti a1, b);
//       panel si vytvoří engine sám; data (search-data.js) musí být
//       načtená na každé stránce
//   script src="search-engine.js" data-search-mode="index"
//     → výsledky na indexu, jinde Enter přesměruje na index s ?q=
//       (možnosti a2 a c, do nových webů se nedávají); data stačí
//       jen na indexu
//   Volitelně data-search-index="00_index.html" = stránka s výsledky
//   (jinak první položka v chapters).
//
// Pořadí skriptů na konci <body>:
//   sidebar-config.js → search-data.js → sidebar-init.js → search-engine.js → toolkit.js
//
// Rozhraní (dodává jiný segment, engine je jen čte):
//   chapters                — seznam stránek ze sidebar-config.js
//                             { num, name, file } (file může mít podsložku);
//                             pod-díly buď jako samostatné položky (num "05a"),
//                             nebo parts: [{ letter: "a", name, file }] u dílu
//   sidebarLayout           — leadingZero: false = čísla bez úvodní nuly;
//                             u b pageNumbers: false = stránky bez čísel
//   #sidebar-search-input   — pole hledání (vykreslí sidebar)
//   window.sidebarClose()   — volitelná funkce sidebaru, zavře ho na mobilu
//   #search-index-content   — obsah indexu, při hledání se schová (režim index)
//   #search-results         — kontejner pro výsledky na indexu (režim index)
//   SEARCH_INDEX            — data ze search-data.js
//
// Prvky, které vytvoří engine sám (režim panel):
//   #search-panel (.search-panel) > .search-panel-inner >
//   .search-panel-bar (.search-panel-title s počtem výsledků
//   + .search-panel-close) a #search-panel-results
//
// Třídy pro styl (vzhled dává Style, oddíl SEARCH): .search-panel
//   .search-panel-inner .search-panel-bar .search-panel-title
//   .search-panel-close .search-head .search-list .search-item
//   .search-item-title .search-item-path .search-item-tags .search-hit
//   .search-more .search-clear .search-target; číslo stránky v kartě
//   .page-number (stejný tvar jako v sidebaru)
//
// ZMĚNY NÁZVŮ:
//   název dílu / souboru  → jen sidebar-config.js (engine si ho vezme sám)
//   číslo dílu            → sidebar-config.js + page v search-data.js
//   nadpis sekce          → HTML + section v search-data.js (opraví nástroj)
//   kotva                 → nikdy neměnit
// ============================================================

(function () {
  'use strict';

  var script = document.currentScript;
  var MODE = (script && script.dataset.searchMode) || 'index';
  var MIN_LEN = 2;          // minimální délka dotazu
  var PAGE_SIZE = 50;       // počet výsledků na jedno zobrazení
  var MAX_TAGS = 8;         // počet tagů na kartě
  var PARAM = 'q';          // parametr v adrese
  var JUMP_KEY = 'search-jump';

  // Základ pro odkazy = složka, ze které je načtený tento skript
  // (u vloženého skriptu složka stránky). Díky tomu sedí odkazy i z podsložky.
  var BASE = new URL('.', (script && script.src) || location.href);

  // ---------- pomocné funkce ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  // malá písmena, bez diakritiky
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }
  // normalizovaný text + mapa pozic zpět do původního textu (pro zvýraznění)
  function normMap(s) {
    var out = '', map = [];
    var chars = Array.from(String(s));
    var pos = 0;
    chars.forEach(function (ch) {
      var n = norm(ch);
      for (var i = 0; i < n.length; i++) { out += n[i]; map.push(pos); }
      pos += ch.length;
    });
    map.push(pos);
    return { text: out, map: map };
  }
  function words(q) {
    return norm(q).split(/\s+/).filter(Boolean);
  }
  function plural(n) {
    if (n === 1) return 'Nalezen 1 výsledek';
    if (n >= 2 && n <= 4) return 'Nalezeny ' + n + ' výsledky';
    return 'Nalezeno ' + n + ' výsledků';
  }
  // seznam stránek; pod díly zapsané jako parts: [{ letter, name, file }] → číslo = num + letter
  var flatChapters = null;
  function getChapters() {
    if (flatChapters) return flatChapters;
    var src = (typeof chapters !== 'undefined' && Array.isArray(chapters)) ? chapters : [];
    flatChapters = [];
    src.forEach(function (c) {
      if (c.file) flatChapters.push(c);              // sekce bez strany (jen nápis) nemá kam vést
      (c.parts || []).forEach(function (p) {
        flatChapters.push({ num: p.num || (c.num + (p.letter || '')), name: p.name, file: p.file });
      });
    });
    return flatChapters;
  }
  // číslo stránky do karty, stejně jako v sidebaru: bez úvodní nuly, když je
  // leadingZero: false; nic, když má web stránky bez čísel (b, pageNumbers: false)
  function pageNumber(n) {
    var set = (typeof sidebarLayout !== 'undefined' && sidebarLayout) || {};
    if (!n || (String(set.option || '').charAt(0) === 'b' && set.pageNumbers === false)) return '';
    var text = set.leadingZero === false ? String(n).replace(/(^|[^0-9])0+(?=[0-9])/g, '$1') : String(n);
    return '<span class="page-number"><span>' + esc(text) + '</span></span> ';
  }
  function getData() {
    return (typeof SEARCH_INDEX !== 'undefined' && Array.isArray(SEARCH_INDEX)) ? SEARCH_INDEX : null;
  }
  function isFile(page) {
    return /\.[a-z0-9]+$/i.test(page) || page.indexOf('/') !== -1;
  }
  function indexFile() {
    if (script && script.dataset.searchIndex) return script.dataset.searchIndex;
    var ch = getChapters();
    return ch.length ? ch[0].file : 'index.html';
  }
  function abs(file) { return new URL(file, BASE).href; }
  function samePage(a, b) {
    var clean = function (u) { return u.split('#')[0].split('?')[0].replace(/\/index\.html$/i, '/'); };
    return clean(a) === clean(b);
  }

  // ---------- příprava záznamů ----------
  var records = null;
  function buildRecords() {
    if (records) return records;
    var data = getData() || [];
    var ch = getChapters();
    var byPage = {};      // číslo dílu i cesta k souboru (rozcestník bez čísla) → díl
    ch.forEach(function (c) { byPage[c.file] = c; });
    ch.forEach(function (c) { if (c.num) byPage[c.num] = c; });
    var fileNames = {};   // název přílohy = její záznam bez kotvy
    data.forEach(function (r) { if (r && r.page && r.title && !r.anchor) fileNames[r.page] = r.title; });
    records = [];
    var pageWhole = {};   // díly, které mají vlastní záznam celé stránky
    data.forEach(function (r, i) {
      if (!r || !r.page || !r.title) return;
      var c = byPage[r.page], file, label, num = '';
      if (c) { file = c.file; label = c.name; num = c.num; }
      else if (isFile(r.page)) { file = r.page; label = 'Příloha' + (fileNames[r.page] ? ' › ' + fileNames[r.page] : ''); }
      else return;                                   // neznámý díl – nahlásí nástroj
      if (c && !r.anchor) pageWhole[c.file] = true;
      records.push({
        order: i, title: r.title, tags: r.tags || [], section: r.section || '',
        anchor: r.anchor || '', file: file, label: label, num: num,
        nt: norm(r.title), ntags: (r.tags || []).map(norm)
      });
    });
    // díly ze sidebaru se hledají automaticky
    ch.forEach(function (c, i) {
      if (pageWhole[c.file]) return;
      records.push({
        order: -1000 + i, title: c.name, tags: [], section: '', anchor: '',
        file: c.file, label: c.name, num: c.num, nt: norm(c.name), ntags: []
      });
    });
    return records;
  }

  // ---------- hledání ----------
  // Volné hledání (skloňování): slovo od 5 písmen se zkusí i bez posledních
  // 1–2 písmen („zaloha“ → „zaloh“ najde i „zálohování“). Volné shody se
  // řadí vždy až za přesné.
  function stems(w) {
    var out = [];
    if (w.length >= 5) out.push(w.slice(0, -1));
    if (w.length >= 6) out.push(w.slice(0, -2));
    return out;
  }
  function matchWord(r, w) {
    if (r.nt.indexOf(w) === 0) return 40;
    if (r.nt.indexOf(w) !== -1) return 30;
    if (r.ntags.indexOf(w) !== -1) return 20;
    if (r.ntags.some(function (t) { return t.indexOf(w) !== -1; })) return 10;
    var st = stems(w);
    for (var i = 0; i < st.length; i++) {
      if (r.nt.indexOf(st[i]) !== -1) return 3;
      if (r.ntags.some(function (t) { return t.indexOf(st[i]) !== -1; })) return 1;
    }
    return 0;
  }
  function search(q) {
    var ws = words(q);
    var full = norm(q).trim();
    if (full.replace(/\s+/g, '').length < MIN_LEN) return null;
    var out = [];
    buildRecords().forEach(function (r) {
      var score = 0, exact = true;
      for (var i = 0; i < ws.length; i++) {
        var s = matchWord(r, ws[i]);
        if (!s) return;                              // každé slovo musí sedět
        if (s < 10) exact = false;
        score += s;
      }
      if (r.nt.indexOf(full) === 0) score += 20;     // název začíná celým dotazem
      out.push({ r: r, score: score, exact: exact });
    });
    out.sort(function (a, b) {
      return (b.exact - a.exact) || (b.score - a.score) || (a.r.order - b.r.order);
    });
    return out;
  }
  // slova pro zvýraznění: dotaz + jeho zkrácené tvary
  function marks(ws) {
    var all = ws.slice();
    ws.forEach(function (w) { all = all.concat(stems(w)); });
    return all;
  }

  // ---------- vykreslení ----------
  function highlight(text, ws) {
    var nm = normMap(text);
    var marks = [];
    ws.forEach(function (w) {
      var from = 0, idx;
      while (w && (idx = nm.text.indexOf(w, from)) !== -1) {
        marks.push([nm.map[idx], nm.map[idx + w.length]]);
        from = idx + w.length;
      }
    });
    if (!marks.length) return esc(text);
    marks.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    marks.forEach(function (m) {
      var last = merged[merged.length - 1];
      if (last && m[0] <= last[1]) last[1] = Math.max(last[1], m[1]); else merged.push(m.slice());
    });
    var html = '', pos = 0;
    merged.forEach(function (m) {
      html += esc(text.slice(pos, m[0])) + '<strong class="search-hit">' + esc(text.slice(m[0], m[1])) + '</strong>';
      pos = m[1];
    });
    return html + esc(text.slice(pos));
  }

  function card(item, ws) {
    var r = item.r;
    var hitTags = r.tags.filter(function (t, i) {
      return marks(ws).some(function (w) { return r.ntags[i].indexOf(w) !== -1; });
    });
    var tags = hitTags.concat(r.tags.filter(function (t) { return hitTags.indexOf(t) === -1; })).slice(0, MAX_TAGS);
    var path = r.label + (r.section && norm(r.section) !== r.nt ? ' › ' + r.section : '');
    return '<a class="search-item" href="' + esc(abs(r.file) + r.anchor) + '">' +
      '<div class="search-item-title">' + highlight(r.title, marks(ws)) + '</div>' +
      '<div class="search-item-path">' + pageNumber(r.num) + esc(path) + '</div>' +
      (tags.length ? '<div class="search-item-tags">' + tags.map(function (t) {
        return '<span' + (hitTags.indexOf(t) !== -1 ? ' class="search-hit"' : '') + '>' + esc(t) + '</span>';
      }).join('') + '</div>' : '') +
      '</a>';
  }

  // head = prvek hlavičky panelu pro počet výsledků; bez něj (režim index) je počet nad kartami
  function render(box, q, shown, head) {
    var res = search(q);
    if (!res) { box.innerHTML = ''; if (head) head.innerHTML = ''; return false; }
    var ws = words(q);
    var shownQ = q.trim();
    var count = res.length ? plural(res.length) + ' pro „<strong>' + esc(shownQ) + '</strong>“'
      : 'Nic nenalezeno pro „<strong>' + esc(shownQ) + '</strong>“. Zkus jiné slovo nebo kratší tvar.';
    if (head) head.innerHTML = count;
    var html = head ? '' : '<div class="search-head">' + count + '</div>';
    if (!res.length) { box.innerHTML = html; return true; }
    var limit = shown || PAGE_SIZE;
    html += '<div class="search-list">' + res.slice(0, limit).map(function (it) { return card(it, ws); }).join('') + '</div>';
    if (res.length > limit) html += '<button type="button" class="search-more">Zobrazit další (' + (res.length - limit) + ')</button>';
    box.innerHTML = html;
    var more = box.querySelector('.search-more');
    if (more) more.addEventListener('click', function () { render(box, q, limit + PAGE_SIZE, head); });
    return true;
  }

  // ---------- adresa (?q=) ----------
  function setUrlQuery(q) {
    try {
      var u = new URL(location.href);
      if (q.trim()) u.searchParams.set(PARAM, q.trim()); else u.searchParams.delete(PARAM);
      history.replaceState(history.state, '', u.href);
    } catch (e) { /* file:// v některých prohlížečích */ }
  }
  function urlQuery() {
    try { return new URL(location.href).searchParams.get(PARAM) || ''; } catch (e) { return ''; }
  }

  // ---------- podbarvení cíle ----------
  function markJump(href) {
    try { sessionStorage.setItem(JUMP_KEY, href); } catch (e) { /* nic */ }
  }
  function showTarget() {
    var want;
    try { want = sessionStorage.getItem(JUMP_KEY); } catch (e) { return; }
    if (!want || !samePage(want, location.href)) return;
    var hash = want.split('#')[1];
    try { sessionStorage.removeItem(JUMP_KEY); } catch (e) { /* nic */ }
    if (!hash) return;
    var el = document.getElementById(decodeURIComponent(hash));
    if (!el) return;
    el.classList.add('search-target');
    setTimeout(function () { el.classList.remove('search-target'); }, 2500);
  }

  // ---------- start ----------
  function init() {
    var input = document.getElementById('sidebar-search-input');
    showTarget();
    window.addEventListener('hashchange', showTarget);
    if (!input) { console.warn('search-engine: chybí #sidebar-search-input'); return; }

    // křížek pro smazání
    var clear = document.createElement('button');
    clear.type = 'button';
    clear.className = 'search-clear';
    clear.setAttribute('aria-label', 'Smazat hledání');
    clear.textContent = '✕';
    clear.hidden = true;
    input.insertAdjacentElement('afterend', clear);

    var here = location.href;
    var onIndex = samePage(abs(indexFile()), here);
    var box = null, content = null, panel = null, head = null;

    if (MODE === 'panel') {
      if (!getData()) console.warn('search-engine: v režimu panel musí být search-data.js na každé stránce');
      panel = document.createElement('div');
      panel.id = 'search-panel';
      panel.className = 'search-panel';
      panel.hidden = true;
      panel.innerHTML = '<div class="search-panel-inner" role="dialog" aria-label="Výsledky hledání">' +
        '<div class="search-panel-bar"><span class="search-panel-title"></span>' +
        '<button type="button" class="search-panel-close" aria-label="Zavřít výsledky">✕</button></div>' +
        '<div id="search-panel-results"></div></div>';
      document.body.appendChild(panel);
      box = panel.querySelector('#search-panel-results');
      head = panel.querySelector('.search-panel-title');
      // klik na pozadí mimo panel = zavřít (dotaz zůstane v poli)
      panel.addEventListener('click', function (e) { if (e.target === panel) panel.hidden = true; });
      panel.querySelector('.search-panel-close').addEventListener('click', function () {
        input.value = ''; update(''); input.focus();
      });
      input.addEventListener('focus', function () { if (head.innerHTML) panel.hidden = false; });
    } else if (onIndex) {
      box = document.getElementById('search-results');
      content = document.getElementById('search-index-content');
      if (!box || !content) { console.warn('search-engine: na indexu chybí #search-results nebo #search-index-content'); }
    }

    function update(q, keepUrl) {
      clear.hidden = !q;
      if (!box) return;
      var active = render(box, q, 0, head);
      if (panel) panel.hidden = !active;
      else if (content) content.hidden = active;
      if (!keepUrl) setUrlQuery(q);
    }

    // kliknutí na výsledek → zapamatovat cíl (podbarvení), zavřít panel a sidebar
    if (box) box.addEventListener('click', function (e) {
      var a = e.target.closest('a.search-item');
      if (!a) return;
      markJump(a.href);
      if (panel) panel.hidden = true;
      if (typeof window.sidebarClose === 'function') window.sidebarClose();
      if (samePage(a.href, location.href)) setTimeout(showTarget, 50);
    });

    input.addEventListener('input', function () { if (box) update(input.value); else clear.hidden = !input.value; });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel && !panel.hidden) { input.value = ''; update(''); }
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { input.value = ''; update(''); return; }
      if (e.key !== 'Enter') return;
      var q = input.value.trim();
      if (q.replace(/\s+/g, '').length < MIN_LEN) return;
      if (!box) {                                    // režim index, jiná stránka než index
        location.href = abs(indexFile()) + '?' + PARAM + '=' + encodeURIComponent(q);
        return;
      }
      update(input.value);
      if (typeof window.sidebarClose === 'function') window.sidebarClose();   // mobil: odkrýt výsledky
      if (MODE === 'index') window.scrollTo(0, 0);
      input.blur();
    });

    clear.addEventListener('click', function () { input.value = ''; update(''); input.focus(); });

    // dotaz z adresy (přesměrování nebo návrat tlačítkem Zpět)
    var q0 = urlQuery();
    if (q0) { input.value = q0; update(q0, true); }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
