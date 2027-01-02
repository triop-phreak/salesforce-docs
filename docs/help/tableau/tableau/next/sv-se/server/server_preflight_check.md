---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 019aa59b99965e172bfe8ca09cbe161741bf9fdb1c3e29b417dfb640edeab9d9
title: Förkontroller för Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server_preflight_check.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f02efee7fe152c98c50b206e0a2d679b8d84e31bf25a2718e69a5084285d46f0
description: Run the Tableau Server pre-flight check before upgrades.
---
[Hoppa till huvudinnehåll](#main-content)

# Förkontroller för Tableau Server

Förkontrollerna (PFC) som introducerades i version 2020.3.0 av Tableau Server för Windows, utför grundläggande kontroller av viktiga systemkonfigurationer för att undvika vanliga installations- och uppgraderingsproblem.

- Installera – under installationen av Tableau Server för Windows utförs en kontroll av behörigheter gällande installations- och datakatalogen. Om kontrollen fastställer att behörigheterna inte är tillräckliga för att Tableau Server ska kunna köras fortsätter installationen ändå. Eventuella fel loggas dock i administrationsstyrenhetens logg.
- Uppgradering – under uppgradering av Tableau Server för Windows med skriptet `upgrade-tsm.cmd` görs kontroller av behörigheter gällande installations- och datakataloger, tillsammans med verifiering av tillgängligheten för de portar som krävs för specifika tjänster. Eventuella behörighetsproblem loggas till `app-upgrade.log` men hindrar inte uppgraderingen. Portkonflikter stoppar uppgraderingsprocessen innan initieringen påbörjas, vilket låter dig åtgärda problemet. Då detta händer _före_ initieringen av den nya versionen kan du fortsätta att använda den befintliga versionen medan du felsöker problemet och sedan kör skriptet `upgrade-tsm` igen.

## Kommandon till förkontroller gällande tsm

Två tsm-kommandon ger dig möjligheten att kontrollera behörigheter och portar innan en uppgradering körs, och därigenom åtgärda eventuella problem:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/v0.0/server/sv-se/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/v0.0/server/sv-se/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`