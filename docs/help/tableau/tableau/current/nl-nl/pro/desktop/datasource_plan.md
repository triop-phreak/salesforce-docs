---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 474d2b23b01511330838f09a2a551295d87403813790e89af0d9c6f69f36c33f
title: De databron plannen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/datasource_plan.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/datasource_plan.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f01569c5e385a2b1b5f568886e2a568f7377752c23b61e58480d8077729adac
description: Plan a data source and choose how to combine data using relationships, joins, blends, or unions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De databron plannen

Uw data staan centraal in Tableau. Hoe succesvol u bent in het verkennen van data, het beantwoorden van vragen en het bouwen van visualisaties voor eigen gebruik of voor anderen, hangt allemaal af van de onderliggende data.

Als het uw doel is om snelle verkenningen of ad-hocanalyses uit te voeren, volstaat het misschien om even snel verbinding te maken met de data en een paar visualisaties te bouwen door zaken te slepen en neer te zetten, om zo de informatie die u nodig hebt te verkrijgen. Maar als het uw doel is om een analyse of databron voor regelmatig gebruik te maken, is het beter om uw databron goed te overdenken en plannen.

## Tableau-databronnen

Een Tableau-databron is de koppeling tussen uw brondata en Tableau. Het is in wezen de som van uw data (als liveverbinding of als extract), de verbindingsgegevens, de namen van tabellen of werkbladen die data bevatten, en de semantiek bovenop de data. Die semantiek omvat zaken als hoe de data worden gecombineerd, berekeningen, hernoemde velden en de standaardindeling.

Een Tableau-_databron_ kan meerdere _dataverbindingen_ naar verschillende databases of bestanden bevatten. Verbindingsgegevens omvatten waar de data zich bevinden (zoals een bestandspad of een netwerklocatie) en details over hoe u verbinding kunt maken met de data (zoals de aanmeldingsgegevens van een database).

**Opmerking**: De termen _databron_ en _dataverbinding_ zijn in het verleden door elkaar gebruikt en in veel materialen kan het lastig zijn ze van elkaar te onderscheiden.  
  
Het is ook belangrijk om rekening te houden met het verschil tussen de Tableau-databron (de toegang van Tableau tot uw data en alle aanpassingen die daarbij betrokken kunnen zijn) en de brondata zelf (zoals een database of Excel-spreadsheet). Het plannen van een databron in de zin van het ontwerpen van een database valt niet binnen het bereik van dit onderwerp.

Tableau-databronnen kunnen ingesloten blijven in de werkmap waar ze oorspronkelijk zijn gemaakt, of ze kunnen afzonderlijk worden gepubliceerd. Gepubliceerde databronnen maken centralisatie en schaalbaarheid van georganiseerde databronnen mogelijk. Zie [Best practices voor gepubliceerde databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources_about.htm) voor meer informatie.

## Data combineren

Als u een databron met één tabel hebt, kunt u [verbinding maken met uw data](https://help.tableau.com/current/pro/desktop/nl-nl/basicconnectoverview.htm), de tabel naar het canvas slepen en beginnen met het bouwen van uw weergave. Maar als uw data over meerdere tabellen, of meerdere databases, zijn verspreid, moet u deze data combineren. Het combineren van data gebeurt op de Databronpagina.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Enkele database</td><td>Meerdere databases</td></tr><tr><td><ol><li value="1">Maak verbinding met uw data. Hierdoor ontstaat een databron.</li><li value="2">Sleep een tabel of blad met data naar het canvas.</li><li value="3">Sleep een tweede tabel of blad naar het canvas. Nu zal er of een noedel worden gevormd, wat aangeeft dat er een automatische relatie is gevormd, of het dialoogvenster Relatie bewerken zal worden geopend, waarin u wordt gevraagd Tableau te vertellen welk veld in de tabellen de relatie tussen de twee tabellen aangeeft.</li><li value="4">Ga door met het toevoegen van tabellen.</li></ol></td><td><ol><li value="1">Maak verbinding met uw data. Hierdoor ontstaat een databron.</li><li value="2">Sleep een tabel of blad met data naar het canvas.</li><li value="3">Nadat u de eerste datatabel hebt weergegeven, klikt u op de link <b>Toevoegen</b> rechts van de koptekst Verbindingen in het linkerdeelvenster.</li><li value="4">Schakel tussen dataverbindingen in het linkerdeelvenster en sleep vervolgens de gewenste tabel naar het canvas. Nu zal er of een noedel worden gevormd, wat aangeeft dat er een automatische relatie is gevormd, of het dialoogvenster Relatie bewerken zal worden geopend, waarin u wordt gevraagd Tableau te vertellen welk veld in de tabellen de relatie tussen de twee tabellen aangeeft.</li><li value="5">Blijf tabellen toevoegen en schakel indien nodig tussen dataverbindingen.</li></ol></td></tr></tbody></table>

**Opmerking**: Om tabellen in verschillende databases te relateren, moeten ze worden toegevoegd als **dataverbindingen** binnen dezelfde databron, geen nieuwe **databron**. Dataverbindingen worden toegevoegd via de link Toevoegen in het linkerdeelvenster. Nieuwe databronnen kunnen worden gemaakt via het menu Data of via het vervolgkeuzemenu van het pictogram naast de naam van de databron, zoals u in deze afbeelding kunt zien:  
  
![Een vervolgkeuzemenu met de optie om een nieuwe databron toe te voegen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/datasource_plan_connection_vs_source.png)

### Methoden voor het combineren van data

Relaties zijn de standaardmanier om data in Tableau te combineren. Relaties zijn een dynamische, flexibele manier om data uit meerdere tabellen te combineren voor analyse. Indien nodig kunnen tabellen ook worden samengevoegd met behulp van een join of vereniging. Databronnen kunnen ook worden gecombineerd. Laten we eens kijken naar de opties voor de manier waarop data in Tableau kunnen worden gecombineerd, en naar enkele situaties waarin elke methode nuttig is.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Relaties</td><td>Bepalen de mogelijkheden voor joins tussen twee tabellen op basis van gerelateerde velden. Voegen data niet samen om een nieuwe, vaste tabel te creëren. Tijdens de analyse worden de relevante tabellen automatisch doorzocht met behulp van de contextueel geschikte joins om een aangepaste datatabel voor die analyse te genereren.<p>Handhaven het juiste detailniveau, verliezen geen data, behouden de juiste aggregaties en hanteren null-waarden.</p><p>Kan worden gebruikt in meerdere gepubliceerde databronnen.</p></td></tr><tr><td>Joins</td><td>Voegen twee datatabellen samen op basis van een join-component en een join-type om een nieuwe, vaste datatabel te vormen. Worden vaak gebruikt om nieuwe datakolommen toe te voegen binnen dezelfde basisrijstructuur.<p>Sommige join-typen kunnen dataverlies veroorzaken als velden niet in alle tabellen aanwezig zijn. Kunnen dataduplicatie veroorzaken als tabellen zich op verschillende detailniveaus bevinden.</p></td></tr><tr><td>Verenigingen</td><td>Voegen twee of meer datatabellen samen om een nieuwe, vaste datatabel te vormen. Worden gebruikt om (nieuwe rijen met) data toe te voegen binnen dezelfde basiskolomstructuur.</td></tr><tr><td>Combinaties</td><td>Data blijven gescheiden. Tableau doorzoekt de databronnen onafhankelijk van elkaar en visualiseert de resultaten samen in de weergave, op basis van de koppelingsvelden die voor dat blad zijn vastgelegd. Bootsen het gedrag van een left join na en kunnen data uit secundaire databronnen filteren.</td></tr></tbody></table>

**Opmerking**: Het is ook mogelijk om data te combineren met [Aangepaste SQL](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm). Meestal is het het beste om data rechtstreeks op het canvas samen te voegen of om datacombinatie te gebruiken. Dat geeft Tableau de grootste flexibiliteit voor optimalisatie. In bepaalde scenario's kunnen er echter redenen zijn om Aangepaste SQL te gebruiken. Houd er rekening mee dat dit gevolgen voor de prestaties kan hebben, omdat Tableau gedwongen wordt de Aangepaste SQL-instructie uit te voeren zoals die geschreven is.

### Relaties

Relateren is een methode voor het werken met data van meerdere tabellen op basis van gedeelde velden (kolommen) tussen die tabellen. Met behulp van een relatie weet Tableau hoe rijen tussen tabellen kunnen worden verbonden. Tableau bewaart die informatie, maar brengt de rijen niet onmiddellijk bij elkaar, zoals wel gebeurt bij joins die in code zijn vastgelegd. In plaats daarvan worden bij het maken van een visualisatie de bij de analyse betrokken velden via de relatie getraceerd en worden de juiste joins gemaakt om de correcte data te retourneren.

Omdat de data buiten de context van een visualisatie nooit in één tabel worden geforceerd, zijn relaties nuttig wanneer de data zich op verschillende detailniveaus of granulariteitsniveaus bevinden. Bijvoorbeeld wanneer u in een tabel met data over de dagelijkse neerslag moet werken, en in een andere tabel met de temperaturen per uur.

Zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) voor meer informatie over het combineren van tabellen met behulp van relaties:

Voor meer informatie over het combineren van tabellen met behulp van relaties, zie [Uw data relateren](https://help.tableau.com/current/pro/desktop/nl-nl/relate_tables.htm) en deze Tableau-blogposts:

- [Relaties, deel 1: Introductie van nieuwe datamodellering in Tableau (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relaties, deel 2: Tips en trucs (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relaties, deel 3: Vragen stellen over meerdere gerelateerde tabellen (in het Engels)](https://www.tableau.com/nl-nl/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Opmerking**: In Tableau versie 2024.2 en hoger ondersteunt het Tableau-datamodel analyse op basis van meerdere feitentabellen en gedeelde dimensies via relaties op basis van meerdere feitentabellen. Zie [Over datamodellen met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_multiple_base_tables.htm), [Wanneer een model met relaties op basis van meerdere feitentabellen gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_when_to_use.htm) en [Een datamodel maken met relaties op basis van meerdere feitentabellen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_mfr_build.htm) voor meer informatie.

### Een join maken

Joins maken is een methode voor het combineren van tabellen die gerelateerd zijn door gemeenschappelijke velden. Het resultaat van het combineren van data met behulp van een join is een tabel die horizontaal wordt uitgebreid door kolommen met data toe te voegen.

![Lichtpaarse en donkerpaarse balken geven het combineren van data met behulp van een join aan.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/visual_join.png)

Zie [Joins maken van uw data](https://help.tableau.com/current/pro/desktop/nl-nl/joining_tables.htm) voor meer informatie over joins maken van data in Tableau.

### Datacombinatie

Wanneer u datacombinatie gebruikt, combineert u data in een zogenaamde primaire databron met gemeenschappelijke velden uit een of meer secundaire databronnen.

Data combineren is nuttig in de volgende situaties:

- U moet de configuratie van de databron per werkblad wijzigen.
- U wilt databases combineren die geen relaties of joins toestaan, zoals kubusdatabronnen.

Het resultaat van het combineren van data met behulp van een datacombinatie is een virtuele tabel die horizontaal wordt uitgebreid door kolommen met data toe te voegen. De data uit elke databron worden geaggregeerd tot een gemeenschappelijk niveau voordat ze samen in de visualisatie worden weergegeven.

![De paarse en blauwe balken geven het combineren van data met behulp van een datacombinatie aan.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/visual_blend.png)

Zie [Uw data combineren](https://help.tableau.com/current/pro/desktop/nl-nl/multiple_connections.htm) voor meer informatie over hoe datacombinatie werkt en hoe u het kunt gebruiken in Tableau.

### Vereniging

Verenigen is een methode voor het toevoegen van waarden (rijen) aan tabellen. U kunt verenigde tabellen maken als ze dezelfde kolommen hebben. Het resultaat van het combineren van data met behulp van een vereniging is een virtuele tabel die dezelfde kolommen heeft maar verticaal wordt uitgebreid door rijen met data toe te voegen.

![Lichtpaarse en donkerpaarse balken geven het combineren van data met behulp van een vereniging aan.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/visual_union.png)

U kunt tabellen op twee manieren verenigen: handmatig of door te zoeken met jokertekens. Zie [Uw data verenigen](https://help.tableau.com/current/pro/desktop/nl-nl/union.htm) voor meer informatie over het verenigen van data met behulp van een van deze methoden in Tableau.

## Overwegingen voor een Tableau-databron

Zorg er allereerst voor dat u duidelijk weet wat het doel van de databron is. Een allesomvattende databron voor een grote verscheidenheid aan gebruikers met allerlei vragen wordt op een andere manier gemaakt dan een nichedatabron die geoptimaliseerd is voor prestaties. Het is belangrijk om vanaf het begin uw doel te kennen.

Met dat doel voor ogen zijn er verschillende zaken die u moet overwegen en plannen voordat u een databron in Tableau bouwt:

- Locatie en toegang
- Vorm en netheid
- Het datamodel en het combineren van data
- Semantiek en maatwerk
- Schaalbaarheid, beveiliging en vindbaarheid
- Prestaties en nieuwheid

#### Locatie en toegang

De locatie van uw data kan heel eenvoudig zijn zoals één Excel-bestand of een Google Spreadsheet, maar ook complex zoals meerdere databases die verschillende technologieën gebruiken. Toegang kan ook betrekking hebben op specifieke stuurprogramma's of connectors voor een database of op inloggegevens voor een databaseserver.

**Vragen om rekening mee te houden:**

- Hebben de juiste Tableau-gebruikers toegang en machtigingen voor zowel de data als Tableau?
- Welk gebruikersaccount moet worden gebruikt om in te loggen op de database?
- Zal gebruikersfiltering of [beveiliging op rijniveau](https://help.tableau.com/current/server/nl-nl/rls_bestpractices.htm) nodig zijn?
- Bevinden de brondata zich on-premises of in de cloud?
    - Dit kan [gevolgen hebben als de data worden gepubliceerd naar Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_publish.htm#tableau-online-data-connection-support).
- Zijn er [Door Tableau geleverde connectors gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm)?
- Zijn er beperkingen voor die database (ondersteunt de database alle functionaliteit die u wilt gebruiken)?

#### Vorm en netheid

Uw organisatie beschikt mogelijk al over goed gestructureerde data waarmee u verbinding kunt maken, of over ETL-processen die u kunt gebruiken. Als alternatief kunt u Tableau Prep Builder gebruiken om opschoon- en vormgevingsbewerkingen uit te voeren, zodat uw data worden omgezet naar een bruikbare indeling.

**Vragen om rekening mee te houden:**

- Zijn de data goed gestructureerd voor gebruik met Tableau?
- Moeten [Tableau Prep Builder](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm) en Tableau Prep Conductor worden gebruikt voor het reinigen en [automatiseren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) van flows voor datavoorbereiding?
- Welke berekeningen of manipulaties kunnen het beste native in Tableau worden uitgevoerd?
- Zijn delen van deze data overbodig? Ontbreken er data?

#### Het datamodel en het combineren van data

Tableau moet weten hoe de data die worden overgebracht door [Het Tableau-datamodel](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_datamodel.htm) moeten worden opgevraagd. Als de data uit meerdere tabellen komen, moeten de data worden gecombineerd. Methoden voor het combineren van data zijn onder meer relaties, joins, verenigingen en combinaties.

**Vragen om rekening mee te houden:**

- Zijn de data verspreid over meerdere systemen?
- Wat is voor elke datatabel de beste manier om die te combineren?

#### Metadata en mogelijkheid tot aanpassing

Data worden vaak opgeslagen op een manier die voor een persoon niet gemakkelijk te gebruiken is. Standaardveldnamen kunnen bijvoorbeeld onpraktisch zijn, definities van afkortingen of codes kunnen ontbreken, en mogelijk zijn algemene berekeningen niet aanwezig in de onderliggende data. Het creëren van een semantische laag met deze stukjes informatie kan ervoor zorgen dat de data veel gemakkelijker te begrijpen en te gebruiken zijn.

**Vragen om rekening mee te houden:**

- Welke berekeningen moeten worden toegevoegd?
- Zijn de tabel- en veldnamen begrijpelijk?
- Zijn de standaardinstellingen voor de velden nuttig of moeten deze worden aangepast?
- Moeten er aanpassingen worden gedaan ter ondersteuning van [Tableau Catalog](https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm#add-or-edit-descriptions)?  
    _Opmerking: Data uitleggen biedt momenteel geen ondersteuning voor databronnen met meerdere tabellen._

#### Schaalbaarheid, beveiliging en vindbaarheid

Een databron kan in de werkmap blijven staan waarin deze is gemaakt ([een ingesloten databron](https://help.tableau.com/current/server/nl-nl/permissions.htm#data-access-for-published-tableau-data-sources)), of worden gepubliceerd naar Tableau Server of Tableau Cloud als een eigen inhoudsasset. Deze centralisatie van gepubliceerde databronnen heeft het extra voordeel van beveiliging en schaalbaarheid, waardoor meerdere gebruikers toegang hebben tot een consistente databron. Gepubliceerde databronnen kunnen ook profiteren van [Tableau Catalog](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) en aanbevelingen en bieden een enkele bron van waarheid voor een organisatie.

**Vragen om rekening mee te houden:**

- Moet de databron ingesloten blijven in de werkmap?

_(Bij de volgende vragen wordt ervan uitgegaan dat de databron wordt gepubliceerd)_

- Waar zal de databron gepubliceerd worden?
- Wie is de eigenaar van de databron?
- Welke [verificatie](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm) en [machtigingen](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_permissions_add.htm) moet de databron hebben?
- Zal de databron [gecertificeerd](https://help.tableau.com/current/server/nl-nl/datasource_certified.htm) zijn?

#### Prestaties en nieuwheid

Bovendien kunnen Tableau-databronnen liveverbindingen zijn met de brondata of kunnen de data worden gekopieerd als een vernieuwbaar extract. Extracten kunnen de analyseprestaties verbeteren of voorkomen dat databasesystemen uitgeput raken.

**Vragen om rekening mee te houden:**

- Moet de dataverbinding live zijn of een [extract](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm)?
- Indien sprake is van een extract, is er een vernieuwingsschema? ([Tableau Server](https://help.tableau.com/current/server/nl-nl/data_fresh_section.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm))
- Indien gepubliceerd naar Tableau Cloud, zal er gebruik gemaakt moeten worden van [Tableau Bridge](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm)?

### Databronnen van hoge kwaliteit bouwen

Er komt veel kijken bij een goed ontworpen en performante databron. U hoeft de eerste poging echter niet te publiceren. Net als het maken van een goede visualisatie kan het bouwen van een databron een continu proces zijn. Probeer eerst de data te combineren die u denkt nodig te hebben en kijk dan of u de gewenste visualisatie kunt opbouwen. U kunt altijd teruggaan en een nieuwe berekening opstellen of een andere tabel met data invoeren. Voer wat gebruikerstests uit en vraag of een collega de veldnamen kan achterhalen.

Het is natuurlijk het beste om alleen databronnen te publiceren waar u vertrouwen in hebt, en alleen bronnen te certificeren die de kwaliteitsborging hebben doorstaan. Tegen de tijd dat uw databron zichtbaar is voor gebruikers, moeten zij erop kunnen vertrouwen.

## Andere artikelen in deze sectie