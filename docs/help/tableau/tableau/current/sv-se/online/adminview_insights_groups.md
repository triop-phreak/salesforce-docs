---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c47d2335b3ec9aad44a9f6b00aeaf4238ae8a3339ae46b3c809ee923aaac6a5
title: Datakällan Grupper
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caf25259c4e323c67f91e007dcc4243f42d7f26fde792df3d39e6e3d7c22293d
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Grupper

Datakällan Grupper identifierar gruppmedlemskap för användare på platsen. Det finns en rad med data för varje unik kombination av grupp- och användarpar. Grupper utan medlemmar och användare som inte ingår i en grupp inkluderas som en rad med data med null-värden representerade som ”NULL”.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Vilka användare finns i en viss grupp?

Använd följande steg för att skapa en vy som visar användarna i en grupp.

1. Anslut till datakällan Grupper.
2. I rutan Data drar du Gruppnamn till hyllan Rader.
3. (Valfritt) I vyn väljer du de grupper du vill utforska och väljer sedan Behåll endast.
4. I rutan Data drar du Användarens e-post till hyllan Rader och placerar den till höger om fältet Gruppnamn.

## Gör mer med data

Med Tableau Prep kan du koppla Grupper till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Grupper till TS-användare på ”Användar-LUID = Användar-LUID”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Grupper. Varje rad med data motsvarar en unik kombination av grupp- och användarpar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booleskt</td><td>Anger om Bevilja licens vid inloggning är aktiverat eller inte</td></tr><tr><td>Group LUID</td><td>Sträng</td><td>LUID för den grupp som är kopplad till användaren. Används främst för att hänvisa till en grupp i REST API.</td></tr><tr><td>Group Minimum Site Role</td><td>Sträng</td><td>Lägsta platsroll som är kopplad till gruppen. Är null om Bevilja licens vid inloggning inte är aktiverat.</td></tr><tr><td>Group Name</td><td>Sträng</td><td>Gruppens namn</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Sträng</td><td>LUID för den plats som är kopplad till användaren. Används främst för att referera till en plats i REST API.</td></tr><tr><td>Site Name</td><td>Sträng</td><td>Namn på den plats som är kopplad till användaren</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Sträng</td><td><p>E-postadress som är kopplad till användarens konto</p></td></tr><tr><td>User LUID</td><td>Sträng</td><td>Användarens LUID. Används främst för att hänvisa till användare i REST API</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Count of Distinct Groups</td><td>Nummer</td><td>Distinkt antal grupper på platsen</td></tr><tr><td>Count of Distinct Users</td><td>Nummer</td><td>Distinkt antal användare på platsen</td></tr></tbody></table>