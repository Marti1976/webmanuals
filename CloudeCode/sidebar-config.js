/* sidebar-config.js · r2026-12-24 */
// ============================================================
// sidebar-config.js — data sidebaru (jen data, žádná logika)
// ------------------------------------------------------------
// Mechanika je v sidebar-init.js (neupravuje se). Popis: segment Sidebar.
// Zkratka webu shortName = TOOLKIT_SETTINGS.site v toolkit.js (malými písmeny).
// ============================================================

// ---------- 1) MOŽNOST ----------
const sidebarLayout = {
  option: 'a2-1',
  description: 'Víc stránek v jedné složce; v sidebaru stránky a u otevřené stránky její kapitoly (h2).'
};

// ---------- 2) TEXTY A ODKAZY WEBU ----------
const site = {
  title: 'CLDECO · Průvodce Claude Code',
  shortName: 'cldeco',
  brand: { badge: 'CC', name: 'CLDECO', sub: 'Průvodce Claude Code' },
  portalHref: '../index.html',
  breakpoint: 900,
  width: { default: 290, min: 220, max: 520 },
  texts: { portal: '← Zpět na rozcestník', searchPlaceholder: '🔍 Hledat…', lastNext: 'Zpět na obsah' },
  extras: [],
  footer: {
    text: 'CLDECO průvodce v češtině',
    links: [
      { text: 'oficiální dokumentace', href: 'https://docs.anthropic.com/en/docs/claude-code/overview' },
      { text: 'aktuální ceník', href: 'https://claude.ai/pricing' }
    ],
    year: '2026', version: '01.02', created: '09/2026', updated: '24. 12. 2026'
  }
};

// ---------- 3) STRÁNKY ----------
const chapters = [
  { num: '00', name: 'Obsah', file: '00_CLDECO_index.html' },
  { num: '01', name: 'Ceny & Plány', file: '01_CLDECO_salary.html', desc: 'Měsíční předplatné vs. API tokeny. Plány Pro, Max, Team. Prompt caching, Batch API, výběr modelu — jak reálně ušetřit s konkrétními čísly.' },
  { num: '02', name: 'Instalace & Nastavení', file: '02_CLDECO_instalace_nastaveni.html', desc: 'Native installer, Desktop app, VS Code a JetBrains pluginy. CLAUDE.md, settings.json, oprávnění příkazů, ENV proměnné. Správné nastavení = efektivnější práce.' },
  { num: '03', name: 'Limity & Efektivita', file: '03_CLDECO_limity.html', desc: 'Jak funguje cache a jak se spalují tokeny. Čtyři opravy a pět návyků, které ti ušetří čas a peníze. Jaké modely kdy používat a jak psát efektivně.' },
  { num: '04', name: 'Základy', file: '04_CLDECO_zaklady.html', desc: 'První session, slash příkazy, one-shot příkazy. Plan mode vs Auto mode. Kompletní workflow od zadání po commit. Git, testy, PR — vše přirozeným jazykem.' },
  { num: '05', name: 'Pokročilé', file: '05_CLDECO_pokrocile.html', desc: 'MCP servery — napojení na databáze, GitHub, Slack. Hooks pro automatizaci. Vlastní slash příkazy a Skills. Git worktrees. Extended thinking a jeho cena.' },
  { num: '06', name: 'Agenti', file: '06_CLDECO_agenti.html', desc: 'Co jsou agenti a jak fungují. Subagenti, paralelní zpracování, Agent Teams. Cloud Routines. Monitoring a řízení nákladů. Kdy agenty nasadit a kdy ne.' },
  { num: '07', name: 'Bezpečnost', file: '07_CLDECO_bezpecnost.html', desc: 'Rizika přímého přístupu k filesystému. Deny pravidla, ochrana secrets, .env soubory. Sandbox, audit log. Doporučení pro týmy a produkční prostředí.' },
  { num: '08', name: 'Zálohy & Recovery', file: '08_CLDECO_zalohy.html', desc: 'Git jako záchranná síť — branch strategie a checkpointy. Jak obnovit kód po chybě agenta. Automatické zálohy. Recovery postupy krok za krokem.' },
  { num: '09', name: 'CI/CD & Automatizace', file: '09_CLDECO_cicd.html', desc: 'Claude Code v GitHub Actions. Automatické code review, generování testů, dokumentace. Cloud Routines na schedule. Integrace do existujícího pipeline.' },
  { num: '10', name: 'Troubleshooting', file: '10_CLDECO_troubleshooting.html', desc: 'Instalační a autentizační chyby. Limity a rate limiting. Debugging sessions — kdy Claude bloudí a jak ho nasměrovat. Kde hledat pomoc.' },
  { num: '11', name: 'Odkazy & Zdroje', file: '11_CLDECO_odkazy.html', desc: 'Česká komunita, videa a návody. Oficiální dokumentace. Nástroje pro monitoring nákladů. GitHub repozitáře, newslettery a novinky.' }
];
