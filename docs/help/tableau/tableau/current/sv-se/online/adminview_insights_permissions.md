---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78564e4402ed4fef479c18b561c291fdd3835f7c04ad09765f0b59941a97ef3f
title: Datakällan Behörigheter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5cfa23ec41826cd4be95ed21942e7e651fca3e015edf6b3427ab721ebbd3cb4a
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Behörigheter

Behörigheter innehåller de uttryckliga behörigheterna för alla användare och allt innehåll på platsen. Administratörer kan använda datakällan för att identifiera luckor i behörighetssäkerheten samt garantera att endast lämpliga användare kan komma åt innehållsobjekt.

**Obs!** Platsroller definierar de maximala kapaciteter som en användare kan ha. En Viewer-användare kan till exempel inte redigera på webben, även om de har den behörigheten i en användar- eller gruppregel. Baserat på ordningen som behörigheter hanteras kan användare ha andra kapaciteter än de som anges i datakällan. Mer information finns i [Gällande behörigheter](https://help.tableau.com/current/online/sv-se/permission_effective.htm).

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Vilka användare och grupper har tillgång till innehåll?

Använd de här stegen för att skapa en vy som visar vilka användare och grupper som har tillgång till innehållet.

1. Anslut till datakällan Behörigheter.
2. I rutan Data drar du Objekttyp, Objektnamn, Namn på objektets överordnade projekt och Controlling Permissions Project Name (Namn på behörighetsstyrande projekt) till hyllan Rader. Detta skapar en hierarkisk vy av platsinnehållet och visar hur behörigheter fastställs, till exempel om behörigheter konfigureras på projektnivå eller för enskilda innehållsobjekt.
3. I rutan Data drar du Grantee Name (Behörighetstagarens namn) och Grantee Type (Typ av behörighetstagare) till hyllan Rader. Genom att lägga till de här dimensionerna ser du vilka användare och grupper som har tillgång till innehållet.
4. I rutan Data drar du Capability Type (Behörighetstyp) till hyllan Rader. Kapaciteterna för användare och grupper visas.

## Låsta projekt och ärvda behörigheter

När ett projekt är låst ärver dess innehållsobjekt sina behörigheter från det projektet. Bland de här objekten finns arbetsböcker, datakällor och Prep-flöden. De har inga egna uttryckliga behörighetsregler.

I datakällan Behörigheter visas innehållsobjekt i ett låst projekt som en enda rad, där Grantee Name (Behörighetstagarens namn) och Capability Type (Behörighetstyp) är null. Null-värdena innebär att objektet ärver sina behörigheter från det styrande projektet, som visas i fältet Controlling Permissions Project Name (Namn på behörighetsstyrande projekt). De betyder inte att något saknas i data eller att behörighet saknas.

Följ de här stegen för att hitta de behörigheter som gäller för ett innehållsobjekt:

1. Anslut till datakällan Behörigheter.
2. I rutan Data drar du Objektnamn, Objekttyp, Controlling Permissions Project Name (Namn på behörighetsstyrande projekt), Grantee Name (Behörighetstagarens namn) och Capability Type (Behörighetstyp) till hyllan Rader.
3. I rutan Data drar du Objekttyp till hyllan Filter och väljer ett innehållsobjekt i ett låst projekt. Objektet visas med null-värden för Grantee Name (Behörighetstagarens namn) och Capability Type (Behörighetstyp).
4. Redigera filtret Objektnamn och filtrera sedan efter projektnamn i fältet Controlling Permissions Project Name (Namn på behörighetsstyrande projekt). Vyn visar behörighetstagarna och de behörigheter som gäller för innehållsobjektet.

## Gör mer med data

Med Tableau Prep kan du koppla Behörigheter till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Platsinnehåll till Behörigheter för ”Objekt-LUID = Objekt-LUID” (vänster koppling)
- Koppla Behörigheter till TS-användare på ”Användar-LUID = Användar-LUID”
- Koppla Behörigheter till Grupper på ”Grantee-LUID = Grupp-LUID” (höger koppling)

> [!TIP]
> 
> **Tips:** Effektivisera analysen genom att ta bort gruppregeln Alla användare eller redigera regeln för att ta bort behörigheter.

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Behörigheter. Varje rad med data motsvarar en kombination av användare, innehållsobjekt och behörighet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Sträng</td><td>Möjligheten att utföra en viss åtgärd på objektet. Alternativen omfattar att visa, filtrera, ladda ner eller ta bort och är unika för objekttypen. Det här värdet är null för innehållsobjekt i ett låst projekt.</td></tr><tr><td>Permissions Description</td><td>Sträng</td><td>En beskrivning av behörighetsvärdet.</td></tr><tr><td>Permission Value</td><td>Nummer</td><td>En numerisk representation av de uttryckliga behörigheterna för ett innehållsobjekt. Ju lägre värden, desto högre prioritet. Att neka en grupp tillgång till en viss funktion (8) åsidosätts till exempel av att ge en användare i gruppen tillgång till samma funktion (7).</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Sträng</td><td>LUID för behörighetstagaren. Antingen användar-LUID eller grupp-LUID. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Grantee Name</td><td>Sträng</td><td>Namn på behörighetstagaren. Antingen användarens e-postadress eller gruppnamnet. Det här värdet är null för innehållsobjekt i ett låst projekt.</td></tr><tr><td>Grantee Type</td><td>Sträng</td><td>Typen av behörighetstagare. Antingen användare eller grupp.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Sträng</td><td>Namn på det projekt som styr behörigheterna för det kapslade projektet. För innehållsobjekt i ett låst projekt identifierar det här fältet det projekt som objektet ärver sina behörigheter från. Mer information finns i <a href="#locked-projects" class="xref">Låsta projekt och ärvda behörigheter</a>.</td></tr><tr><td>Item Hyperlink</td><td>Sträng</td><td>Fullständig URL för objektet på platsen. Praktiskt för att skapa hyperlänkar på en instrumentpanel.</td></tr><tr><td>Item LUID</td><td>Sträng</td><td>LUID för objektet. LUID är unikt för varje objekttyp och plats. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Item Name</td><td>Sträng</td><td>Objektets visningsnamn.</td></tr><tr><td>Item Parent Project Name</td><td>Sträng</td><td>Namn på objektets överordnade projekt.</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Typ av innehållsobjekt. Till exempel en datakälla, ett Prep-flöde, ett projekt eller en arbetsbok.</td></tr><tr><td>Top Parent Project Name</td><td>Sträng</td><td>Namn på objektets toppnivåprojekt.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Sträng</td><td>LUID för Tableau Cloud-platsen. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Site Name</td><td>Sträng</td><td>Namn på Tableau Cloud-platsen.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC.</td></tr><tr><td>User Email</td><td>Sträng</td><td>E-postadressen till användaren med den uttryckliga behörigheten.</td></tr><tr><td>User LUID</td><td>Sträng</td><td>LUID för användaren med den uttryckliga behörigheten.</td></tr><tr><td>User Site Role</td><td>Sträng</td><td>Användarens platsroll.</td></tr><tr><td>Has Permission?</td><td>Beräknat fält</td><td>Anger om behörighetstagaren har tillgång till ett objekt. Tar inte hänsyn till platsadministratörens behörigheter. Platsadministratörer har fler behörigheter än vad beräkningen anger.</td></tr></tbody></table>