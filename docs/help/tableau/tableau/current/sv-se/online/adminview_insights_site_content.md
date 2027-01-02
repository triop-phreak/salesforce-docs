---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a49b0199e08c79b66655a36589d487d46f2fd52e2c51afb26576b8768f6b98c
title: Datakällan Platsinnehåll
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/sv-se/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4000156e7024e7ade77c8f0943021d58d7ad17e765c054d96b08a8488c5a4c9a
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[Hoppa till huvudinnehåll](#main-content)

# Datakällan Platsinnehåll

Datakällan Platsinnehåll ger viktig styrningsinformation om projekt, datakällor, flöden, arbetsböcker och vyer på en plats. De data som tillhandahålls för ett innehållsobjekt kan vara unika för dess objekttyp. Objekttyper med unika fält finns i mappar med titlar som motsvarar deras objekttyp.

Från och med december 2023 inkluderar datakällan för platsinnehåll Tableau Pulse-information för platsen. När du skapar vyer hittar du fälten som rör Tableau Pulse i mappen ”Mätvärde”.

**Obs!** Användare som ansluter till datakällan för platsinnehåll ser data om alla innehållsobjekt på platsen, oavsett vilka behörigheter som ställts in för respektive objekt. Tänk på detta om du planerar att distribuera till icke-administratörer.

## Skapa anpassade vyer

Om du är platsadministratör eller har beviljats åtkomst till Admin Insights-projektet kan du komma åt Admin Insights-datakällorna direkt från Tableau Cloud med hjälp av Webbredigering eller via Tableau Desktop för att bygga anpassade vyer. Mer information om hur du ansluter till Admin Insights-datakällorna finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Exempel: Hur många procent av platsens publicerade datakällor är certifierade?

Använd följande steg för att skapa en vy som visar den procentuella andelen certifierade publicerade datakällor på platsen.

1. Anslut till datakällan Platsinnehåll.
2. I rutan Data drar du Migrerade data (antal) till hyllan Kolumner.
3. I rutan Data drar du Datakällans innehållstyp till hyllan Filter, avmarkerar kryssrutan Alla och markerar kryssrutan Publicerade.
4. I rutan Data drar du Datakälla certifierad till Färg på kortet Markeringar.
5. Högerklicka på fältet CNT (Migrerade data) på hyllan Kolumner och välj Snabb tabellberäkning > Procent av totalvärde.

### Exempel: Hur kan jag granska innehåll efter taggar?

Använd följande steg för att skapa en vy som visar taggat innehåll på platsen.

1. Anslut till datakällan Platsinnehåll.
2. Skapa en parameter som innehåller de taggvärden du letar efter. Parametern kommer att användas i det beräknade fältet. Mer information om hur du skapar en parameter finns i [Skapa parametrar](https://help.tableau.com/current/pro/desktop/sv-se/parameters_create.htm) i hjälpen för Tableau Desktop och webbredigering.
3. Klicka på Analys > Skapa beräknat fält i verktygsfältet.
    
    1. Använd den här beräkningen för att endast returnera innehåll där parametervärdet överensstämmer med en hel tagg.
        
        1. Namn:
            
            Tag Filter (Exact)
        2. Beräkning:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **Obs!** Alla taggar kombineras i en och samma sträng och avgränsas med dubbelt lodstreck (||).
    2. Använd den här beräkningen för att returnera innehåll där parametervärdet visas var som helst i strängen \[Tags\].
        
        1. Namn:
            
            Tag Filter (Wildcard)
        2. Beräkning:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. Dra beräkningen från rutan Data till hyllan Filter.

## Gör mer med data

Med Tableau Prep kan du koppla Platsinnehåll till andra Admin Insights-datakällor i följande fält för att få en bättre överblick över platsen. Om du analyserar data från flera Tableau Cloud-platser måste du också koppla ”Plats-LUID = Plats-LUID”.

- Koppla Platsinnehåll till TS-händelser på ”Objekt-ID = Objekt-ID” och ”Objekttyp = Objekttyp”
- Koppla platsinnehåll till TS-användare på ”Ägarens e-post = Användarens e-post” eller ”Ägarens e-post = Objekt överordnade projektägarens e-post”

Du hittar mer information i [Aggregera, koppla och förena data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm) i hjälpen för Tableau Prep.

## Dataschema

Följande tabell listar de fält som ingår i datakällan Platsinnehåll. Varje rad med data motsvarar ett unikt innehållsobjekt och Objekt-LUID är den unika identifieraren för innehåll på en Tableau Cloud-plats.

**Obs!** Datakällan Platsinnehåll innehåller inte information om virtuella anslutningar.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Mapp</th><th>Fältnamn</th><th>Typ</th><th>Beskrivning</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>Sträng</td><td>Anger om datakällan är publicerad eller inbäddad. Är NULL för alla objekt som inte är datakällor.</td></tr><tr><td>Data Source Database Type</td><td>Sträng</td><td>Typ av databasanslutning (till exempel mysql, postgres eller sqlproxy). Är NULL för alla objekt som inte är datakällor.</td></tr><tr><td>Data Source Is Certified</td><td>Booleskt</td><td>Anger om datakällan är certifierad eller inte. Är NULL för alla objekt som inte är datakällor.</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>Datum-tid</td><td>Datum och tid då objektet skapades i UTC.</td></tr><tr><td>Created At (Local)</td><td>Datum-tid</td><td>Datum och tid då objektet skapades justerat med parametern Tidszon.</td></tr><tr><td>Extracts Incremented At</td><td>Datum-tid</td><td>Datum och tid då datakällan uppdaterades inkrementellt i UTC. Endast för inkrementella uppdateringar.</td></tr><tr><td>Extracts Incremented At (Local)</td><td>Datum-tid</td><td>Datum och tid då datakällan uppdaterades inkrementellt justerat med parametern Tidszon.</td></tr><tr><td>Extracts Refreshed At</td><td>Datum-tid</td><td>Datum och tid då datakällan senast uppdaterades i UTC. Endast för fullständiga extraktuppdateringar.</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>Datum-tid</td><td>Datum och tid då datakällan senast uppdaterades justerat med parametern Tidszon.</td></tr><tr><td>First Published At</td><td>Datum-tid</td><td>Datum och tid då objektet först publicerades i UTC.</td></tr><tr><td>First Published At (Local)</td><td>Datum-tid</td><td>Datum och tid då objektet först publicerades justerat med angiven parameter för tidszon.</td></tr><tr><td>Last Accessed At</td><td>Datum-tid</td><td>Datum och tid då objektet senast öppnades, antingen genom att öppna en vy eller ansluta till en datakälla, i UTC.</td></tr><tr><td>Last Accessed At (Local)</td><td>Datum-tid</td><td>Datum och tid då objektet senast öppnades, antingen genom att öppna en vy eller ansluta till en datakälla, justerat med angiven parameter för tidszon.</td></tr><tr><td>Last Published At</td><td>Datum-tid</td><td>Datum och tid då objektet publicerades senast i UTC.</td></tr><tr><td>Last Published At (Local)</td><td>Datum-tid</td><td>Datum och tid då objektet publicerades senast justerat med angiven parameter för tidszon.</td></tr><tr><td>Updated At</td><td>Datum-tid</td><td>Datum och tid då objektet uppdaterades senast i UTC.</td></tr><tr><td>Updated At (Local)</td><td>Datum-tid</td><td>Datum och tid då objektet uppdaterades senast justerat med angiven parameter för tidszon.</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>Sträng</td><td>Fullständig URL för objektet på platsen. (Praktiskt för att skapa hyperlänkar till objektet.)</td></tr><tr><td>Site Hyperlink</td><td>Sträng</td><td>Rot-URL till Tableau Cloud-platsen</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>Sträng</td><td>Textbeskrivning av objektet. Är NULL för objekt i vyer.</td></tr><tr><td>Has Incremental Extract</td><td>Booleskt</td><td>Anger om det går att utföra en inkrementell extraktuppdatering för den här arbetsboken eller datakällan.</td></tr><tr><td>Has Refresh Scheduled</td><td>Booleskt</td><td>Anger om arbetsboken eller datakällan har extrakt som uppdateras enligt ett schema eller inte.</td></tr><tr><td>Has Refreshable Extract</td><td>Booleskt</td><td><p>Anger om det finns uppdateringsbara extrakt för arbetsboken eller datakällan.</p><p>(Till exempel kan .hyper-filer som publiceras via REST API inte uppdateras från Tableau Cloud, så dessa extrakt skulle etiketteras med Falskt.)</p></td></tr><tr><td>Is Data Extract</td><td>Booleskt</td><td>Anger om arbetsboken eller datakällan innehåller ett extrakt eller inte.</td></tr><tr><td>Item ID</td><td>Nummer</td><td>ID för objektet. ID:t är unikt för varje objekttyp och plats.</td></tr><tr><td>Item LUID</td><td>Sträng</td><td>LUID för objektet. LUID är unikt för varje objekttyp och plats. Används främst för att referera till innehåll via REST API.</td></tr><tr><td>Item Name</td><td>Sträng</td><td>Objektets visningsnamn</td></tr><tr><td>Item Parent Project ID</td><td>Nummer</td><td>Objekt-ID för det överordnade projektet som innehåller objektet, till exempel en arbetsbok eller datakälla. Objekt-ID för det här objektets överordnade projekt. (Exempel: Objekt-ID för det projekt en arbetsbok finns i.)</td></tr><tr><td>Item Parent Project Level</td><td>Sträng</td><td>Projektnivå för det här objektets överordnade projekt. (Exempel: Projektnivå för det projekt en arbetsbok finns i.)</td></tr><tr><td>Item Parent Project Name</td><td>Sträng</td><td>Namn på objektets överordnade projekt. Till exempel objektnamnet på det projekt som en arbetsbok finns i.</td></tr><tr><td>Item Parent Project Owner Email</td><td>Sträng</td><td>E-postadress till ägaren av det överordnade projektet</td></tr><tr><td>Item Revision</td><td>Nummer</td><td>Objektets revisionsnummer</td></tr><tr><td>Item Type</td><td>Sträng</td><td>Den typ av objekt som det här innehållet är. Antingen en datakälla, ett flöde, ett projekt, en vy eller en arbetsbok.</td></tr><tr><td>Owner Email</td><td>Sträng</td><td>E-postadress till objektets ägare</td></tr><tr><td>Taggar</td><td>Sträng</td><td>En lista över taggar som tillämpats på objektet. Alla taggar kombineras i en och samma sträng och avgränsas med dubbelt lodstreck (||).</td></tr><tr><td>Top Parent Project Name</td><td>Sträng</td><td><p>Namn på objektets högst överordnade projekt. Till exempel objektnamnet för projektet på projektnivå&nbsp;0 i det här objektets projekthierarki. Är NULL för projekt på toppnivå.</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>Nummer</td><td>Storlek på objektet i byte (÷1&nbsp;000&nbsp;000&nbsp;000 för GB)</td></tr><tr><td>Size (MB)</td><td>Nummer</td><td>Storlek på objektet i MB (÷1&nbsp;000 för GB)</td></tr><tr><td>Total Size (bytes)</td><td>Nummer</td><td>Den totala storleken på objektet i byte (÷1 000&nbsp;000&nbsp;000 för GB)</td></tr><tr><td>Total Size (MB)</td><td>Nummer</td><td>Den totala storleken på objektet i MB (÷1&nbsp;000 för GB)</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>Sträng</td><td>Fält som läggs till som justerbara filteralternativ i en mätvärdesdefinition eller de filteralternativ som valts för ett mätvärde.</td></tr><tr><td>Has Definition Filters</td><td>Sträng</td><td>Anger om definitionsfilter används eller inte.</td></tr><tr><td>Metric Definition Aggregation</td><td>Sträng</td><td>Aggregering för det mätvärde som spåras.</td></tr><tr><td>Metric Definition Data Source ID</td><td>Sträng</td><td>Datakälla som mätvärdesdefinitionen är kopplad till</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>Sträng</td><td>Definition som mätvärdet är kopplat till</td></tr><tr><td>Metric Definition Number Format</td><td>Sträng</td><td>Mätvärdets format</td></tr><tr><td>Metric Time Granularity</td><td>Sträng</td><td>Detaljnivå som data aggregeras på</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>Booleskt</td><td>Inställning för resursbehörigheter för projekt. När det är sant är projektbehörigheterna låsta och resurserna ärver projektets behörighetsregler.</td></tr><tr><td>Controlling Permissions Project LUID</td><td>Sträng</td><td>LUID för det projekt som styr behörigheterna för det kapslade projektet</td></tr><tr><td>Controlling Permissions Project Name</td><td>Sträng</td><td>Namn på det projekt som styr behörigheterna för det kapslade projektet</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>Booleskt</td><td>Inställning för resursbehörigheter för kapslade projekt. När det är sant är behörigheterna för kapslade projekt låsta och resurserna ärver det överordnade projektets behörighetsregler.</td></tr><tr><td>Project Level</td><td>Nummer</td><td>Projektets nivå inom hierarkin. Värdet ökar med 1 för varje nivå: 0 = projekt på toppnivå, 1 = ett projekt vars överordnade objekt är ett projekt på toppnivå, 2 = ett projekt vars överordnade objekts överordnade objekt är ett projekt på toppnivå och så vidare. Värdet är NULL för alla objekt som inte är projekt.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Sträng</td><td>LUID för den plats som är kopplad till användaren. Används främst för att referera till en plats i REST API.</td></tr><tr><td>Site Name</td><td>Sträng</td><td>Namn på Tableau Cloud-platsen</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>Nummer</td><td>Lagringskapaciteten för Tableau Cloud-platsen i byte.</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>Sträng</td><td>Vyns titel. Värdet är NULL för objekt som inte är vyer.</td></tr><tr><td>View Type</td><td>Sträng</td><td>Typ av vy. Antingen en berättelse, en instrumentpanel eller ett blad. Värdet är NULL för objekt som inte är vyer.</td></tr><tr><td>View Workbook ID</td><td>Nummer</td><td>ID för vyns överordnade arbetsbok. Används främst för hyperlänkar och REST API. Värdet är NULL för objekt som inte är vyer.</td></tr><tr><td>View Workbook Name</td><td>Sträng</td><td>Visningsnamn för vyns överordnade arbetsbok. Värdet är NULL för objekt som inte är vyer.</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>Booleskt</td><td>Anger om blad i arbetsboken visas som flikar eller inte. Värdet är NULL för objekt som inte är arbetsböcker.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Datum-tid</td><td>Datum och tid då Admin Insights-datakällan senast publicerades i UTC</td></tr><tr><td>Timezone</td><td>Sträng</td><td>Anger tidszon för visning av datum. Det här fältet är ett heltalsvärde som används för att fastställa antalet timmar som skiljer det från UTC. Ingen hänsyn tas till sommartid.</td></tr></tbody></table>