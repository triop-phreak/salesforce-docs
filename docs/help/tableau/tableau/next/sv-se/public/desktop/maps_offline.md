---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad5054893bd9e0887994ac2c45345047e4cce4b21740aa056ac9ecf68eb6c34e
title: Kartlagring
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe36112ef1b2c1527bbd357d66999363c0f2aa997d7fc3f9276c5d917b9591e3
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Kartlagring

När du skapar kartvyer med hjälp av en kartleverantör online lagrar Tableau bilderna som utgör kartan i en cache. På så sätt behöver du inte vänta på att kartorna ska hämtas när du fortsätter din analys. Genom att lagra kartorna kan du dessutom göra en viss mängd arbete när du är offline. Mer information finns i [Välja bakgrundskartor](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_mapsources.htm).

Cachen för kartorna lagras med dina tillfälliga internetfiler och kan rensas när som helst genom att ta bort de tillfälliga filerna från din webbläsare.

Lagrade kartbilder och förklaringar förblir giltiga i cirka trettio dagar. Därefter kommer Tableau inte att använda den lagrade bilden; utan istället kräva att du återansluter och hämtar en uppdaterad karta. Detta för att förhindra att kartbilderna blir inaktuella.