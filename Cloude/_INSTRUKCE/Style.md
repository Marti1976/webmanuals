# STYLE: Vzhled a stavební prvky webu CLDE

Referenční dokument k `style.css` (schválený stav z úkolu 2). Popisuje, jak web vypadá, jaké prvky obsahu existují a jak se zapisují do HTML. Architektura (config, sidebar, generování) je v `Technický_prompt.md`. Živý náhled všech prvků je v `vzor_CDLE.html`.

Platí pravidlo z technického promptu: **žádné inline styly v HTML**. Chybí-li prvek, doplní se do `style.css` po odsouhlasení a zapíše sem.

---

## 1. Základní vzhled

Tmavé téma, jeden akcentní odstín. Světlý režim se nepoužívá.

### 1.1 Barvy (proměnné v `:root`)

| Proměnná | Hodnota | Použití |
|---|---|---|
| `--bg` | `#0a0c0f` | pozadí stránky |
| `--surface` | `#111519` | plochy (callouty, prompty, karty při hoveru, hlavičky tabulek) |
| `--sidebar-bg` | `#0d1117` | pozadí sidebaru |
| `--border` | `#1e2530` | okraje a dělicí čáry |
| `--accent` | `#e8a020` | oranžový akcent: nadpisy, odkazy, aktivní položky, tlačítka |
| `--accent-dim` | `rgba(232,160,32,0.1)` | jemné oranžové podbarvení |
| `--text` | `#f0f6fc` | **hlavní text (bílý)** |
| `--muted` | `#b4bdc7` | vedlejší text (popisky, neaktivní odkazy, tagy), světle šedá |
| `--heading` | `var(--accent)` | **nadpisy (oranžové)** |
| `--white` | `#ffffff` | tučný text, zvýraznění |
| `--green` | `#3fb950` | tip, kladný stav |
| `--blue` | `#79c0ff` | info, odkazy na další díly, odpovědi Claudea |
| `--red` | `#f85149` | nebezpečí, záporný stav |
| `--purple` | `#d2a8ff` | štítek „mobil“ (viz 3.12) |
| `--sidebar-w` | `297px` | výchozí šířka sidebaru (čtenář ji může měnit, viz 2.1) |

Pravidla barev textu:

- Běžný text je bílý, nadpisy `h1`, `h2` oranžové, `h3` bílý.
- Tučný text (`strong`) je čistě bílý.
- Vedlejší text je `--muted`, nikdy tmavší šedá.
- Barvy se mění jen v `:root`, nikde jinde.
- Úvodní hero na indexu: „CLDE" bílé, „Průvodce" oranžové.

### 1.2 Písma

| Použití | Písmo |
|---|---|
| Nadpisy, sidebar, štítky, kód, tlačítka, tagy | IBM Plex Mono |
| Běžný text a popisy | Lora (serif), záloha Georgia |

Fonty se načítají přes Google Fonts v `<head>` každé stránky (viz kostra v technickém promptu).

### 1.3 Velikosti textu

| Prvek | Velikost |
|---|---|
| Odstavec, seznamy | 1 rem |
| Callout, krok | 0,95 rem |
| Sidebar: kapitola / pod díl / sekce | 0,82 / 0,78 / 0,76 rem |
| Tagy, štítky, číslo dílu v kartě | 0,68 až 0,75 rem |
| Patička | 0,72 rem |

Malá písma byla v úkolu 2 záměrně zvětšena kvůli čitelnosti.

### 1.4 Rozměry a rozložení

- Obsah (`.main-content`): max. šířka **1170 px** (původně 880 px, o třetinu širší), vpravo od sidebaru (jeho šířka je proměnná `--sidebar-w`, výchozí 297 px).
- Padding obsahu: 56 × 64 px (desktop), 56 × 24 px (pod 900 px), 48 × 16 px (pod 480 px).
- Společné odsazení řeší jen `.main-content`. Hero, hlavičky sekcí, mřížka karet a patička mají vlastní boční odsazení 0.
- Odstavce nejsou omezené na užší sloupec, vše je na plnou šířku obsahu (rozhodnuto při schválení stylu).
- `.main-content` má `min-width: 0`, aby široké tabulky a kód nerozšiřovaly stránku na mobilu.

### 1.5 Zlomové body

| Šířka | Změna |
|---|---|
| ≥ 900 px | sidebar trvale vlevo |
| < 900 px | sidebar jako vysouvací menu (hamburger ☰ vlevo nahoře), obsah na celou šířku |
| ≥ 700 px | index: 3 sloupce (samostatné karty po třech, skupiny přes celou šířku se 3 pod díly vedle sebe) |
| < 700 px | index: vše pod sebou na výšku (karta, skupina = hlavička a pod ní pod díly pod sebou) |
| ≤ 700 px | blok „Kdy použít / nepoužít" pod sebe |
| ≤ 600 px | menší vnitřní odsazení příkladů a rámečku „Chceš víc?" |

---

## 2. Navigace a rám stránky (generuje `sidebar-init.js`)

Nepíše se do HTML, jen se vloží kontejner. Podrobnosti viz technický prompt.

| Prvek | Kontejner | Poznámka |
|---|---|---|
| Sidebar | `#sidebar` | plochý seznam všech souborů (00, 01, ..., 04, 04a, 04b, 04c, 05 ...), sekce jen u otevřené stránky |
| Hlavička stránky | `#page-header` | `DÍL xx` + značka úrovně + `h1` |
| Rámeček „Chceš víc?" | `#parts-box` | na hlavním dílu odkazy na pod díly, na pod dílu na ostatní díly rodiny |
| Předchozí / další | `#pn` | pořadí `06 → 06a → 06b → 07` |
| Patička | `#site-footer` | text, odkazy a verze z `site` v configu |
| Karty a skupiny dílů indexu | `#index-grid` (s třídou `chapters`) | z `chapters` v configu |
| Odkazy & zdroje na konci indexu | `#resources` | z `site.resources` v configu |
| Řádek pod úvodem indexu | `#hero-meta` | z `site.heroMeta` |
| Progress bar | vytvoří se sám | oranžový proužek nahoře |

### 2.1 Sidebar: stavy

- **Plochý seznam:** všechny soubory (kapitoly i pod díly a, b, c) jsou vždy vidět pod sebou ve stejném stylu (`04 · Základy ovládání`, `04a · Modely a Effort`...). Pod díly nejsou vnořené.
- **Odlišení:** kapitoly mají bílý text, pod díly jsou menší (0,78 rem) a v barvě `--muted`. Odsazení se k tomu nepoužívá.
- Aktivní stránka (kapitola nebo pod díl): oranžová, tučně, oranžový pruh vlevo.
- Sekce stránky (`11b.1`, `11b.2`...): jediné odsazené položky, patří vždy pod právě otevřenou stránku. Při scrollu se zvýrazní ta, ve které čtenář je.

**Šířku sidebaru si čtenář mění sám** (jen od 900 px): úchyt je tenký pruh na pravém okraji (`.sb-resizer`), při najetí se podbarví oranžově. Tažením se šířka mění v rozmezí 220 px až 520 px (na užším okně nejvýš šířka okna minus 480 px, aby zůstal prostor pro obsah). Šipky vlevo a vpravo mění šířku po 16 px, dvojklik vrátí výchozí. Volba se pamatuje v prohlížeči. Na mobilu se úchyt nezobrazuje a výchozí šířka menu platí vždy.

### 2.1a Horní blok sidebaru a hledání

Shora dolů: odkaz **Zpět**, pole **Hledej**, seznam dílů.

- **Zpět:** na indexu `← Zpět na rozcestník` (vede na `../index.html`), na ostatních stránkách `← Zpět na obsah` (vede na index). Oranžový odkaz, dělicí čára pod ním.
- **Pole Hledej** (`.sb-search`): pozadí `--surface`, okraj `--border`, při focusu okraj `--accent`, písmo IBM Plex Mono.
- **Výsledky** (jen na indexu, v `#search-results`): nadpis "Nalezeno", řádek s počtem a dotazem (`.search-head`) a karty `.search-item`: nahoře štítek dílu oranžově (`.si-label`), název (`.si-title`), tagy jako štítky `#tag` (`.si-tags`), shodný tag je zvýrazněný oranžově. Hover karty = oranžový okraj. Zobrazí se nejvýše 8 tagů.
- Při hledání se obsah indexu (`#index-content`) skryje. Na mobilu je pole v otevřeném menu.

### 2.2 Značka úrovně v hlavičce

| Značka | Kdy | Barva |
|---|---|---|
| `Základ` | hlavní díl, který má pod díly | zelená |
| `Podrobně` | pod díl (a, b, c) | modrá |

Díl bez pod dílů značku nemá. Pod díl má navíc nad nadpisem odkaz zpět na hlavní díl.

---

## 3. Stavební prvky obsahu

Vše uvnitř `<div class="content">`, pokud není uvedeno jinak.

### 3.1 Nadpisy a sekce

```html
<h2 id="vytvoreni-projektu">Vytvoření projektu</h2>
<h3>Podnadpis</h3>
```

- `h2` s `id` odpovídajícím záznamu v `page-chapters`. Číslo (`6.1`) před nadpis vloží skript.
- `h3` bez čísla, bílý.
- `h4` přímo v obsahu (`.content > h4`) je nadpis jednotlivého nastavení nebo položky v návodu (díl 03, sekce 3.10). Bílý, s tenkou čárou nad sebou. Pod ním tři odstavce: co to je, jak to funguje a co můžeš zvolit, doporučení. Číslo píše autor do textu (například 3.10.2.1). `h4` uvnitř `.step`, `.example` a `.when` má vlastní styl.

### 3.2 Text, seznamy, inline prvky

```html
<p>Běžný text s <strong>tučným</strong> slovem a <a href="...">odkazem</a>.</p>
<ul><li>Odrážka</li></ul>
<ol><li>Číslovaný bod</li></ol>
<ul class="tl"><li><strong>Tip</strong> — krátké pravidlo</li></ul>
```

| Inline prvek | Zápis | Použití |
|---|---|---|
| Kód | `<code>nazev.js</code>` | názvy souborů, příkazy, hodnoty |
| Klávesa | `<kbd>Ctrl</kbd> + <kbd>K</kbd>` | klávesové zkratky |
| Prvek rozhraní | `<span class="ui">Settings <span class="cz">(nastavení)</span></span>` | tlačítka, menu, záložky, nastavení |
| Zástupné místo | `<span class="ph">[jméno]</span>` | v promptu, co má čtenář nahradit |
| Označení plánu | `<span class="ui">Pro</span>` | funkce, která se na placeném plánu Pro liší od Free (jen tam, kde se opravdu liší) |

`.tl` je seznam tipů se šipkami (krátká pravidla). Prvek rozhraní: EN název je primární a CZ vysvětlení v závorce malými písmeny (viz `prompt_en_cz_terminologie.md`).

### 3.3 Callouty

```html
<div class="callout bl">
  <div class="callout-title">Info</div>
  <p>Text.</p>
</div>
```

| Třída | Barva | Význam |
|---|---|---|
| `callout` (bez další) | oranžová | Pozor |
| `callout bl` | modrá | Info |
| `callout gn` | zelená | Tip |
| `callout rd` | červená | Nebezpečí |

Barva nadpisu callout-title odpovídá barvě pruhu.

### 3.4 Ukázka promptu (s tlačítkem Kopírovat)

```html
<div class="prompt" data-label="Prompt — e-mail s pozváním">
<pre>Napiš e-mail pro [jméno adresáta] o [téma].
Tón: formální, ale přátelský.</pre>
</div>
```

- `data-label` je štítek v záhlaví (výchozí „Prompt").
- Tlačítko Kopírovat (a záhlaví) doplní `sidebar-init.js`. Kopíruje obsah `<pre>`.
- Text píšeš v `<pre>` bez odsazení na začátku řádků, jinak se odsazení zkopíruje.
- Zástupná místa: `<span class="ph">[…]</span>` je dovolený i uvnitř `<pre>`.
- Ukázky promptů jsou v češtině.

### 3.5 Blok kódu / ukázky

```html
<div class="cb copyable">
  <div class="cb-label">Dobře — jedna zpráva</div>
<pre>Text ke zkopírování</pre>
</div>
```

- `cb copyable` = s tlačítkem Kopírovat.
- `cb` bez `copyable` = jen k zobrazení (typicky „špatný příklad", který se kopírovat nemá).

### 3.6 Ukázka odpovědi Claudea

```html
<div class="reply">
  <div class="reply-label">Odpověď Claudea</div>
  <p>Text odpovědi.</p>
</div>
```

Modrý pruh vlevo, aby se odlišila od promptu (oranžový pruh).

### 3.7 Příklad (scénář)

Celek „situace → prompt → výsledek". Stejný rámec pro běžné prompty, Skills i agenty, liší se jen štítek v `example-tag`.

```html
<div class="example">
  <div class="example-head">
    <span class="example-tag">Příklad · Prompt</span>
    <h4>Shrnutí dlouhého textu</h4>
  </div>
  <div class="example-body">
    <p class="ex-label">Situace</p>
    <p>Popis situace.</p>
    <p class="ex-label">Prompt</p>
    <div class="prompt" data-label="Prompt"><pre>…</pre></div>
    <p class="ex-label">Výsledek</p>
    <div class="reply"><div class="reply-label">Odpověď Claudea</div><p>…</p></div>
  </div>
</div>
```

Štítky: `Příklad · Prompt`, `Příklad · Skill`, `Příklad · Agent`. Popisky `ex-label` (Situace, Prompt, Výsledek, Zadání, Postup, Kdy to použít) se volí podle potřeby.

### 3.8 Kdy použít / kdy nepoužít

```html
<div class="when">
  <div class="when-yes"><h4>Kdy použít</h4><ul><li>…</li></ul></div>
  <div class="when-no"><h4>Kdy nepoužít</h4><ul><li>…</li></ul></div>
</div>
```

Dva sloupce (zelený ✓ a červený ✗), na mobilu pod sebou.

### 3.9 Kroky

```html
<div class="steps">
  <div class="step">
    <div class="step-n">1</div>
    <div><h4>Název kroku</h4><p>Popis.</p></div>
  </div>
</div>
```

Na mobilu se číslo kroku přesune nad text.

### 3.10 Tabulky

```html
<div class="table-wrap">
  <table>
    <thead><tr><th>Funkce</th><th>A</th></tr></thead>
    <tbody><tr><td><strong>Něco</strong></td><td class="yes">✓ ano</td></tr></tbody>
  </table>
</div>
```

- Tabulka vždy v `.table-wrap` (posuvný obal pro mobil).
- Stavy buněk: `class="yes"` (zelená), `class="no"` (červená), `class="mid"` (oranžová).

### 3.11 Rámeček „Chceš víc?"

Jen kontejner, obsah generuje init z configu:

```html
<div id="parts-box"></div>
```

Umístění: na konec obsahu stránky, před `#pn`. Zobrazí se jen u kapitoly s pod díly (a u pod dílu). Pod díly mohou mít v configu `desc`, který se v rámečku zobrazí.

### 3.12 Štítky platformy (web / aplikace / mobil)

Malé barevné štítky, které říkají, **na které platformě položka nebo funkce existuje**. Používají se hlavně v díle 03 (průvodce nastavením, srovnání platforem), ale hodí se kdekoli, kde se obsah liší podle zařízení. Barvy jsou schválené a v `:root` je k tomu proměnná `--purple`.

```html
<h3>Platform → API keys <span class="plat plat-web">Jen web</span></h3>
<h3>This computer → Extensions <span class="plat plat-app">Jen aplikace</span></h3>
<p>Notifikace v zařízení <span class="plat plat-mob">Jen mobil</span></p>
<td>Quick Entry <span class="plat plat-app">Aplikace</span></td>
<td>Hlasový režim <span class="plat plat-app">Aplikace</span> <span class="plat plat-mob">Mobil</span> <span class="plat plat-web">Web</span></td>
```

| Třída | Barva | Význam | Text štítku |
|---|---|---|---|
| `plat plat-web` | modrá | web (claude.ai v prohlížeči) | `Jen web` nebo `Web` |
| `plat plat-app` | zelená | desktopová aplikace (Windows, macOS) | `Jen aplikace` nebo `Aplikace` |
| `plat plat-mob` | fialová | mobilní aplikace (Android, iOS) | `Jen mobil` nebo `Mobil` |

Pravidla:

- **Označuje se odchylka.** Položka, která je na všech třech platformách stejně, štítek nemá. Štítek dostane jen to, co je jinde nebo jen někde.
- **Výjimka: průvodce nastavením (díl 03, sekce 3.10).** Tam mají štítky **všechny** položky, včetně těch, které jsou na všech třech platformách (tři štítky vedle sebe). Kombinace se vyjadřují prostým řazením štítků: web + aplikace + mobil, aplikace + mobil, web + aplikace, web + mobil nebo jen jeden (`Jen web`, `Jen aplikace`, `Jen mobil`). Štítek `Beta` se píše stejnou třídou (`plat plat-web` nebo `plat-app`) za název.
- **Text:** „Jen web“, „Jen aplikace“, „Jen mobil“ = existuje pouze tam. Samotné „Web“, „Aplikace“, „Mobil“ = výčet platforem, kde existuje (u položky na dvou platformách se dají dva štítky vedle sebe).
- Štítek se píše **za název položky** (za nadpis, za název nastavení nebo na konec řádku v tabulce).
- Štítky se mohou kombinovat s označením plánu `<span class="ui">Pro</span>`: nejdřív platforma, potom plán.
- „Aplikace“ znamená desktopovou aplikaci Claude. U macOS a Windows platí stejně, rozdíl se uvede v textu.
- Barvy zelená a modrá se používají i jinde (callouty, značky úrovně). Význam štítku platformy poznáš podle slov „Web“, „Aplikace“, „Mobil“ a podle toho, že je to malý štítek za názvem.

### 3.13 Řádek „Ověřeno podle“

Na konci obsahu každé stránky, před zavřením `div.content`:

```html
<p><em>Ověřeno podle: <a href="https://…" target="_blank" rel="noopener">Název zdroje</a>, <a href="…">Další zdroj</a>, 30. 10. 2026.</em></p>
```

Odkazy na oficiální zdroje, na konci datum ověření. Postup ověřování viz `Technický_prompt.md`, kapitola 6.1.

---

## 4. Index (00)

- Hero: štítek, `h1` (bílé „CLDE" + oranžové „Průvodce"), podtitul, řádek `#hero-meta`.
- Vše se generuje z `sidebar-config.js` (kontejner `#index-grid`, třída `chapters`). Pořadí na desktopu: tři samostatné díly vedle sebe, díl s pod díly jako skupina přes celou šířku.
- **Samostatná karta** (díl bez pod dílů): číslo dílu, titulek (oranžový), popis, tagy. Tři vedle sebe.
- **Skupina** (díl s pod díly, `.group`): hlavička přes šířku tří sloupců, ale jen asi poloviční výšky (`.group-head`: číslo, titulek, značka Základ, popis, klikací na hlavní díl) a pod ní rámeček (`.group-frame`) se třemi pod díly vedle sebe (každý je karta bez tagů).
- **Pořadí je dané osnovou**, takže v řadě před skupinou může zůstat prázdné místo. Nepřeskupuje se.
- **Mobil (pod 700 px):** všechno pod sebou na výšku. Skupina = hlavička a pod ní pod díly pod sebou, oddělené čarou.
- Mřížka karet je bez výplně prázdných buněk. Okraje mají karty, ne mřížka.
- Zvýrazněná karta (`highlight: true` v configu) má oranžový pruh vlevo.
- **Odkazy & zdroje** na konci (`#resources`, třída `resources`): tři sloupce (Oficiální zdroje, Učení, Claude Code), na užších displejích pod sebou. Odkazy a poznámky jsou v `site.resources` v configu, ven na http(s) se otevírají v nové záložce.

---

## 5. Vizualizační vzor `vzor_CDLE.html`

**Jen vizuální náhled, ne kód webu.** Jeden samostatný soubor, který ukazuje, jak má web vypadat.

- **Vše je v jednom souboru** (styl, data, skript), takže se otevře i sám, bez dalších souborů.
- Obsahuje: sidebar s odkazem Zpět a polem Hledej, index se skupinami dílů a samostatnými kartami, odkazy & zdroje, stránku dílu (Základ), pod díl (Podrobně), rámeček „Chceš víc?", prev/next, patičku, progress bar, mobilní menu a všechny prvky obsahu z kapitoly 3.
- Data (díly, pod díly, odkazy, záznamy hledání) jsou kopií aktuální osnovy (`sidebar-config.js`, `search-data.js`, `obsah.md`). Hledání ukazuje schválená pravidla: bez ohledu na diakritiku, výsledky seřazené podle shody v názvu, karta s dílem a nejvýše 8 tagy.
- **Vizuálně odpovídá, programově ne.** Sidebar, hledání, přepínání stránek i generování jsou tam napsané vlastním demo skriptem, protože je vše v jednom souboru. Technickému promptu (`Technický_prompt.md`) kód neodpovídá a nesmí se z něj kopírovat. Platí jen vzhled.
- Soubor je označený jako vizualizační vzor na každé obrazovce (příznak vpravo nahoře, červený blok na každé stránce, patička, komentáře v kódu).
- Texty v ukázkách nejsou návod. Vzor se nepoužije ve finálním webu.
- Při změně stylu se upraví `style.css` i vzor, aby vzhled zůstal shodný.

---

## 6. Pravidla pro tvorbu obsahu (shrnutí)

1. Každý prvek vzhledu jen z tříd uvedených výše. Žádné inline styly, žádné vlastní barvy.
2. Texty příkladů a promptů česky. Anglicky jen pojmenované věci, ve formě „EN termín (cz vysvětlení)".
3. Každá stránka má `page-chapters` s `id` odpovídajícími `h2`.
4. Do každé stránky s pod díly patří `<div id="parts-box"></div>` na konec obsahu.
5. Tabulky vždy v `.table-wrap`, ukázky promptů vždy v `.prompt`.
6. Barvy callout: oranžová pozor, modrá info, zelená tip, červená nebezpečí. Význam se nemění.
7. Nový prvek se do webu nepřidává bez odsouhlasení a zápisu do tohoto dokumentu.
8. Platformu položky označuj štítky `.plat` (3.12). Označuje se jen odchylka, položka platná všude štítek nemá.

---

## 7. Stav a návaznost

- **Úkol 2 (styl):** schváleno, uzavřeno.
- **Štítky platformy (3.12):** přidány při práci na díle 03 (`style.css`: `.plat`, `.plat-web`, `.plat-app`, `.plat-mob`, proměnná `--purple`). Štítky jsou přidané i do vizualizačního vzoru `vzor_CDLE.html`.
- **Úkol 3 (hledání):** hotovo, viz `search-data.js`, kapitola 2.1a a technický prompt (kapitola 9).
- **Úkol 4 (osnova):** hotovo, viz `obsah.md` (16 dílů, 18 pod dílů, 34 souborů).
- **Index:** `00_CLDE_index.html` je hotový. Staré testovací soubory (`vzor_index_CDLE.html`, původní `vzor_CDLE.html`) jsou smazané, nahradil je jediný vizualizační vzor.
- **Stránky:** všechny HTML soubory 00 až 15 včetně pod dílů existují (technický prompt, kapitola 8). Které mají obsah, viz `obsah.md`, kapitola 6.
