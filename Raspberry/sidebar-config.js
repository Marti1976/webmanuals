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
// Čísla bez úvodní nuly (1, 5a, 1.1): do sidebarLayout přidat leadingZero: false.
// ============================================================

// ---------- 1) MOŽNOST ----------
const sidebarLayout = {
  option: 'a2-1',
  description: 'Víc stránek v jedné složce; v sidebaru stránky a u otevřené stránky její kapitoly (h2).'
};

// ---------- 2) TEXTY A ODKAZY WEBU ----------
const site = {
  title: 'Raspberry Pi 3 B+ & Home Assistant',
  shortName: 'raspberry',
  brand: { badge: 'RPi', name: 'Raspberry Pi & HA', sub: 'Průvodce · CZ' },
  portalHref: '../index.html',
  breakpoint: 900,
  width: { default: 290, min: 220, max: 520 },
  texts: { portal: '← Zpět na rozcestník', searchPlaceholder: '🔍 Hledat…', lastNext: 'Zpět na obsah' },
  extras: [],
  footer: { text: 'Raspberry Pi & Home Assistant – Kompletní průvodce', links: [], year: '2026', version: '01.02', created: '11/2026', updated: '27. 12. 2026' }
};

// ---------- 3) STRÁNKY ----------
const chapters = [
  { num: '00', name: 'Úvod', file: '00_raspberry_index.html' },
  { num: '01', name: 'Přehled systému', file: '01_raspberry_prehled_systemu.html',
    desc: 'Co budeš mít po dokončení. Souhrn všech běžících služeb a výsledného stavu.' },
  { num: '02', name: 'Hardware', file: '02_raspberry_hardware.html',
    desc: 'Seznam součástek, které potřebuješ koupit. Napájení (power supply), doporučené SSD disky a tipy na nákup.' },
  { num: '03', name: 'Poznámka k modulu Zigbee', file: '03_raspberry_poznamka_k_zigbee_modulu.html',
    desc: 'Detailní porovnání a rozdíl mezi moduly SLZB-07 a Ebyte E72.' },
  { num: '04', name: 'Příprava USB mSATA SSD', file: '04_raspberry_priprava_usb_msata_ssd_windows.html',
    desc: 'Nahrání obrazu (image) Home Assistant OS na USB mSATA SSD pod Windows a start bez SD karty.' },
  { num: '05', name: 'První spuštění Home Assistant', file: '05_raspberry_prvni_spusteni_a_nastaveni_home_assistant.html',
    desc: 'Postup po připojení napájení. Založení účtu, prvotní nastavení (onboarding) a základní rozhraní.' },
  { num: '06', name: 'Základní nastavení HA', file: '06_raspberry_zakladni_nastaveni_home_assistant.html',
    desc: 'Základní kroky po instalaci: jazyk, aktualizace (updates), zálohy (backups), souborový editor (File editor), Samba, SSH a mobilní aplikace (Companion app).' },
  { num: '07', name: 'Instalace MQTT (Mosquitto)', file: '07_raspberry_instalace_mqtt_broker_mosquitto.html',
    desc: 'Jak nainstalovat a nakonfigurovat Mosquitto, MQTT broker (zprostředkovatel zpráv), který je nezbytný pro komunikaci.' },
  { num: '08', name: 'Instalace Zigbee2MQTT', file: '08_raspberry_instalace_zigbee2mqtt.html',
    desc: 'Krok za krokem přidání repozitáře (repository) a instalace doplňku/aplikace (add-on/app) Zigbee2MQTT pro správu sítě Zigbee.' },
  { num: '09', name: 'Konfigurace Zigbee2MQTT', file: '09_raspberry_konfigurace_zigbee2mqtt.html',
    desc: 'Nastavení Zigbee2MQTT: adaptér (adapter), MQTT broker, Zigbee kanál (channel) a síťový klíč (network key).' },
  { num: '10', name: 'Přidávání Zigbee zařízení', file: '10_raspberry_pridavani_zigbee_zarizeni.html',
    desc: 'Jak párovat (pair) senzory, žárovky a spínače přímo v rozhraní Zigbee2MQTT.' },
  { num: '11', name: 'Bezpečnost', file: '11_raspberry_bezpecnost.html',
    desc: 'Ochrana přístupu z internetu, dvoufaktorové ověření (2FA), zabezpečení MQTT a Zigbee2MQTT a bezpečný vzdálený přístup (remote access).' },
  { num: '12', name: 'Zálohování', file: '12_raspberry_zalohovani.html',
    desc: 'Zálohy (backups) ve více variantách: nativní zálohy Home Assistant, doplňky/aplikace Samba Backup a Google Drive Backup, Synology NAS a Google Drive. Vybereš si, co ti vyhovuje.' },
  { num: '13', name: 'Tipy pro provoz', file: '13_raspberry_tipy_a_doporuceni_pro_provoz.html',
    desc: 'Co dělat a nedělat pro stabilní běh, udržování zdravé Zigbee sítě (mesh) a aktualizace.' },
  { num: '14', name: 'Řešení problémů', file: '14_raspberry_reseni_problemu_troubleshooting.html',
    desc: 'Řešení problémů (troubleshooting): HA nenabootuje, MQTT broker padá nebo se zařízení nedaří spárovat (pairing).' },
  { num: '15', name: 'Užitečné odkazy', file: '15_raspberry_uzitecne_odkazy.html',
    desc: 'Zdroje oficiální dokumentace, fóra a návody, ze kterých projekt čerpá.' }
];
