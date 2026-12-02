# OBSAH: Osnova webu CLDE (schválená verze, úkol 4)

Pracovní dokument. Říká, které soubory existují, co v nich bude a co se u nich musí ověřit. Seznam souborů, názvů a popisů je zapsaný v `sidebar-config.js`, hledání v `search-data.js` (obojí odpovídá tomuto dokumentu). Pravidla struktury viz `Technický_prompt.md`, vzhled viz `style.md`.

---

## 1. Cíl a rozsah

- Český ověřený návod ke Claudovi (web, desktop, mobil) s maximem příkladů: prompty, použití Skills, konektorů, Cowork a agentů.
- Hlavní díl = základní návod, **pod díly (a, b, c)** jen tam, kde by byl hlavní díl extrémně dlouhý, nebo kde chceme extrémní detail. Příklady jsou jinak přímo v textu hlavního dílu.
- Claude Code: jen základy (díl 13), plus odkaz na samostatný manuál.
- Nejvyšší priorita (maximum detailu a příkladů): **04, 05, 06, 10, 11**.

## 2. Složky a odkazy

- Příručka leží ve složce `/Cloude/`, rozcestník webu (`index.html`) je v kořenové složce nad ní (odkaz `../index.html`).
- Manuál Claude Code (vlastní): lokálně `../CloudeCode/00_CLDECO_index.html` (složka vedle příručky), veřejně <https://marti1976.github.io/webmanuals/CloudeCode/00_CLDECO_index.html>. Název složky `CloudeCode` je ponechán tak, jak je.

## 3. Šablona každé stránky

1. Co to je a k čemu to je.
2. Kdy použít a kdy ne (prvek "Kdy použít").
3. Postup po krocích.
4. Příklady promptů a scénářů přímo v textu (prvky `.prompt`, `.reply`, `.example`). Odpověď Claude (`.reply`) se uvádí jen tehdy, když byla skutečně vyzkoušená.
5. Časté chyby: každá chyba jako samostatná číslovaná podsekce se třemi částmi (proč se to stává, jak se tomu vyhnout, jak to opravit).
6. Na konci řádek **"Ověřeno podle: odkaz, datum"**.

Pravidla: **odkazy na jiný díl vždy na hlavičku dílu (soubor bez kotvy, např. `09_CLDE_pamet_a_instrukce.html`), nikdy na konkrétní sekci** (sekce se mění, odkaz by se rozbil). Odkazy v rámci jedné stránky (`#kotva`) jsou v pořádku. Číslování sekcí a podnadpisů je plné od dílu (3.10.2), v odkazech se vždy uvádí celé („sekce 3.10.2 Název“). Texty a příklady česky, pojmenované věci "EN termín (cz vysvětlení)", žádné neověřené hodnoty (ceny, čísla limitů, verze). Funkce a nabídky se před psaním každého dílu ověřují v oficiální nápovědě (`support.claude.com`).

## 4. Přehled souborů

| Díl | Soubor | Pod díly |
|---|---|---|
| 00 | `00_CLDE_index.html` | |
| 01 | `01_CLDE_uvod.html` | |
| 02 | `02_CLDE_plany_a_limity.html` | |
| 03 | `03_CLDE_instalace.html` | |
| 04 | `04_CLDE_zaklady.html` | 04a, 04b, 04c |
| 05 | `05_CLDE_rozsireni_promptu.html` | 05a, 05b, 05c |
| 06 | `06_CLDE_projekty.html` | 06a, 06b, 06c |
| 07 | `07_CLDE_soubory_a_artifacts.html` | |
| 08 | `08_CLDE_vyhledavani_a_research.html` | |
| 09 | `09_CLDE_pamet_a_instrukce.html` | |
| 10 | `10_CLDE_skills_konektory.html` | 10a, 10b, 10c |
| 11 | `11_CLDE_cowork_agenty.html` | 11a, 11b, 11c |
| 12 | `12_CLDE_aplikace.html` | 12a, 12b, 12c |
| 13 | `13_CLDE_claude_code.html` | |
| 14 | `14_CLDE_bezpecnost.html` | |
| 15 | `15_CLDE_troubleshooting.html` | |

Celkem 16 hlavních dílů (00 až 15), 18 pod dílů, 34 souborů.

Změna oproti první verzi: dosavadní díly Aplikace a 3D tisk jsou sloučené do dílu 12 (se třemi pod díly), Claude Code se posunul na 13, Bezpečnost na 14 a Troubleshooting na 15.

---

## 5. Poznámky k jednotlivým souborům

### 00 · Index
- Hero a karty dílů se generují z `sidebar-config.js`. Text bez jmen modelů a pevných cen.
- Dole odkazy (jen CZ, EN, DE, jen ověřené):
  - claude.com, support.claude.com (nápověda je v EN a DE, česky není), dokumentace (docs.claude.com), release notes, "How to get support" (support.claude.com),
  - code.claude.com/docs (dokumentace Claude Code, EN),
  - academy.claude.com (Claude Academy, EN, dřív Anthropic Academy),
  - status služby (status.claude.com, ověřeno),
  - vlastní manuál Claude Code (viz kapitola 2).
- Český ani německý komunitní zdroj nebyl ověřen, do indexu se zatím nedává.

### 01 · Úvod
Co je Claude, kde ho používat (web, desktop, mobil, hlas), mapa produktů (Chat, Cowork, Code, aplikace) a "co kdy použít". Modely jen pojmově, detail je v 04a.

### 02 · Plány, ceny a limity
Plány Free, Pro, Max, Team, Enterprise. Limity: pětihodinové okno, týdenní limity, kde je vidět spotřeba (Settings > Usage), usage credits. Jak limity šetřit (nižší Effort, kratší konverzace, projekty). Konkrétní čísla a ceny neuvádět napevno, jen odkaz na oficiální stránku. Nahrazuje původní díly Ceny a Limity, které byly věcně zastaralé.

### 03 · Instalace a nastavení (rozšířený díl, jeden soubor)

Zaměření: **Windows a Android** (ostatní systémy jen jednou větou v přehledu). Číslování 3.x.y, názvy v nastavení vždy EN s českým popisem v závorce.

**Sekce:**
1. **3.1 Kde Claude běží a v čem se liší**: tabulka web / Windows / Android, rozdíly na prvním místě (co je kde navíc a co chybí). macOS, iOS a Linux (beta, Ubuntu a Debian, bez diktování) jen stručně.
2. **3.2 Účet a přihlášení** (zkráceně): metody (Google, Apple, e-mail), SMS ověření z podporované země, Apple Hide My Email, SSO u pracovního účtu.
3. **3.3 Web (claude.ai)**: co umí jen web, specifika (v menu Platform → API keys).
4. **3.4 Desktop pro Windows**: instalace (instalátor, ARM64, Microsoft Store), první spuštění, Quick Entry (výchozí zkratka vidět v `System`), zkratka pro diktování, spuštění při startu a ikona v oznamovací oblasti, udržení počítače vzhůru pro plánované úlohy, Computer use (beta, riziko), desktopová rozšíření a lokální MCP servery, Cowork a Code, co je jen v aplikaci.
5. **3.5 Mobil pro Android**: instalace, první spuštění, co je jen v mobilu (nástroje zařízení, hlas).
6. **3.6 Propojení zařízení a přenos práce** (hlavní rozvinutí bodů 3.3 až 3.5): co se synchronizuje a co ne (konverzace, projekty, paměť a preference ano; lokální relace v Coworku zůstávají na zařízení), spárování telefonu s Windows, předání úkolu z telefonu do Coworku, pokračování konverzace jinde, Remote Control pro Claude Code, společný rozpočet limitů (viz díl 02), konflikty a chyby. Tabulka „chci udělat X, začni na Y, pokračuj na Z“ a příklady.
7. **3.7 Hlas a diktování do detailu**: zapnutí, `Settings → General → Voice` (Language, Style, Speed), hands-free, rozdíly Free a Pro, nástroje v hlasu, čeština (neověřeno oficiálním zdrojem: funguje, ale s anglickým přízvukem), dopad na limity.
8. **3.8 Rozdíly web vs. aplikace**: srovnávací tabulka funkcí a nastavení (včetně mobilu).
9. **3.9 Rychlé nastavení po instalaci**: doporučená minimální konfigurace (checklist) s odkazy do 3.10.
10. **3.10 Kompletní průvodce nastavením** (nejdelší sekce): menu `Settings` bod po bodu na webu, ve Windows aplikaci a v Androidu. U každé položky: přesný název EN (cz popis), co nastavuje a co ovlivní (kvalita odpovědí, soukromí, limity, vzhled), doporučení pro placený plán Pro, **označení platformy** štítky `.plat` (Jen web / Jen aplikace / Jen mobil; schváleno, viz `style.md` 3.12; označuje se jen odchylka) a **odkaz na díl, kde se téma rozebírá dál**.
11. **3.11 Časté chyby** (proč, jak se vyhnout, jak opravit): instalace, přihlášení, spárování, hlas, synchronizace, nastavení.

**⚠ DŮLEŽITÉ: Nastavení a propojení s ostatními díly.** Menu `Settings` obsahuje věci, které mají vlastní díl. V díle 03 (3.10) se u nich vysvětlí **jen to, jak vypadá stránka nastavení, co se tam zapíná, vypíná, přidává a co to ovlivní, bez popisu fungování**. Fungování a příklady jsou v cílovém dílu, na který se odkazuje **na hlavičku dílu (bez kotvy)**. Přehled je v kapitole 5a (Mapa nastavení → díly). Týká se zejména:
- **Skills, Connectors, Plugins** (menu `Customize`) → díl 10 (Skills, konektory a pluginy; pod díly 10a, 10b, 10c). Všechny tři mají domov v dílu 10.
- **Claude Code** (menu `Preferences → Claude Code`) → díl 13. Použití Claude Code přímo v aplikaci Claude patří do 3.10 jen jako nastavení, detaily jsou v dílu 13.

Zdroje k ověření: `claude.com/download`, support.claude.com (Get started with Claude, přihlášení, ověření telefonu, hlasový režim), nastavení z vlastních snímků obrazovky autora (web, Windows aplikace, Android).

### 04 · Základy: konverzace a prompty (extrémní detail)
První konverzace, jak psát prompt (jasně, kontext, formát), úprava odeslané zprávy, nová vs pokračující konverzace, práce s historií (hledání, archivace, export).

**04a · Modely a Effort** (podle obrázku z uživatelova účtu a oficiální nápovědy)

**⚠ Propojení s dílem 03 (nastavení):** v `Settings → Capabilities` je přepínač `Switch models when a message is flagged` (při označení zprávy bezpečnostními pojistkami se model automaticky přepne, jinak se konverzace pozastaví). Souvisí s bodem 7 výše (přepnutí modelu v konverzaci), popsat zde.

Cíl: vysvětlit **kompletně, co nastavení ovlivní, jak moc a co se stane při jiné volbě**, včetně toho, jak se v nabídce zorientovat, až se změní.

Obsah stránky:
1. **Co obsahuje nabídka** (menu vedle tlačítka odeslat): model, Effort, thinking. Popis každé položky z obrázku:
   - **Fable 5.1**: "For your toughest challenges", štítek Pro or Max, ikona (i) s informací. Součástí plánů Max, na Pro jen přes usage credits.
   - **Opus 5.5**: "For complex work and everyday tasks", štítek Pro.
   - **Sonnet 5.5**: "Most efficient for simpler tasks", na obrázku zvolený model (zaškrtnutí).
   - **Haiku 5.5**: "Fastest for quick answers".
   - **Effort**: aktuální hodnota (na obrázku Medium), rozbalí se na výběr úrovní.
   - **More models**: další dostupné modely.
   - Štítky u modelů a tlačítko **Upgrade**: model je vázaný na plán. Na obrázku jde o účet, který model nemá k dispozici (ověřit přesný význam).
2. **Model vs Effort**: model mění schopnosti i cenu za token, Effort mění jen cenu a důkladnost při stejných schopnostech modelu. Rada z oficiálního tutoriálu: místo přechodu na menší model kvůli limitům nejdřív zkusit snížit Effort na lepším modelu.
3. **Úrovně Effort, co každá dělá a jak moc** (z nápovědy):
   - **Low**: nejrychlejší a nejúspornější, rutinní úkoly.
   - **Medium**: rutinní úkoly, šetří limit.
   - **High**: nejlepší celková rovnováha kvality a rychlosti.
   - **Extra high (xhigh)**: dlouhé kódovací a agentní úkoly, hlubší uvažování než High bez plné spotřeby Max. Jen na novějších modelech (od Opus 4.7).
   - **Max**: nejdůkladnější, nejhlubší uvažování, delší čekání.
   - Každý model má doporučenou úroveň označenou "Default".
   - Vliv: čím vyšší Effort, tím důkladnější odpověď, ale pomalejší a víc tokenů, takže se rychleji dosáhne limitu. Nižší Effort = rychlejší a přímější průchod, kratší uvažování, méně kontrol. Vyšší = víc prostoru zkoušet a ověřovat si práci.
4. **Thinking** (samostatné nastavení): přepínač, nezávislý na Effort, lze kombinovat. U některých modelů nejde vypnout (Haiku 5.5, Sonnet 5.5, Opus 5.5, Fable 5.1, Opus 5). Zobrazení "Thinking" před odpovědí, zpráva o neúplném uvažování z bezpečnostních důvodů.
5. **Kdy co zvolit**: tabulka úloha → model → Effort (jednoduché dotazy, psaní, analýza dokumentu, plánování, matematika, složité vícekrokové úlohy, kódování). Výchozí hodnoty stačí na běžné věci.
6. **Dopad na limity**: v Chatu a Cowork se limit měří v tokenech, uvažování i odpověď se počítají. Odkaz na díl 02.
7. **Praktika**: změna kdykoli v průběhu konverzace, platí od další odpovědi. U Enterprise může administrátor něco skrýt. Poznámka o tom, že Claude může v konverzaci přepnout model (nápověda "Why Claude switched models..." ověřit a popsat).
8. **Do budoucna**: jak číst nabídku, až se modely a úrovně změní: štítky plánů, "Default", "More models", odkaz na aktuální nápovědu. Seznam modelů s Effort se mění, proto v textu jmenovat konkrétní verze jen v tabulce s datem "Ověřeno ke dni".
9. **Příklady**: stejný úkol při nízkém a vysokém Effort. **Výsledky se musí skutečně vyzkoušet**, ne vymyslet.

Zdroje k ověření před psaním:
- <https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings>
- <https://academy.claude.com/tutorials/how-to-select-the-right-effort-setting-for-claude-cowork-and-chat>
- Technický popis úrovní (pro pochopení): platform.claude.com, "Steering thinking" (v aplikaci se chování může lišit, ověřit).

**04b · Základní příklady**: jednoduché prompty a odpovědi na běžné věci, krok za krokem (otázka, překlad, vysvětlení, krátký text).

**04c · Každodenní použití**: jak Claude využít během běžného dne (ráno plánování, práce, nákupy, e-maily, rychlé dotazy, domácnost), scénáře s hotovými prompty.

### 05 · Rozšíření konverzací a promptů (extrémní detail)
Cíl: aby se Claude choval lépe a detailněji. Role, kontext, tón, formát výstupu, příklady v promptu, iterace, žádost o doplňující otázky, kontrola kvality, řetězení úkolů. Maximum příkladů.
- **05a · Psaní a komunikace**: e-maily (formální, stížnost, žádost), dopisy, překlady CZ, EN, DE a lokalizace, korektury, stylizace textu, zkrácení a rozšíření, sociální sítě, životopis.
- **05b · Dokumenty, práce a analýza**: stylizované dokumenty (zprávy, nabídky, zápisy), shrnutí, tabulky, plánování, rozhodování, učení a studium.
- **05c · Web, tvorba a technické úlohy**: pomoc s webem (HTML, CSS, JS, struktura, texty), skripty, vzorce (Excel), vysvětlování technických věcí, tvůrčí psaní, brainstorming. Rozsah co největší, doplňovat podle nápadů.

### 06 · Projekty (extrémní detail)
Základy: co jsou projekty, kdy projekt vs konverzace, vytvoření, instrukce, znalosti (soubory), sdílení. Dostupnost podle plánu ověřit.
- **06a · Příprava**: zadání cíle, výběr souborů, psaní instrukcí projektu, ukázky instrukcí.
- **06b · Rozšíření**: větší znalosti, údržba, týmové sdílení a oprávnění, kombinace s pamětí, Skills a konektory (odkazy na díly 09 a 10).
- **06c · Projekty v praxi**: hotové ukázkové projekty s instrukcemi a prompty (psaní, rozpočet, studium, 3D tisk, firemní komunikace).

### 07 · Soubory, obrázky a Artifacts
Nahrávání souborů a obrázků (formáty a limity ověřit), vytváření souborů (Word, Excel, PDF, PowerPoint), Artifacts (tvorba, úpravy, publikace, sdílení), příklady. Případně nový produkt Claude Design, ověřit.

**⚠ Propojení s dílem 03 (nastavení):** `Settings → Capabilities` obsahuje `Artifacts`, `AI-powered artifacts`, `Inline visualizations`, `Code execution and file creation` (nutné pro Skills) a `Allow network egress` (rizikové, balíčkové manažery). Díl 03 vysvětlí jen přepínače, tady se popíše jejich fungování. Dále `Privacy → Shared artifacts, Uploaded files`.

### 08 · Web search, Deep Research a extended thinking (detail)
Rozdíly, kdy co použít (oficiální nápověda má o tom samostatný článek), jak se zapíná, práce se zdroji a ověřování výsledků, spotřeba limitu, příklady promptů pro každou funkci.

### 09 · Paměť, vlastní instrukce a styly
Memory (zapnutí, správa), vlastní instrukce (preferences), styly, rozdíl oproti projektům, příklady textů instrukcí.

**⚠ Propojení s dílem 03 (nastavení):** `Settings → Memory` (`Generate memory from chats`), `Privacy → Memory preferences` a `Account → Instructions for Claude` (vlastní instrukce napříč chaty a Coworkem). Díl 03 vysvětlí kde je co, tady se popíše fungování a příklady.

### 10 · Skills, konektory a pluginy (extrémní detail, nejvíc příkladů)
Základ: co jsou Skills, konektory a pluginy, jak se liší, výběr, kde se zapínají, bezpečnostní poznámka (odkaz na díl 14).
- **10a · Skills v praxi**: vestavěné skills (dokumenty, tabulky, prezentace, PDF), konkrétní zadání a prompty, jak poznat, že se skill použil.
- **10b · Vlastní Skills (rozšíření)**: tvorba vlastního skillu (struktura, `SKILL.md`), testování, správa, sdílení, ukázky.
- **10c · Konektory a pluginy v praxi**: Gmail, Drive, Calendar a další, postup připojení, oprávnění, pluginy, příklady promptů, řešení potíží.

**⚠ Propojení s dílem 03 (nastavení):** `Settings → Customize → Skills, Connectors, Plugins` a `Capabilities → Tool access mode, Connector search`. V díle 03 se popisují jen stránky nastavení (co se tam objeví, jak se přidává a zapíná). **Skills, Connectors i Plugins mají domov právě v tomto dílu** (10, 10a, 10b, 10c). **Rozhodnuto: desktopová rozšíření (`This computer → Extensions`) patří do dílu 10c (konektory v praxi)**, protože účel je stejný jako u konektorů (napojit Claude na nástroj), jen lokálně v počítači. Díl 12 na ně jen odkáže (na hlavičku dílu 10) a popíše doplňky v jiných programech. V 3.10 se popíše jen stránka nastavení. Podle ceníku jsou desktopová rozšíření dostupná i ve Free.

### 11 · Cowork a agenti (extrémní detail)
Základ: co je Cowork, rozdíl od chatu, požadavky, první úkol, oprávnění a složky, bezpečnost. Přesný rozsah pojmu "agenti" se upřesní při ověřování.
- **11a · Cowork v praxi**: příklady úloh, jak zadávat a kontrolovat výsledek.
- **11b · Plánované úlohy**: plánované a opakované úlohy, zadávání z mobilu.
- **11c · Složité scénáře**: Skills, konektory, pluginy a Cowork dohromady od začátku do konce, ladění, kdy agent selže.

### 12 · Aplikace a 3D tisk (rozšířený díl, tři pod díly)
Hlavní díl je přehled všech aplikací a integrací: Chrome, Excel, PowerPoint, Word, Google Workspace, Slack, mobilní a desktopová aplikace. U každé: co umí, pro jaký plán, kdy co použít, odkaz. Rozcestník na 12a až 12c. Vše ověřit.
- **12a · 3D tisk**: 3D tisk jako takový. K čemu Claude při 3D tisku použít, na co si dát pozor (Claude tiskárnu nevidí, parametry ověřovat u výrobce), jak pomoci s tiskem (rozbor vad podle popisu a fotek), filamenty a kalibrace (materiály, teploty, retrakce, průtok, kalibrační testy, hodnoty vždy ověřit u výrobce filamentu), z čeho modely tvořit (foto, náčrt, popis). Claude obrázky sám negeneruje, využít kód (OpenSCAD, SVG) a prompty pro jiné nástroje (ověřit). Prompty. Stránka bude členěná na sekce, protože spojuje tři původní stránky.
- **12b · Modelování**: programy Fusion 360, Meshmixer, Blender a slicer, jak je použít a propojit (exporty STL a 3MF), prompty. Aktuální stav Meshmixeru ověřit.
- **12c · Další aplikace**: aplikace a integrace z hlavního dílu do detailu, konkrétní případy použití s prompty (Chrome, Excel, PowerPoint, Word, Google Workspace, Slack).

### 13 · Claude Code: základy (jeden soubor)
Co to je, kde běží (terminál, desktop, web, editory VS Code a JetBrains, mobilní aplikace), požadavky na účet či plán, první úkol, přenos úkolu mezi zařízeními (web a mobil, Remote Control, teleport; ověřit podrobnosti a Android), kdy ano a kdy ne. Zahrnuje i to, co vlastní manuál nemá.
**Odkaz na vlastní manuál Claude Code na začátku i na konci stránky** (kapitola 2).

**⚠ Propojení s dílem 03 (nastavení):** `Settings → Claude Code` (použití Claude Code přímo v aplikaci Claude). Díl 03 popíše stránku nastavení a co se tam ovlivňuje, tento díl vysvětlí fungování, kde Claude Code běží a první úkol. V obou dílech vzájemný odkaz na hlavičku dílu.

### 14 · Bezpečnost a soukromí
Data a soukromí, nastavení tréninku, smazání a export dat, bezpečné používání konektorů, Skills, Cowork a Code (oprávnění, nedůvěryhodný obsah), tipy.

**⚠ Propojení s dílem 03 (nastavení):** `Settings → Privacy` (`Location metadata`, `Help improve our AI models`, `Export data`, `Shared chats`, `Shared artifacts`, `Uploaded files`, `Your feedback`), `Account → Log out of all devices, Delete your account, Trusted devices, Passkey, Active sessions`. Díl 03 jen ukáže, kde je co, tady se popíše dopad na soukromí a bezpečnost a postupy.

### 15 · Troubleshooting a pomoc
Chyby přihlášení a instalace, limity, konektory, pomalé odpovědi, stav služby, kde hledat pomoc, hlášení chyb.

---

## 5a. Mapa nastavení → díly (⚠ DŮLEŽITÉ, doplňuje se podle snímků)

Pravidla: v díle 03 (sekce 3.10) se každá položka `Settings` popíše **jen jako nastavení** (název EN a cz popis, kde je, co se tam nastavuje, co to ovlivní, na jakých platformách je). Fungování a příklady jsou v cílovém dílu. **Odkaz vždy na hlavičku dílu (soubor bez kotvy).** Při psaní cílového dílu se položka z této tabulky rozvine a vrátí odkazem zpět na díl 03.

| Položka v Settings | Platforma | V dílu 03 se vysvětlí | Cílový díl (hlavička) | Co se rozvine v cílovém dílu |
|---|---|---|---|---|
| `General → Appearance` (Theme, Interface font, Response font, Transcript text size, Transcript width, Motion) | web, aplikace, mobil (ověřit) | vše, vzhled je jen nastavení | (jen díl 03) | |
| `General → Voice` (Language, Style, Speed) | web, aplikace, mobil | vše | 01 (hlasové ovládání) | souvislost s hlasovým režimem |
| `General → Notifications` (Response completions, Mentions and replies, Comments on your artifacts, Artifacts shared with you) | web, aplikace, mobil (ověřit) | vše | 07 (Artifacts, sdílení) | komentáře a sdílení artifacts |
| `Account → Profile` (Profile photo, Full name, What should Claude call you?, What best describes your work?) | všude | vše | (jen díl 03) | |
| `Account → Instructions for Claude` | web | co to je a kde | 09 | vlastní instrukce, příklady textů |
| `Account → Log out of all devices, Delete your account, Organization ID` | web | vše | 14 | bezpečnost účtu |
| `Account → Trusted devices, Passkey, Active sessions` | web | kde a co zobrazuje | 14 (a 3.6 pro vzdálené relace) | správa zařízení a relací |
| `Privacy` (How we protect/use your data, Location metadata, Help improve our AI models, Export data, Shared chats, Shared artifacts, Uploaded files, Your feedback, Memory preferences) | web | kde a co zapíná | 14 | dopad na soukromí, postupy exportu a mazání |
| `Billing` (plán, Upgrade plan, přehled funkcí plánu) | web | co zobrazuje | 02 | plány a limity |
| `Capabilities → General` (Tool access mode, Connector search, Switch models when a message is flagged) | web | vše jako nastavení | 10 (konektory), 04a (přepínání modelů) | viz díly |
| `Capabilities → Visuals` (Artifacts, AI-powered artifacts, Inline visualizations) | web | vše jako nastavení | 07 | tvorba a publikace Artifacts |
| `Capabilities → Code execution and file creation` (+ Allow network egress) | web | přepínač, závislosti, riziko | 07 a 10 (nutné pro Skills), 14 (riziko) | vytváření souborů, Skills |
| `Memory → Generate memory from chats` | web | přepínač | 09 | paměť |
| `Reflect` (podnadpis: „Based on your conversations in Claude chat“) | web (ověřit aplikace, mobil) | kde je a že vyžaduje zapnutou paměť (`Memory`); bez ní zobrazí výzvu k zapnutí | 09 | co Reflect dělá, příklady (ověřit v nápovědě) |
| `Time and focus` (Break reminders, Quiet hours) | web (ověřit aplikace, mobil) | vše: připomínky pauzy (nastavení dvou časových hodnot), tiché hodiny podle dnů v týdnu | (jen díl 03) | |
| `Claude Code` (General: Classify session states, Switch models when a message is flagged; Code appearance: světlé a tmavé téma kódu, Code font, Code font size; Appearance: Default transcript view Normal/Thinking/Verbose; Pull requests: Branch prefix, Create pull requests automatically, Auto-fix pull requests; Authorization tokens; Delete sessions stored by Anthropic) | web, aplikace | **stránka nastavení po položkách**. Na Free se místo nastavení zobrazí výzva „Upgrade to Max or Pro“. `Classify session states` se počítá do limitu plánu (poznámka do dílu 02). `Auto-fix pull requests` může psát komentáře za uživatele. | **13** (hlavička) | použití Claude Code, pull requesty, relace v cloudu, první úkol |
| `Customize → Skills` (záložky Yours a Discover, hledání, filtr, řazení, tlačítko Add; seznam „From Anthropic & Partners“; Discover: doporučené, nové, nejinstalovanější, kategorie, tlačítka Try a +, počty instalací) | web, aplikace | **stránka nastavení** (jak vypadá, jak se skill přidá a zapne, co znamenají záložky) | **10, 10a, 10b** (hlavička 10) | co jsou Skills, použití, vlastní skill |
| `Customize → Connectors` (záložky Yours a Discover, hledání, filtr, tlačítko Add, „Top connectors“ s počtem, tlačítko + u každého konektoru; např. Google Drive, Gmail, Google Calendar, Microsoft 365, Slack, Notion) | web, aplikace | **stránka nastavení** (jak vypadá katalog, jak se konektor přidá a zapne) | **10, 10c** (hlavička 10) | připojení, oprávnění, příklady |
| `Customize → Plugins` (záložky Yours a Discover, hledání, filtr, řazení, tlačítko Add, doporučený plugin od Anthropic, „For you“, „New plugins“, tlačítka Try a +, počty instalací) | web, aplikace | **stránka nastavení** | **10, 10c** (hlavička 10) | pluginy |
| `Platform → API keys` | **jen web** | kde je a že je to pro vývojáře | (mimo průvodce) | odkaz na dokumentaci API |
| `This computer → System` (Desktop app version, Run on startup, Quick Entry keyboard shortcut, Dictation shortcut, System tray, Keep computer awake, Storage, Computer use (Beta) → Enable computer use) | **jen desktopová aplikace** (štítek Jen aplikace) | **vše po položkách**. `Keep computer awake` (počítač neusne, aby běžely plánované úlohy) souvisí s díly 11b. `Enable computer use` (Claude ovládá obrazovku, myš a klávesnici v povolených aplikacích) je rizikové nastavení, odkaz do dílu 14. | 11 a 11b (plánované úlohy, Computer use), 14 (riziko) | použití plánovaných úloh a Computer use, bezpečnost |
| `This computer → Extensions` (Browse extensions, Advanced settings, přetažení souborů .MCPB nebo .DXT) | **jen desktopová aplikace** (štítek Jen aplikace) | stránka nastavení | **10c** (hlavička 10, rozhodnuto), 12 jen odkaz | desktopová rozšíření jako lokální konektory |
| `This computer → Developer` (Local MCP servers: Edit config, Developer docs; box „Want an API key?“ s odkazem na Claude Platform: vyžaduje další účet, API se účtuje zvlášť) | **jen desktopová aplikace** (štítek Jen aplikace) | stránka nastavení; box s API klíčem nahrazuje položku `Platform → API keys`, která je jen na webu | **10c** (lokální MCP servery jsou lokální konektory, návrh k potvrzení), odkaz na dokumentaci pro vývojáře | MCP servery, konfigurace |
| Mobilní menu | **jen mobil** | **čeká na snímky** | podle položky | |

Stav snímků: mobil (Android hotové, chybí 6 obrazovek, viz 5a.1), aplikace (This computer: System, Extensions, Developer hotové), web (General, Account, Privacy, Billing, Capabilities, Memory, Reflect, Time and focus, Claude Code, Skills hotové; zbývají jen případné další části), aplikace a mobil čekají.

### 5a.1 Mobilní menu (Android, Free účet; snímky z 28. 10. 2026)

Mobilní `Settings` je jedna seznamová obrazovka (ne postranní menu). Nahoře účet a štítek plánu, pod ním karta „Want more Claude?“ s tlačítkem `Upgrade` (u Free), vlevo nahoře ikona seznamu konverzací, vpravo ikona ⓘ (obsah neověřen). Názvy se **liší od webu a aplikace**, proto je v 3.10 u každé položky uveden název na všech třech platformách.

| Položka na mobilu | Co obsahuje | Rozdíl oproti webu a aplikaci | Cílový díl |
|---|---|---|---|
| `Profile` | (obrazovka nezachycena) | ekvivalent `Account → Profile` | (jen 03) |
| `Billing` | (obrazovka nezachycena) | ekvivalent `Billing` | 02 |
| `Capabilities` (podtitul „5 enabled“) | `Web search`, `Artifacts` (zamčené, „Required by code execution“), `Inline visualizations` (BETA), `Code execution and file creation`, `Switch models when a message is flagged`; sekce `Memory` → `Generate memory from chats`; sekce `Tool access` → `Auto` (Claude chooses for you), `On demand` (Load when needed. More messages, lower accuracy), `Always available` (Ready from start. Fewer messages, better … text useknutý) | na webu je `Memory` samostatná stránka, `Tool access mode` je rozbalovací nabídka a je tam navíc `AI-powered artifacts`, `Allow network egress`; `Web search` je na mobilu přepínač přímo tady | 07, 09, 10, 04a |
| `Connectors` | přepínač `Connector discovery` („Claude will help you find available connectors in your directory“), seznam Gmail, Google Calendar, Google Drive s tlačítkem `Connect` (otevře externí stránku), `+` vpravo nahoře | na webu se `Connector discovery` jmenuje `Connector search`; katalog má záložky Yours a Discover | 10 (10c) |
| `Permissions` **Jen mobil** | `Location`, `Calendar` (oprávnění se zapínají v systémovém nastavení telefonu, odkaz `Settings`) | nemá ekvivalent na webu ani v aplikaci | (jen 03), souvislost s 10c (konektory k zařízení) a 14 |
| `Color mode` | aktuální hodnota „System“ (seznam možností nezachycen, ověřit) | web a aplikace: `General → Appearance → Theme` | (jen 03) |
| `Font style` | „Default“ | web a aplikace: `Interface font` a `Response font` jsou dvě nastavení | (jen 03) |
| `Voice` → `Voice settings` | karusel hlasů (první Buttery, další Airy a další, celkem 5), `Language` (BETA), `Pace` | web a aplikace: `General → Voice` (`Language`, `Style`, `Speed`). Mobil: hlas se vybírá posuvem karet, rychlost se jmenuje `Pace` | 01, 03 (3.7) |
| `Haptic feedback` **Jen mobil** | přepínač (vibrace) | jen mobil | (jen 03) |
| `Notifications` | `Replies` (upozornění po dokončení odpovědi), `Product updates` (novinky, tipy, občasné propagace) | web a aplikace mají jiné položky (`Response completions`, `Mentions and replies`, `Comments on your artifacts`, `Artifacts shared with you`) | 07 |
| `Time & focus` | (obrazovka nezachycena) | web: `Time and focus` (Break reminders, Quiet hours) | (jen 03) |
| `Privacy` | text o ochraně dat, přepínač `Help improve our AI models` | web a aplikace mají navíc `Location metadata`, `Export data`, `Shared chats`, `Shared artifacts`, `Uploaded files`, `Your feedback`, `Memory preferences` | 14 |
| `Sharing` **Jen mobil** | `Shared links`, sekce „Share from other apps“ → `Always share to a new chat` | `Shared links` odpovídá `Privacy → Shared chats` na webu; „Share from other apps“ je jen mobil | 07, 14 |
| `Log out` | odhlášení | web: `Account → Log out of all devices` | 14 |

**Na mobilním menu chybí (na webu a v aplikaci je):** `General` (Appearance podrobně), `Account` jako samostatná stránka (Instructions for Claude, Trusted devices, Passkey, Active sessions, Delete account), `Reflect`, `Claude Code`, `Skills`, `Plugins`, `Memory` jako samostatná stránka a řada položek v `Privacy`. Zda se některé z nich schovávají na jiném místě mobilní aplikace, je potřeba ověřit.

**Chybějící snímky:** `Profile`, `Billing`, `Time & focus`, ikona ⓘ, rozbalený seznam `Voice → Language` (kvůli češtině), celý text u `Tool access → Always available`.

## 5b. Ověřená fakta o plánech a produktech (stav 28. 10. 2026, zdroj: claude.com/pricing, claude.com/download, stránky produktů a nápověda)

Slouží jako opora pro psaní všech dílů. Před použitím v textu ověřit znovu, hodnoty se mění.

**Sloučení Cowork a chatu (⚠ DŮLEŽITÉ pro díly 01, 03, 11 a další):** od 16. 9. 2026 se Cowork a chat slučují do jednoho Claude (nejdřív Pro a Max, Team a Free mají následovat, Enterprise obecně od 23. 10. 2026). Do jedné konverzace patří i Claude Docs, Slides a Design (v betě na placených plánech). Na účtech, kam sloučení nedorazilo, může být stále přepínač Chat a Cowork. Texty o přepínači Chat/Cowork psát s tímto upozorněním a ověřit na konkrétním účtu. Zdroj: `claude.com/resources/articles/cowork-is-now-claude`, nápověda `support.claude.com/en/articles/16761823`.

**Plány (ceník):**
- **Free:** chat na webu, desktopu a mobilu, web search, tvorba souborů a spouštění kódu, paměť napříč konverzacemi, konektory (Slack, Google Workspace), Artifacts, Claude Design, Slides a Docs, desktopová rozšíření, hlasový režim, Skills, vlastní preference; Projekty nejvýše 5; modely Sonnet a Haiku. Ne: Claude Code, Research, Opus, Claude in Chrome, Microsoft 365, Claude Science, delegování a plánování úloh, usage credits, týdenní limit (jen limit okna).
- **Pro:** vše z Free plus více využití (alespoň 5× Free na okno), delegování a plánování úloh, Dashboards (beta), Claude Code, Claude Science, Projekty, Opus, Research, Claude in Chrome a Microsoft 365 (včetně Outlooku), usage credits; Fable jen přes usage credits.
- **Max (5× a 20× Pro):** vše z Pro plus vyšší výstupní limity, Fable do 50 % týdenního limitu, měsíční API kredity; prioritní a časný přístup ceník uvádí u Max (u Pro se zdroje rozcházejí).
- **Team (2 až 150 míst):** Standard a Premium seat (Premium 5× Standard), Claude Code, @Claude (Tag), sdílení projektů, administrace, SSO. Modely se netrénují na obsahu ve výchozím stavu.
- **Enterprise:** seat plus využití podle API sazeb (minimum 20 míst, roční platba), audit logy, SCIM, Compliance API, Claude Security (beta).
- Kontextové okno: ceník uvádí u všech plánů „až 1 milion tokenů podle modelu“.

**Produkty mimo hlavní aplikaci (ověřeno na oficiálních stránkách):**
- **Claude Duet:** research preview, jen USA, Pro a Max, pozvánka z čekací listiny, mobilní aplikace, spotřebovává limity plánu.
- **Claude Tag (@Claude ve Slacku):** jen Team a Enterprise, Microsoft Teams na čekací listině.
- **Claude in Chrome:** všechny placené plány, v prohlížeči beta.
- **Claude Science:** beta, Pro, Max, Team, Enterprise (Team a Enterprise zapíná administrátor), macOS, Windows, Linux.
- **Claude Security:** veřejná beta pro Enterprise, plugin pro Claude Code v betě pro všechny uživatele Claude Code.
- **Linux (desktop):** beta, Ubuntu a Debian; chat ve všech plánech, Code a Cowork na Pro a vyšších, bez diktování.

**Tři podobně znějící pojmy (nepleť):** (1) **Connectors** (konektory): napojení na internetové služby, fungují všude, spravují se v `Customize`. (2) **Desktop extensions** (desktopová rozšíření): lokální doplňky v počítači s přístupem k lokálním souborům, prohlížeči a programům, jen desktopová aplikace, `This computer → Extensions`. (3) **Doplňky v jiných programech** (Chrome, Excel, PowerPoint, Word, Outlook, Google Workspace, Slack): instalují se uvnitř těch programů.

**Oficiální zdroje použité při ověřování (před použitím znovu ověřit):** ceník `claude.com/pricing`, stahování `claude.com/download`, stránky produktů `claude.com/product/…` (tag, claude-science, claude-security, claude-duet), nápověda `support.claude.com/en/articles/` čísla: plány Pro 8325606, Max 11049741, Team 9266767, Enterprise 9797531; limity 11647753 a 9797557; usage credits 12429409; Fable 15424964; Claude Code s Pro nebo Max 11145838; model a Effort 8664678; limit reset 17007452; paměť 11817273; čas a soustředění 15672868; Tool access 13730515; Computer use 14128542; Dispatch 13947068; plánované úlohy 13854387; desktopová rozšíření a lokální MCP 10949351; trénování a uchování dat 10023548; Duet 17631495; přihlášení 13189465; Quick Entry (jen macOS) 12626668; Cowork a chat jako jeden Claude 16761823; dokumentace Claude Code `code.claude.com/docs`.

**Návrh pro později:** v `sidebar-config.js` je u každého dílu kromě názvu i popis (`desc`) a štítky karty na indexu. Popis dílu 10c lze po napsání dílu rozšířit o desktopová rozšíření, aby karta odpovídala obsahu. Zatím beze změny.

## 6. Stav

- **Hotové s obsahem:** díly 01, 02 a 03 (čekají na kontrolu autorem). Ostatní díly jsou zatím kostry.
- **Hledání a config:** `sidebar-config.js` a `search-data.js` odpovídají osnově (16 dílů, 18 pod dílů). Hledání obsahuje záznamy dílů, sekcí a jednotlivých nastavení (díl 03), přibývají s psaním dílů.
- **Další krok:** psaní po jednotlivých dílech, vždy nejdřív osnova ke schválení, po každém dílu potvrzení.
- **Čeká na rozhodnutí nebo ověření:** umístění `Computer use` (navrženo díl 11 a 14), umístění lokálních MCP serverů (navrženo 10c), rozšíření popisu 10c v `sidebar-config.js` (viz 5b), po přechodu autora na Pro ověřit `Settings → Usage`, rozpor kolem prioritního přístupu a Dispatch, doplnit do dílu 02 poznámku, že `Classify session states` se počítá do limitu.
