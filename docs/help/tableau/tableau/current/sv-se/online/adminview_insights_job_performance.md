---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59daa9f1809a9b55b38e69c552eb3ace5fd29253d0e2bf9934f1dbdc55215592
title: Datakällan Jobbprestation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9e2eb9e2c5e2a26f40e59c2d1ae4a689d6953069fc9e0109725e6f0f21f7033
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Jobbprestation

Jobbprestation innehåller händelse- och körningsinformation för bakgrundsjobb på platsen, som extraktuppdateringar och flödeskörningar. Jobbprestation inkluderar, från och med maj 2023, Tableau Bridge-uppdateringsdata inklusive Bridge-klientens namn, buffringsdata och antalet gånger uppdateringen påbörjades och slutfördes.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Hur många extraktuppdateringar och flödeskörningar sker på platsen?

Använd följande steg för att skapa en vy som visar det totala antalet extraktuppdateringar och flödeskörningar som förekommer på platsen.

1. Anslut till datakällan Jobbprestation.
2. I rutan Data drar du Objektnamn, Objekttyp, Ägarens e-post och Jobbtyp till hyllan Rader.
3. På hyllan Rader högerklickar du på Objektnamn och väljer Sortera.
4. I dialogrutan Sortera väljer du Sortera efter > Fält och Fältnamn > Jobb-ID. Stäng dialogrutan.
5. I rutan Data drar du Startade (lokal) till hyllan Kolumner.
6. På hyllan Kolumner högerklickar du på Startade (lokal) och väljer Exakt datum. Detta konverterar dimensionen till ett mätvärde.
7. I rutan Data drar du Jobbresultat till Färg och Jobbkörningslängd (dagar) till Storlek på kortet Markeringar.

### Exempel: Hur lång är den genomsnittliga jobbkötiden?

Använd följande steg för att skapa en vy som visar den genomsnittliga jobbkötiden.

1. Anslut till datakällan Jobbprestation.
2. I rutan Data drar du Startade till hyllan Kolumner och Startade (lokalt) till hyllan Rader.
3. På hyllan Kolumner högerklickar du på Startade och väljer Dag från den andra uppsättningen av värden (t.ex. 11 maj 2022). Detta konverterar fältet till ett mätvärde.
4. På hyllan Rader högerklickar du på Startade (lokal) och väljer Mer > Timme från den första uppsättningen av värden (t.ex. 9).
5. På kortet Markeringar väljer du Kvadrat på listrutemenyn Form.
6. I rutan Data drar du Jobbkötid till Färg på kortet Markeringar. Högerklicka på fältet och välj Mätvärde > Genomsnitt.
7. I rutan Data drar du Jobb-ID till Storlek på kortet Markeringar. Högerklicka på fältet och välj Mätvärde > Antal (distinkt).

## Gör mer med data

Med Tableau Prep kan du koppla Jobbprestation till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Jobbprestation till Platsinnehåll på ”Objekt-ID = Objekt-ID”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Jobbprestation. Varje rad med data motsvarar ett unikt bakgrundsjobb och det relaterade innehållsobjektet, vilket ger information om jobbets status, varaktighet och eventuella fel.

**Obs!** Datakällan Jobbprestation innehåller inte information om virtuella anslutningar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="9">Bridge</td><td>Ingår agenten i en pool?</td><td>Sträng</td><td>Anger om Bridge-klienten ingår i en pool</td></tr><tr><td>Agent Name</td><td>Sträng</td><td>Namn på den Bridge-klient som utförde uppdateringen</td></tr><tr><td>Agent Timezone</td><td>Sträng</td><td>Bridge-klientens tidszon</td></tr><tr><td>Agent Version</td><td>Sträng</td><td>Den version av Bridge som är installerad på datorn</td></tr><tr><td>Bridge Error Message</td><td>Sträng</td><td>Det felmeddelande som är kopplat till den begäran som inte kunde slutföras</td></tr><tr><td>Bridge Error Type</td><td>Sträng</td><td>Typ av uppdateringsfel</td></tr><tr><td>Bridge Initiator User Name</td><td>Sträng</td><td>Den användare som initierade uppdateringsbegäran, antingen från en schemalagd uppgift eller via manuell körning</td></tr><tr><td>Bridge Job Result</td><td>Sträng</td><td>Resultat för uppdateringsjobbet i Bridge. Antingen Klart eller Misslyckades.</td></tr><tr><td>Pool Name</td><td>Sträng</td><td>Namn på den pool som är kopplad till Bridge-klienten</td></tr><tr><td rowspan="14">Dates</td><td>Bridge Completed At</td><td>Datum-tid</td><td>Datum och tid då Bridge-uppdateringen slutfördes i UTC</td></tr><tr><td>Bridge Completed At (Local)</td><td>Datum-tid</td><td>Datum och tid då Bridge-uppdateringen slutfördes justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Bridge Started At</td><td>Datum-tid</td><td>Datum och tid då Bridge-uppdateringen startades i UTC</td></tr><tr><td>Bridge Started At (Local)</td><td>Datum-tid</td><td>Datum och tid då Bridge-uppdateringen startades justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Completed At</td><td>Datum-tid</td><td>Datum och tid då jobbet slutfördes i UTC</td></tr><tr><td>Completed At (Local)</td><td>Datum-tid</td><td>Datum och tid då jobbet slutfördes justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Created At</td><td>Datum-tid</td><td>Datum och tid då jobbet skapades i UTC</td></tr><tr><td>Created At (Local)</td><td>Datum-tid</td><td>Datum och tid då jobbet skapades justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Overflow Queued At</td><td>Datum-tid</td><td>Datum och tid då jobbet hamnade i spillkön i UTC. Detta gäller bara jobb som räknas in i kapaciteten för samtidiga jobb. Det är NULL för andra jobb.</td></tr><tr><td>Overflow Queued At (Local)</td><td>Datum-tid</td><td>Datum och tid då jobbet hamnade i spillkön justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Queued At</td><td>Datum-tid</td><td>Datum och tid då jobbet hamnade i kön i UTC. Detta gäller bara jobb som inte räknas in i kapaciteten för samtidiga jobb. Det är NULL för andra jobb.</td></tr><tr><td>Queued At (Local)</td><td>Datum-tid</td><td>Datum och tid då jobbet hamnade i kön justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Started At</td><td>Datum-tid</td><td>Datum och tid då jobbet startades i UTC</td></tr><tr><td>Started At (Local)</td><td>Datum-tid</td><td>Datum och tid då jobbet startades justerat med parametern Tidszon. Ingen hänsyn tas till sommartid.</td></tr><tr><td>Hyperlinks</td><td>Item Hyperlink</td><td>Sträng</td><td>Fullständig URL för objektet på platsen</td></tr><tr><td rowspan="7">Item</td><td>Item ID</td><td>Sträng</td><td>ID för det objekt som är relaterat till jobbet. ID:t är unikt för varje objekttyp och plats.</td></tr><tr><td>Item LUID</td><td>Sträng</td><td>LUID för objektet. LUID är unikt för varje objekttyp och plats. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Item Name</td><td>Sträng</td><td>För datakällor, flöden och arbetsböcker är detta visningsnamnet för det objekt som jobbet är relaterat till.</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Typ av objekt som jobbet är relaterat till. Antingen en datakälla, ett flöde, en arbetsbok eller en vy.</td></tr><tr><td>Owner Email</td><td>Sträng</td><td>E-postadress till objektets ägare</td></tr><tr><td>Parent Project Name</td><td>Sträng</td><td>Namn på detta objekts överordnade projekt.</td></tr><tr><td>Parent Project Owner Email</td><td>Sträng</td><td>E-postadress till ägaren av det överordnade projekt (om det finns någon) som objektet finns i.</td></tr><tr><td rowspan="11">Job</td><td>Error Message</td><td>Sträng</td><td>Körningsinformation kopplat till jobbet, som ID, status och felmeddelanden</td></tr><tr><td>Final Job Result</td><td>Sträng</td><td>Slutresultat för bakgrundsjobbet, antingen Klart eller Misslyckades</td></tr><tr><td>Job ID</td><td>Sträng</td><td>ID för det genererade jobbet. ID:t är unikt för varje jobbtyp och plats.</td></tr><tr><td>Job LUID</td><td>Sträng</td><td>Jobbets LUID. LUID är unikt för varje jobbtyp och plats. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Job Result</td><td>Sträng</td><td>Resultat för bakgrundsjobbet, antingen Klart eller Misslyckades.</td></tr><tr><td>Job Type</td><td>Sträng</td><td>Typ av jobb. Antingen en extraktuppdatering, en inkrementell uppdatering, en flödeskörning, en prenumeration, en datadriven avisering eller ett mätvärde.</td></tr><tr><td>Subscriber Email</td><td>Sträng</td><td>E-postadress till den individ som tar emot prenumerationen</td></tr><tr><td>Subscriber ID</td><td>Sträng</td><td>Användar-ID för den som skapade prenumerationen</td></tr><tr><td>Subscription Subject</td><td>Sträng</td><td>E-postämne som användaren angav när denne började prenumerera på arbetsboken eller vyn.</td></tr><tr><td>Was Manual Run</td><td>Booleskt</td><td>Om jobbet initierades manuellt genom att alternativet ”Kör nu” på platsen valdes.</td></tr><tr><td>Was Overflow Queued</td><td>Booleskt</td><td>Om jobbet räknas in i kapaciteten för samtidiga jobb. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/to_site_capacity.htm" class="xref">Tableau Cloud-kapacitet</a>.</td></tr><tr><td rowspan="2">Schedule</td><td>Schedule LUID</td><td>Sträng</td><td>LUID för det schema som bakgrundsuppgiften är kopplad till</td></tr><tr><td>Schedule Name</td><td>Sträng</td><td>Namn på det schema som bakgrundsuppgiften är kopplad till</td></tr><tr><td rowspan="8">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Bridge Extract Upload Duration</td><td>Nummer</td><td>Hur lång tid det tog för extraktet att laddas upp i sekunder</td></tr><tr><td>Bridge Refresh Duration</td><td>Nummer</td><td>Hur lång tid som gått sedan uppdateringen startades i sekunder</td></tr><tr><td>Job Duration</td><td>Nummer</td><td>Hur lång tid (i sekunder) det tog att köra jobbet, inklusive eventuell väntetid i en kö.</td></tr><tr><td>Job Execution Duration</td><td>Nummer</td><td>Hur lång tid som jobbet körts sedan det startades i sekunder.</td></tr><tr><td>Job Overflow Queued Duration</td><td>Nummer</td><td>Hur lång tid i sekunder som jobbet väntat i spillkön. Detta gäller bara jobb som räknas in i kapaciteten för samtidiga jobb. Det är NULL för andra jobb.</td></tr><tr><td>Job Queued Duration</td><td>Nummer</td><td>Hur lång tid i sekunder som jobbet väntat i kön. Detta gäller bara jobb som inte räknas in i kapaciteten för samtidiga jobb. Det är NULL för andra jobb.</td></tr><tr><td>Timezone</td><td>Nummer</td><td>Anger tidszon för visning av datum. Det här fältet är ett heltalsvärde som används för att fastställa antalet timmar som skiljer det från UTC. Ingen hänsyn tas till sommartid.</td></tr></tbody></table>