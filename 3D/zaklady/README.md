# ANYCUBIC KOBRA X · Průvodce 3D tiskem

## 1 Web
- Zkratka: 3d-zaklady
- O čem: Český průvodce 3D tiskem na tiskárně Anycubic Kobra X: tiskárna, slicer, parametry tisku, příprava, filamenty a jejich kalibrace, modely, údržba a řešení problémů. Pro začátečníky.
- GitHub: `Marti1976/webmanuals`, složka `3D/zaklady/`

## 2 Verze
- Aktuální verze: 01.02
- Fáze: FINAL

## 3 Soubory ze segmentů
- Možnosti: Style a, Sidebar a2-1, Search a1, ukazatel čtení a
- Terminologie: en_cz = anglicky (česky), platí pro text i nadpisy, menu česky; pravidla r2026-12-28

| Soubor | Razítko | Segment |
|---|---|---|
| `style.css` | r2026-12-28b | Style & Toolkit |
| `toolkit.js` | r2026-12-28 | Style & Toolkit |
| `sidebar-init.js` | r2026-12-28 | Sidebar |
| `sidebar-config.js` | r2026-12-24 | Sidebar |
| `search-engine.js` | r2026-12-24 | Search |
| `search-data.js` | r2026-12-24 | Search |
| `reading-progress.js` | r2026-12-24 | Ukazatel čtení (blok v `sidebar-init.js`) |
| `reading-progress.css` | r2026-12-28 | Ukazatel čtení (oddíl ve `style.css`) |

## 4 Výjimky a specifika
- Paleta: noc z původního webu (oranžová, tmavé pozadí), tlumený text světlejší kvůli čitelnosti. Den v původním webu nebyl, barvy jsou ze Style & Toolkit.
- Písma: Rajdhani (nadpisy), Inter (text), IBM Plex Mono (kód), z Google Fonts. Zaoblení 0 px, výchozí vzhled noc, šířka menu 340 px.
- Úvodní stránka: karty kapitol 4 v řadě, malé, s barevnou hlavičkou; karta 13 je sama v běžné šířce (rozhodl uživatel).
- Karty ve stránkách: počet v řadě je vybraný podle tvaru karet. V dílu 12 zůstává 15 kalibračních výtisků po 3.
- `style.css`, výjimky označené `VÝJIMKA WEBU`: tlumený český podtitulek pod anglickým názvem karty; generátor hodnot a tabulka Adaptive PA v dílu 08b (třídy `calibration-…`).
- `page-scripts.js`: vlastní skript webu, generátor Adaptive PA v dílu 08b. Hodnoty ukládá pod původní klíč `apa-test-08b`.
- Kratší názvy v menu než na stránce: „Vše o Filamentech“ (Filamenty), „Kalibrace filamentu“ (Jak vyladit filament a poznat, co způsobuje vadu), „Filamenty rozšíření“ (Filamenty — rozšíření a pokročilá témata).
- Kotvy z původního webu se nemění, ani `ostatni_prilohy` a `oblibene_odkazy` s podtržítkem.
- Obrázky v dílu 13: 42 doplněných, z toho 15 schémat (`.svg`) a 27 fotek; autor a licence jsou v popisku. Fotky pocházejí z Wikimedia Commons, Flickru, Teaching Tech, Settings Guide, Slic3r Manual, Voron a OrcaSlicer Wiki, dvě dodal uživatel. Základní poměr stran je 16 : 9, u fotek na výšku a širokých snímků jiný.
- Přílohy v `ostatni_prilohy/`: oba checklisty jsou tiskové listy s vlastním stylem, `Udrzba_anycubic_Kobra_X.html` používá styl webu.
- Terminologie: vysvětlivky v závorkách, vlastní jména, zkratky a hodnoty nejsou páry a neobracejí se.

## 5 Historie verzí
| Verze | Datum | Změna |
|---|---|---|
| 01.00 | 2026-06 | první verze |
| 01.01 | 2026-12-31 | převod do jednotného stylu (Style & Toolkit, Sidebar, Search, ukazatel čtení, terminologie), opravy textu a odkazů, doplněné hledání |
| 01.02 | 2026-12-31 | doplněno 42 obrázků v dílu 13, opravy textů v dílu 13 |
