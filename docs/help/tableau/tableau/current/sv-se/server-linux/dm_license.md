---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b93050f243563bcf2fe901bdab4aeb0a57aacc8a06c833975479c7e3fd11d028
title: Licens för Data Management
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_license.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3551712e02f27826f70e9b99409c2aef9e4100c7d27f1270fa495576cbe7285
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Licens för Data Management

**Viktigt:** Från och med den 16 september 2024 är Data Management inte längre tillgängligt som ett oberoende tilläggsalternativ. Data Management-funktioner är endast tillgängliga om du har köpt Data Management tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Data Management inkluderar Tableau Catalog, Tableau Prep Conductor, virtuella anslutningar och datapolicyer.Det ingår i följande utgåvor.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Kontakta den kontoansvarige (eller gå till sidan med [Tableaus priser](https://www.tableau.com/sv-se/pricing/teams-orgs)) om du vill veta mer.

Data Management kan bara aktiveras för en licensierad driftsättning av Tableau Server.En driftsättning inkluderar en licensierad Tableau Server-installation för produktionsmiljön och licensierade Tableau Server-installationer för användning utanför produktionsmiljön, som stödjer produktionsinstallationen.Mer information om driftsättning finns i [dokumentationen om slutanvändaravtal (EULA)](http://www.tableau.com/sv-se/legal/Documentation).

## Tableau Prep Conductor

När du köper Enterprise- eller Server+-licenser måste du aktivera Prep Conductor i Tableau Server.För mer information, se [Aktivera och konfigurera Tableau Prep Conductor på Tableau Server](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_config_server_overview.htm).

- När Data Management är aktiverat och aktivt kan du schemalägga flöden i Tableau Server eller Tableau Cloud och övervaka flöden.
- Om Data Management tas bort eller avaktiveras, eller om Data Management\-licensen går ut, avaktiveras möjligheten att schemalägga flöden.
- Om din Tableau Server eller Tableau Cloud-licens fortfarande är aktiv och giltig kan du ladda ner flödena med Tableau Server REST API.Mer information finns i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm).

## Tableau Catalog

När du har köpt Enterprise- eller Server+-licenser måste du aktivera Catalog i Tableau Server.Du hittar mer information i [Aktivera Tableau Catalog](https://help.tableau.com/current/server-linux/sv-se/dm_catalog_enable.htm).

När Data Management är aktivt kan du använda Tableau Catalog för att upptäcka data, ordna dataresurser, utföra effektutvärderingar och spåra ursprunget för data som används i Tableau-innehåll.

Om Data Management tas bort eller avaktiveras, eller om licensen går ut, förblir informationen på servern.Den Tableau Catalog-specifika informationen är då endast tillgänglig med hjälp av API för Tableau-metadata - den visas inte längre i produkten.Skriv-API:erna för all ny Tableau Catalog-information (till exempel tabellbeskrivningar, datakvalitetsvarningar och kolumnbeskrivningar) är inaktiverade.Du kan fortfarande läsa information med hjälp av metadata-API, men behörigheter för tabeller och databaser kan inte uttryckligen hanteras i produkten.Mer information finns i [API för metadata](https://help.tableau.com/current/api/metadata_api/sv-se/index.html).

## Virtuella anslutningar och datapolicyer

När du köper Enterprise- eller Server+-licenser aktiveras virtuella anslutningar och datapolicyer automatiskt i Tableau Server.

- När Data Management är aktiverat och aktivt kan du använda virtuella anslutningar för att skapa delbara resurser som skapar en central åtkomstpunkt till data.Du kan också skapa datapolicyer som gör att du kan filtrera data för användare med hjälp av centraliserad radnivåsäkerhet.
- Om Data Management tas bort eller avaktiveras, eller om licensen går ut, förblir informationen på servern men är inte tillgänglig.
- När Data Management återaktiveras återställs informationen på servern och blir tillgänglig.

## Hur licensiering av Data Management fungerar

En Tableau-serverdistribution kan vara användarbaserad eller kärnbaserad, beroende på vilken licens du köper.

### Användarbaserad

Med en användarbaserad licensstatistik kan du distribuera Tableau Server på en enda dator eller på flera datorer i ett kluster.Varje användare som använder Tableau Server måste vara licensierad.Administratörer lägger till användare och licensierar dem.Den första Creator- eller Explorer-produktnyckel som du lägger till i Tableau Server aktiverar Tableau Server och kommer att användas av en serveradministratör.

Produktnyckeln för Data Management aktiverar de funktioner som ingår i tillägget på distributionsnivå, och dessa funktioner är licensierade för alla användare som redan är licensierade för Tableau Server.

### Kärnbaserad

Ett kärnbaserat licensmätvärde innebär inga begränsningar för antalet användarkonton i Tableau Server.Istället anger licensen det högsta antal datorkärnor som du kan köra Tableau Server på.

**Obs!** När du använder kärnbaserad licensiering måste du använda både produktnyckeln för Data Management och resurskärnans produktnyckel i din Tableau-driftsättning.Den första nyckeln gör att flöden kan köras i Tableau Server via Tableau Prep Conductor och den andra nyckeln lägger till de ytterligare kärnorna för Tableau Prep Conductor-noderna.Alla produktnycklar är tillgängliga från [kundportalen](http://customer.tableau.com/).

Vanligtvis bör det totala antalet kärnor i alla datorer inte överstiga det totala antal som Tableau Server-licensen tillåter.När du aktiverar produktnyckeln för Data Management i Tableau Server-driftsättningen innehåller den ett visst antal Tableau Prep Conductor-kärnor.I detta scenario bör det totala antalet kärnor på alla datorer inte överstiga det totala antal som Tableau Server-licensen och Data Management\-licensen tillsammans tillåter.

I detta ämne kommer vi att hänvisa till de kärnor som licensierats genom Tableau Server-licensen som ”Tableau Server-kärnor”, och till de kärnor som licensierats genom Data Management som ”Tableau Prep Conductor-kärnor”.

Här följer några begrepp som gäller för hur licensiering tillämpas i ett kärnbaserat mätvärde:

- En nod kan endast licensieras av en enda typ: Tableau Server-kärnor eller Tableau Prep Conductor-kärnor.
- Tableau Prep Conductor-kärnorna tillämpas på alla noder som är särskilt avsedda att köra Tableau Prep Conductor, och när bakgrundsprocessorn på den noden är inställd på att endast köra bakgrundsjobb för flöden.I detta fall får det totala antalet kärnor på denna nod inte överstiga det antal kärnor som licensen för Data Management tillåter.Om denna nod har någon annan licensierad process än Tableau Prep Conductor, bakgrundsprocessor och datamotor aktiverad, kommer denna nod att kräva och använda en Tableau Server-kärnlicens.
- Som nämnts ovan påverkar nodrollen för bakgrundsprocessor också vilken licens som används av en nod.Om nodrollen för bakgrundsprocessor exempelvis är inställd på att köra jobb av alla typer (detta är standard) kommer denna nod att licensieras genom Tableau Server-kärnorna.Mer information om nodroller finns i [Nodroller i Tableau Server](https://help.tableau.com/current/server/sv-se/server_node_roles.htm).
    
    Se följande tabell och beslutsflöde för att förstå hur en nod licensieras:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Om en nod har...</b></td><td><b>kärnan på noden räknas mot...</b></td><td><b>noden är licensierad med...</b></td></tr><tr><td><p>någon av följande processer aktiverad:</p><ul><li>Programserver</li><li>Bakgrundsprocessor (nodrollen är inställd på att köra alla jobb)</li><li>Fillagring</li><li>Dataserver</li><li>VizQL Server</li></ul></td><td>Totalt antal Tableau Server-kärnor.</td><td>Tableau Server-kärnor.</td></tr><tr><td><p>endast följande processer aktiverade:</p><ul><li>Tableau Prep Conductor</li><li>Bakgrundsprocessor (nodroll är inställd på att endast köra flöden)</li><li>Datamotor</li></ul></td><td><p>Totalt antal Tableau Prep-kärnor som köpts via <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Obs!</b> Om det inte finns några Tableau Prep Conductor-kärnor men däremot finns tillgängliga Tableau Server-kärnor, så används Tableau Server-kärnor.</p></td><td><p>Tableau Prep-kärnor ingår i <span class="mc-variable Variables.DM_sku variable">Data Management</span>.</p><p class="note"><b>Obs!</b> Om det inte finns några Tableau Prep Conductor-kärnor men däremot finns tillgängliga Tableau Server-kärnor, så används Tableau Server-kärnor.</p></td></tr></tbody></table>

![beslutsflöde för licensierings](/tableau/current/sv-se/server-linux/sv-se/Img/prep_conductor_licensing_flow_chart.png)

Mer information om licensierade processer finns i [Tableau Server-processer](https://help.tableau.com/current/server/sv-se/processes.htm).

Läs mer om Tableau Server-licensiering i [Översikt över Tableau Server-licensiering](https://help.tableau.com/current/server/sv-se/license_server_overview.htm).