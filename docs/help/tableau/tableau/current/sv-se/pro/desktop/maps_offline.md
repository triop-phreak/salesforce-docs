---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9807533dd386a10810a1253a20c90b231e679fcd04dfe5ff825e1284e37fabb
title: Kartlagring
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36f40b09fadc63d9877aa5914c5e220adf63a82bb51b4076ff06f91a27f244bb
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Kartlagring

När du skapar kartvyer med hjälp av en kartleverantör online lagrar Tableau bilderna som utgör kartan i en cache. På så sätt behöver du inte vänta på att kartorna ska hämtas när du fortsätter din analys. Genom att lagra kartorna kan du dessutom göra en viss mängd arbete när du är offline. Mer information finns i [Välja bakgrundskartor](https://help.tableau.com/current/pro/desktop/sv-se/maps_mapsources.htm).

Cachen för kartorna lagras med dina tillfälliga internetfiler och kan rensas när som helst genom att ta bort de tillfälliga filerna från din webbläsare.

Lagrade kartbilder och förklaringar förblir giltiga i cirka trettio dagar. Därefter kommer Tableau inte att använda den lagrade bilden; utan istället kräva att du återansluter och hämtar en uppdaterad karta. Detta för att förhindra att kartbilderna blir inaktuella.