---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2c8be38202f549027f96d64a0430e465c612f0f608f0d325e8971aff2edf898
title: Uppdatera datakällor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d221ce611b168b7d8c203a4631fdd0c7c653758dd910fde909757bf56d84520
description: Refresh live, extract, and published data sources in Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera datakällor

Om du är ansluten till en justerad datakälla går det att uppdatera Tableau Desktop med ändringarna direkt genom att välja en datakälla i menyn Data och sedan klicka på Uppdatera.

Anslutningarna kan bete sig på olika sätt. Det finns tre primära anslutningstyper: liveanslutning, extrakt och publicerad datakälla. Anslutningstypen visas i ikonen bredvid datakällan i rutan Data.

### Liveanslutning

![Ikonen för datakälla.](/tableau/next/sv-se/pro/desktop/sv-se/Img/Menu_Ds.png)

Databasfrågor skickas via en liveanslutning och vyn uppdateras i enlighet med resultaten. Vissa fält måste dock definieras när anslutningen skapas. Alla nya och ändrade fält uppdateras vid uppdatering av datakällan. Mer information finns i [Ansluta till dina data](https://help.tableau.com/v0.0/pro/desktop/sv-se/basicconnectoverview.htm).

### Extrakt

![Ikonen för uppdatering av en datakälla.](/tableau/next/sv-se/pro/desktop/sv-se/Img/Menu_Ds_Extract.png)

En fråga skickas till datakällan där extraktet skapades vid extraktuppdatering och extraktet skapas på nytt. Processen kan ta en stund, beroende på extraktstorleken.

Mer information finns i [Extrahera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_data.htm).

### Publicerad datakälla

![En Tableau Cloud-ikon med ett kluster av plustecken.](/tableau/next/sv-se/pro/desktop/sv-se/Img/Online_Tableau_Sparkle.png)

Om du är ansluten till en publicerad datakälla kan datakällan vara både en liveanslutning och ett extrakt. Gå till fliken Datakälla för att se om den publicerade datakällan är en liveanslutning eller ett extrakt. Om datakällan är ett extrakt går det bara att uppdatera via servern och alla extrakt som hanteras av Tableau Server uppdateras.

Mer information finns i [Bästa praxis för att publicera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/publish_datasources_about.htm).

## Ändringar i underliggande data

Om du tar bort ett fält i ett Tableau-arbetsblad från datakällans underliggande data och sedan uppdaterar datakällan visas ett varningsmeddelande om att fältet tas bort från vyn och arbetsbladet kommer inte att visas på rätt sätt på grund av fältet som saknas.

Vid ändring av underliggande data, t.ex. tillägg av nya fält eller rader, ändrade datavärden eller fältnamn eller om data tas bort visas dessa ändringar i Tableau nästa gång som du ansluter till datakällan. Tableau Desktop ifrågasätter data men importerar dem inte, så du kan uppdatera Tableau direkt för att visa dataändringarna utan att koppla från, såvida ändringarna har sparats i underliggande data.

**Anmärkning om webbredigering (Tableau Cloud och Tableau Server):** Vid koppling till publicerade **flata filer** (Excel eller text) direkt i Tableau Cloud uppdateras dessa data även om de ändras. Data som finns på en **lokal server** och som publiceras på webben via Tableau Desktop återges som ett extrakt och uppdateras inte. Om du publiceras data via Tableau Desktop som måste hållas uppdaterade på webben kan du använda Tableau Bridge. Mer information om vad som krävs finns i [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm) och [Använda Bridge för att hålla data uppdaterade](https://help.tableau.com/v0.0/pro/desktop/sv-se/qs_refresh_local_data.htm).