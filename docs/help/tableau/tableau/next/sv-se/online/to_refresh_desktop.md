---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc82843aaaca57c956c3b97822f78a5aabf7c5347b5cf34fa24ad3986f3365cb
title: Uppdatera publicerade extrakt från Tableau Desktop
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_refresh_desktop.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_refresh_desktop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a596f012c756ba498f8c652b779b3334719a2bff7abed18e3da8906ca55e19c1
description: Refresh published extracts from Tableau Desktop.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppdatera publicerade extrakt från Tableau Desktop

Du kan skicka uppdateringar till publicerade extrakt från Tableau Desktop.Det här alternativet är bäst för att uppdatera dataextrakt som du underhåller i ditt lokala nätverk.

1. I Tableau Desktop ansluter du till datakällan som publiceras till Tableau Cloud eller öppnar en arbetsbok som ansluter till den.
    
    Om du vill ansluta till servern använder du adressen **https://online.tableau.com**.
    
    I fönstret Data syns en Tableau-ikon intill namnet på en datakälla som publicerats på en Tableau-server.
    
    ![En Superstore-datakälla på servern.](/tableau/next/sv-se/online/sv-se/Img/DataSourceOnServer.png)
2. Välj Data > Tableau Data Server och välj ett av följande alternativ:
    
    - Uppdatera från källa
        
        Uppdaterar extraktet (full eller inkrementell) med hjälp av data i den ursprungliga datakällan.
        
        Detta kommando är endast tillgängligt för extrakt som innehåller en anslutning till den ursprungliga datakällan.Om du anslöt direkt till en extraktfil och sedan publicerade den, inkluderas inte anslutningen till den ursprungliga datakällan.
    - Lägg till data från datakälla
        
        Uppdaterar extraktet från en annan datakälla i arbetsboken.
    - Lägg till data från fil
        
        Uppdaterar extraktet från innehållet i en fil om den ursprungliga typen av datakälla för extraktet är samma filbaserade datakälla eller extraktfil.

**Obs!** Om du inte ser alternativet Tableau Data Server är det möjligt att datakällan inte är publicerad på Tableau Cloud (då visas inte ikonen ovan).Om du ser alternativet Tableau Data Server, men uppdateringskommandon inte är tillgängliga, finns datakällan på servern men den är inte ett extrakt.Det kan till exempel vara en direktanslutning till data som finns på internet.

## Se även

Avsnitt i området [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_data.htm) i hjälpen för Tableau.