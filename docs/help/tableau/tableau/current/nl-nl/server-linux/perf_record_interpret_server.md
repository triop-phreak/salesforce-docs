---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 845587377fd24d523bc07d93ad380f39c823f32e3378cfaad3303ef19132c21a
title: Een prestatieregistratie interpreteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/perf_record_interpret_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/perf_record_interpret_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fca3d2f2a030b5182fd2bdec3ac6b8cf8434b35cc2ce87653b6df9dc7e4f76af
description: Interpret a performance recording workbook to diagnose performance issues.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een prestatieregistratie interpreteren

Maak een registratie om de prestaties van uw werkmap te evalueren. Nadat u de registratie hebt voltooid, kunt u de resulterende werkmap downloaden en openen in Tableau Desktop voor analyse.

Een prestatieregistratiewerkmap bevat twee hoofddashboards: Prestatiesamenvatting en Gedetailleerde weergaven. Het dashboard Prestatiesamenvatting biedt een globaal overzicht van de gebeurtenissen die het meest tijdrovend zijn. Het dashboard Gedetailleerde weergaven biedt veel meer details en is bedoeld voor gevorderde gebruikers bij het maken van werkmappen. Het dashboard **Gedetailleerde weergaven** is alleen zichtbaar wanneer de prestatieregistratiewerkmap is geopend met Tableau Desktop.

Voor informatie over het maken van een prestatieregistratie in Tableau Server, zie [Een prestatieregistratie maken](https://help.tableau.com/current/server-linux/nl-nl/perf_record_create_server.htm).

## Prestatiesamenvatting

Het dashboard **Prestatiesamenvatting** bevat drie weergaven: **Tijdlijn**, **Gebeurtenissen** en **Query**.

### Tijdlijn

In de bovenste weergave van het registratiedashboard met de prestatiesamenvatting worden de gebeurtenissen weergegeven die tijdens de registratie hebben plaatsgevonden, chronologisch van links naar rechts gerangschikt. De onderste as toont de verstreken tijd sinds de start van Tableau, in seconden.

In de tijdlijnweergave geven de kolommen **Werkmap**, **Dashboard** en **Werkblad** de context voor gebeurtenissen. De kolom **Gebeurtenis** geeft de aard van de gebeurtenis aan. In de laatste kolom wordt de duur van elke gebeurtenis weergegeven en hoe deze zich chronologisch verhoudt tot andere geregistreerde gebeurtenissen:

![Tijdlijn van de werkmapprestaties, waarin gebeurtenissen worden weergegeven tijdens het vastleggen van de tijdlijn.](/tableau/current/nl-nl/server-linux/nl-nl/Img/PerformanceTimeline.png)

### Gebeurtenissen

In de middelste weergave van een prestatiesamenvatting worden de gebeurtenissen weergegeven, gesorteerd op duur (van groot naar klein). Gebeurtenissen met een langere duur kunnen u helpen bepalen waar u eerst moet kijken als u uw werkmap sneller wilt maken.

![Een horizontaal staafdiagram dat de duur van verschillende gebeurtenissen weergeeft, gerangschikt op tijd, waarbij de langste gebeurtenis bovenaan staat.](/tableau/current/nl-nl/server-linux/nl-nl/Img/PerformanceEvents.png)

Verschillende kleuren geven verschillende typen gebeurtenissen aan. Het bereik van gebeurtenissen dat kan worden geregistreerd is:

- Lay-outs berekenen
    
    Als het maken van lay-outs te veel tijd kost, kunt u overwegen uw werkmap te vereenvoudigen.
- Verbinding maken met databron
    
    Trage verbindingen kunnen worden veroorzaakt door netwerkproblemen of problemen met de databaseserver.
- Query samenstellen
    
    Met deze gebeurtenis wordt vastgelegd hoeveel tijd Tableau besteedt aan het genereren van de query's. Lange compileerquerytijden geven aan dat de gegenereerde query's complex zijn. De complexiteit kan worden veroorzaakt door te veel filters, complexe berekeningen of in het algemeen door een complexe werkmap. Voorbeelden van complexe berekeningen zijn onder meer langdurige berekeningen, LOD-berekeningen en geneste berekeningen. Probeer de werkmap te vereenvoudigen door actiefilters te gebruiken of berekeningen naar de onderliggende database te verplaatsen.
- Query uitvoeren
    
    - Als query's bij liveverbindingen te lang duren, kan dit komen doordat de onderliggende datastructuur niet is geoptimaliseerd voor Tableau. Raadpleeg de documentatie van uw databaseserver. Als alternatief kunt u overwegen om een extract te gebruiken om de prestaties te versnellen.
    - Als query's voor extracten te lang duren, controleer dan of u filters gebruikt. Als u veel filters hebt, is een contextfilter dan zinvoller? Als u een dashboard hebt dat filters gebruikt, kunt u overwegen om actiefilters te gebruiken. Deze kunnen de prestaties verbeteren.
- Extract genereren
    
    Om het genereren van extracten te versnellen, kunt u overwegen om alleen een deel van de data uit de oorspronkelijke databron te importeren. U kunt bijvoorbeeld filteren op specifieke datavelden of een steekproef maken op basis van een bepaald aantal rijen of percentage van de data.
- Geocodering
    
    Om de geocoderingsprestaties te versnellen, kunt u proberen minder data te gebruiken of data uit te filteren.
- Data combineren
    
    Om het combineren van data te versnellen, kunt u proberen minder data te gebruiken of data uit te filteren.
- Serverrendering
    
    U kunt het renderen van de server versnellen door extra VizQL Server-processen op extra machines uit te voeren.

### Query

**Opmerkingen**: vanaf Tableau Desktop versie 2024.2.x bevatten prestatieregistraties van een werkmap die is verbonden met een gepubliceerde databron in Tableau Cloud niet de gebeurtenis `Executing query`. Deze wordt vervangen door `executeQueries` en dit is standaard.

Als u op een gebeurtenis **Query uitvoeren** in het gedeelte **Tijdlijn** of **Gebeurtenissen** van het dashboard met de prestatiesamenvatting klikt, wordt de tekst voor die query weergegeven in het gedeelte Query.

Als u verbonden bent met een gepubliceerde databron, wordt de querytekst weergegeven in XML. Als u rechtstreeks verbinding hebt met de databron, wordt de query in SQL weergegeven zoals hieronder weergegeven:

![SQL-query voor het selecteren van statusdata.](/tableau/current/nl-nl/server-linux/nl-nl/Img/PerformanceQuery.png)

Als het zinvol is, kunt u de querytekst gebruiken om samen met uw databaseteam te werken aan optimalisatie op databaseniveau. Soms wordt de query afgekapt en moet u in het Tableau-logboek kijken om de volledige query te vinden. De meeste databaseservers kunnen u advies geven over hoe u een query kunt optimaliseren door indexen of andere technieken toe te voegen. Raadpleeg de documentatie van uw databaseserver voor meer informatie.

Soms combineert Tableau meerdere query's tot één query op de data om efficiënter te werken. In dit geval ziet u mogelijk een gebeurtenis Query wordt uitgevoerd voor het werkblad Null en er worden nul query's uitgevoerd voor uw benoemde werkbladen.

## Gedetailleerde tijdlijn

Dit is de gedetailleerde versie van de weergave **Tijdlijn** die alle gebeurtenissen toont en afzonderlijke items scheidt die in de weergave **Tijdlijn** waren gegroepeerd. Het is bedoeld voor gevorderde gebruikers bij het ontwerpen van werkmappen.

## Gedetailleerde weergaven

Het dashboard **Gedetailleerde weergaven** bevat de weergaven **Diepte**, **Exclusieve CPU**, **Inclusieve CPU** en **Verstreken tijd**.

### Diepte

De weergave **Diepte** is de bovenste weergave in het dashboard **Gedetailleerde weergaven** en geeft inzicht in wat er gebeurt als er een verzoek wordt gedaan. Deze weergave is het meest bruikbaar als deze is gefilterd op een enkel gebruikersverzoek. Voorbeelden van gebruikersverzoeken zijn: een weergave laden, een markering selecteren of een filter wijzigen.

![Een grafiek met de activiteiten per diepte en begintijd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/performance-depth.png)

Elke balk in de diepteweergave vertegenwoordigt één enkele activiteit. Een activiteit is een werkeenheid die wordt uitgevoerd als onderdeel van de verwerking van een gebruikersverzoek. Eén enkel gebruikersverzoek resulteert in meerdere activiteiten. De lengte van elke balk in de diepteweergave is evenredig met de verstreken tijd voor de activiteit die de balk vertegenwoordigt.

Activiteiten op hoog niveau worden bovenaan de weergave weergegeven. Activiteiten op een lager niveau zijn onderliggende activiteiten die voortkomen uit activiteiten op een hoger niveau.

Als u met de muis over elke balk beweegt, krijgt u aanvullende details over de activiteit en wordt de bijbehorende rij in de weergave **CPU** en **Verstreken tijd** gemarkeerd die in het volgende gedeelte wordt beschreven.

Om te bepalen welke onderdelen van het verzoek het meeste tijd in beslag namen, kunt u het beste langlopende activiteiten op het hoogste niveau onderzoeken.

### CPU en verstreken tijd

De weergaven **CPU** en **Verstreken tijd** verschijnen het laagst in het dashboard **Gedetailleerde weergaven**. U kunt schakelen tussen de weergaven **Exclusieve CPU**, **Inclusieve CPU** en **Verstreken tijd** door op de keuzerondjes te klikken.

![Een menu met drie opties: Exclusieve CPU, Inclusieve CPU en Verstreken tijd. Bij elke optie vindt u een beschrijving van het gebruik ervan.](/tableau/current/nl-nl/server-linux/nl-nl/Img/performance-cpu-elaspsedTime.png)

Hoewel de weergave **Diepte** kan helpen bij het snel visueel identificeren van langlopende activiteiten, worden hiermee niet noodzakelijkerwijs activiteiten gemarkeerd die meerdere keren plaatsvinden en waarbij elke activiteit evenveel tijd in beslag neemt. De weergaven **Exclusieve CPU**, **Inclusieve CPU** en **Verstreken tijd** bieden geaggregeerde statistieken voor elke activiteit. Het aantal keren dat een activiteit heeft plaatsgevonden, wordt weergegeven in de kolom **Telling** en de totale tijd die aan een enkele activiteit is besteed, wordt weergegeven in een staafdiagram.

Soms combineert Tableau meerdere query's tot één query op de data om efficiënter te werken. In dit geval ziet u mogelijk een gebeurtenis **Query wordt uitgevoerd** voor het werkblad Null en er worden nul query's uitgevoerd voor uw benoemde werkbladen.