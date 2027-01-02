---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 600d9b2c0930a04589350e4146bc5fd2e62e0babe43c9ea3d2c8708781b69f52
title: Datakällan Inläsningstider för visualiseringar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c57e1f56cdbccece2f565e6246f0950d638c260579151239c2f944de6abe9c3
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Inläsningstider för visualiseringar

Inläsningstider för visualiseringar innehåller information om inläsningstider för vyer på platsen, så att innehållsutvecklare kan få en bättre bild av hur det fungerar när användare läser in vyer.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Vilka vyer tar längst tid att läsa in?

Använd följande steg för att skapa en vy som visar inläsningstider, så att det går lättare att identifiera de vyer som tar längst tid att läsa in.

1. Anslut till datakällan Inläsningstider för visualiseringar.
2. I rutan Data drar du Objektnamn till hyllan Rader och Varaktighet till hyllan Kolumner.
3. I rutan Data drar du Statuskodtyp till hyllan Filter och markerar kryssrutan Klart.
4. På hyllan Kolumner högerklickar du på Dimensioner och väljer Mätvärde (antal) > Median.

## Gör mer med data

Med Tableau Prep kan du koppla Inläsningstider för visualiseringar till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Inläsningstider för visualiseringar till TS-händelser och Platsinnehåll på ”Objektets lagringsplats-URL = Objektets lagringsplats-URL”
- Koppla Inläsningstider för visualiseringar till TS-händelser och Platsinnehåll på ”Objekttyp = Objekttyp”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Inläsningstider för visualiseringar. Varje rad med data motsvarar en begäran om ett innehållsobjekt och inläsningstiden, som mäts i sekunder.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Sträng</td><td>Fullständig URL för objektet på platsen</td></tr><tr><td>Item Luid</td><td>Sträng</td><td>LUID för det objekt (datakälla eller vy) som begärdes.</td></tr><tr><td>Item Name</td><td>Sträng</td><td>Objektets visningsnamn</td></tr><tr><td>Item Owner Email</td><td>Sträng</td><td>E-postadress till objektets ägare</td></tr><tr><td>Item Repository URL</td><td>Sträng</td><td>Ett unikt namn för det objekt (datakälla eller vy) som begäran avser, härlett från ASCII-tecknen i namnet och som kan användas i URL:er för att hänvisa till det.</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Typ av objekt, antingen en datakälla eller en vy.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Sträng</td><td><p>Namn på det projekt som innehåller objektet</p></td></tr><tr><td>Project Owner User Name</td><td>Sträng</td><td>E-postadress till projektets ägare</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Sträng</td><td>URI för begäran</td></tr><tr><td>HTTP User Agent</td><td>Sträng</td><td>Den agentsträng som tillhandahålls av klienten</td></tr><tr><td>Request ID</td><td>Sträng</td><td>Primär identifierare för begäran</td></tr><tr><td>Request Time</td><td>Datum-tid</td><td>Datum och tid då begäran startades i UTC.</td></tr><tr><td>Request Time (local)</td><td>Datum-tid</td><td>Datum och tid då begäran startades justerat med parametern Tidszon.</td></tr><tr><td>Status Code</td><td>Nummer</td><td>Den status som returneras till klienten</td></tr><tr><td>Status Code Type</td><td>Sträng</td><td>Statuskodens typ. Värdet 1 = informationssvar, 2 = lyckades, 3 = omdirigering, 4 = klientfel och 5 = serverfel.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Sträng</td><td>För vyer är det namnet på den överordnade arbetsbok som innehåller det begärda objektet.</td></tr><tr><td>Workbook Owner User Name</td><td>Sträng</td><td>För vyer är det e-postadressen till ägaren av den överordnade arbetsbok som innehåller det begärda objektet.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Timezone</td><td>Sträng</td><td>Anger tidszon för visning av datum. Det här fältet är ett heltalsvärde som används för att fastställa antalet timmar som skiljer det från UTC. Ingen hänsyn tas till sommartid.</td></tr></tbody></table>