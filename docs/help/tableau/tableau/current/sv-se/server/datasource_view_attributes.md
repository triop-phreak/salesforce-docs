---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 289128003f36a3b6f836ce5c19470bb8203be9b47b79e7506e3651bd6668ae43
title: Visa attribut för datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server/sv-se/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 025bb8b855c0c1f061ac3515b80ba39b2d0d9f47b879985ae5b04fc85de2fa89
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Hoppa till huvudinnehåll](#main-content)

# Visa attribut för datakällor

I området Innehåll i Tableau Server\-webbredigeringsmiljön kan du filtrera vyn så att den endast visar datakällor eller kopplingar och deras attribut.

## Visa datakällor efter namn

Om du vill filtrera efter datakällans namn väljer du Datakällor under Utforska.

![](/tableau/current/sv-se/server/sv-se/Img/ds_connect1.png)

Attribut i listan över datakällnamn inkluderar följande:

- **Typ** – Ikonen bredvid datakällans namn anger om datakällan publiceras som en liveanslutning (![](/tableau/current/sv-se/server/sv-se/Img/datasource_icon_published.png)), en extraktanslutning (![](/tableau/current/sv-se/server/sv-se/Img/datasource_icon_extract.png)) eller är inbäddad i en arbetsbok (![](/tableau/current/sv-se/server/sv-se/Img/datasource_icon_embedded.png)).
    
    - Välj namnet på en publicerad datakälla för att öppna dess sidor med Datakällor med flikar för att visa kopplingar och arbetsböcker som är anslutna till den.
    - Välj namnet på en inbäddad datakälla för att öppna den arbetsbok som är kopplad till den, samt flikar för att visa andra data som den ansluter till.
- Ansluter till – Anger namnet på databasservern eller datafilen. Det kan till exempel vara en databas utanför Tableau Server, ett extrakt eller en publicerad datakälla.
- Aktivt eller senaste extrakt – Den här kolumnen anger om anslutningen till data är aktiv eller, om det gäller en koppling till ett extrakt, när extraktet senast uppdaterades.

## Visa en lista över anslutningar

Om du vill filtrera efter anslutningstyp väljer du Anslutningar i listan Vy.

![Listrutemenyn Visa som, med alternativ för att visa som datakällor eller anslutningar.](/tableau/current/sv-se/server/sv-se/Img/ds_connect2.png)

Anslutningsattribut inkluderar:

- Ansluter till – Anger namnet på databasservern eller datafilen. Det kan till exempel vara en databas utanför Tableau Server, ett extrakt eller en publicerad datakälla.
- Anslutningstyp – Visar datatypen. **Tableau Server** – Indikerar att anslutningen är till en datakälla som publicerats på platsen. Tableaus datamotor – Innebär att datakällan har ett extrakt som är lagrat på Tableau-dataservern.