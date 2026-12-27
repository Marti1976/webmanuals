/* search-data.js · r2026-12-24 */
// ============================================================
// search-data.js — rejstřík fulltextového hledání (jen data, žádná logika)
// ------------------------------------------------------------
// Logika je v search-engine.js. Díly (číslo + název) se hledají
// automaticky ze seznamu stránek v sidebar-config.js – záznam pro celý
// díl přidej jen tehdy, když díl potřebuje další slova (tagy).
//
// Záznam:
//   { page: "05a", anchor: "#kotva", section: "Nadpis sekce", title: "Název", tags: ["…"] }
//   page    — číslo dílu z chapters (sidebar-config.js);
//             stránka mimo sidebar (příloha) a rozcestník bez čísla: cesta
//             k souboru od kořene webu, např. "prilohy/navod.html", "index.html"
//   anchor  — "#id" místa na stránce (musí v HTML existovat), "" = celá stránka
//   section — název sekce (nadpis), pod kterou místo leží; vyplňuje nástroj
//             doplneni_section.js, ručně se nepíše
//   title   — název, jak ho uvidí čtenář; tvar podle terminologie webu
//   tags    — slova pro hledání; tvoří je AI podle „Pravidla tvorby tagů“
//             v 3_instrukce_projektu_search.md (nikdy nenechat prázdné): česky
//             i anglicky, různé tvary slova (záloha, zálohy, zálohování),
//             synonyma, zkratky, hovorové tvary, názvy tlačítek a nastavení;
//             psát přirozeně (s diakritikou, velká písmena u názvů); tvary
//             bez diakritiky nepsat (hledání diakritiku ignoruje); žádné
//             věty; žádné měnící se hodnoty (ceny, limity, verze);
//             4 až 12 na záznam
//
// Pravidla:
//   - pole id se nepoužívá; záznam určuje page + anchor + title
//   - na jednu kotvu může vést víc záznamů
//   - každý nadpis h2–h4 má kotvu a záznam
//   - řazení podle dílů; každý díl začíná komentářem // 05a · NÁZEV
//   - komentáře jen řádkové (//)
//   - záznamy plnit ve stejném kroku jako stránku
//
// ZMĚNY NÁZVŮ:
//   název dílu / souboru  → jen sidebar-config.js (zde nic)
//   číslo dílu            → sidebar-config.js + page zde
//   nadpis sekce          → HTML + section zde (opraví doplneni_section.js)
//   kotva                 → nikdy neměnit
// ============================================================

const SEARCH_INDEX = [

  // 00 · ÚVOD
  { page: "00", anchor: "#obsah-manualu", section: "📚 Obsah manuálu", title: "Obsah manuálu", tags: ["obsah", "přehled kapitol", "seznam dílů", "kapitoly", "úvod", "contents", "table of contents"] },
  { page: "00", anchor: "#prilohy", section: "Přílohy", title: "Přílohy", tags: ["přílohy", "kontrolní seznam", "checklist", "k tisku", "attachments"] },

  // 01 · PŘEHLED SYSTÉMU
  { page: "01", anchor: "", section: "", title: "Přehled systému", tags: ["přehled systému", "výsledný stav", "běžící služby", "architektura", "co budeš mít"] },
  { page: "01", anchor: "#co-mas", section: "Co budeš mít", title: "Co budeš mít po dokončení", tags: ["výsledek", "výsledný systém", "Home Assistant OS", "HAOS", "webové rozhraní", "web UI", "Zigbee2MQTT", "Mosquitto", "2FA", "vzdálený přístup", "zálohy", "NAS"] },
  { page: "01", anchor: "#architektura", section: "Architektura systému", title: "Architektura systému (vrstvy)", tags: ["architektura", "vrstvy", "layers", "schéma", "mesh", "koordinátor", "Zigbee2MQTT", "MQTT", "publish/subscribe", "lokální architektura", "bez cloudu", "offline"] },
  { page: "01", anchor: "#stack", section: "Použitý software", title: "Použitý software", tags: ["software", "stack", "Home Assistant OS", "Home Assistant Core", "Supervisor", "Mosquitto Broker", "Zigbee2MQTT", "Samba Backup", "Google Drive Backup", "doplňky", "add-ons", "aplikace"] },
  { page: "01", anchor: "#hw-prehled", section: "Přehled hardware", title: "Přehled hardware", tags: ["hardware", "Raspberry Pi 3 Model B+", "mSATA SSD", "USB pouzdro", "Zigbee koordinátor", "SLZB-07", "Ebyte E72", "napájecí zdroj", "power supply", "Micro-USB", "Ethernet kabel", "USB prodlužovací kabel"] },
  { page: "01", anchor: "#cas-narocnost", section: "Časová náročnost", title: "Časová náročnost", tags: ["časová náročnost", "jak dlouho", "čas", "doba instalace", "2–3 hodiny", "tip pro začátek"] },
  { page: "01", anchor: "#spotreba", section: "Spotřeba a náklady", title: "Spotřeba a náklady", tags: ["spotřeba", "příkon", "W", "kWh", "roční spotřeba", "elektřina", "náklady", "wattmetr", "přepěťová ochrana", "prodlužovací kabel s vypínačem"] },
  { page: "01", anchor: "#rozsireni", section: "Budoucí rozšíření", title: "Budoucí rozšíření", tags: ["rozšíření", "další možnosti", "budoucnost", "rozšíření systému", "integrace"] },
  { page: "01", anchor: "#dalsi-bezdratove-protokoly", section: "Budoucí rozšíření", title: "Další bezdrátové protokoly (Tasmota, ESPHome, Z-Wave, BLE)", tags: ["bezdrátové protokoly", "WiFi zařízení", "Tasmota", "ESPHome", "ESP8266", "ESP32", "Z-Wave", "Bluetooth", "BLE", "Bluetooth Low Energy", "Govee", "Xiaomi MiFlora"] },
  { page: "01", anchor: "#cloudove-a-lokalni-integrace", section: "Budoucí rozšíření", title: "Cloudové a lokální integrace", tags: ["integrace", "Spotify", "Chromecast", "Apple TV", "Google Calendar", "počasí", "IP kamery", "Frigate", "hlasový asistent", "voice assistants", "Google Assistant", "Alexa"] },
  { page: "01", anchor: "#hacs-tisice-dalsich-rozsireni", section: "Budoucí rozšíření", title: "HACS – tisíce dalších rozšíření", tags: ["HACS", "Home Assistant Community Store", "hacs.xyz", "komunitní integrace", "custom cards", "karty", "Mushroom Cards", "ApexCharts", "Mini Graph Card", "témata", "themes", "stabilizace základu"] },

  // 02 · HARDWARE
  { page: "02", anchor: "", section: "", title: "Hardware", tags: ["hardware", "součástky", "nákup", "napájení", "power supply", "zdroj", "SSD", "mSATA", "Raspberry Pi 3 B+"] },
  { page: "02", anchor: "#hw-seznam", section: "Co potřebuješ koupit", title: "Co potřebuješ koupit", tags: ["nákup", "co koupit", "seznam součástek", "kit", "mSATA SSD", "napájecí zdroj", "Zigbee koordinátor", "Ethernet kabel", "USB flash disk", "extension cable", "pouzdro", "cena"] },
  { page: "02", anchor: "#napajeni", section: "Napájení", title: "Napájení (Micro-USB, napětí, proud)", tags: ["napájení", "napájecí zdroj", "power supply", "Micro-USB", "odběr USB", "podpětí", "undervoltage", "throttling", "omezení výkonu", "restarty", "korupce databáze", "ztráta dat"] },
  { page: "02", anchor: "#hlaseni-o-slabem-napajeni-i-pri-silnejsim-zdroji", section: "Napájení", title: "Hlášení o slabém napájení i při silnějším zdroji", tags: ["slabé napájení", "podpětí", "undervoltage", "Raspberry Pi Power Supply Checker", "binární senzor", "napájecí kabel", "AWG", "jiný zdroj", "USB hub s napájením", "powered hub", "USB měřič", "vcgencmd get_throttled"] },
  { page: "02", anchor: "#kde-koupit-napajeci-zdroj-v-cr", section: "Napájení", title: "Kde koupit napájecí zdroj v ČR", tags: ["obchody", "e-shopy", "Alza", "RPishop", "Botland", "Dratek", "Mironet", "HW-shop", "kit", "USB-C", "Raspberry Pi 4", "Raspberry Pi 5"] },
  { page: "02", anchor: "#ssd-pouzdro", section: "USB pouzdro pro mSATA", title: "USB pouzdro pro mSATA (UAS, JMS578)", tags: ["USB pouzdro", "enclosure", "mSATA", "řadič", "chipset", "JMS578", "UAS", "USB Attached Storage", "pády", "nenabootuje"] },
  { page: "02", anchor: "#jak-zjistit-chipset-sveho-pouzdra", section: "USB pouzdro pro mSATA", title: "Jak zjistit chipset svého pouzdra", tags: ["chipset", "Správce zařízení", "Device Manager", "ID hardwaru", "Hardware Ids", "VID", "PID", "VendorID", "ProductID", "152d:0578"] },
  { page: "02", anchor: "#pokud-mas-problemove-pouzdro-reseni", section: "USB pouzdro pro mSATA", title: "Problémové pouzdro – řešení (usb-storage.quirks)", tags: ["quirks", "usb-storage.quirks", "cmdline.txt", "bootovací oddíl", "FAT32", "Poznámkový blok", "community.home-assistant.io", "recenze"] },
  { page: "02", anchor: "#jak-vybrat-msata-ssd", section: "USB pouzdro pro mSATA", title: "Jak vybrat mSATA SSD", tags: ["výběr SSD", "mSATA", "M.2 SATA", "M.2 NVMe", "konektor", "kapacita", "32 GB", "64 GB", "značka", "použitý disk", "SMART", "opotřebení"] },
  { page: "02", anchor: "#chlazeni", section: "Chlazení a teplota", title: "Chlazení a teplota (throttling)", tags: ["chlazení", "teplota", "přehřívání", "throttling", "omezení výkonu", "soft limit", "chladič", "heatsink", "hliníkové pouzdro", "ventilátor", "aktivní chlazení"] },
  { page: "02", anchor: "#jak-nainstalovat-heatsink", section: "Chlazení a teplota", title: "Jak nainstalovat heatsink", tags: ["heatsink", "chladič", "instalace chladiče", "termální podložka", "Broadcom BCM2837", "CPU čip"] },
  { page: "02", anchor: "#jak-zkontrolovat-teplotu", section: "Chlazení a teplota", title: "Jak zkontrolovat teplotu (System Monitor, vcgencmd)", tags: ["teplota CPU", "System Monitor", "Sledování systému", "Processor temperature", "vcgencmd measure_temp", "SSH", "pomalá odezva"] },
  { page: "02", anchor: "#checklist", section: "Nákupní checklist", title: "Nákupní checklist", tags: ["checklist", "kontrolní seznam", "nákupní seznam", "před nákupem"] },
  { page: "02", anchor: "#pred-nakupem-zkontroluj", section: "Nákupní checklist", title: "Před nákupem zkontroluj", tags: ["nákupní seznam", "kontrolní seznam", "checklist", "co koupit", "před nákupem", "nákup", "součástky"] },

  // 03 · POZNÁMKA K MODULU ZIGBEE
  { page: "03", anchor: "", section: "", title: "Poznámka k modulu Zigbee", tags: ["Zigbee modul", "koordinátor", "coordinator", "SLZB-07", "SMLIGHT", "Ebyte E72", "srovnání", "porovnání"] },
  { page: "03", anchor: "#dva-produkty", section: "Dva různé produkty", title: "Dva různé produkty: SLZB-07 vs Ebyte E72", tags: ["Zigbee modul", "SLZB-07", "SMLIGHT", "Ebyte E72", "E72-2G4M20S1E", "EFR32MG21", "CC2652P", "USB dongle", "holý modul", "anténa", "USB-UART", "pájení"] },
  { page: "03", anchor: "#jak-zjistit", section: "Jak zjistit, co přesně máš", title: "Jak zjistit, co přesně máš", tags: ["identifikace", "jaký mám dongle", "Správce zařízení", "Device Manager", "USB-UART převodník", "CP210x", "CP2102N", "CH340", "CH9102", "Sonoff ZBDongle-P", "Sonoff ZBDongle-E", "štítek"] },
  { page: "03", anchor: "#konfig-z2m", section: "Vliv na konfiguraci Z2M", title: "Vliv na konfiguraci Z2M (adapter)", tags: ["adaptér", "konfigurace Zigbee2MQTT", "Z2M nenaběhne", "špatný adaptér", "serial", "port", "ember", "zstack", "deconz", "ezsp", "znp"] },
  { page: "03", anchor: "#pro-slzb-07-efr32mg21-silicon-labs-emberznet", section: "Vliv na konfiguraci Z2M", title: "Konfigurace pro SLZB-07 (ember, rtscts)", tags: ["SLZB-07", "EFR32MG21", "ember", "rtscts", "rtscts: true", "řízení toku", "/dev/serial/by-id", "CP2102N"] },
  { page: "03", anchor: "#pro-ebyte-e72-cc2652p-texas-instruments-z-stack", section: "Vliv na konfiguraci Z2M", title: "Konfigurace pro Ebyte E72 (zstack)", tags: ["Ebyte E72", "CC2652P", "CC1352", "CC2530", "zstack", "jednoduché pravidlo", "adresa portu", "Veškerý hardware", "All hardware", "System hardware", "/dev/ttyUSB0"] },
  { page: "03", anchor: "#sitovy-koordinator-ethernet-poe-priklady", section: "Vliv na konfiguraci Z2M", title: "Síťový koordinátor (Ethernet / PoE) – příklady", tags: ["síťový koordinátor", "Ethernet", "PoE", "tcp://", "IP adresa", "rezervace IP", "pevná IP"] },
  { page: "03", anchor: "#priklad-smlight-slzb-06m", section: "Vliv na konfiguraci Z2M", title: "Příklad: SMLIGHT SLZB-06M", tags: ["SLZB-06M", "SLZB-06", "port 6638", "baudrate", "115200", "mdns", "firmware 20240510", "SLZB-OS", "Z2M and ZHA"] },
  { page: "03", anchor: "#priklad-smlight-slzb-mr1", section: "Vliv na konfiguraci Z2M", title: "Příklad: SMLIGHT SLZB-MR1", tags: ["SLZB-MR1", "multiradio", "víceradiový", "CC2652P7", "port 7638", "zstack", "SLZB-OS"] },
  { page: "03", anchor: "#koordinatory", section: "Přehled koordinátorů", title: "Přehled koordinátorů", tags: ["přehled koordinátorů", "koordinátory", "coordinators", "srovnání", "zigbee2mqtt.io", "podporované adaptéry", "NOVÉ"] },
  { page: "03", anchor: "#usb-koordinatory", section: "Přehled koordinátorů", title: "USB koordinátory (tabulka)", tags: ["USB koordinátory", "SLZB-07", "Sonoff ZBDongle-E", "ZBDongle-P", "ConBee III", "Tube's CC2652P2", "Egony Stick V4", "ZBT-1", "SkyConnect", "tabulka koordinátorů"] },
  { page: "03", anchor: "#usb-koordinatory", section: "Přehled koordinátorů", title: "USB koordinátory – nové modely", tags: ["USB koordinátory", "Home Assistant Connect ZBT-2", "SLZB-07mg24", "Dongle-PMG24", "Dongle Plus MG24", "Dongle-PP10", "SLZB-07p7", "SLZB-07p10", "SLZB-07Mg26", "EFR32MG24", "EFR32MG26", "CC2674P10"] },
  { page: "03", anchor: "#sitove-ethernet-poe-koordinatory", section: "Přehled koordinátorů", title: "Síťové (Ethernet / PoE) koordinátory (tabulka)", tags: ["síťové koordinátory", "Ethernet", "PoE", "SLZB-06M", "SLZB-06Mg24", "SLZB-06Mg26", "SONOFF Dongle-M", "SLZB-Ultima", "ESP32", "Z-Wave", "4G"] },
  { page: "03", anchor: "#sitove-ethernet-poe-koordinatory", section: "Přehled koordinátorů", title: "Víceradiové koordinátory (SLZB-MR)", tags: ["víceradiový koordinátor", "multiradio", "SLZB-MR1", "SLZB-MR2", "SLZB-MR3", "SLZB-MR4", "Matter", "Thread"] },
  { page: "03", anchor: "#nedoporucene", section: "Přehled koordinátorů", title: "Nedoporučené koordinátory", tags: ["nedoporučené", "CC2531", "CC2530", "CC2538", "ZiGate", "ZBOSS", "Nordic", "EFR32 Series 0/1", "SparkFun MGM240P", "Easyiot ZB-GW04"] },
  { page: "03", anchor: "#fw-aktualizace", section: "Aktualizace firmware", title: "Aktualizace firmware koordinátoru", tags: ["firmware", "aktualizace firmwaru", "flash", "flasher", "smlight.tech/flasher", "EmberZNet", "NCP", "RCP", "MultiPAN", "OTA", "over-the-air", "OTA updates"] },
  { page: "03", anchor: "#coordinator-backup-json-zaloha-identity-zigbee-site", section: "Aktualizace firmware", title: "coordinator_backup.json – záloha identity Zigbee sítě", tags: ["coordinator_backup.json", "záloha koordinátoru", "identita sítě", "Network Key", "síťový klíč", "PAN ID", "IEEE adresa", "database.db", "configuration.yaml", "výměna koordinátoru", "obnova sítě", "restore"] },
  { page: "03", anchor: "#antena", section: "Umístění antény", title: "Umístění antény a koordinátoru", tags: ["anténa", "umístění", "dosah", "signál", "rušení", "USB prodlužovací kabel", "WiFi router", "2,4 GHz", "mikrovlnná trouba", "DECT", "Sonoff Dongle-E vs Dongle-P", "záměna"] },

  // 04 · PŘÍPRAVA USB MSATA SSD
  { page: "04", anchor: "", section: "", title: "Příprava USB mSATA SSD", tags: ["příprava SSD", "USB mSATA", "image", "obraz", "Home Assistant OS", "Windows", "nahrání", "flash", "boot bez SD karty", "USB boot"] },
  { page: "04", anchor: "#co-potrebujes", section: "Co potřebuješ", title: "Co potřebuješ (Windows, Raspberry Pi Imager)", tags: ["co potřebuješ", "Windows 10", "Windows 11", "Raspberry Pi Imager", "raspberrypi.com/software", "instalace Imageru", "bez SD karty"] },
  { page: "04", anchor: "#checklist-pred-startem", section: "Co potřebuješ", title: "Checklist před startem", tags: ["checklist", "kontrolní seznam", "před startem", "Windows", "mSATA SSD", "USB pouzdro", "internet"] },
  { page: "04", anchor: "#usb-boot", section: "Boot z USB", title: "Boot z USB (USB boot)", tags: ["USB boot", "boot z USB", "bootování", "OTP", "Raspberry Pi 3 B", "3 A+", "2 B", "povolení USB bootu", "Raspberry Pi OS"] },
  { page: "04", anchor: "#na-co-si-dat-pozor", section: "Boot z USB", title: "Na co si dát pozor při bootu z USB", tags: ["SD karta ve slotu", "pomalý první start", "nefunkční USB disk", "quirks"] },
  { page: "04", anchor: "#novejsi-modely", section: "Boot z USB", title: "Novější modely (Raspberry Pi 4/5)", tags: ["Raspberry Pi 4", "Raspberry Pi 5", "bootloader", "config.txt", "dtparam", "sd_poll_once", "beta"] },
  { page: "04", anchor: "#haos-image", section: "Nahrání Home Assistant OS", title: "Nahrání Home Assistant OS na SSD (Imager)", tags: ["nahrání obrazu", "zápis obrazu", "image", "flash", "Raspberry Pi Imager", "CHOOSE DEVICE", "CHOOSE OS", "CHOOSE STORAGE", "Use custom", "haos_rpi3-64", "Write Successful", "Safely Remove Hardware"] },
  { page: "04", anchor: "#varianta-b-rucni-stazeni-obrazu-a-zapis-v-balenaetcher", section: "Nahrání Home Assistant OS", title: "Varianta B: ruční stažení obrazu a zápis v balenaEtcher", tags: ["balenaEtcher", "Etcher", "Flash from file", "ruční stažení", "alternativa k Imageru"] },
  { page: "04", anchor: "#win-situace", section: "Časté situace ve Windows", title: "Časté situace ve Windows", tags: ["Windows problémy", "chyby při zápisu", "Windows", "chyba", "formátovat disk"] },
  { page: "04", anchor: "#windows-chce-naformatovat-disk-po-dokonceni", section: "Časté situace ve Windows", title: "Windows chce naformátovat disk", tags: ["naformátovat disk", "formátování", "Zrušit", "Cancel", "Linux oddíly", "ext4", "FAT32", "NTFS"] },
  { page: "04", anchor: "#imager-hlasi-chybu-pri-overovani", section: "Časté situace ve Windows", title: "Imager hlásí chybu při ověřování", tags: ["chyba ověřování", "verify error", "USB kabel", "USB port", "vadné pouzdro", "vadný SSD"] },
  { page: "04", anchor: "#ssd-se-v-imageru-nezobrazuje", section: "Časté situace ve Windows", title: "SSD se v Imageru nezobrazuje", tags: ["SSD se nezobrazuje", "disk nevidím", "USB hub", "Správce zařízení", "Device Manager"] },
  { page: "04", anchor: "#oddily", section: "Velikost oddílů", title: "Velikost a struktura oddílů (partitions)", tags: ["oddíly", "partitions", "velikost SSD", "Boot", "Kernel", "System", "rollback", "Bootstate", "Overlay", "Data", "/mnt/data"] },
  { page: "04", anchor: "#shrnuti", section: "Shrnutí", title: "Shrnutí přípravy SSD", tags: ["shrnutí", "hotovo", "připraveno k bootu", "co máš hotovo"] },

  // 05 · PRVNÍ SPUŠTĚNÍ HOME ASSISTANT
  { page: "05", anchor: "", section: "", title: "První spuštění Home Assistant", tags: ["první spuštění", "Home Assistant", "HA", "onboarding", "založení účtu", "prvotní nastavení", "rozhraní"] },
  { page: "05", anchor: "#fyzicke-zapojeni", section: "Fyzické zapojení", title: "Fyzické zapojení (pořadí)", tags: ["zapojení", "pořadí zapojení", "mSATA USB SSD", "USB port", "Zigbee koordinátor", "prodlužovací kabel", "Ethernet", "RJ-45", "napájení jako poslední", "bez SD karty", "USB-C"] },
  { page: "05", anchor: "#poradi-zapojeni", section: "Fyzické zapojení", title: "Pořadí zapojení", tags: ["pořadí zapojení", "zapojení kabelů", "zapojit", "mSATA USB SSD", "Zigbee koordinátor", "Ethernet kabel", "napájecí zdroj", "power supply"] },
  { page: "05", anchor: "#prvni-boot", section: "První boot", title: "První boot", tags: ["první boot", "první spuštění", "Preparing Home Assistant", "700 MB", "10–25 minut", "nepřerušuj napájení", "trpělivost"] },
  { page: "05", anchor: "#kontrolky-rpi-3-b-pri-bootu", section: "První boot", title: "Kontrolky RPi 3 B+ při bootu (LED)", tags: ["kontrolky", "LED", "PWR", "ACT", "červená kontrolka", "zelená kontrolka", "Ethernet kontrolky", "link", "activity", "HDMI monitor", "konzole"] },
  { page: "05", anchor: "#ip-adresa", section: "Nalezení IP adresy", title: "Nalezení IP adresy", tags: ["IP adresa", "IP address", "homeassistant.local", "mDNS", "router", "DHCP clients", "hassio", "Advanced IP Scanner", "nmap", "network scanner", "HDMI", "ping"] },
  { page: "05", anchor: "#prvni-nastaveni", section: "Průvodce prvním nastavením", title: "Průvodce prvním nastavením (onboarding)", tags: ["onboarding", "první nastavení", "Create my smart home", "účet správce", "uživatelské jméno", "username", "heslo", "password", "poloha", "časové pásmo", "Analytics", "nalezená zařízení"] },
  { page: "05", anchor: "#varianta-b-obnoveni-ze-zalohy-restore", section: "Průvodce prvním nastavením", title: "Varianta B: obnovení ze zálohy (restore)", tags: ["obnova ze zálohy", "restore", "Restore from backup", "Upload backup", "Nahrát zálohu", "šifrovací klíč", "encryption key"] },
  { page: "05", anchor: "#staticka-ip", section: "Pevná IP adresa", title: "Pevná IP adresa (static IP)", tags: ["pevná IP", "statická IP", "static IP", "DHCP", "změna IP po restartu"] },
  { page: "05", anchor: "#varianta-a-rezervace-v-routeru-nejlepsi-zpusob", section: "Pevná IP adresa", title: "Varianta A – rezervace IP v routeru", tags: ["DHCP rezervace", "DHCP Reservations", "Static IP", "IP Binding", "MAC adresa", "b8:27:eb", "DHCP rozsah", "jakou IP zvolit"] },
  { page: "05", anchor: "#varianta-b-nastaveni-primo-v-home-assistant", section: "Pevná IP adresa", title: "Varianta B – pevná IP přímo v Home Assistant", tags: ["Nastavení → Systém → Síť", "Settings → System → Network", "eth0", "Static", "brána", "gateway", "DNS", "Cloudflare", "změna portu"] },
  { page: "05", anchor: "#wifi-setup", section: "Nastavení WiFi", title: "Nastavení WiFi", tags: ["WiFi", "Wi-Fi", "bezdrátové připojení", "wlan0", "SSID", "5 GHz", "2,4 GHz", "Ethernet je lepší"] },
  { page: "05", anchor: "#dokonceni", section: "Co jsi právě dokončil", title: "Co jsi právě dokončil", tags: ["shrnutí", "hotovo", "administrátorský účet", "dokončení", "přehled kroků"] },

  // 06 · ZÁKLADNÍ NASTAVENÍ HA
  { page: "06", anchor: "", section: "", title: "Základní nastavení HA", tags: ["základní nastavení", "jazyk", "aktualizace", "updates", "zálohy", "backups", "File editor", "souborový editor", "Samba", "SSH", "mobilní aplikace", "Companion app"] },
  { page: "06", anchor: "#advanced-mode", section: "Pokročilý režim už není", title: "Pokročilý režim (Advanced mode) už není", tags: ["Advanced mode", "pokročilý režim", "Developer tools", "Tools", "nástroje pro vývojáře", "profil uživatele", "starší verze"] },
  { page: "06", anchor: "#jazyk", section: "Nastavení češtiny", title: "Nastavení češtiny", tags: ["čeština", "jazyk", "language", "překlad", "české rozhraní", "Obecné", "General", "profil"] },
  { page: "06", anchor: "#aktualizace", section: "Aktualizace systému", title: "Aktualizace systému", tags: ["aktualizace", "updates", "update", "Home Assistant OS", "Supervisor", "Core", "pořadí aktualizací", "Nastavení → Systém → Aktualizace", "strategie aktualizací"] },
  { page: "06", anchor: "#auto-zalohy", section: "Zálohy před aktualizací", title: "Zálohy před aktualizací (automatické zálohy)", tags: ["zálohy", "backup", "automatické zálohy", "Nastavit zálohy", "šifrovací klíč", "encryption key", "emergency kit", "nouzová sada", "Back up before updates", "Backup now", "Zálohovat nyní", "Download backup"] },
  { page: "06", anchor: "#file-editor", section: "Souborový editor", title: "Souborový editor (File editor)", tags: ["File editor", "souborový editor", "configuration.yaml", "úprava konfigurace", "Show in sidebar", "Start on boot", "Studio Code Server", "VS Code", "YAML"] },
  { page: "06", anchor: "#samba-share", section: "Samba Share", title: "Samba Share – síťový disk ve Windows", tags: ["Samba", "Samba share", "síťový disk", "network drive", "SMB", "Průzkumník", "Připojit síťový disk", "config", "backup", "share", "local_apps", "app_configs"] },
  { page: "06", anchor: "#ssh-terminal", section: "Terminal & SSH", title: "Terminal & SSH", tags: ["SSH", "Terminal & SSH", "terminál", "Advanced SSH & Web Terminal", "authorized_keys", "ssh-keygen", "ECDSA", "veřejný klíč", "PowerShell", "PuTTY", "port 22", "port 22222"] },
  { page: "06", anchor: "#secrets-yaml", section: "secrets.yaml", title: "secrets.yaml – hesla mimo konfiguraci", tags: ["secrets.yaml", "!secret", "hesla", "tajné údaje", "mqtt_password", "secret.yaml", "Zigbee2MQTT secret", ".gitignore", "GitHub", "sdílení konfigurace"] },
  { page: "06", anchor: "#addon-prehled", section: "Přehled doplňků/aplikací", title: "Přehled doplňků/aplikací (add-ons/apps)", tags: ["doplňky", "add-ons", "aplikace", "apps", "Mosquitto Broker", "Zigbee2MQTT", "Samba Backup", "Google Drive Backup", "Tailscale", "Terminal & SSH", "File editor", "paměť"] },
  { page: "06", anchor: "#mobil-app", section: "Mobilní aplikace", title: "Mobilní aplikace (Companion app)", tags: ["mobilní aplikace", "Companion app", "iOS", "Android", "App Store", "Google Play", "push notifikace", "geofencing", "poloha", "mobile_app", "upozornění na telefon"] },

  // 07 · INSTALACE MQTT (MOSQUITTO)
  { page: "07", anchor: "", section: "", title: "Instalace MQTT (Mosquitto)", tags: ["MQTT", "Mosquitto", "MQTT broker", "broker", "zprostředkovatel zpráv", "instalace"] },
  { page: "07", anchor: "#co-je-mqtt", section: "Co je MQTT", title: "Co je MQTT", tags: ["MQTT", "Message Queuing Telemetry Transport", "publish/subscribe", "broker", "témata", "topics", "port 1883", "LAN", "anonymní přístup", "core-mosquitto", "zavření portů"] },
  { page: "07", anchor: "#struktura-mqtt-topics-temat", section: "Co je MQTT", title: "Struktura MQTT témat (topics)", tags: ["topics", "témata", "zigbee2mqtt/", "/set", "bridge/state", "bridge/devices", "JSON", "MQTT Discovery", "homeassistant/"] },
  { page: "07", anchor: "#instalace", section: "Instalace Mosquitto", title: "Instalace Mosquitto", tags: ["instalace Mosquitto", "Mosquitto broker", "obchod s aplikacemi", "Add-on store", "Start on boot", "Watchdog", "konfigurace", "logins: []"] },
  { page: "07", anchor: "#mqtt-uzivatel", section: "MQTT uživatel", title: "MQTT uživatel (mqtt_user)", tags: ["MQTT uživatel", "mqtt_user", "uživatel Home Assistantu", "Osoby → Uživatelé", "People → Users", "Add user", "Administrator", "jen z místní sítě", "rezervovaná jména", "Protokol", "údaje k zapamatování", "broker host"] },
  { page: "07", anchor: "#udaje-k-zapamatovani-zapis-si", section: "MQTT uživatel", title: "Údaje k zapamatování (MQTT)", tags: ["přihlašovací údaje", "MQTT uživatel", "mqtt_user", "MQTT heslo", "broker host", "core-mosquitto", "port"] },
  { page: "07", anchor: "#varianta-b-lokalni-uzivatel-primo-v-konfiguraci-aplikace", section: "MQTT uživatel", title: "Varianta B: lokální uživatel v konfiguraci aplikace", tags: ["logins", "username", "password", "lokální uživatel", "konfigurace Mosquitto"] },
  { page: "07", anchor: "#mqtt-integrace", section: "MQTT integrace v HA", title: "MQTT integrace v HA", tags: ["MQTT integrace", "integrace", "Zařízení a služby", "Devices & services", "Discovered", "nalezená integrace", "Configure", "Submit"] },
  { page: "07", anchor: "#varianta-b-rucni-pridani-integrace", section: "MQTT integrace v HA", title: "Varianta B: ruční přidání MQTT integrace", tags: ["ruční přidání", "Add integration", "core-mosquitto", "localhost", "1883", "Listen to a topic", "Naslouchat tématu", "zigbee2mqtt/#", "ověření připojení"] },
  { page: "07", anchor: "#overeni", section: "Ověření funkce", title: "Ověření funkce Mosquitto", tags: ["ověření", "kontrola", "Running", "checklist"] },

  // 08 · INSTALACE ZIGBEE2MQTT
  { page: "08", anchor: "", section: "", title: "Instalace Zigbee2MQTT", tags: ["Zigbee2MQTT", "Z2M", "instalace", "repozitář", "repository", "doplněk", "add-on", "aplikace", "app"] },
  { page: "08", anchor: "#predpoklady", section: "Předpoklady", title: "Předpoklady instalace Zigbee2MQTT", tags: ["předpoklady", "Mosquitto", "MQTT integrace", "USB koordinátor", "Raspberry Pi 3 omezené zdroje"] },
  { page: "08", anchor: "#overeni-donglu", section: "Ověření USB donglu", title: "Ověření USB donglu (Hardware, ha hardware info)", tags: ["ověření donglu", "Veškerý hardware", "All hardware", "USB-UART", "CP210x", "CH9102", "CH340", "ha hardware info", "/dev/ttyUSB0", "/dev/ttyACM0", "datový kabel", "nabíjecí kabel"] },
  { page: "08", anchor: "#repozitar", section: "Přidání repozitáře", title: "Přidání repozitáře Zigbee2MQTT", tags: ["repozitář", "repository", "Repositories", "github.com/zigbee2mqtt/hassio-zigbee2mqtt", "My Home Assistant", "odkaz jedním klikem", "Zigbee2MQTT Edge", "stabilní verze"] },
  { page: "08", anchor: "#instalace-z2m", section: "Instalace aplikace", title: "Instalace aplikace Zigbee2MQTT", tags: ["instalace Zigbee2MQTT", "Install", "Start on boot", "Watchdog", "Show in sidebar", "kdy aplikaci spustit", "onboarding"] },
  { page: "08", anchor: "#webove-rozhrani-zigbee2mqtt", section: "Instalace aplikace", title: "Webové rozhraní Zigbee2MQTT (OPEN WEB UI)", tags: ["webové rozhraní", "web UI", "OPEN WEB UI", "Otevřít webové rozhraní", "ikona v menu"] },
  { page: "08", anchor: "#zjisteni-portu", section: "Adresa koordinátoru", title: "Adresa koordinátoru (varianty A–C)", tags: ["adresa koordinátoru", "port", "Found Devices", "tcp://IP:port", "síťový koordinátor"] },
  { page: "08", anchor: "#zjisteni-adresy-usb-donglu-varianta-b", section: "Adresa koordinátoru", title: "Zjištění adresy USB donglu (/dev/serial/by-id)", tags: ["/dev/serial/by-id", "/dev/ttyUSB0", "/dev/ttyACM0", "/dev/ttyAMA0", "sériový port", "stabilní adresa", "ha hardware info"] },
  { page: "08", anchor: "#pripraveno", section: "Co máš připraveno", title: "Co máš připraveno", tags: ["shrnutí", "checklist", "hotovo", "Zigbee2MQTT nainstalováno"] },

  // 09 · KONFIGURACE ZIGBEE2MQTT
  { page: "09", anchor: "", section: "", title: "Konfigurace Zigbee2MQTT", tags: ["konfigurace Zigbee2MQTT", "adaptér", "MQTT broker", "Zigbee kanál", "channel", "síťový klíč", "network key"] },
  { page: "09", anchor: "#yaml-konfig", section: "První nastavení a start", title: "První nastavení a start Zigbee2MQTT", tags: ["první nastavení", "konfigurace", "onboarding", "configuration.yaml", "Show unused optional configuration options", "varianty nastavení"] },
  { page: "09", anchor: "#varianta-a-onboarding", section: "První nastavení a start", title: "Varianta A: onboarding", tags: ["onboarding", "Found Devices", "Coordinator/Adapter Port/Path", "Type/Stack/Driver", "Closest WiFi Channel", "Submit", "502: Bad Gateway", "Protokol", "Log", "přihlášení k MQTT"] },
  { page: "09", anchor: "#varianta-b-rucni-konfigurace-usb-dongle", section: "První nastavení a start", title: "Varianta B: ruční konfigurace (USB dongle)", tags: ["ruční konfigurace", "Edit in YAML", "mqtt", "server", "serial", "port", "adapter", "rtscts", "baudrate", "channel", "nejčastější chyby", "odsazení YAML"] },
  { page: "09", anchor: "#varianta-c-sitovy-koordinator", section: "První nastavení a start", title: "Varianta C: síťový koordinátor (tcp://)", tags: ["síťový koordinátor", "tcp://", "SLZB-06M", "6638", "115200", "rtscts: false", "pevná IP"] },
  { page: "09", anchor: "#web-ui", section: "Webové rozhraní", title: "Webové rozhraní (přímý přístup :8099)", tags: ["webové rozhraní", "web UI", "port 8099", "přímý přístup", "Síť", "Network"] },
  { page: "09", anchor: "#zigbee-kanal", section: "Výběr Zigbee kanálu", title: "Výběr Zigbee kanálu", tags: ["Zigbee kanál", "channel", "kanál 11", "kanál 15", "kanál 20", "kanál 25", "ZLL kanály", "WiFi kanál", "rušení", "2,4 GHz", "MHz", "konflikt s WiFi"] },
  { page: "09", anchor: "#jak-kanal-nastavit", section: "Výběr Zigbee kanálu", title: "Jak kanál nastavit (a změna u hotové sítě)", tags: ["nastavení kanálu", "advanced: channel", "Settings", "Pan ID", "Extended Pan ID", "změna kanálu", "network_key", "nové párování"] },
  { page: "09", anchor: "#dalsi-nast", section: "Další nastavení", title: "Další nastavení", tags: ["další nastavení", "nastavení Zigbee2MQTT", "settings", "log level", "úroveň protokolu", "OTA", "MQTT Discovery"] },
  { page: "09", anchor: "#uroven-protokolu-log-level", section: "Další nastavení", title: "Úroveň protokolu (Log level)", tags: ["log level", "úroveň protokolu", "info", "debug", "warning", "zápisy na disk"] },
  { page: "09", anchor: "#ota-aktualizace-zarizeni", section: "Další nastavení", title: "OTA aktualizace zařízení", tags: ["OTA", "over-the-air", "OTA updates", "firmware zařízení", "IKEA", "Philips Hue"] },
  { page: "09", anchor: "#propojeni-s-home-assistant-mqtt-discovery", section: "Další nastavení", title: "Propojení s Home Assistant – MQTT Discovery", tags: ["MQTT Discovery", "homeassistant: enabled: true", "integrace s HA", "entity", "automatické zařízení"] },
  { page: "09", anchor: "#network-key", section: "Network Key", title: "Network Key (síťový klíč)", tags: ["network key", "network_key", "síťový klíč", "šifrování", "GENERATE", "128bitový klíč", "výchozí klíč", "testovací klíč", "secret.yaml", "coordinator_backup.json", "configuration.yaml.bk", "záloha"] },
  { page: "09", anchor: "#skupiny", section: "Skupiny (Groups)", title: "Skupiny (Groups)", tags: ["skupiny", "groups", "Add group", "Add device", "skupina světel", "scéna", "obyvak_svetla"] },
  { page: "09", anchor: "#troubleshoot", section: "Z2M nejde spustit", title: "Z2M nejde spustit – nejčastější případy", tags: ["Z2M nejde spustit", "chyby", "řešení problémů", "troubleshooting"] },
  { page: "09", anchor: "#chyba-usb-adapter-discovery-error-no-valid-usb-adapter-found", section: "Z2M nejde spustit", title: "Chyba: USB adapter discovery error (No valid USB adapter found)", tags: ["USB adapter discovery error", "No valid USB adapter found", "adaptér nenalezen", "serial", "port", "rtscts", "baudrate"] },
  { page: "09", anchor: "#chyba-cannot-connect-to-mqtt-broker", section: "Z2M nejde spustit", title: "Chyba: Cannot connect to MQTT broker", tags: ["Cannot connect to MQTT broker", "MQTT připojení", "mqtt_user", "heslo", "core-mosquitto"] },
  { page: "09", anchor: "#po-spusteni-se-zobrazi-502-bad-gateway", section: "Z2M nejde spustit", title: "Po spuštění se zobrazí 502: Bad Gateway", tags: ["502", "Bad Gateway", "rozhraní se nenačte", "stránka se nenačte", "chyba 502"] },
  { page: "09", anchor: "#z2m-se-spusti-ale-zarizeni-se-neobjevuji-v-ha", section: "Z2M nejde spustit", title: "Z2M se spustí, ale zařízení se neobjevují v HA", tags: ["zařízení se neobjevují", "chybí v HA", "homeassistant: enabled", "MQTT integrace", "log"] },
  { page: "09", anchor: "#migrace", section: "Migrace ze starší instalace", title: "Migrace ze starší instalace Zigbee2MQTT", tags: ["migrace", "přenos instalace", "složka data", "/config/zigbee2mqtt", "/mnt/data/supervisor/homeassistant/zigbee2mqtt", "/dev/ttyUSB99", "Samba share", "scp", "port 22222", "README", "stejná verze", "logs"] },

  // 10 · PŘIDÁVÁNÍ ZIGBEE ZAŘÍZENÍ
  { page: "10", anchor: "", section: "", title: "Přidávání Zigbee zařízení", tags: ["párování", "pair", "pairing", "Zigbee zařízení", "senzory", "žárovky", "spínače", "přidání zařízení"] },
  { page: "10", anchor: "#parovani", section: "Postup párování", title: "Postup párování (Permit Join)", tags: ["párování", "pairing", "pair", "Permit join", "povolení připojení", "párování přes router", "párovací mód", "tovární reset", "reset", "Friendly name", "přejmenování", "Successfully interviewed"] },
  { page: "10", anchor: "#parovaci-mod", section: "Párovací mód značek", title: "Párovací mód značek (IKEA, Aqara, Hue, Sonoff, Tuya)", tags: ["párovací mód", "IKEA Tradfri", "Xiaomi", "Aqara", "Sonoff", "Philips Hue", "Touchlink", "Hue Bridge", "Hue Dimmer", "Tuya", "reset žárovky", "páruj blízko koordinátoru"] },
  { page: "10", anchor: "#zarizeni-ha", section: "Zařízení v HA", title: "Zařízení v HA a karty na dashboardu", tags: ["zařízení v HA", "MQTT", "entity", "dashboard", "karty", "Tile", "Light", "Gauge", "History Graph", "edit mode", "Přidat kartu"] },
  { page: "10", anchor: "#interview", section: "Interview process", title: "Interview process", tags: ["interview", "pending", "started", "successful", "failed", "interview selhalo", "bateriová zařízení"] },
  { page: "10", anchor: "#odstraneni", section: "Odstranění zařízení", title: "Odstranění zařízení", tags: ["odstranění", "odebrání zařízení", "Remove device", "Force remove", "Device actions", "unavailable", "smazání entity"] },
  { page: "10", anchor: "#oblasti", section: "Oblasti (Areas)", title: "Oblasti (Areas) – místnosti", tags: ["oblasti", "areas", "místnosti", "Areas, labels & zones", "Create area", "přiřadit oblast", "hlasové příkazy", "automatizace pro místnost"] },
  { page: "10", anchor: "#typy-zarizeni", section: "Role zařízení v síti", title: "Role zařízení v síti (koordinátor, router, end device)", tags: ["role zařízení", "mesh", "koordinátor", "router", "End Device", "koncové zařízení", "bateriové senzory", "nevypínej routery"] },
  { page: "10", anchor: "#znacky", section: "Doporučené značky", title: "Doporučené značky Zigbee zařízení", tags: ["značky", "IKEA", "DIRIGERA", "Xiaomi", "Aqara", "Philips Hue", "Sonoff", "ZBMINI", "ZBMINIL2", "Tuya", "OSRAM", "Ledvance"] },
  { page: "10", anchor: "#znacky", section: "Doporučené značky", title: "Zigbee vs. Thread", tags: ["Zigbee vs Thread", "Thread", "Matter", "Matter-over-Thread", "Thread border router", "Moes", "Aqara P1", "Smart+"] },
  { page: "10", anchor: "#kde-kupit", section: "Kde koupit v ČR", title: "Kde koupit Zigbee zařízení v ČR", tags: ["kde koupit", "obchody", "Alza", "Mall", "Dratek", "Smartmania", "AliExpress", "iSmarthome", "Heureka", "Google Nákupy", "cena"] },

  // 11 · BEZPEČNOST
  { page: "11", anchor: "", section: "", title: "Bezpečnost", tags: ["bezpečnost", "security", "přístup z internetu", "2FA", "dvoufaktorové ověření", "zabezpečení MQTT", "vzdálený přístup", "remote access"] },
  { page: "11", anchor: "#zakladni-pravidlo", section: "Základní pravidlo", title: "Základní pravidlo: nevystavuj HA do internetu", tags: ["bezpečnost", "security", "internet", "otevřený port", "port 80", "port 8123", "vystavení do internetu"] },
  { page: "11", anchor: "#firewall", section: "Porty a UPnP na routeru", title: "Porty a UPnP na routeru", tags: ["router", "firewall", "port forwarding", "přesměrování portů", "NAT", "Virtual Server", "UPnP", "Universal Plug and Play"] },
  { page: "11", anchor: "#dvfa", section: "Dvoufaktorové ověření (2FA)", title: "Dvoufaktorové ověření (2FA, TOTP)", tags: ["2FA", "dvoufaktorové ověření", "two-factor", "MFA", "Multi-factor authentication", "TOTP", "Google Authenticator", "Authy", "QR kód", "záložní kódy", "jak se nezamknout", "Zabezpečení"] },
  { page: "11", anchor: "#silne-heslo", section: "Silné heslo", title: "Silné heslo a správce hesel", tags: ["silné heslo", "heslo", "password", "password manager", "správce hesel", "Bitwarden", "KeePass", "1Password", "16 znaků"] },
  { page: "11", anchor: "#trusted-nets", section: "Přihlášení bez hesla v síti", title: "Přihlášení bez hesla v síti", tags: ["přihlášení bez hesla", "nástěnný tablet", "kiosk", "zastaralá metoda", "Trusted Networks", "trusted_networks"] },
  { page: "11", anchor: "#varianta-a-samostatny-uzivatel-pro-nastenny-tablet-doporucen", section: "Přihlášení bez hesla v síti", title: "Varianta A: samostatný uživatel pro nástěnný tablet", tags: ["uživatel pro tablet", "tablet na zdi", "bez práv správce", "jen z lokální sítě"] },
  { page: "11", anchor: "#varianta-b-trusted-networks-v-configuration-yaml-zastarale", section: "Přihlášení bez hesla v síti", title: "Varianta B: Trusted Networks v configuration.yaml", tags: ["Trusted Networks", "trusted_networks", "auth_providers", "allow_bypass_login", "trusted_users", "WPA3", "WPA2", "guest WiFi"] },
  { page: "11", anchor: "#mqtt-bezpecnost", section: "Zabezpečení MQTT", title: "Zabezpečení MQTT", tags: ["zabezpečení MQTT", "Mosquitto", "port 1883", "mqtt_user", "anonymní přístup", "zavření portů", "logins", "core-mosquitto", "MQTT Explorer"] },
  { page: "11", anchor: "#vzdaleny-pristup", section: "Vzdálený přístup", title: "Vzdálený přístup (Tailscale, WireGuard)", tags: ["vzdálený přístup", "remote access", "VPN", "Tailscale", "WireGuard", "mesh VPN", "Turris", "Mikrotik", "Asus Merlin", "přístup z mobilu"] },
  { page: "11", anchor: "#jak-nastavit-tailscale-doporuceno-pro-zdarma-pristup", section: "Vzdálený přístup", title: "Jak nastavit Tailscale", tags: ["Tailscale", "tailscale.com", "plán Personal", "advertise_tags", "tagged resources", "key expiry", "vypršení klíče", "100.x.x.x", "login.tailscale.com/admin"] },
  { page: "11", anchor: "#logovani", section: "Logování přihlášení", title: "Logování přihlášení a notifikace neúspěšného přihlášení", tags: ["logy", "logs", "neúspěšné přihlášení", "Login attempt failed", "persistent_notification", "trvalé oznámení", "http-login", "notify.mobile_app", "homeassistant_start", "automatizace"] },
  { page: "11", anchor: "#sdilet-config", section: "Sdílení konfigurace", title: "Sdílení konfigurace bez citlivých údajů", tags: ["sdílení konfigurace", "citlivé údaje", "API tokeny", "long-lived access token", "!secret", "secrets.yaml", "Network Key", "GitHub", "fórum"] },
  { page: "11", anchor: "#guest-wifi", section: "Guest WiFi pro IoT", title: "Guest WiFi pro IoT zařízení", tags: ["Guest WiFi", "IoT síť", "VLAN", "izolace", "Client isolation", "chytrá TV", "IP kamery", "Tasmota", "mDNS", "pravidlo firewallu"] },
  { page: "11", anchor: "#z2m-bezpecnost", section: "Zabezpečení Zigbee2MQTT", title: "Zabezpečení Zigbee2MQTT", tags: ["zabezpečení Zigbee2MQTT", "webové rozhraní", "network key", "Permit Join", "externí konvertory", "OTA", "Touchlink", "auth_token"] },
  { page: "11", anchor: "#seznam-povolenych-zarizeni-passlist-doporuceno", section: "Zabezpečení Zigbee2MQTT", title: "Seznam povolených zařízení (passlist)", tags: ["passlist", "whitelist", "povolená zařízení", "IEEE adresa", "bytový dům", "install codes", "instalační kódy"] },
  { page: "11", anchor: "#bezp-checklist", section: "Bezpečnostní checklist", title: "Bezpečnostní checklist", tags: ["bezpečnostní checklist", "kontrolní seznam", "kontrola před nasazením", "zabezpečení", "security"] },
  { page: "11", anchor: "#zkontroluj-pred-nasazenim-do-produkce", section: "Bezpečnostní checklist", title: "Zkontroluj před nasazením do produkce", tags: ["bezpečnostní checklist", "kontrolní seznam", "zabezpečení", "security", "port forwarding", "přesměrování portů", "2FA", "VPN"] },

  // 12 · ZÁLOHOVÁNÍ
  { page: "12", anchor: "", section: "", title: "Zálohování", tags: ["zálohování", "zálohy", "backup", "Samba Backup", "Google Drive Backup", "Synology", "NAS", "Google Drive", "obnova"] },
  { page: "12", anchor: "#proc-zalohovat", section: "Proč zálohovat", title: "Proč zálohovat (lokálně, NAS, cloud)", tags: ["proč zálohovat", "zálohy", "backup", "pravidlo 3-2-1", "lokální záloha", "NAS", "cloud zdarma", "bezplatné možnosti"] },
  { page: "12", anchor: "#obsah-zalohy", section: "Co záloha obsahuje", title: "Co záloha obsahuje a neobsahuje", tags: ["obsah zálohy", ".tar", "archiv", "databáze", "konfigurace aplikací", "coordinator_backup.json", "uživatelé", "média", "share", "velikost zálohy"] },
  { page: "12", anchor: "#co-zaloha-obsahuje", section: "Co záloha obsahuje", title: "Co záloha obsahuje", tags: ["obsah zálohy", "co záloha obsahuje", "co se zálohuje", "záloha", "zálohy", "backup"] },
  { page: "12", anchor: "#co-zaloha-neobsahuje", section: "Co záloha obsahuje", title: "Co záloha neobsahuje", tags: ["co záloha neobsahuje", "co se nezálohuje", "chybí v záloze", "záloha", "zálohy", "backup"] },
  { page: "12", anchor: "#zmensit", section: "Zmenšení zálohy", title: "Zmenšení zálohy a šifrovací klíč", tags: ["zmenšení zálohy", "purge_keep_days", "recorder", "média", "šifrovací klíč", "encryption key", "AES-128", "emergency kit"] },
  { page: "12", anchor: "#auto-zaloha", section: "Automatické zálohy", title: "Automatické zálohy (plán, umístění, ruční záloha)", tags: ["automatické zálohy", "plán záloh", "umístění", "Locations", "Backup now", "ruční záloha", "/backup"] },
  { page: "12", anchor: "#nas", section: "Síťové úložiště a NAS", title: "Síťové úložiště a NAS (Synology)", tags: ["NAS", "Synology", "síťové úložiště", "SMB", "NFS"] },
  { page: "12", anchor: "#priprava-na-synology-spolecna", section: "Síťové úložiště a NAS", title: "Příprava na Synology (sdílená složka a uživatel)", tags: ["Synology DSM", "Shared Folder", "sdílená složka", "homeassistant_backup", "ha_backup", "Control Panel", "File Services", "SMB2"] },
  { page: "12", anchor: "#varianta-a-nativni-sitove-uloziste-v-ha-doporuceno", section: "Síťové úložiště a NAS", title: "Varianta A: nativní síťové úložiště v HA", tags: ["Add network storage", "Přidat síťové úložiště", "Úložiště", "Storage", "CIFS", "SMB", "NFS"] },
  { page: "12", anchor: "#varianta-b-integrace-synology-dsm", section: "Síťové úložiště a NAS", title: "Varianta B: integrace Synology DSM", tags: ["Synology DSM integrace", "umístění záloh", "Synology", "NAS"] },
  { page: "12", anchor: "#varianta-c-komunitni-aplikace-samba-backup", section: "Síťové úložiště a NAS", title: "Varianta C: aplikace Samba Backup", tags: ["Samba Backup", "thomasmauerer", "keep_local", "keep_remote", "trigger_time", "trigger_days", "neudržovaná aplikace", "Hyper Backup", "File Station"] },
  { page: "12", anchor: "#cloud", section: "Cloud zdarma", title: "Cloud zdarma", tags: ["cloud", "záloha mimo domov", "bezplatný limit", "záloha do cloudu", "Google Drive", "OneDrive"] },
  { page: "12", anchor: "#varianta-a-google-drive-nativni-integraci-zdarma-slozitejsi", section: "Cloud zdarma", title: "Varianta A: Google Drive nativní integrací", tags: ["Google Drive", "15 GB", "Google Cloud Console", "Google Drive API", "OAuth", "OAuth consent screen", "Client ID", "Client Secret", "redirect URI", "my.home-assistant.io/redirect/oauth"] },
  { page: "12", anchor: "#varianta-b-komunitni-aplikace-google-drive-backup-jednodussi", section: "Cloud zdarma", title: "Varianta B: aplikace Google Drive Backup", tags: ["Google Drive Backup", "sabeechen", "Authenticate with Google Drive", "Send Credentials", "Backup Now", "Home Assistant Backups"] },
  { page: "12", anchor: "#varianta-c-onedrive", section: "Cloud zdarma", title: "Varianta C: OneDrive", tags: ["OneDrive", "Microsoft", "Microsoft OneDrive", "cloud", "záloha do cloudu"] },
  { page: "12", anchor: "#strategie", section: "Zálohovací strategie", title: "Zálohovací strategie a časování", tags: ["strategie záloh", "minimální", "doporučená", "maximální", "3-2-1", "časování", "03:00", "02:30", "04:00"] },
  { page: "12", anchor: "#casovani", section: "Zálohovací strategie", title: "Časování záloh", tags: ["časování", "plán záloh", "kdy zálohovat", "jak často", "schedule", "záloha", "zálohy", "backup"] },
  { page: "12", anchor: "#obnova", section: "Obnova ze zálohy", title: "Obnova ze zálohy", tags: ["obnova", "restore", "Restore from backup", "Upload backup", "šifrovací klíč", "selhání SSD", "vadná aktualizace", "test obnovy", "Obnovit ze zálohy"] },

  // 13 · TIPY PRO PROVOZ
  { page: "13", anchor: "", section: "", title: "Tipy pro provoz", tags: ["tipy", "doporučení", "provoz", "stabilita", "Zigbee síť", "mesh", "aktualizace"] },
  { page: "13", anchor: "#pece-ssd", section: "Péče o SSD", title: "Péče o SSD (SMART, teplota, UPS)", tags: ["péče o SSD", "výpadek napájení", "UPS", "záložní napájení", "powerbank", "pass-through", "SMART", "smartctl", "/dev/sda", "teplota SSD", "JMS578", "UAS"] },
  { page: "13", anchor: "#aktualizace", section: "Strategie aktualizací", title: "Strategie aktualizací", tags: ["strategie aktualizací", "major verze", "patch verze", "bezpečnostní aktualizace", "release notes", "poznámky k vydání", "breaking changes", "home-assistant.io/blog"] },
  { page: "13", anchor: "#zigbee-optimalizace", section: "Optimalizace Zigbee sítě", title: "Optimalizace Zigbee sítě", tags: ["optimalizace Zigbee", "Zigbee síť", "rušení", "mesh", "slabý signál"] },
  { page: "13", anchor: "#umisteni-usb-koordinatoru", section: "Optimalizace Zigbee sítě", title: "Umístění USB koordinátoru", tags: ["umístění koordinátoru", "anténa", "prodlužovací kabel", "umístění donglu"] },
  { page: "13", anchor: "#budovani-stabilni-mesh-site", section: "Optimalizace Zigbee sítě", title: "Budování stabilní mesh sítě", tags: ["mesh", "routery", "páteř sítě", "end devices", "dosah"] },
  { page: "13", anchor: "#zigbee-vs-wifi-ruseni", section: "Optimalizace Zigbee sítě", title: "Zigbee vs WiFi rušení (Bluetooth vypnutí)", tags: ["rušení", "WiFi kanál", "Zigbee kanál", "kanál 25", "WiFi 13", "Bluetooth", "dtoverlay=pi3-disable-bt", "config.txt"] },
  { page: "13", anchor: "#vizualizace-zigbee-site", section: "Optimalizace Zigbee sítě", title: "Vizualizace Zigbee sítě (Map)", tags: ["mapa sítě", "Map", "vizualizace", "stabilizace sítě"] },
  { page: "13", anchor: "#vykon", section: "Sledování výkonu", title: "Sledování výkonu", tags: ["výkon", "sledování výkonu", "performance", "System Monitor", "paměť", "RAM", "teplota procesoru", "throttling"] },
  { page: "13", anchor: "#kde-sledovat-vykon", section: "Sledování výkonu", title: "Sledování výkonu (System Monitor, Glances, top)", tags: ["výkon", "System Monitor", "Sledování systému", "Glances", "top", "využití paměti", "RAM", "teplota procesoru", "70 %", "90 %"] },
  { page: "13", anchor: "#jak-usetrit-ram", section: "Sledování výkonu", title: "Jak ušetřit RAM", tags: ["ušetřit RAM", "paměť", "nepoužívané aplikace", "Studio Code Server", "Raspberry Pi 4"] },
  { page: "13", anchor: "#recorder", section: "Databáze (Recorder)", title: "Databáze (Recorder) – omezení historie", tags: ["recorder", "databáze", "SQLite", "historie", "purge_keep_days", "commit_interval", "exclude", "entity_globs", "linkquality", "recorder.purge", "keep_days", "čištění databáze"] },
  { page: "13", anchor: "#pokrocila-volba-databaze-v-ram", section: "Databáze (Recorder)", title: "Pokročilá volba: databáze v RAM", tags: ["databáze v RAM", "in-memory", "sqlite:///:memory:", "db_url", "ztráta historie"] },
  { page: "13", anchor: "#hacs", section: "HACS – rozšíření", title: "HACS – rozšíření", tags: ["HACS", "rozšíření", "Home Assistant Community Store", "Marketplace", "komunitní integrace", "karty", "custom cards"] },
  { page: "13", anchor: "#co-hacs-nabizi", section: "HACS – rozšíření", title: "HACS – co nabízí", tags: ["HACS", "Home Assistant Community Store", "komunitní integrace", "Local Tuya", "better_thermostat", "Xiaomi Home", "frontend karty", "témata"] },
  { page: "13", anchor: "#jak-nainstalovat-hacs", section: "HACS – rozšíření", title: "Jak nainstalovat HACS (Get HACS, Marketplace)", tags: ["instalace HACS", "Get HACS", "github.com/hacs/addons", "get.hacs.xyz", "GitHub autorizace", "Marketplace", "hacs.xyz"] },
  { page: "13", anchor: "#doporucene-hacs-karty-pro-zacatek", section: "HACS – rozšíření", title: "Doporučené HACS karty pro začátek", tags: ["Mushroom Cards", "ApexCharts Card", "Mini Graph Card", "Browser Mod", "kiosk", "Button Card"] },
  { page: "13", anchor: "#udrzba", section: "Pravidelná údržba", title: "Pravidelná údržba (týdně, měsíčně, ročně)", tags: ["údržba", "týdně", "měsíčně", "ročně", "kontrola záloh", "logy", "WARNING", "ERROR", "baterie", "OTA", "SMART kontrola", "firmware koordinátoru"] },
  { page: "13", anchor: "#tydne", section: "Pravidelná údržba", title: "Týdenní údržba", tags: ["týdně", "týdenní údržba", "údržba", "maintenance", "kontrola záloh", "logy", "dostupnost zařízení"] },
  { page: "13", anchor: "#mesicne", section: "Pravidelná údržba", title: "Měsíční údržba", tags: ["měsíčně", "měsíční údržba", "údržba", "maintenance", "aktualizace", "baterie", "staré zálohy"] },
  { page: "13", anchor: "#rocne", section: "Pravidelná údržba", title: "Roční údržba", tags: ["ročně", "roční údržba", "údržba", "maintenance", "SMART", "test obnovy", "stav SSD"] },
  { page: "13", anchor: "#notifikace-bat", section: "Notifikace vybitých baterií", title: "Notifikace vybitých baterií", tags: ["vybité baterie", "baterie", "battery", "notifikace", "upozornění", "20 %"] },
  { page: "13", anchor: "#varianta-a-hotova-sablona-blueprint-doporuceno", section: "Notifikace vybitých baterií", title: "Varianta A: hotová šablona (blueprint) pro baterie", tags: ["blueprint", "šablona", "Import blueprint", "Low battery level detection", "sbyx", "device class battery", "blueprints", "šablony", "Importovat šablonu"] },
  { page: "13", anchor: "#varianta-b-seznam-konkretnich-senzoru", section: "Notifikace vybitých baterií", title: "Varianta B: seznam konkrétních senzorů (numeric_state)", tags: ["numeric_state", "below", "automatizace YAML", "Edit in YAML", "triggers", "actions", "mode: queued"] },
  { page: "13", anchor: "#varianta-c-vsechny-baterie-jednou-sablonou", section: "Notifikace vybitých baterií", title: "Varianta C: všechny baterie jednou šablonou (template)", tags: ["template trigger", "value_template", "namespace", "device_class", "šablona Jinja"] },

  // 14 · ŘEŠENÍ PROBLÉMŮ
  { page: "14", anchor: "", section: "", title: "Řešení problémů", tags: ["řešení problémů", "troubleshooting", "HA nenabootuje", "MQTT padá", "nelze spárovat", "chyby"] },
  { page: "14", anchor: "#debug-logika", section: "Jak řešit problémy", title: "Jak řešit problémy (základní postup)", tags: ["jak řešit problémy", "troubleshooting", "diagnostika", "logy", "Protokol", "restart aplikace", "restart HA", "HDMI konzole", "root"] },
  { page: "14", anchor: "#ha-nedostupne", section: "Home Assistant nedostupný", title: "HA běží, ale je extrémně pomalé", tags: ["pomalé HA", "pomalý systém", "paměť", "teplota", "nekonečná smyčka", "recorder.purge", "UAS"] },
  { page: "14", anchor: "#ha-nedostupne", section: "Home Assistant nedostupný", title: "Varování o podpětí (Under-voltage detected)", tags: ["podpětí", "undervoltage", "Under-voltage detected", "slabé napájení", "Power Supply Checker"] },
  { page: "14", anchor: "#mozne-priciny-a-reseni", section: "Home Assistant nedostupný", title: "Home Assistant nedostupný (nenačte se)", tags: ["HA nedostupný", "nenačte se", "homeassistant.local", "mDNS", "port 80", "port 8123", "RPi nemá síť", "nespustil se z USB", "napájení"] },
  { page: "14", anchor: "#mozne-priciny-a-reseni-2", section: "Home Assistant nedostupný", title: "HA se nespouští po aktualizaci / bílá obrazovka", tags: ["po aktualizaci", "bílá obrazovka", "ha core logs", "breaking change", "lovelace", "obnova zálohy"] },
  { page: "14", anchor: "#priznaky-chyba-no-space-left-on-device-zaloha-selhava-aktual", section: "Home Assistant nedostupný", title: "Disk je plný (No space left on device)", tags: ["disk je plný", "No space left on device", "df -h", "/backup", "ha backups remove", "staré zálohy", "větší SSD"] },
  { page: "14", anchor: "#z2m-problemy", section: "Problémy se Zigbee2MQTT", title: "Zigbee zařízení nejde spárovat", tags: ["nejde spárovat", "párování", "Permit join", "factory reset", "tovární reset", "Thread", "passlist", "rušení", "podporovaná zařízení"] },
  { page: "14", anchor: "#z2m-problemy", section: "Problémy se Zigbee2MQTT", title: "Zařízení spárováno, ale neobjevuje se v HA", tags: ["neobjevuje se v HA", "homeassistant: enabled", "MQTT Discovery", "MQTT integrace"] },
  { page: "14", anchor: "#z2m-problemy", section: "Problémy se Zigbee2MQTT", title: "Zařízení mizí nebo se odpojují", tags: ["zařízení mizí", "odpojování", "slabý signál", "Map", "routery", "WiFi rušení", "baterie"] },
  { page: "14", anchor: "#postup-diagnostiky", section: "Problémy se Zigbee2MQTT", title: "Z2M nejde spustit – Failed to start", tags: ["Failed to start", "USB adapter discovery error", "Cannot connect to MQTT", "Invalid YAML", "502 Bad Gateway", "rtscts", "baudrate", "kontrolní seznam"] },
  { page: "14", anchor: "#kontrolni-seznam", section: "Problémy se Zigbee2MQTT", title: "Z2M nejde spustit – kontrolní seznam", tags: ["kontrolní seznam", "checklist", "Zigbee2MQTT nejde spustit", "Z2M nejde", "diagnostika", "adaptér", "port"] },
  { page: "14", anchor: "#mqtt-problemy", section: "Problémy s MQTT (Mosquitto)", title: "Problémy s MQTT (disconnected)", tags: ["MQTT disconnected", "Mosquitto", "Connection refused", "Authentication failed", "mqtt_user", "zavřené porty"] },
  { page: "14", anchor: "#zalohy-probl", section: "Problémy se zálohami", title: "Problémy se zálohami (selhání, obnova)", tags: ["záloha selhává", "záloha nejde obnovit", "NAS", "SMB", "Google Drive", "Reauthenticate", "OneDrive", "šifrovací klíč", "poškozený .tar"] },
  { page: "14", anchor: "#ssd-problemy", section: "Problémy s USB SSD", title: "Problémy s USB SSD (nespouští se, pády)", tags: ["SSD nespouští", "pád systému", "SD karta", "USB kabel", "JMS578", "quirks", "cmdline.txt"] },
  { page: "14", anchor: "#pristup-2fa", section: "Ztráta přístupu (2FA)", title: "Ztráta přístupu (2FA)", tags: ["ztráta přístupu", "ztracený telefon", "2FA", "zamčený účet", "auth_module.totp", ".storage", "ha core restart", "ha auth reset", "zapomenuté heslo"] },
  { page: "14", anchor: "#varianta-a-pres-ssh-aplikace-terminal-ssh", section: "Ztráta přístupu (2FA)", title: "Obnova 2FA přes SSH (Terminal & SSH)", tags: ["SSH", "ssh root@", "mv auth_module.totp", "ztracený telefon", "2FA"] },
  { page: "14", anchor: "#varianta-b-pres-konzoli-rpi-monitor-a-klavesnice", section: "Ztráta přístupu (2FA)", title: "Obnova 2FA přes konzoli RPi", tags: ["konzole", "monitor a klávesnice", "/mnt/data/supervisor/homeassistant/.storage", "ztracený telefon", "2FA", "monitor"] },
  { page: "14", anchor: "#prikazy-ssh", section: "Diagnostické příkazy (SSH)", title: "Diagnostické příkazy (SSH)", tags: ["diagnostické příkazy", "ha hardware info", "lsusb", "smartctl", "df -h", "top", "ha core logs", "ha apps logs", "ha addons", "slug", "ping"] },
  { page: "14", anchor: "#kde-pomoc", section: "Kde hledat pomoc", title: "Kde hledat pomoc", tags: ["pomoc", "help", "fórum", "community.home-assistant.io", "Facebook skupina", "Home Assistant CZ", "GitHub Issues", "Koenkk", "Reddit", "r/homeassistant", "jak položit otázku"] },

  // 15 · UŽITEČNÉ ODKAZY
  { page: "15", anchor: "", section: "", title: "Užitečné odkazy", tags: ["odkazy", "links", "dokumentace", "fóra", "návody", "zdroje"] },
  { page: "15", anchor: "#ha-odkazy", section: "Home Assistant", title: "Odkazy: Home Assistant", tags: ["home-assistant.io", "dokumentace", "documentation", "komunitní fórum", "Release Notes", "blog", "HAOS image", "operating-system releases", "HAOS na Raspberry Pi"] },
  { page: "15", anchor: "#z2m-odkazy", section: "Zigbee2MQTT", title: "Odkazy: Zigbee2MQTT", tags: ["zigbee2mqtt.io", "Getting Started", "supported devices", "podporovaná zařízení", "GitHub Issues", "hassio-zigbee2mqtt", "adapters", "securing"] },
  { page: "15", anchor: "#slzb07-odkazy", section: "SMLIGHT SLZB-07", title: "Odkazy: SMLIGHT SLZB-07", tags: ["smlight.tech", "SLZB-07", "Web Flasher", "flasher", "firmware", "Dratek"] },
  { page: "15", anchor: "#rpi-odkazy", section: "Raspberry Pi", title: "Odkazy: Raspberry Pi", tags: ["raspberrypi.com", "Raspberry Pi Imager", "dokumentace Raspberry Pi", "Raspberry Pi fórum", "forums.raspberrypi.com"] },
  { page: "15", anchor: "#zalohy-odkazy", section: "Zálohování", title: "Odkazy: Zálohování", tags: ["blog 3-2-1", "Google Drive integrace", "Synology DSM integrace", "Google Drive Backup", "Samba Backup", "hassio-addons"] },
  { page: "15", anchor: "#bezp-odkazy", section: "Bezpečnost / VPN", title: "Odkazy: Bezpečnost / VPN", tags: ["Tailscale", "addon-tailscale", "Bitwarden", "VPN", "password manager"] },
  { page: "15", anchor: "#monitoring", section: "Monitoring a nástroje", title: "Odkazy: Monitoring a nástroje", tags: ["HACS", "System Monitor", "MQTT Explorer", "PuTTY", "putty.org", "SSH klient"] },
  { page: "15", anchor: "#youtube", section: "YouTube kanály", title: "YouTube kanály", tags: ["YouTube", "videa", "Everything Smart Home", "Smart Home Solver", "Kiril Peyanski", "KPeyanski", "Home Assistant Official"] },
  { page: "15", anchor: "#cz-komunita", section: "Česká komunita", title: "Česká komunita", tags: ["česká komunita", "Facebook", "homeassistantcz", "Smarthome.cz", "fórum", "komunity v jiných jazycích", "join the community"] },
  { page: "15", anchor: "#cz-obchody", section: "České obchody", title: "České obchody", tags: ["obchody", "e-shopy", "Alza", "RPishop", "Botland", "Dratek", "Mironet", "HW-shop", "Smartmania", "AliExpress", "Heureka", "Google Nákupy"] },
  { page: "15", anchor: "#sablona-hesel", section: "Šablona hesel a údajů", title: "Šablona hesel a údajů", tags: ["šablona hesel", "přihlašovací údaje", "hesla", "IP adresy", "Zigbee kanál", "Tailscale IP", "šifrovací klíč záloh", "2FA", "kde mám kód"] },
  { page: "15", anchor: "#prihlasovaci-udaje-systemu-vyplnit", section: "Šablona hesel a údajů", title: "Přihlašovací údaje systému (šablona)", tags: ["přihlašovací údaje", "hesla", "uživatelská jména", "šablona hesel", "credentials", "šifrovací klíč", "encryption key"] },
  { page: "15", anchor: "#sitove-adresy", section: "Šablona hesel a údajů", title: "Síťové adresy (šablona)", tags: ["síťové adresy", "IP adresa", "IP adresy", "IP address", "router", "NAS", "šablona"] },
  { page: "15", anchor: "#instalace-dokoncena", section: "Šablona hesel a údajů", title: "Instalace dokončena", tags: ["hotovo", "dokončeno", "gratulace", "konec průvodce"] },

  // Přílohy
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "", section: "", title: "Kontrolní seznam při instalaci", tags: ["kontrolní seznam", "checklist", "odškrtávací seznam", "k tisku", "příloha", "attachment"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#priprava", section: "Příprava a první start (04, 05)", title: "Příprava a první start", tags: ["příprava", "první start", "Raspberry Pi Imager", "SD karta", "podpětí", "DHCP rezervace"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#zakladni-nastaveni", section: "Základní nastavení (06)", title: "Základní nastavení", tags: ["základní nastavení", "zálohy", "šifrovací klíč", "Terminal & SSH", "Samba share"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#mqtt-zigbee2mqtt", section: "MQTT a Zigbee2MQTT (07, 08, 09)", title: "MQTT a Zigbee2MQTT", tags: ["MQTT", "mqtt_user", "Zigbee2MQTT", "onboarding", "Zigbee dongle", "rtscts"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#bezpecnost-zalohy", section: "Bezpečnost a zálohy (11, 12)", title: "Bezpečnost a zálohy", tags: ["bezpečnost", "2FA", "Tailscale", "záloha", "NAS", "test obnovy"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#provoz", section: "Provoz (13, 14)", title: "Provoz", tags: ["provoz", "System Monitor", "smartctl", "Bluetooth", "HACS"] },
  { page: "prilohy/kontrolni_seznam_instalace.html", anchor: "#odkazy-k-otestovani", section: "Odkazy v kapitole 15 k ručnímu otestování", title: "Odkazy k ručnímu otestování", tags: ["odkazy", "YouTube", "fórum", "e-shopy"] }
];
