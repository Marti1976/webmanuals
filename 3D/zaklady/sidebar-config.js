/* sidebar-config.js · r2026-12-24 */
// ============================================================
// sidebar-config.js — data sidebaru (jen data, žádná logika)
// ------------------------------------------------------------
// Mechanika je v sidebar-init.js (neupravuje se). Popis: segment Sidebar,
// 2_moznost_a_vice_dilu.md.
// ZMĚNY NÁZVŮ (pravidlo „2 místa“):
//   název stránky  → zde + <h1> ve stránce
//   název webu     → zde (title) + <title> ve všech stránkách
//   číslo stránky  → zde + data-page ve stránce (+ page v search-data.js)
//   nadpis kapitoly → jen v HTML (sidebar ho čte sám)
//   kotva (id)     → nikdy neměnit
// Zkratka webu: shortName = TOOLKIT_SETTINGS.site v toolkit.js.
// ============================================================

// ---------- 1) MOŽNOST ----------
const sidebarLayout = {
  option: 'a2-1',
  description: 'Víc stránek v jedné složce; v sidebaru stránky a u otevřené stránky její kapitoly (h2). Sekce 05 a 08 jsou jen nápisy s pod-díly.'
};

// ---------- 2) TEXTY A ODKAZY WEBU ----------
const site = {
  title: 'Průvodce 3D tiskem',
  shortName: '3d-zaklady',
  brand: { badge: '3D', name: 'ANYCUBIC KOBRA X', sub: 'Průvodce 3D tiskem · CZ' },
  portalHref: '../../index.html',
  breakpoint: 900,
  width: { default: 340, min: 220, max: 700 },
  texts: { portal: '← Zpět na rozcestník', searchPlaceholder: '🔍 Hledat…', lastNext: 'Zpět na obsah' },
  extras: [
    { group: 'Ostatní přílohy', badge: 'Soubory', name: 'Výběr příloh', href: '00_3D_index.html#ostatni_prilohy' },
    { group: 'Oblíbené odkazy', badge: 'WEB', name: 'Výběr odkazů', href: '00_3D_index.html#oblibene_odkazy' }
  ],
  footer: { text: 'Průvodce 3D tiskem – Anycubic Kobra X', links: [], year: '2026', version: '01.01', created: '06/2026', updated: '31. 12. 2026' }
};

// ---------- 3) STRÁNKY ----------
const chapters = [
  { num: '00', name: 'Obsah & Hledání', file: '00_3D_index.html' },
  { num: '01', name: 'Úvod do FDM tisku', file: '01_3D_uvod.html', desc: 'Co to je FDM technologie, jak vůbec 3D tisk funguje a velký slovníček více než 30 nejdůležitějších pojmů, se kterými se budete denně setkávat.' },
  { num: '02', name: 'Tiskárna Kobra X', file: '02_3D_tiskarna.html', desc: 'Detailní rozbor vašeho hardwaru. K čemu slouží různé druhy trysek a podložek, z čeho se skládá extruder, tisková hlava a elektronika.' },
  { num: '03', name: 'Slicer — základy', file: '03_3D_slicer_zaklad.html', desc: 'Seznámení se softwarem, který připravuje model pro tiskárnu. Projdeme si uživatelské rozhraní a základní desítky parametrů.' },
  { num: '04', name: 'Slicer — pokročilý', file: '04_3D_slicer_pokrocily.html', desc: 'Detailní pokročilé funkce: jak upravovat vzhled modelů, přidávat vlastní text, používat modifikátory, malovat podpěry a dělit objekty.' },
  { num: '05', name: 'Detailní parametry',
    parts: [
      { letter: 'a', name: 'Parametry tisku', file: '05a_3D_slicer_tisk.html', desc: 'Výška vrstvy, perimetry, výplně (infill), podpěry (supports) a pokročilé techniky jako bridging a ironing.' },
      { letter: 'b', name: 'Parametry rychlosti', file: '05b_3D_slicer_rychlost.html', desc: 'Jak optimalizovat rychlost tisku, akceleraci, jerk a pressure advance tak, aby byl výtisk rychlý, ale nepřišel o detaily.' },
      { letter: 'c', name: 'Parametry filamentu', file: '05c_3D_slicer_filament.html', desc: 'Hluboký ponor do nastavení materiálů: teploty, chlazení větráky, retrakce (zatahování struny) a kompenzace smršťování.' }
    ] },
  { num: '06', name: 'Příprava & tisk', file: '06_3D_priprava_a_tisk.html', desc: 'Kontrolní seznam před spuštěním prvního tisku. Leveling podložky, sledování první vrstvy a analýza prvního úspěšného modelu.' },
  { num: '07', name: 'Dokončování výtisků', file: '07_3D_post_processing.html', desc: 'Odstranění podpěr bez poškození modelu, broušení povrchů, bezpečné lepení dílů k sobě a vkládání závitových vložek pro šrouby.' },
  { num: '08', name: 'Filamenty',
    parts: [
      { letter: 'a', name: 'Vše o Filamentech', file: '08a_3D_filamenty.html', desc: 'Encyklopedie materiálů (PLA, PETG, ABS, TPU a další). Jejich výhody, nevýhody, tipy na správné teploty, skladování a sušení.' },
      { letter: 'b', name: 'Kalibrace filamentu', file: '08b_3D_kalibrace_filamentu.html', desc: 'Kompletní sekvenční postup kalibrace nového filamentu. Od teploty přes průtok a předstih tlaku až po retrakci a kontrolu kvality povrchu.' },
      { letter: 'c', name: 'Filamenty rozšíření', file: '08c_3D_Filament_next.html', desc: 'Pokračování v tématech 3D tisku se zaměřením na pokročilé techniky, experimentální materiály a specifické problémy.' }
    ] },
  { num: '09', name: '3D Modely & CAD', file: '09_3D_modely_cad.html', desc: 'Kde bezpečně stahovat funkční modely do tiskárny a jak udělat první krůčky při tvorbě vlastních modelů (např. v programu Tinkercad a Fusion 360).' },
  { num: '10', name: 'Prostředí & upgrady', file: '10_3D_prostredi_upgrady.html', desc: 'Hluk, zápach a požární bezpečnost 3D tiskáren doma. Boxy (enclosures) pro náročné materiály a tipy na chytré upgrady (sušičky, kamery).' },
  { num: '11', name: 'Údržba & spotřební materiál', file: '11_3D_udrzba.html', desc: 'Jak se o tiskárnu dlouhodobě starat. Mazání os, čištění trysky, výměna teflonových trubiček a ošetřování tiskové podložky.' },
  { num: '12', name: 'Tipy & triky', file: '12_3D_tipy.html', desc: 'Kalibrační výtisky (teplotní věže, bed level test), odkazy na komunity, vysvětlení častých neduhů a užitečná videa na YouTube.' },
  { num: '13', name: 'Řešení problémů', file: '13_3D_troubleshooting.html', desc: 'Něco se pokazilo? Zde najdete přehlednou tabulku s desítkami běžných problémů (odlepování, špagety, stringing), jejich příčin a řešení.' }
];
