---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: df41243cd118426f2bbb10c603c99b6123c3e9c8d61e96021bf3c3f221b73f4d
title: Använda åtgärder för att komma åt länkade data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/sv-se/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54148d6a6c094a7914daa8eacde253a632925d3099902deee8d42c7474268814
description: Vissa vyer kan innehålla åtgärder som relaterar information i en vy med andra vyer eller länkar till extern information
---
[Hoppa till huvudinnehåll](#main-content)

# Använda åtgärder för att komma åt länkade data

Vissa vyer kan innehålla _åtgärder_ som relaterar information i en vy med andra vyer eller länkar till extern information. Åtgärder skapar sammanhang med data och kan koppla analysresultaten till webbsidor, filer och andra arbetsblad. En vy som visar bostadsförsäljningen i ett specifikt område kan till exempel innehålla länkar till folkräkningsdata för området, till en satellitbild av huset och till ett annat arbetsblad som visar liknande hus i området.

Det finns tre typer av åtgärder som kan ses i Reader:

- Filteråtgärder – en filteråtgärd använder ett urval i en vy för att filtrera data som visas i en annan vy.
- Framhävningsåtgärder – en framhävningsåtgärd använder ett urval i en vy för att framhäva relaterade data i en annan vy.
- URL-åtgärder. - En URL-åtgärd pekar på en webbplats, fil eller annan webbresurs.

En åtgärd kan konfigureras så att den körs genom att hovra över en markering, välja en markering eller högerklicka på en markering och välja ett menyalternativ.

Obs! Hyperlänkar är inte alltid synliga för varje arbetsblad och markering. Då hyperlänkar är kopplade till specifika fält i datakällan är länkar endast tillgängliga för de arbetsblad som använder de kopplade fälten och för markeringar som innehåller de nödvändiga parametrarna.

Till exempel visar vyn nedan en URL-länk från en kartvy i Reader som går till en satellitbild på en specifik plats.

![](/tableau/current/sv-se/reader/desktop/sv-se/Img/links3_522x470.png)