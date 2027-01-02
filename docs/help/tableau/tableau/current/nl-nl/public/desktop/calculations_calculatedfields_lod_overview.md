---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 962fb3e156d119a7f5a68c631f00c4c58c5a3f99334325d098bddaf76e51bcbb
title: "Overzicht: LOD-expressies"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_lod_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25d3e77fc0872bd3dcdadee3782e7fb7ba3d22f71a8a54bbd7b8eff79e0f7998
description: Understand how Level of Detail expressions are computed at row and view levels in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hoe LOD-expressies werken in Tableau

In dit artikel wordt uitgelegd hoe LOD-expressies worden berekend en hoe ze functioneren in Tableau.Zie de whitepaper [Inzicht krijgen in LOD-expressies](https://www.tableau.com/nl-nl/learn/whitepapers/understanding-lod-expressions) op de Tableau-website (in het Engels) voor meer informatie over LOD-expressies en hoe ze werken.

## Expressies op rijniveau en expressies op weergaveniveau

In Tableau worden expressies die verwijzen naar **niet-geaggregeerde** databronkolommen berekend voor elke rij in de onderliggende tabel.In dit geval is _rijniveau_ de dimensionaliteit van de expressie.Hier ziet u een voorbeeld van een expressie op rijniveau:

`[Sales] / [Profit]`

Deze berekening wordt in elke rij van de database geëvalueerd.Voor elke rij wordt de verkoopwaarde in die rij gedeeld door de winstwaarde in die rij, waardoor een nieuwe kolom ontstaat met het resultaat van de vermenigvuldiging (een winstratio).

Als u een berekening maakt met deze definitie, deze opslaat met de naam \[Winstverhouding\] en deze vervolgens uit het deelvenster Data naar een container sleept, aggregeert Tableau doorgaans het berekende veld voor de weergave:

`SUM([ProfitRatio])`

Daarentegen worden expressies die verwijzen naar **geaggregeerde** databronkolommen berekend op de dimensionaliteit die wordt gedefinieerd door de dimensies in de weergave.In dit geval is weergaveniveau de dimensionaliteit van de expressie.Hier ziet u een voorbeeld van een expressie op weergaveniveau:

`SUM(Sales) / SUM(Profit)`

Als u deze berekening naar een container sleept (of rechtstreeks op een container typt als een ad-hocberekening), plaatst Tableau deze in een AGG-functie:

AGG(SUM(Verkoop) / SUM(Winst))

Dit is een zogenaamde geaggregeerde berekening.Zie [Aggregaatfuncties in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_aggregate_create.htm) voor meer informatie.

Dimensie- en setvelden die op een van de locaties zijn geplaatst die in de volgende afbeelding zijn gemarkeerd, leveren een bijdrage aan het weergaveniveau van details:

![Secties met containers en visualisatie die betrekking hebben op LOD-expressies, worden gehighlight in een leeg Tableau-dashboard.Gemarkeerde gebieden zijn pagina's, kolommen, rijen, werkbladoppervlak en de volgende markeringen op de kaart Markeringen: kleur, grootte, label, detail en pad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_shelves.png)

Voordat LOD-expressies in Tableau werden ondersteund, was het niet mogelijk berekeningen te maken op een ander detailniveau dan het weergaveniveau.Als u bijvoorbeeld de volgende expressie probeert op te slaan, wordt het volgende foutbericht weergegeven: 'Kan geaggregeerde en niet-geaggregeerde argumenten niet combineren met deze functie':

`[Sales] – AVG([Sales])`

De bedoeling van de gebruiker was in dit geval om de verkoop voor elke individuele winkel te vergelijken met de gemiddelde verkoop van alle winkels.Dit kan nu worden bereikt met een LOD-expressie:

`[Sales] - {AVG([Sales])}`

Dit wordt een tabelgerichte LOD-expressie genoemd.Zie [Tabelgericht](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod.htm#Table)

## Beperkingen van LOD-expressies

De volgende beperkingen zijn van toepassing op LOD-expressies.Zie ook [Databronbeperkingen voor LOD-expressies](#Data).

- LOD-expressies die verwijzen naar meetwaarden met zwevende komma functioneren soms niet naar verwachting wanneer ze worden gebruikt in een weergave waarin de waarden in de expressie moeten worden vergeleken.Zie [Datatypen in berekeningen begrijpen](https://help.tableau.com/current/public/desktop/nl-nl/functions_operators.htm#Data) voor meer informatie.
- LOD-expressies worden niet weergegeven op de Databronpagina.Zie [Databronpagina](https://help.tableau.com/current/public/desktop/nl-nl/environment_datasource_page.htm#e).
- LOD-expressies die een USERNAME ( )-functie bevatten, worden weergegeven in gepubliceerde databronnen, maar de functie wordt verwijderd wanneer u een werkmap maakt met die databron.
- Gebruik altijd de parameternaam en niet de parameterwaarde wanneer u in een dimensionaliteitsdeclaratie naar een parameter verwijst.
- Bij het combineren van data moet het koppelingsveld uit de primaire databron in de weergave staan voordat u een LOD-expressie uit de secundaire databron kunt gebruiken.Zie [Problemen met Datacombinatie oplossen](https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_troubleshooting.htm).

Bovendien gelden voor sommige databronnen limieten qua complexiteit.Tableau schakelt berekeningen voor deze databases niet uit, maar er kunnen queryfouten optreden als berekeningen te complex worden.

## LOD-expressies kunnen dimensies of meetwaarden zijn

Wanneer u een LOD-expressie opslaat, voegt Tableau deze toe aan het gebied Dimensies of Meetwaarden in het deelvenster Data.

FIXED-LOD-expressies kunnen resulteren in meetwaarden of dimensies, afhankelijk van het onderliggende veld in de geaggregeerde expressie.Dus MIN(\[Datum\])} wordt een dimensie omdat \[Datum\] een dimensie is, en {vaste Winkel: SUM(\[Verkoop\])} wordt een meetwaarde omdat \[Verkoop\] een meetwaarde is.Wanneer een FIXED-LOD-expressie wordt opgeslagen als een meetwaarde, kunt u deze verplaatsen naar dimensies.

INCLUDE- en EXCLUDE-LOD-expressies zijn altijd meetwaarden.

## Filters en LOD-expressies

Er zijn verschillende soorten filters in Tableau en deze worden in de volgende volgorde van boven naar beneden uitgevoerd.

![Een lijst met filtertypen bevat extractie-, databron-, context-, dimensie-, meetwaarde- en tabelberekeningsfilters.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_filters.png)

De tekst aan de rechterkant laat zien waar LOD-expressies in deze volgorde worden geëvalueerd.

Extractfilters (oranje) zijn alleen relevant als u een Tableau-extract maakt op basis van een databron.Tabelberekeningsfilters (donkerblauw) worden toegepast nadat berekeningen zijn uitgevoerd en verbergen daarom markeringen zonder de onderliggende data die in de berekeningen zijn gebruikt weg te filteren.

Als u bekend bent met SQL, kunt u meetwaardenfilters beschouwen als equivalent aan de HAVING-clausule in een query, en dimensiefilters als equivalent aan de WHERE-clausule.

FIXED berekeningen worden toegepast vóór dimensiefilters, dus tenzij u de velden op uw container Filter bevordert naar [Contextfilters gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/filtering_context.htm), worden deze genegeerd.Bedenk bijvoorbeeld of u de volgende berekening op één container in een weergave hebt, samen met \[Staat\] op een andere container:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Deze berekening geeft u de verhouding tussen de verkoop van een staat en de totale verkoop.

Als u dan \[Staat\] op de container Filters plaatst om enkele staten te verbergen, heeft het filter alleen invloed op de teller in de berekening.Omdat de noemer een FIXED-LOD-expressie is, wordt de verkoop voor de resterende staten in de weergave nog steeds verdeeld over de totale verkoop voor alle staten, inclusief de staten die uit de weergave zijn gefilterd.

INCLUDE- en EXCLUDE-LOD-expressies worden in aanmerking genomen na dimensiefilters.Dus als u wilt dat filters worden toegepast op uw FIXED-LOD-expressie, maar geen contextfilters wilt gebruiken, kunt u ze bijvoorbeeld herschrijven als INCLUDE- of EXCLUDE-expressies.

## Aggregatie en LOD-expressies

Het detailniveau van de weergave bepaalt het aantal markeringen in de weergave.Wanneer u een LOD-expressie aan de weergave toevoegt, moet Tableau twee detailniveaus afstemmen: dat in de weergave en dat in de expressie.

Het gedrag van een LOD-expressie in de weergave varieert afhankelijk van het feit of het detailniveau in de expressie grover, fijner of hetzelfde is als het detailniveau in de weergave.Wat bedoelen we in dit geval met ‘grover’ of ‘fijner’?

### LOD-expressie is grover dan detailniveau van de weergave

Een expressie heeft een grover detailniveau dan de weergave wanneer deze verwijst naar een subset van de dimensies in de weergave.Voor een weergave met de dimensies \[Categorie\] en \[Segment\] kunt u een LOD-expressie maken die slechts een van deze dimensies gebruikt:

`{FIXED [Segment] : SUM([Sales])}`

In dit geval heeft de expressie een grover detailniveau dan de weergave.De expressie baseert de waarden op één dimensie (\[Segment\]), terwijl de weergave is gebaseerd op twee dimensies (\[Segment\] en \[Categorie\]).

Het resultaat is dat gebruik van de LOD-expressie in de weergave ervoor zorgt dat bepaalde waarden worden gerepliceerd, dat wil zeggen dat ze meerdere keren voorkomen.

![Een tabel waarin de verkopen per klantsegment en productcategorie worden weergegeven, met pijlen die de relatie aangeven tussen LOD-expressieretouren, dimensies in het viz-blad en de replicatie ervan als resultaten per segmentverkoop.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_replication.png)

Gerepliceerde waarden zijn handig voor het vergelijken van specifieke waarden met gemiddelde waarden binnen een categorie.Met de volgende berekening wordt bijvoorbeeld de gemiddelde verkoop voor een klant afgetrokken van de gemiddelde totale verkoop:

`[Sales] - {FIXED [Customer Name] : AVG([Sales])}`

Wanneer waarden worden gerepliceerd, betekent het wijzigen van de aggregatie voor het relevante veld in de weergave (bijvoorbeeld van AVG in SUM) niet dat het resultaat van de aggregatie verandert.

### LOD-expressie is fijner dan het detailniveau van de weergave

Een expressie heeft een fijner detailniveau dan de weergave wanneer deze verwijst naar een superset van de dimensies in de weergave.Wanneer u een dergelijke expressie in de weergave gebruikt, aggregeert Tableau de resultaten tot op weergaveniveau.De volgende LOD-expressie verwijst bijvoorbeeld naar twee dimensies:

`{FIXED [Segment], [Category] : SUM([Sales])}`

Wanneer deze expressie wordt gebruikt in een weergave die alleen \[Segment\] als detailniveau heeft, _moeten de waarden worden geaggregeerd_.Als u die expressie naar een container sleept, ziet u het volgende:

`AVG([{FIXED [Segment]], [Category]] : SUM([Sales]])}])`

Een aggregatie (in dit geval een gemiddelde) wordt automatisch toegewezen door Tableau.U kunt de aggregatie indien nodig wijzigen.

### Een LOD-expressie toevoegen aan de weergave

Of een LOD-expressie wordt geaggregeerd of gerepliceerd in de weergave, wordt bepaald door het expressietype (FIXED, INCLUDE of EXCLUDE) en door het feit of de granulariteit van de expressie grover of fijner is dan die van de weergave.

- INCLUDE-LOD-expressies hebben hetzelfde detailniveau als de weergave of een fijner detailniveau.Daarom worden waarden nooit gerepliceerd.
- FIXED-LOD-expressies kunnen een fijner of een grover detailniveau hebben dan de weergave, of hetzelfde detailniveau.Of het nodig is om de resultaten van een FIXED-detailniveau te aggregeren hangt af van welke dimensies er in de weergave voorkomen.
- EXCLUDE-LOD-expressies zorgen er altijd voor dat gerepliceerde waarden in de weergave verschijnen.Wanneer berekeningen met EXCLUDE-LOD-expressies op een container worden geplaatst, gebruikt Tableau standaard de ATTR-aggregatie (in tegenstelling tot SUM of AVG) om aan te geven dat de expressie niet daadwerkelijk wordt geaggregeerd en dat het wijzigen van de aggregatie geen effect heeft op de weergave.

LOD-expressies worden altijd automatisch verpakt in een aggregatie wanneer ze aan een container in de weergave worden toegevoegd, tenzij ze als dimensies worden gebruikt.Dus als u dubbelklikt op een container en

`{FIXED[Segment], [Category] : SUM([Sales])}`

typt en vervolgens op Enter drukt om de expressie vast te leggen, ziet u nu dit in de container:

`SUM({FIXED[Segment], [Category] : SUM([Sales])})`

Maar als u dubbelklikt op de container om de expressie te bewerken, ziet u de oorspronkelijke expressie in de bewerkingsmodus.

Als u een LOD-expressie in een aggregatie opneemt wanneer u deze maakt, gebruikt Tableau de aggregatie die u hebt opgegeven in plaats van een aggregatie toe te wijzen wanneer een berekening met die expressie op een container wordt geplaatst.Als er geen aggregatie nodig is (omdat het detailniveau van de expressie grover is dan dat van de weergave), wordt de door u opgegeven aggregatie nog steeds weergegeven als de expressie op een container staat, maar wordt deze genegeerd.

## Databronbeperkingen voor LOD-expressies

Voor sommige databronnen geldt dat alleen recentere versies ondersteuning bieden voor LOD-expressies.Sommige databronnen bieden helemaal geen ondersteuning voor LOD-expressies.

Bovendien gelden voor sommige databronnen limieten qua complexiteit.Tableau schakelt berekeningen voor deze databases niet uit, maar er kunnen queryfouten optreden als berekeningen te complex worden.

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Databron</b></td><td class="BodyD-Column1-Body1"><b>Ondersteuning</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Vectorwise</td><td class="BodyD-Column1-Body2">Niet ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Ondersteund in Hive 0.13 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Amazon Redshift</td><td class="BodyD-Column1-Body2">Ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster Database</td><td class="BodyD-Column1-Body1">Ondersteund in versie 4.5 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Ondersteund in Hive 0.13 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Ondersteund in Impala 1.2.2 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Kubussen (multidimensionale databronnen)</td><td class="BodyD-Column1-Body2">Niet ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">Niet ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">EXASOL</td><td class="BodyD-Column1-Body2">Ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">Ondersteund in versie 2.0 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Generieke ODBC</td><td class="BodyD-Column1-Body2">Beperkt.Afhankelijk van de specifieke databron.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google BigQuery</td><td class="BodyD-Column1-Body1">Ondersteund voor standaard SQL, niet ondersteund voor verouderde SQL.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Ondersteund in Hive 0.13 en hoger.</p><p>In HIVE versie 1.1 zijn LOD-expressies die externe joins produceren niet betrouwbaar.</p><p>Er worden externe joins gemaakt wanneer er geen expliciet veld is om een join mee te maken.Tableau maakt bijvoorbeeld een externe join voor een LOD-expressie <code>{fixed [Product Type] : sum(sales)}</code> wanneer de weergave slechts één dimensie bevat [<span class="uicontrol">Verzendmodus</span>].Een externe join produceert rijen die elke rij uit de eerste tabel combineren met elke rij uit de tweede tabel.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">IBM BigInsights</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">Ondersteund in versie 8.1 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">Ondersteund in versie 7.0 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">Niet ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Op Microsoft Jet gebaseerde verbindingen (verouderde connectors voor Microsoft Excel, Microsoft Access en tekst)</td><td class="BodyD-Column1-Body1">Niet ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL Server 2005 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MySQL</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">Ondersteund in versie 7.0 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">Ondersteund in versie 9i en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">Ondersteund in versie 3.1 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">Ondersteund in versie 3.1 en hoger.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">Ondersteund in versie 7 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Progress OpenEdge</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP HANA</td><td class="BodyD-Column1-Body2">Ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">SAP Sybase ASE</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">Ondersteund in versie 15.1 en hoger.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Spark SQL</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">Niet ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Tableau-data-extract</td><td class="BodyD-Column1-Body1">Ondersteund.</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Teradata</td><td class="BodyA-Column1-Body2">Ondersteund.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">Ondersteund in versie 6.1 en hoger.</td></tr></tbody></table>

## Zie ook

[LOD-expressies maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod.htm)

[Inzicht krijgen in LOD-expressies (in het Engels)](https://www.tableau.com/nl-nl/learn/whitepapers/understanding-lod-expressions)