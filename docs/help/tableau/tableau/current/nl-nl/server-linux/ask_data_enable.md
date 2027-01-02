---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c754b540d39aa6ddea90566ab64c578c04db394d9752e3a75e550325f86f7c7e
title: Data opvragen in- of uitschakelen voor een site
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78e050c4b4aca261c11a27655875f7798e538ba5b2ffecb30d5f65e9667206b2
description: Belangrijke wijzigingen voor Data opvragen en Statistieken
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Data opvragen in- of uitschakelen voor een site

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

Data opvragen is standaard ingeschakeld voor sites, maar Tableau-beheerders kunnen dit uitschakelen.

1. Ga naar de site-instellingen Algemeen.
2. (Alleen Tableau Server) In de sectie Webauthoring selecteert u Gebruikers mogen werkmappen in de browser bewerken.
3. In de sectie Beschikbaarheid van Data opvragen kiest u uit deze opties:
    
    - Ingeschakeld schakelt het aanmaken van Data opvragen-lenzen in voor alle gepubliceerde databronnen.
    - Uitgeschakeld verbergt Data opvragen op de hele site. Informatie over eerder gemaakte lenzen blijft wel behouden, zodat ze kunnen worden hersteld als Data opvragen weer wordt ingeschakeld.

**Opmerking:** vanaf versie 2019.4.5 kunnen Tableau Server-beheerders configureren of Data opvragen standaard is ingeschakeld.