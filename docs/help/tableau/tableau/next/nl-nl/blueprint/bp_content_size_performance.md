---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96abd5f2b17080c908399d3226556a40826999ec403fbb8ffa6f4ae06773dd59
title: Grootte en prestaties van inhoud
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/v0.0/blueprint/nl-nl/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 762af39ce8b4f4ad97078d6541a1ecc157203dd8c359afb51f808c050b441346
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Grootte en prestaties van inhoud

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Prestaties zijn een gedeelde verantwoordelijkheid in Tableau Server en Tableau Cloud vanwege de cumulatieve effecten van trage dashboards en langdurende extractvernieuwingen op het hele systeem. Op basis van de prestatiedrempelwaarden die u vastlegt, moet u met gebruikers samenwerken zodat er naar verwachting wordt gepresteerd. De onderstaande dashboards zijn te vinden in de [standaard administratieve weergaven](https://help.tableau.com/current/blueprint/nl-nl/bp_administrative_views.htm#default-administrative-views) in Tableau Server en Tableau Cloud. Om toegang te krijgen tot administratieve weergaven in Tableau Server of Tableau Cloud moet uw [siterol](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) worden ingesteld op Serverbeheerder of Sitebeheerder Creator.  

1. Wat is de distributie van het formaat van werkmappen en databronnen? (Wekelijks)

![https://help.tableau.com/current/server/nl-nl/Img/adminview\_space.png](/tableau/next/nl-nl/blueprint/nl-nl/Img/bp_content_size_performance.png)

1. Alleen Tableau Server: Hoelang duurt het voordat weergaven zijn geladen? (Wekelijks) – hebt u een verwachte laadtijd ingesteld om vast te stellen wanneer een werkmap te langzaam wordt geladen? Is er een uitzonderingsprocedure ingevoerd?

![https://help.tableau.com/current/server/nl-nl/Img/adminview\_loadtime.png](/tableau/next/nl-nl/blueprint/nl-nl/Img/bp_content_size_performance_1.png)

1. Wat zijn de prestaties van de extracten? (Wekelijks) - Bekijk de gelukte en mislukte extracties en bepaal of extractvernieuwingen lang duren.

![https://help.tableau.com/current/server/nl-nl/Img/adminview\_extract.png](/tableau/next/nl-nl/blueprint/nl-nl/Img/bp_content_size_performance_2.png)

1. Alleen Tableau Cloud: Wat zijn de prestaties van de Bridge-clients? (Wekelijks)

![https://help.tableau.com/current/online/nl-nl/Img/adminview\_bridge\_extracts.png](/tableau/next/nl-nl/blueprint/nl-nl/Img/adminview_bridge_extracts.png)

1. Worden abonnementen op tijd geleverd? (Wekelijks)

![https://help.tableau.com/current/server/nl-nl/Img/adminview\_nonextract.png](/tableau/next/nl-nl/blueprint/nl-nl/Img/bp_content_size_performance_3.png)

## Tableau-versnellers

[Tableau-versnellers](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm) zijn kant-en-klare dashboards ontworpen om u te helpen een vliegende start te maken met de data-analyse. Onze verzameling versnellers bevat twee dashboards die beheerders kunnen gebruiken om de laadtijden van dashboards op schaal te verbeteren; lees [meer in de Tableau-blog](https://www.tableau.com/nl-nl/blog/how-improve-dashboard-load-times-people-and-processes) (in het Engels).  
  
Krijg toegang tot de volledige set versnellers op [Tableau Exchange](https://exchange.tableau.com/) en in Tableau Desktop. Daarnaast zijn er een aantal versnellers beschikbaar die u kunt gebruiken wanneer u een werkmap maakt in Tableau Cloud.