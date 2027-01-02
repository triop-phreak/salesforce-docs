---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95270b1e80c59d880c2fc1a31553441a2004cd6cc361a2230c8361f7711a485f
title: Data uitleggen voor een site in- of uitschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79c871ffa670ac04b94a7e71ee23429a2768adcfa27418988b85d671f6ccf750
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data uitleggen voor een site in- of uitschakelen

Data uitleggen is standaard ingeschakeld voor sites, maar Tableau-beheerders kunnen dit uitschakelen.

1. Ga naar de site-instellingen Algemeen.
2. (Alleen Tableau Server) In de sectie Webauthoring selecteert u Gebruikers mogen werkmappen in de browser bewerken.
3. In de sectie Beschikbaarheid van Data uitleggen, kiest u uit deze opties:
    
    - Met Inschakelen kunnen Creators en Explorers met de juiste machtigingen Data uitleggen in de bewerkingsmodus uitvoeren. Hiermee kunnen alle gebruikers met de juiste machtigingen Data uitleggen uitvoeren wanneer de weergavemodus is ingeschakeld.
    - Met Uitschakelen voorkomt u dat gebruikers Data uitleggen uitvoeren of instellingen voor Data uitleggen openen in werkmappen.
4. Data uitleggen gebruiken in Tableau Cloud en Tableau Server 2023.3 of hoger:
    
    - Selecteer in de sectie Beschikbaarheid van datagids Tonen. Zie [Dashboards verkennen met datagids](https://help.tableau.com/current/server-linux/nl-nl/data_guide.htm) voor meer informatie over Datagids.