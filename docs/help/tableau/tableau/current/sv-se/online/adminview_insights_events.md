---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06abf0508a234589c3c755e47643e93b18e06c29d94e5a0d801cd570b0e61edb
title: Datakällan TS-händelser
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 470099edee285477d57f98fefdd3865483b32e07b0945fc8d39e6079da213549
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan TS-händelser

TS-händelser fungerar som en primär revisionsdatakälla. Den innehåller data om de olika händelser som inträffar på platsen, inklusive inloggningar, publiceringar och visning av vyer.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Vilka är de mest populära vyerna?

Använd följande steg för att skapa en vy som visar de mest populära vyerna på platsen.

1. Anslut till datakällan TS-händelser.
2. I rutan Data drar du Objektnamn till hyllan Rader och Antal händelser till hyllan Kolumner.
3. I rutan Data drar du Objekttyp till hyllan Filter och markerar kryssrutan Visa.

## Gör mer med data

Med Tableau Prep kan du koppla TS-händelser till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla TS-händelser till TS-användare på ”Aktörens användar-ID = Användar-ID”
- Koppla TS-händelser till Platsinnehåll på ”Objekt-ID = Objekt-ID” och ”Objekttyp = Objekttyp”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan TS-händelser. Varje rad med data motsvarar en enskild händelse som inträffar på Tableau Cloud-platsen.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Sträng</td><td>Licensroll för den användare som initierade händelsen, antingen Creator, Explorer eller Viewer.</td></tr><tr><td>Actor Site Role</td><td>Sträng</td><td>Platsroll för den användare som initierade händelsen</td></tr><tr><td>Actor User Id</td><td>Nummer</td><td>Användar-ID för den användare som initierade händelsen.</td></tr><tr><td>Actor User Name</td><td>Sträng</td><td>E-postadress till den användare som initierade händelsen</td></tr><tr><td>Target User Id</td><td>Nummer</td><td>Användar-ID för den användare som var målet för händelsen.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Sträng</td><td>Namn på den datakälla eller arbetsbok där händelsen utfördes vid den tidpunkt den utfördes.</td></tr><tr><td>Historical Item Repository Url</td><td>Sträng</td><td><p>En unik sökväg i URL-format till den datakälla, arbetsbok eller vy där händelsen utfördes.</p><p>Detta värde bevarar den historiska sökvägen för ett objekt vid tidpunkten då händelsen utfördes.</p></td></tr><tr><td>Historical Project Name</td><td>Sträng</td><td>Namn på det projekt inom vilket händelsen utfördes, så som namnet var vid tidpunkten då händelsen utfördes.</td></tr><tr><td>Item Id</td><td>Nummer</td><td>ID för den datakälla, arbetsbok eller vy där händelsen utfördes.</td></tr><tr><td>Item LUID</td><td>Sträng</td><td>LUID för den datakälla, arbetsbok eller vy där händelsen utfördes.</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Om händelsen utfördes för innehåll är värdet Datakälla, Arbetsbok eller Vy. Objekttypen är NULL om händelsen inte utfördes för innehåll.</td></tr><tr><td>Item Name</td><td>Sträng</td><td><p>Visningsnamn för det objekt som ingår i prenumerationen.</p><p>Det aktuella namnet på den datakälla eller arbetsbok där händelsen utfördes.</p></td></tr><tr><td>Item Owner Email</td><td>Sträng</td><td><p>E-postadress till objektets ägare.</p><p>E-postadress till den användare som för närvarande äger vyn, datakällan eller arbetsboken där händelsen utfördes.</p></td></tr><tr><td>Item Owner Id</td><td>Nummer</td><td>ID för den användare som för närvarande äger vyn, datakällan eller arbetsboken där händelsen utfördes.</td></tr><tr><td>Item Repository Url</td><td>Sträng</td><td><p>En unik sökväg i URL-format till den datakälla, arbetsbok eller vy där händelsen utfördes.</p><p>Det här värdet beskriver den AKTUELLA sökvägen till ett objekt. Värdet är NULL om händelsen inte utfördes för något av de tre objekt som anges ovan eller om objektet sedan dess har tagits bort.</p></td></tr><tr><td>Project Name</td><td>Sträng</td><td>Det nuvarande namnet på det projekt där händelsen utfördes, om det utfördes för innehåll.</td></tr><tr><td>Site Luid</td><td>Sträng</td><td>LUID för den plats där händelsen utfördes</td></tr><tr><td>Site Name</td><td>Sträng</td><td>Namn på den plats där händelsen utfördes</td></tr><tr><td>Workbook Name</td><td>Sträng</td><td>Namn på den arbetsbok där händelsen utfördes vid den tidpunkt den utfördes.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Datum-tid</td><td>Datum och tid då händelsen i fråga utfördes i UTC.</td></tr><tr><td>Event Date (local)</td><td>Datum-tid</td><td><p>Datum och tid då händelsen i fråga utfördes justerat med angiven parameter för tidszon.</p><p><b>Obs!</b> För äldre data blir en enkel justering som denna inte korrekt om tidszonen använder sommartid.</p></td></tr><tr><td>Event Id</td><td>Nummer</td><td>Unik identifierare för händelsen.</td></tr><tr><td>Event Name</td><td>Sträng</td><td>Namn på den specifika händelse som utfördes.</td></tr><tr><td>Event Type</td><td>Sträng</td><td>Händelser grupperas efter åtgärdstyp, som skapa, öppna, uppdatera och ta bort.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Count of Distinct Actors</td><td>Beräknat fält</td><td>Mätvärde som representerar antalet unika aktörer (användare som initierar händelser).</td></tr><tr><td>Number of Events</td><td>Beräknat fält</td><td>Mätvärde som representerar det totala antalet händelser</td></tr></tbody></table>