---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49d85e6733fe8db1d1be0d3f6d35bcb89867dfa369ecf7ae85b4d8c200072927
title: Uppdatera datakällor
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/refreshing_data.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/refreshing_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a9be6c43e371c663adaf917c80b349e47898b7a71ccf5407f074c79d239f42c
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

![Ikonen för datakälla.](/tableau/next/sv-se/public/desktop/sv-se/Img/Menu_Ds.png)

Databasfrågor skickas via en liveanslutning och vyn uppdateras i enlighet med resultaten. Vissa fält måste dock definieras när anslutningen skapas. Alla nya och ändrade fält uppdateras vid uppdatering av datakällan. Mer information finns i [Ansluta till dina data](https://help.tableau.com/v0.0/public/desktop/sv-se/basicconnectoverview.htm).

### Extrakt

![Ikonen för uppdatering av en datakälla.](/tableau/next/sv-se/public/desktop/sv-se/Img/Menu_Ds_Extract.png)

En fråga skickas till datakällan där extraktet skapades vid extraktuppdatering och extraktet skapas på nytt. Processen kan ta en stund, beroende på extraktstorleken.

### Publicerad datakälla

![En Tableau Cloud-ikon med ett kluster av plustecken.](/tableau/next/sv-se/public/desktop/sv-se/Img/Online_Tableau_Sparkle.png)

Om du är ansluten till en publicerad datakälla kan datakällan vara både en liveanslutning och ett extrakt. Gå till fliken Datakälla för att se om den publicerade datakällan är en liveanslutning eller ett extrakt. Om datakällan är ett extrakt går det bara att uppdatera via servern och alla extrakt som hanteras av Tableau Server uppdateras.

## Ändringar i underliggande data

Om du tar bort ett fält i ett Tableau-arbetsblad från datakällans underliggande data och sedan uppdaterar datakällan visas ett varningsmeddelande om att fältet tas bort från vyn och arbetsbladet kommer inte att visas på rätt sätt på grund av fältet som saknas.

Vid ändring av underliggande data, t.ex. tillägg av nya fält eller rader, ändrade datavärden eller fältnamn eller om data tas bort visas dessa ändringar i Tableau nästa gång som du ansluter till datakällan. Tableau Desktop ifrågasätter data men importerar dem inte, så du kan uppdatera Tableau direkt för att visa dataändringarna utan att koppla från, såvida ändringarna har sparats i underliggande data.