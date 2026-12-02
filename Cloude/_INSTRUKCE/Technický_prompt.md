# TECHNICKÝ PROMPT: Kostra webu CLDE (sidebar, config, styl, hledání)

Referenční technický dokument. Popisuje architekturu kostry webu "CLDE — Průvodce Claude (česky)". Platí pro veškerou práci na HTML stránkách projektu. Vychází z logiky ověřené na jiném projektu (převzata je jen mechanika, nikoli vzhled ani názvosloví).

---

## 1. Hlavní princip: JEDNO MÍSTO PRO KAŽDOU VĚC

Cíl: oprava jedné věci se provádí na jednom místě a projeví se všude. Žádný společný prvek se nesmí psát natvrdo do jednotlivých HTML souborů.

| Co | Kde se mění | Nikdy |
|---|---|---|
| Pořadí, názvy a soubory kapitol | `sidebar-config.js` (`chapters`) | v HTML, v indexu, ve sidebaru ručně |
| Pod díly a, b, c (soubory) | `sidebar-config.js` (`chapters[].parts`) | v HTML |
| Popisy a tagy karet na indexu | `sidebar-config.js` (`desc`, `tags`) | v HTML indexu |
| Patička, verze, odkazy v patičce | `sidebar-config.js` (`site`) | v HTML |
| Řádek "x dílů · Česky · ..." na indexu | `sidebar-config.js` (`site.heroMeta`) | v HTML |
| Předpona `<title>` | `sidebar-config.js` (`site.shortTitle`) | v HTML |
| Hlavička stránky (DÍL xx + h1) | generuje `sidebar-init.js` z configu | v HTML |
| Sidebar, hamburger, prev/next, progress bar | generuje `sidebar-init.js` | v HTML |
| Barvy, fonty, rozměry, vzhled všeho | `style.css` (proměnné v `:root`) | inline `style=""` v HTML |
| Sekce uvnitř stránky (podkapitoly 1.1, 1.2) | `<script id="page-chapters">` v dané stránce | v configu |
| Záznamy pro hledání (názvy, pojmy, tagy CZ i EN) | `search-data.js` | v HTML, v configu |
| Texty a adresa odkazu Zpět, rozcestník (`../index.html`), text v poli hledání | `sidebar-config.js` (`site`) | v HTML |
| Odkazy & zdroje na konci indexu | `sidebar-config.js` (`site.resources`) | v HTML indexu |

Pravidlo pro tvorbu: jakmile se při práci objeví prvek, který se opakuje ve více souborech, patří do `sidebar-config.js` (data), `sidebar-init.js` (generování) nebo `style.css` (vzhled). Inline styly v HTML se nepoužívají.

---

## 2. Soubory kostry

| Soubor | Role |
|---|---|
| `sidebar-config.js` | Data: `site` (společné texty) a `chapters` (kapitoly + pod díly). Jen data, žádná logika. |
| `sidebar-init.js` | Logika: generuje vše společné. Čte `chapters` a `site`. |
| `style.css` | Veškerý vzhled. Tmavé téma, IBM Plex Mono + Lora, akcent `#e8a020`. |
| `Technický_prompt.md` | Tento dokument. |
| `search-data.js` | Data hledání: pole `SEARCH_INDEX`, `page` = číslo dílu. Základ je hotový pro celou osnovu (díly 00 až 15 a jejich pod díly), sekce se doplňují s psaním dílů. Viz kapitola 9. |
| `obsah.md` | Schválená osnova: soubory, poznámky k obsahu, priority, co ověřit. Config i `search-data.js` jsou s ní sjednocené. |
| `style.md` | Popis vzhledu a stavebních prvků (schválený styl z úkolu 2). |
| `vzor_CDLE.html` | Vizualizační vzor: samostatný soubor, jen náhled vzhledu. Vizuálně sedí, programově neodpovídá tomuto promptu. Do finálního webu nepatří a kód z něj se nekopíruje. |

Existuje všech 34 HTML souborů podle `obsah.md` (`00_CLDE_index.html` a díly 01 až 15 včetně pod dílů). Index se generuje z configu. Díly mají kostru (hlavička, navigace, patička) a postupně se doplňují obsahem (aktuální stav viz `obsah.md`, kapitola 6, a kapitola 8 níže).

---

## 3. Struktura: kapitola, pod díly a/b/c, sekce

Tři úrovně, každá má jasné místo:

1. **Kapitola** = jeden HTML soubor (`06_CLDE_projekty.html`). Definována v `chapters` v configu. Je to hlavní díl se základním návodem.
2. **Pod díl** (a, b, c...) = další samostatný HTML soubor patřící ke kapitole, s příklady a detaily pro složitější případy. Definován v `chapters[].parts`. Hlavní díl existuje vždy, pod dílů může být žádný, jeden nebo více.
3. **Sekce** = nadpis `h2` uvnitř HTML souboru (kapitoly i pod dílu). Definována lokálně v `page-chapters` JSON té stránky.

### 3.1 Zápis pod dílů v configu

```js
{
  num: '07', name: 'Skills & Konektory', file: '07_CLDE_skills.html',
  parts: [
    { letter: 'a', name: 'Příklady použití Skills', file: '07a_CLDE_skills_priklady.html' },
    { letter: 'b', name: 'Konektory do detailu',    file: '07b_CLDE_skills_konektory.html' }
  ]
}
```

- `letter` = malé písmeno `a`, `b`, `c`... v abecedním pořadí bez mezer.
- Číslo pod dílu = `num + letter` (`07a`). Toto je i hodnota `data-page` v jeho HTML.
- Název souboru pod dílu: `<num><letter>_CLDE_<slug>.html` (ASCII, malá písmena, podtržítka). Je to navržená konvence, která se potvrdí v úkolu 4.
- `desc` a `title` lze u pod dílu uvést také, `desc` se zatím na indexu nepoužívá (karta ukazuje pod díly jako štítky).

### 3.2 Chování v sidebaru

- Pořadí shora: odkaz **Zpět**, pole **Hledej**, seznam kapitol (detaily v kapitole 9.1).
- Seznam kapitol (00 až xx) je vždy celý.
- Seznam je **plochý a vždy celý**: všechny soubory (kapitoly i pod díly) pod sebou ve stejném stylu, `00, 01, ... 04, 04a, 04b, 04c, 05 ...`. Pod díly se nevnořují pod kapitolu.
- Odsazení pod položkou je vyhrazené jen pro **sekce stránky** (`page-chapters`). Zobrazí se pod aktuálně otevřenou stránkou (kapitolou nebo pod dílem), jinde ne.
- Pod díly se od kapitol liší jen vzhledem (třída `is-part`: menší a tlumenější text), ne odsazením.
- **Šířka sidebaru:** výchozí hodnota je jen v `style.css` (`--sidebar-w`). Čtenář ji může změnit tažením za pravý okraj (`sidebar-init.js` přidá úchyt `.sb-resizer`, jen od 900 px, rozmezí 220 až 520 px, nejvýš šířka okna minus 480 px). Volba se ukládá do `localStorage` (klíč `clde-sidebar-w`, vše v `try/catch`), dvojklik vrací výchozí, šipky mění o 16 px. Na mobilu se přepsání neuplatní.
- Pokud stránka nemá `page-chapters`, sekce se nezobrazí.

### 3.3 Pořadí prev/next

Plochý seznam: `06 → 06a → 06b → 07`. Pod díly se prochází hned po hlavním dílu.

---

## 4. Sekce uvnitř stránky (`page-chapters`)

Do každého HTML (kapitola i pod díl):

```html
<script type="application/json" id="page-chapters">
{
  "chapters": [
    { "id": "co-jsou-projekty", "name": "Co jsou projekty" },
    { "id": "vytvoreni",        "name": "Vytvoření projektu" }
  ]
}
</script>
```

- `id` musí přesně odpovídat `id` nadpisu: `<h2 id="co-jsou-projekty">Co jsou projekty</h2>`.
- Číslo (`num`) se doplní automaticky: kapitola 06 → `6.1`, `6.2`...; pod díl 06a → `6a.1`, `6a.2`.... Ručně ho lze přepsat polem `num`, což se nedoporučuje.
- `sidebar-init.js` sám vloží číslo před `h2` (`.h2-num`), nepíše se do HTML.
- Pokud `id` v JSON nemá odpovídající nadpis, v sidebaru bude odkaz bez cíle. Kontrolovat při tvorbě.

---

## 5. Cílová kostra HTML stránky

```html
<!DOCTYPE html>
<html lang="cs">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CLDE</title> <!-- přepíše init: "CLDE · název" -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;500;600&family=Lora:ital,wght@0,400;0,600;0,700;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body data-page="06">
<div id="sidebar"></div>
<div class="container">
  <div class="main-content">

    <div id="page-header"></div>

    <div class="content">
      <h2 id="...">...</h2>
      ...
    </div>

    <div id="parts-box"></div> <!-- jen u kapitol s pod díly a u pod dílů -->
    <div id="pn"></div>
    <div id="site-footer"></div>

  </div>
</div>

<script type="application/json" id="page-chapters">{ "chapters": [ ... ] }</script>
<script src="sidebar-config.js"></script>
<script src="sidebar-init.js"></script>
</body>
</html>
```

Kostra pro index (`00`): místo `#page-header` a `.content` má hero a kartu se seznamem:

- `<div class="hero">...<div class="hero-meta" id="hero-meta"></div></div>`
- `<div class="chapters" id="index-grid"></div>` (karty a skupiny dílů generuje init z configu, viz `style.md`, kapitola 4).
- `<div id="resources"></div>` (odkazy & zdroje na konci, z `site.resources`).

Pořadí `<script>` je pevné: nejdřív `sidebar-config.js`, potom `sidebar-init.js`.

---

## 6. Obsahová a typografická pravidla pro stránky

- Texty příkladů a promptů: pouze česky. Angličtina jen u konkrétních pojmenovaných věcí (UI prvky, parametry, termíny).
- Terminologie: formát **"EN termín (cz vysvětlení)"**, CZ v závorce malými písmeny. Podrobně viz `prompt_en_cz_terminologie.md`.
- Důraz na maximum příkladů: konkrétní prompty, použití Skills, agentů apod.
- Věcné informace (limity, plány, funkce, ceny, názvy a umístění nastavení, dostupnost) se **vždy ověřují**, nikdy se nepíší z paměti. Žádné domněnky ani fabulace. Postup viz 6.1.
- Vzhled a stavební prvky (callouty, ukázky promptů, příklady, kroky, tabulky...): viz `style.md`. Prvek, který tam není, se nepoužívá.
- Žádné inline styly. Pokud chybí prvek, který je potřeba, doplní se po odsouhlasení do `style.css` i `style.md` (zapsat), krátká poznámka sem a případně do vzoru `vzor_CDLE.html`.
- **Označení platformy:** položky, které existují jen na některé platformě (web, desktopová aplikace, mobil), se označují štítky `.plat` (`plat-web`, `plat-app`, `plat-mob`), viz `style.md`, kapitola 3.12. Označuje se jen odchylka, výjimkou je průvodce nastavením v díle 03 (3.10), kde se označují všechny položky.
- **Označení plánu:** funkce, která se na plánu Pro liší od Free, se označí `<span class="ui">Pro</span>` (jen tam, kde se opravdu liší), viz `style.md`, kapitola 3.2.
- **Hlas textu:** věcně a konkrétně, žádné marketingové fráze. Vysvětlení je celé česky, angličtina jen pro přesné názvy v aplikaci (citace z rozhraní se překládají). Nepoužívají se vyhýbavé formulace („zřejmě“, „možná“, „zjisti si sám“): co není jisté, se ověří. Údaj, který autor vyzkoušel, ale oficiální zdroj ho nepotvrzuje, se uvede výslovně jako **„Neověřeno oficiálním zdrojem (zkušenost autora): …“**.

### 6.1 Ověřování

1. **Pořadí zdrojů:** (a) rozhraní aplikace (snímky autora, texty u nastavení), (b) oficiální nápověda `support.claude.com`, (c) ceník a stránka stahování (`claude.com/pricing`, `claude.com/download`), (d) stránky produktů, `docs.claude.com`, `code.claude.com/docs`, oficiální blog. Zpravodajské a komunitní zdroje jen jako doplněk a v textu označené jako neoficiální.
2. **Postup:** název nebo text nastavení vezmi ze snímku. Fakt o plánu, limitu, dostupnosti, regionu nebo betě najdi v oficiálním zdroji (`web_search`, potom `web_fetch` na nalezený odkaz; `web_fetch` otevře jen URL, která se objevila ve výsledcích nebo v zadání). Zjisti datum zdroje, u starších ověř druhým zdrojem.
3. **Rozpor zdrojů:** napsat autorovi a v textu uvést (callout). Ceník a stránka produktu mají přednost před starším článkem.
4. **Zápis:** na konci stránky řádek „Ověřeno podle: odkazy, datum“ (viz `style.md`, kapitola 3.13). Zdroje použité u dílů 01 až 03 jsou v `obsah.md`, kapitola 5b.

---

## 7. Pravidla spolupráce (z projektových instrukcí)

1. Provádět jen zadané. Lepší řešení nejdřív navrhnout a počkat.
2. Žádné změny existujících souborů bez výslovného souhlasu.
3. Žádné nové soubory bez důvodu. Návrh a odsouhlasení.
4. Při nejasnosti se zeptat, nehádat.
5. Vlastní doplnění označit jako předpoklad.
6. Po každém zásahu stručné shrnutí: co, kde, proč.
7. Před rozsáhlou nebo nevratnou akcí vyžádat potvrzení. Postup po jednotlivých dílech, po každém potvrzení.
8. Vzorové soubory z jiných projektů jsou jen reference. Z nich se nepřebírají texty, barvy, fonty ani názvy.
9. Hospodárnost: co nejméně tokenů a kroků. Při ztrátě přehledu nebo příliš velkém kontextu to oznámit.
10. Před psaním každého dílu nejdřív návrh osnovy (sekce, příklady, co ověřit, otevřené otázky) a počkat na schválení.
11. Nový prvek vzhledu jen po schválení a zapsat ho (viz kapitola 6).

---

## 8. HTML soubory: kostra a doplnění obsahu

Existuje 34 HTML souborů podle `obsah.md`: finální `00_CLDE_index.html` a díly 01 až 15 včetně pod dílů (33 souborů). Všechny používají sdílené `style.css`, `sidebar-config.js` a `sidebar-init.js`, index navíc `search-data.js`. Které díly už mají obsah, je v `obsah.md`, kapitola 6.

**Co kostra dílu obsahuje:**
- `<body data-page="…">` (číslo dílu z configu, u pod dílů včetně písmene, např. `06a`),
- `#sidebar` (odkaz Zpět, pole Hledej, plochý seznam všech dílů a pod dílů),
- `#page-header` (štítek `DÍL xx`, značka Základ nebo Podrobně, odkaz na hlavní díl u pod dílů, název),
- `#pn` (předchozí a další, pořadí `06 → 06a → 06b → 06c → 07`),
- `#site-footer`.

**Co kostra dílu neobsahuje, dokud se nepíše:** žádný obsah (`div.content`), žádné sekce (`page-chapters`) a žádný rámeček "Chceš víc?" (`#parts-box`).

**Jak se dílu přidává obsah** (při psaní každého dílu, po jednom, s potvrzením):
1. Mezi `#page-header` a `#pn` vložit `<div class="content">` s prvky ze `style.md`.
2. Doplnit `<script type="application/json" id="page-chapters">` se sekcemi (`id` = `id` nadpisů `h2`).
3. U kapitol s pod díly přidat `<div id="parts-box"></div>` na konec obsahu (před `#pn`).
4. Doplnit záznamy dílu do `search-data.js` (kapitola 9.4) a ověřit kotvy.
5. Přidat řádek "Ověřeno podle: odkaz, datum".
6. Zkontrolovat (kapitola 9.4) a předat se shrnutím.

**Index (`00_CLDE_index.html`):** obal `#index-content` (hero, karty a skupiny dílů, odkazy & zdroje), `#search-results` (výsledky hledání), `#site-footer`. Pořadí skriptů: `sidebar-config.js`, `search-data.js`, `sidebar-init.js`.

---

## 9. Hledání (`search-data.js`) a horní blok sidebaru

Hledání je jednoduché. Logika je převzatá z vzoru "3D tisk (Kobra X)" (1 127 záznamů, 19 stránek, v průměru 4 tagy na záznam). Převzata je jen mechanika, ne texty ani vzhled. Návrhy z první verze této kapitoly jsou schválené a zapsané jako rozhodnutí (9.5).

### 9.1 Horní blok sidebaru: Zpět, Hledej, kapitoly

Sidebar generuje `sidebar-init.js`. Shora dolů je v něm vždy toto pořadí:

1. **Odkaz Zpět**
   - Na každé stránce kromě indexu (kapitoly i pod díly): `← Zpět na obsah` vede na `00_CLDE_index.html` (soubor `chapters[0]`).
   - Na indexu: `← Zpět na rozcestník` vede na `../index.html` (rozcestník webu nad touto příručkou).
2. **Pole Hledej** (placeholder `Hledej…`).
3. **Seznam všech souborů** (plochý, včetně pod dílů, sekce u otevřené stránky, viz 3.2).

Texty a adresa jsou v `sidebar-config.js`, objekt `site`:

| Pole | Hodnota | Použití |
|---|---|---|
| `backLabel` | `← Zpět na obsah` | odkaz Zpět na stránkách kromě indexu |
| `portalLabel` | `← Zpět na rozcestník` | odkaz Zpět na indexu |
| `portalUrl` | `../index.html` | cíl odkazu na indexu (relativní cesta) |
| `searchPlaceholder` | `Hledej…` | text v poli hledání |

Poznámky:
- Na mobilu je celý blok uvnitř vysouvacího menu (hamburger), samostatná lišta v hlavičce se nedělá.
- `../index.html` je správná relativní cesta. Rozcestník webu (`index.html`) leží v kořenové složce a příručka Claude je v její podsložce, takže `../` vede o úroveň výš na rozcestník (viz struktura složek níže).
- Pod díl (a, b, c) má odkaz Zpět stejný jako kapitola (na index), schváleno. Odkaz na hlavní díl má v hlavičce a v rámečku "Chceš víc?".

Struktura složek:

```
kořenová složka/
├── index.html              ← rozcestník webu (cíl odkazu ../index.html)
└── <složka pro Claude>/    ← celá tato příručka, všechny soubory v jedné úrovni
    ├── 00_CLDE_index.html
    ├── 01_CLDE_...html
    ├── sidebar-config.js, sidebar-init.js, search-data.js
    └── style.css
```

Název podsložky pro Claude zde není určen (nezáleží na něm, odkaz používá jen `../`). Všechny soubory příručky leží přímo v ní, bez dalších podsložek, aby relativní odkazy na `style.css` a skripty zůstaly bez cesty.

### 9.2 Princip hledání (převzato ze vzoru)

- Data: jediné pole `const SEARCH_INDEX = [ ... ]` v `search-data.js`. Jen data, žádná logika.
- Hledá se v `title` a `tags` (ne v textu stránek). Bez ohledu na velikost písmen **a diakritiky**, shoda na podřetězec, od 2 znaků.
- Na indexu se výsledky filtrují živě při psaní. Na ostatních stránkách Enter přesměruje na `00_CLDE_index.html?q=<dotaz>`, index dotaz načte z URL a hned vyhledá.
- Výsledky jsou karty (viz 9.6). Klik vede na stránku podle `page` + `anchor`.
- Při hledání index skryje svůj obsah a ukáže blok "Nalezeno". Bez výsledků se zobrazí hláška s dotazem.
- `search-data.js` se načítá jen na indexu. Pořadí skriptů na indexu: `sidebar-config.js`, `search-data.js`, `sidebar-init.js`.

### 9.3 Formát záznamu

| Pole | Význam |
|---|---|
| `id` | Unikátní, bez mezer, vždy s předponou čísla dílu: `06-co-jsou-projekty`, `07a-priklady`. Díl jako celek: `kap-06`, pod díl `kap-07a`. |
| `title` | Název tak, jak ho vidí čtenář. Pojmenované věci ve formátu "EN termín (cz vysvětlení)". |
| `page` | **Číslo dílu** z `sidebar-config.js`: `"06"`, u pod dílu `"06a"`. Název souboru se najde v configu, v `search-data.js` se nepíše. |
| `anchor` | `#id` nadpisu `h2`/`h3` na stránce, nebo `""` pro celou stránku. |
| `tags` | Klíčová slova malými písmeny, CZ i EN. |

### 9.4 Pravidla psaní záznamů a kontrola

1. **Granularita:** jeden záznam za celou stránku (`anchor: ""`), jeden za každou `h2` a důležitou `h3` a jeden za každý pojem, nastavení nebo UI prvek, který čtenář může hledat a má na stránce vlastní kotvu.
2. **Tagy:** CZ i EN termíny, synonyma, hovorové výrazy, zkratky, názvy tlačítek a nastavení. Krátké fráze, žádné věty. Varianty bez diakritiky se nepíší (řeší hledání).
3. **Žádné proměnlivé hodnoty v tagech** (ceny, limity, čísla verzí, názvy modelů). Tagy popisují téma, ne hodnotu, která zastará. Vzor takové hodnoty v tagech má, my je nepřebíráme.
4. **Ověřený obsah:** tagy a názvy vychází jen z toho, co je na stránce a v ověřené dokumentaci. Žádné domněnky.
5. **Kotvy:** každý `anchor` odpovídá existujícímu `id` v HTML. Sekce uvedené v `page-chapters` mají `id` už ze své podstaty, stejné `id` se použije v záznamu.
6. **Řazení v souboru:** podle čísla dílu, pod díl (a, b, c) hned za hlavním dílem, uvnitř dílu podle pořadí na stránce. Každý díl začíná komentářem `// 06 · NÁZEV`.
7. **Záznamy se píší spolu se stránkou**, ve stejném kroku, ne zpětně.
8. **Záznamy se jen přidávají, nikdy nemažou.** Když se změní kotva nebo název sekce, záznam se opraví.

Kontrola před předáním každého dílu (jednorázový skript, není součástí projektu):
- `id` jsou unikátní a bez mezer,
- každý `page` je číslo kapitoly nebo pod dílu v `sidebar-config.js`,
- každý `anchor` existuje jako `id` v HTML příslušného souboru,
- `tags` nejsou prázdné,
- počet záznamů oproti předchozí verzi nekleslo,
- v HTML nejsou inline styly (`style=`), odkazy na kotvy jiných souborů (`soubor.html#...`) ani zbytky značek.

### 9.5 Schválená rozhodnutí

| # | Rozhodnutí | Důvod |
|---|---|---|
| 1 | `page` = číslo dílu, soubor se doplní z configu | Přejmenování souboru (např. `01_CLDE_salary.html`) se dělá jen v configu. Odpovídá principu jednoho místa. |
| 2 | Hledání bez ohledu na diakritiku | Čtenář napíše "sdileni" a najde "sdílení". Vzor to neumí. |
| 3 | Escapování dotazu a výstupu (`esc()`) | Vzor vkládá dotaz z adresy (`?q=`) a texty do stránky jako HTML. Kdo otevře upravený odkaz (např. s dotazem obsahujícím značku `<img onerror=...>`), spustí tím cizí kód. Escapování převede `<` a `>` na obyčejný text, takže se dotaz jen zobrazí. Na statickém webu je riziko malé, oprava je levná. |
| 4 | Řazení výsledků: nejdřív shoda v `title`, pak v `tags` | Vzor řadí jen podle pořadí v poli, relevantní výsledek může být až dole. |
| 5 | Karta výsledku ukáže díl (`DÍL 06a · název`) a nejvýše cca 8 tagů | Vzor zobrazí všechny tagy (až 28). Bez dílu není jasné, kam odkaz vede. |
| 6 | Pole hledání se generuje v `sidebar-init.js`, na mobilu je v otevřeném menu | Jedno místo místo ručního pole v každém HTML. |

### 9.6 Vzhled a umístění výsledků (z vzoru, v našich barvách)

- Pole: pozadí `--surface`, okraj `--border`, při focusu okraj `--accent`, písmo IBM Plex Mono.
- Karta výsledku (`.search-item`): okraj `--border`, při hoveru `--accent`. Nahoře `DÍL xx` (malý oranžový štítek), název v IBM Plex Mono oranžově, tagy jako malé štítky `#tag` v `--muted`.
- Index: obsah (hero, karty, odkazy) bude v obalu `#index-content`, který se při hledání skryje. Výsledky se vykreslí do `#search-results`.

### 9.7 Stav implementace

- **Hotovo:** základ `search-data.js` (osnova 00 až 15 včetně pod dílů, `page` = číslo dílu), rozhraní hledání v `sidebar-init.js` a styl ve `style.css`.
- **Chování (podle rozhodnutí 9.5):** na indexu se hledá živě při psaní, na ostatních stránkách Enter přesměruje na `00_CLDE_index.html?q=…`. Hledá se bez ohledu na diakritiku, výsledky jsou seřazené (název před tagy), karta ukazuje díl a nejvýše 8 tagů, výstup je escapovaný. Min. 2 znaky.
- **Horní blok sidebaru:** Zpět (na indexu `← Zpět na rozcestník` → `../index.html`, jinde `← Zpět na obsah` → index), pole Hledej, seznam dílů. Texty jsou v `site` v `sidebar-config.js`.
- **Záznamy:** `search-data.js` obsahuje záznamy dílů a pod dílů a u dílů s obsahem i záznamy sekcí a jednotlivých položek. Přibývají s psaním dílů.

---

## 10. Evidované otevřené body (neřešit v kostře)

- **Úkol 2 (styl):** hotovo, viz `style.md` a `vzor_CDLE.html`.
- **Úkol 3 (hledání):** základ `search-data.js` hotový. Hotovo včetně rozhraní hledání a horního bloku sidebaru (9.7). Záznamy sekcí se doplňují s psaním dílů.
- **Úkol 4 (osnova):** hotovo, viz `obsah.md` (16 dílů, 18 pod dílů, 34 souborů). Config a `search-data.js` jsou sjednocené.
- **Kostry HTML souborů:** hotové (kapitola 8). **Další krok:** psaní obsahu po jednotlivých dílech, po každém potvrzení (stav viz `obsah.md`, kapitola 6).
- **Obsah starých stránek** (díly 01 až 10 starého návodu: zastaralé "Claude 3.5", "Pro $20", "Max $200", limity "5 zpráv/24 h") se nepřebírá. Všechen obsah se píše znovu a ověřuje v oficiální nápovědě.
- **Index:** odkazy & zdroje jsou modernizované a ověřené (`site.resources`). Neověřená komunita (Discord, Reddit) je odstraněna.
- **Sjednocení názvů:** v configu je `name` (krátký, pro sidebar a prev/next) a volitelný `title` (plný nadpis h1 a karta). Například `name: 'Projekty'`, `title: 'Projekty & Sdílení'`.
