---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfe0405ca1fda2d99cdd9f10dd33f2421660464d28ebae66f36e032ac963537d
title: Statistik för inläsningstider
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a17539f0fb423c0ce8a0ce37bdade79fde1fdd6d0f46d6f2f56b858f5503f03c
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Statistik för inläsningstider

Vyn Statistik för inläsningstider visar dig vilka vyer som är mest kostsamma med avseende på serverprestanda. Du kan filtrera efter vy och tidsintervall. Serveradministratörer kan filtrera efter plats. Du kan även begränsa vyn baserat på inläsningstid i sekunder med hjälp av skjutreglagefiltret Inläsningstid. Inläsningstider är till servern. Beroende på klientwebbläsare och nätverk kan faktiska inläsningstider variera något.

Diagrammet Genomsnittliga inläsningstider visar genomsnittliga inläsningstider för vyer baserat på de filter du anger. För muspekaren över en punkt för att se mer information. Välj en punkt på raden för att uppdatera resten av vyn för markeringen:

![Ett linjediagram som visar inläsningstider för vyer under den senaste timmen och ett punktdiagram som visar inläsningstider för enskilda vyer.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_loadtime.png)

Vyn Exakta inläsningstider visar dig exakt tid för att läsa in de listade vyerna. En vertikal rad visar genomsnittlig inläsningstid för varje vy. Välj en markering för att få information om en specifik instans av vyinläsningen:

![En tabell med en lista över vyer och deras inläsningstider.](/tableau/current/sv-se/server-linux/sv-se/Img/adminview_load_time_exact.png)