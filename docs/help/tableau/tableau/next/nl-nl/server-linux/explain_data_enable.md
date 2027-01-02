---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a20e46d45c65ade46d2cfe4ec8d738c6fb847f9aeb032b15be0a543da3ad7311
title: Data uitleggen voor een site in- of uitschakelen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9ae30dcfb1b8f6ac94cfa3e5fd086e1147757501364f0ef2a5b71e1a2fd724a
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
    
    - Selecteer in de sectie Beschikbaarheid van datagids Tonen. Zie [Dashboards verkennen met datagids](https://help.tableau.com/v0.0/server-linux/nl-nl/data_guide.htm) voor meer informatie over Datagids.