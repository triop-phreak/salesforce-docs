---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86081c0f31f6353a3c119a1578e2017a46a929ab865746c7f8be4579348b7f1b
title: Kartlagring
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f12180fd7eb6ccd2ffbcc23c71f47b6fb10c0c7774a8b38a1eb5c9dd7468ec55
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Kartlagring

När du skapar kartvyer med hjälp av en kartleverantör online lagrar Tableau bilderna som utgör kartan i en cache. På så sätt behöver du inte vänta på att kartorna ska hämtas när du fortsätter din analys. Genom att lagra kartorna kan du dessutom göra en viss mängd arbete när du är offline. Mer information finns i [Välja bakgrundskartor](https://help.tableau.com/v0.0/pro/desktop/sv-se/maps_mapsources.htm).

Cachen för kartorna lagras med dina tillfälliga internetfiler och kan rensas när som helst genom att ta bort de tillfälliga filerna från din webbläsare.

Lagrade kartbilder och förklaringar förblir giltiga i cirka trettio dagar. Därefter kommer Tableau inte att använda den lagrade bilden; utan istället kräva att du återansluter och hämtar en uppdaterad karta. Detta för att förhindra att kartbilderna blir inaktuella.