---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae276a09498c40208ffbaaf16cf7a010c80cbfbc33f4e25fb34ca256d644959e
title: Statistik för inläsningstider
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 302c0d3d535c3e234cd0cfe63eefa4df8f87fed348c11ac42d6c0153fb703416
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Statistik för inläsningstider

Vyn Statistik för inläsningstider visar dig vilka vyer som är mest kostsamma med avseende på serverprestanda. Du kan filtrera efter vy och tidsintervall. Serveradministratörer kan filtrera efter plats. Du kan även begränsa vyn baserat på inläsningstid i sekunder med hjälp av skjutreglagefiltret Inläsningstid. Inläsningstider är till servern. Beroende på klientwebbläsare och nätverk kan faktiska inläsningstider variera något.

Diagrammet Genomsnittliga inläsningstider visar genomsnittliga inläsningstider för vyer baserat på de filter du anger. För muspekaren över en punkt för att se mer information. Välj en punkt på raden för att uppdatera resten av vyn för markeringen:

![Ett linjediagram som visar inläsningstider för vyer under den senaste timmen och ett punktdiagram som visar inläsningstider för enskilda vyer.](/tableau/next/sv-se/server/sv-se/Img/adminview_loadtime.png)

Vyn Exakta inläsningstider visar dig exakt tid för att läsa in de listade vyerna. En vertikal rad visar genomsnittlig inläsningstid för varje vy. Välj en markering för att få information om en specifik instans av vyinläsningen:

![En tabell med en lista över vyer och deras inläsningstider.](/tableau/next/sv-se/server/sv-se/Img/adminview_load_time_exact.png)