---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18d3aa914b79fb5d0a54294545725c2b7e2d8b9dd0762f97dd88f3b8f25d59fc
title: Publicera en datakälla i ett privat nätverk med en liveanslutning
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9ba2654a13eebc5c9de6ffe06c1424bd51e03221654e9fb4c851b9e6fd13f1f2
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Publicera en datakälla i ett privat nätverk med en liveanslutning

Det här ämnet beskriver hur en datakällsägare kan publicera en datakälla som använder sig av en liveanslutning till privata nätverksdata. Datakällor som ansluter till privata nätverksdata (inklusive priivat moln) förlitar sig på Tableau Bridge. De uppgifter som beskrivs i det här avsnittet förutsätter att Bridge redan har konfigurerats och underhålls av platsadministratören.

- Bridge har stöd för att hålla data uppdaterade i datakällor som är inbäddade i arbetsböcker. Information om hur du publicerar en arbetsbok med inbäddade datakällor finns i [Använda inbäddade datakällor](https://help.tableau.com/v0.0/online/sv-se/to_bridge_eds.htm).
- Om du vill publicera en datakälla baserad på ett privat moln som använder sig av en liveanslutning kan du läsa [Ansluta till privata molndata](https://help.tableau.com/v0.0/online/sv-se/to_bridge_vpc.htm).
- Om du vill publicera en virtuell anslutning med en liveanslutning läser du [Skapa en virtuell anslutning](https://help.tableau.com/v0.0/online/sv-se/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)

## Publicera en datakälla

Proceduren nedan beskriver hur du kan publicera en datakälla som använder sig av en liveanslutning. Bridge använder sig av en funktion som heter livefrågor för att stödja liveanslutningar till datakällor som ansluter till privata nätverksdata. För att hålla datakällan uppdaterad frågar Bridge databasen direkt och returnerar resultaten från frågan för användning i datakällan.

1. Skapa din datakälla i Tableau Desktop.
2. Välj Server > Publicera datakälla för att påbörja publiceringsprocessen. Om du inte redan har loggat in på Tableau Cloud uppmanas du att göra det.
3. Konfigurera de olika alternativen för datakällan i dialogrutan Publicera datakälla till Tableau Cloud och var noga med att göra följande:
    
    - Under autentisering klickar du på Redigera och väljer Inbäddat lösenord eller Serverns Kör som-konto beroende på det alternativ du ser.
    - Beroende på vilka data som datakällan är ansluten till eller hur du har konfigurerat datakällan kan dialogrutan som standard publicera en liveanslutning eller ge dig möjlighet att publicera en liveanslutning eller ett extrakt. Om du får flera alternativ väljer du Underhåll en liveanslutning.
4. Klicka på knappen Publicera. Detta öppnar ett webbläsarfönster till Tableau Cloud.
5. Klicka på knappen Klar i dialogrutan Publicering klar.