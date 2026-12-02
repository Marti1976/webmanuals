# Úvodní prompt: průvodce CLDE

## 1. Cíl
Vytváříme **český průvodce Claude** (web, Windows aplikace, Android; počítá se s placeným plánem Pro). Je to návod, který čtenáři opravdu pomůže: co to je, jak to funguje, co si může zvolit, proč ano a proč ne, s maximem konkrétních příkladů. Claude Code je jen v základech. Díly, jejich pořadí a obsah jsou v `obsah.md`.

## 2. Čím se řídit
| Soubor | K čemu |
|---|---|
| projektové instrukce | pravidla spolupráce (rozsah zásahu, souhlas, ptát se, shrnutí, potvrzení) |
| `obsah.md` | osnova dílů, mapa nastavení, ověřená fakta, aktuální stav |
| `Technický_prompt.md` | architektura, pravidla obsahu, ověřování, hledání, kontrola před předáním |
| `style.md` | vzhled a povolené prvky stránky |
| `prompt_en_cz_terminologie.md` | terminologie EN a CZ |
| `sidebar-config.js` | jediné místo pro názvy a pořadí dílů |

Co je v těchto souborech, se tady neopakuje. **Řiď se jimi.** Pokud je v nich něco zastaralé nebo chybí, nejdřív to oznam, potom pokračuj.

## 3. Hlavní zásady
- **Nejdřív osnova, potom obsah.** Návrh osnovy dílu předlož a počkej na schválení (`Technický_prompt.md`, kapitola 7).
- **Vše se ověřuje**, nic se nepíše z paměti (`Technický_prompt.md`, kapitola 6.1). Neověřené se označí výslovně.
- **Návod, ne soupis.** Vysvětli, co to je, co to udělá a co doporučuješ. Česky, EN jen přesné názvy.
- **Jen povolené prvky** ze `style.md`. Nový prvek až po schválení a se zápisem do souborů.
- **Odkazy na jiný díl** vždy na hlavičku dílu, číslování v odkazech plné (`obsah.md`, kapitola 3).
- **Hledání** (`search-data.js`) se jen doplňuje, nikdy nemaže (`Technický_prompt.md`, kapitola 9).

## 4. Jak začít
1. Přečti tento prompt, projektové instrukce a soubory z tabulky výše.
2. Zeptej se, na kterém dílu se pracuje (pokud není zadáno).
3. Načti jen kostru toho dílu a `search-data.js`.
4. Předlož návrh osnovy a počkej.
