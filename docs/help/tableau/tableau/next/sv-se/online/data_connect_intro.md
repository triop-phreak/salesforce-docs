---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4abff2dba45c732dca7fab3f0164b98e286fa430f4cbde1db699de03df992c6f
title: Data Connect för privata nätverksdata
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/data_connect_intro.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fca9aebda89744c88eb23fc094398479fd88f2f85a56ebc174d306e13898580a
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Data Connect för privata nätverksdata

Från och med september 2025 är Tableau Data Connect inte längre tillgängligt för nya driftsättningar. Vi rekommenderar att befintliga kunder migrerar sina Data Connect-driftsättningar till [Privat anslutning](https://help.tableau.com/current/online/sv-se/private_connect_migrate_from_bridge.htm) eller [Tableau Bridge](https://help.tableau.com/current/online/sv-se/data_fresh_sync_section.htm). Data Connect kommer att fasas ut i framtiden.

Data Connect är en betald prenumerationstjänst som är tillgänglig för kunder med Tableau Cloud Enterprise och Tableau+. Efter att du har köpt Data Connect kommer platsadministratören att kunna konfigurera tjänsten på inställningssidan för Tableau Cloud.

Tableau Bridge tillhandahåller ett sätt att komma åt privata nätverksdata som ligger bakom en företagsbrandvägg eller är inlåsta i ett privat virtuellt moln. Efter att en anslutning till Tableau Cloud har upprättats frågar Bridge dina lokala data allteftersom förfrågningar kommer in och skickar tillbaka de privata resultaten till Tableau Cloud.

I likhet med Tableau Bridge tillhandahåller Data Connect åtkomst till privata nätverksdata, men tillhandahåller en fjärrhanterad, övervakad och effektiviserad lösning för att ansluta till dina lokala data.

![Olika komponenter i Data Connect-miljön och ansvaret för att hantera dessa komponenter.](/tableau/next/sv-se/online/sv-se/Img/data_connect-security_656x447.png)

Data Connect fungerar som en modell för delat ansvar. Med den här modellen tillhandahåller du beräkningsresurserna, som består av ett Data Connect Kubernetes-kluster i din miljö, och Tableau ansvarar för att hantera klustret. Tableau minskar den administrativa bördan genom att fjärrstyra, övervaka och underhålla Kubernetes-klustret. Tableau gör det möjligt att utföra korrigerande åtgärder för kontinuerlig tillgänglighet och eliminerar därmed behovet av att övervaka trafiken och anslutningsstatusen. Dessutom låter Data Connect dig välja de datacenter och nätverksgränsmiljöer som bäst uppfyller dina prestandakrav för att minska fördröjningen och risken för nätverksöverbelastning.

## Andra artiklar i det här avsnittet