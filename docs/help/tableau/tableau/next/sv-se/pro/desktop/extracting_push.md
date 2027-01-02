---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14cb44ef5bb561748edcaae00996329183bd89805b67245049f4b9a47a2b037e
title: Uppdatera extrakt i Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/extracting_push.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_push.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67e3bc20148d984742e07d8f1e3056e3918b2c7c1f30cfc1e36e2b109c9bd1ab
description: Update extract data sources published to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera serverdatakällor som använder extrakt

Du har följande alternativ för att uppdatera extraktdatakällor som är publicerade på Tableau Server eller Tableau Cloud:

- **Alternativ 1:** Du kan lägga till datakällan eller en arbetsbok som ansluts till den till ett uppdateringsschema på Tableau Server eller Tableau Cloud (endast molnbaserade datakällor).
- **Alternativ 2:** Du kan uppdatera datakällan i Tableau Desktop och sedan publicera den igen.
- **Alternativ 3:** Du kan lägga till eller uppdatera datakällan på Tableau Server eller Tableau Cloud, från Tableau Desktop, utan att först lägga till eller uppdatera extraktet i Tableau Desktop.

Resten av detta ämne beskriver alternativ 3.

## Uppdatera Tableau Server eller Tableau Cloud\-extrakt från Tableau Desktop

Innan du försöker uppdatera en extraktionsdatakälla på Tableau Server eller Tableau Cloud, kontrollera först att Tableau Desktop är ansluten till en publicerad datakälla. Du kan verifiera att Tableau Desktop är ansluten till en publicerad datakälla med Tableau Server-ikonen bredvid datakällans namn i rutan Data:

![En Superstore-datakälla på servern.](/tableau/next/sv-se/pro/desktop/sv-se/Img/DataSourceOnServer.png)

Gör följande för att uppdatera den publicerade datakällan:

1. I Tableau Desktop, högerklicka (Ctrl-klicka på en Mac) på datakällan i rutan Data
2. Välj Tableau Data Server och välj ett av följande alternativ:

- Redigera server och platssökväg
    
    Om du har ändrat platsen för datakällan i Tableau Server eller Tableau Cloud, välj det här alternativet för att rikta Tableau Desktop till den nya, korrekta platsen.
- Uppdatera från källa
    
    Uppdaterar utdraget (helt eller inkrementellt) med originaldata.
    
    Detta kommando är endast tillgängligt för utdrag som inkluderar en anslutning till originaldata. Om du anslöt direkt till en extraktfil (.hyper) och sedan publicerade den, inkluderas inte anslutningen till originaldata och detta alternativ är därför inte tillgängligt.
- Bifoga från datakälla
    
    Uppdaterar utdraget från en annan öppen (och kompatibel) datakälla. Om du anslöt direkt till en extraktfil (.hyper) och sedan publicerade den, inkluderas inte anslutningen till originaldata och detta alternativ är därför inte tillgängligt.

**Obs!** Om du ser alternativet Tableau Data Server, men kommandona i undermenyn inte är tillgängliga så finns datakällan på servern men är inte ett utdrag.

Du kan också uppdatera ett extrakt i Tableau Server med ett kommandoradsverktyg. Mer information finns i [Tableau Data Extract Command-Line Utility](https://help.tableau.com/v0.0/pro/desktop/sv-se/extracting_TDE.htm).