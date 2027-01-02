---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22db3716032fe87d19073230fba37338b21274f17ab5403fc4638162bc9a2589
title: Om Tableau Server och tillägget pgvector i PostgreSQL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e94cae40364e131d1778f4e8f7d8595e6dccd23c2b156d7a27f523926682499
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Om Tableau Server och tillägget pgvector i PostgreSQL

Från och med version 2026.3.0 installerar Tableau Server tjänster som kräver ett PostgreSQL-tillägg med öppen källkod som kallas pgvector.Det här tillägget måste installeras på operativsystemnivå på den dator som kör PostgreSQL. Vid installation eller uppgradering aktiveras det i PostgreSQL av Tableaus administrationstjänst, förutsatt att det finns där.I det här avsnittet beskrivs de steg du kan behöva vidta när du installerar eller uppgraderar Tableau Server.

## Allmänna riktlinjer för installation eller uppgradering av Tableau Server

I de flesta installations- eller uppgraderingsscenarier krävs inga extra steg eller åtgärder.Du behöver bara vidta särskilda åtgärder i följande fall:

- Vid nyinstallation eller uppgradering med externa lagringsplatser som använder Azure eller en fristående PostgreSQL-installation för den externa lagringsplatsen:
    
    - Med Azure för den externa lagringsplatsen
        
        Om du använder Azure måste du se till att pgvector-tillägget är tillgängligt på operativsystemnivå och tillgängligt för PostgreSQL-serverns godkännandelista innan du installerar Tableau Server.Mer information finns i dokumentationen på [GitHub-lagringsplatsen (med öppen källkod) för pgvectors](https://github.com/pgvector/pgvector) och i Azure-dokumentationen.
        
        eller
    - Med en fristående instans av PostreSQL för den externa lagringsplatsen
        
        Om du använder en fristående extern lagringsplats beror stegen på vilken typ och version av PostgreSQL du har.Läs dokumentationen för just din variant av PostgreSQL samt dokumentationen på [GitHub-lagringsplatsen (med öppen källkod) för pgvectors](https://github.com/pgvector/pgvector).

Övriga installations- och uppgraderingsscenarier kräver inga extra steg.Följ de vanliga stegen för ert företag:

- [Installera och konfigurera Tableau Server](https://help.tableau.com/current/server-linux/sv-se/install_config_top.htm)
- [Installera Tableau Server med extern PostgreSQL-lagringsplats](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_new_install.htm)
- [Översikt över uppgradering av Tableau Server](https://help.tableau.com/current/server-linux/sv-se/upgrade.htm)
- [Uppgradera Tableau Server med en extern lagringsplats för en ny huvudversion av PostgreSQL](https://help.tableau.com/current/server-linux/sv-se/server_external_repo_upgrade_postgres.htm)

## Produktkompatibilitet

Tabellen nedan anger den version av PostgreSQL som stöds med Tableau Server.Använd denna tabell för att bestämma vilken version av PostgreSQL som ska installeras för din externa lagringsplats.

**Obs!** Den högsta kompatibilitetsversionen för en Tableau Server-version är den lägsta huvudversionen eller en mindre uppdatering av den.Om den lägsta PostgreSQL-kompatibla versionen till exempel är 17.7 så är den högsta kompatibla versionen 17.x, där <x> är lika med eller större än 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-versioner</th><th>PostgreSQL-versioner som är kompatibla</th></tr><tr><td><p>2022.3.0 – 2022.3.7</p><p>2023.1.0 – 2023.1.4</p></td><td>13,7</td></tr><tr><td>2022.1.17–2022.1.19<p>2022.3.8 – 2022.3.19</p><p>2023.1.5 – 2023.1.15</p><p>2023.3.0 – 2023.3.8</p></td><td>13,11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13,14</td></tr><tr><td>2024.0–2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9–2024.2.13<p>2025.1.0–2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3–2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x–2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## Vem kan göra detta?

Tableau Server-administratörer kan uppgradera och konfigurera Tableau Server.