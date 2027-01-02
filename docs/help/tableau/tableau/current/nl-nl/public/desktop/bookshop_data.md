---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89757ffb8a88a977c9045bb7bd724bdf3f9a0c1f57f0a6bcf271b7a3f2303698
title: De Boekwinkel-dataset
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/bookshop_data.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/bookshop_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d949532ee59bf0c85c9405ffaaf4ee5f7dd309cc2b15534e884615ce9f1d9533
description: Download the Bookshop sample dataset and data dictionary to learn about relationships in Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Boekwinkel-dataset

De Boekwinkel-dataset werd voor Tableau Desktop 2020.2 gemaakt om relaties aan te tonen: de nieuwe mogelijkheden voor datamodellering voor het combineren van data.

## De bestanden downloaden

U kunt de ruwe data downloaden en helemaal vanaf nul beginnen met het samenstellen van uw eigen datamodel. U kunt ook een van de vooraf samengestelde databronnen downloaden om meteen relaties te analyseren.

- Onbewerkte data (xlsx)
    - [Bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx): de ruwe data als .xlsx-bestand
    - [BookshopLibraries.xlsx](https://help.tableau.com/samples/en-us/bookshop/BookshopLibraries.xlsx): extra bibliotheektabellen die veel-op-veel-relaties introduceren (bevat alleen de extra bibliotheektabellen)
- Verpakte databronbestanden (tdsx)
    - [Bookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.tdsx): een verpakt .tdsx-bestand met de gerelateerde databron al gebouwd en enkele metadata-aanpassingen toegevoegd
    - [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx): dezelfde tabellen als Bookshop.tdsx, maar zonder enige metadata of opschoning
    - [Bookshop libraries.tdsx](https://help.tableau.com/samples/en-us/bookshop/bookshop_libraries.tdsx): een verpakt .tdsx-bestand dat de bibliotheektabellen toevoegt aan Bookshop.tdsx (inclusief alle tabellen).

_Verbinding maken met een gedownload .tdsx-bestand_

1. Open Tableau Desktop.
2. Selecteer in het deelvenster Verbinding maken aan de linkerkant de optie **Meer...** onder het kopje **Naar een bestand**.
3. Ga naar de locatie waar u het .tdsx-bestand hebt gedownload en dubbelklik erop (of selecteer het en klik vervolgens op Openen).

## Over de dataset

Boekwinkel bestaat uit 13 tabellen die op de volgende manier aan elkaar gerelateerd zijn:

![Een databaseschema voor boekdata.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Bookshop_schema.png)

**Opmerking**: een centraal concept voor deze dataset is het idee van een _boek_ versus een _editie_. Een boek is een concept met kenmerken, zoals een auteur, titel en genre. Een editie is een fysieke versie van het boek, met kenmerken, zoals formaat (hardcover, paperback), publicatiedatum en aantal pagina's.

### Datawoordenboek

Sommige velden hebben wellicht wat uitleg nodig.

- Het veld **Beoordeling** in de beoordelingstabel heeft een schaal van 1-5, waarbij 5 hoog is.
- Het veld **Formaat** is een gedetailleerde uitsplitsing van het formaat. Alles behalve "Hardcover" kan als "Paperback" worden beschouwd.
- **ISBN-nummer** staat voor International Standard Book Number en is een unieke 13-cijferige identificatiecode die aan elke editie van een boek wordt gegeven. Het ISBN-nummer wordt weergegeven in de barcode en is gekoppeld aan de prijs.
- De velden **Item-ID** en **Order-ID** zijn hiërarchisch. Een order kan meerdere artikelen bevatten.
- Het veld **Opmerking van personeel** bevat samenvattingen en recensies voor sommige boeken.

### Als u uw eigen databron bouwt

1. De tabellen **Uitgever** en **Verkoop** moeten gerelateerd zijn aan de tabel **Editie**.
2. De tabellen **Boek** en **Informatie** kunnen gerelateerd zijn of samengevoegd, maar dit moet wel in de berekening voorkomen `BookID = [BookID1]+[BookID2]`.
    - Het maken van een join binnen wordt voorgesteld.
    - De tabel **Serie** kan alleen worden gebruikt als de tabel Info deel uitmaakt van de databron.

- _Optioneel:_

1. We raden u aan de logische tabel van Boek samen met Info te hernoemen in 'Boek' of iets dergelijks.
2. De vier Verkoop-tabellen kunnen onafhankelijk worden geanalyseerd, maar als ze verenigd zijn, raden we aan om de vereniging te hernoemen in 'Verkoop' of iets dergelijks.
3. De meeste velden die worden gebruikt om relaties te vormen, zijn niet nodig voor analyse en kunnen worden verborgen zodra het datamodel is gebouwd

- Elk veld dat eindigt op ID kan worden verborgen. (Bijvoorbeeld ReviewID en ReviewerID bij beoordelingen en ItemID en OrderID bij verkopen.)
- Het ISBN-nummer moet, idealiter uit de tabel Editie, worden bewaard als identificatie van elke editie. Het veld ISBN-nummer in de verenigde tabel Verkoop kan verborgen zijn.
- Het veld Titel in de tabel Onderscheiding kan verborgen zijn.
- De werkblad- en tabelvelden van de Vereniging bevatten ook geen unieke informatie en kunnen worden verborgen.

5. **Boek**, **Auteur** en **Editie** zijn de belangrijkste tabellen voor het vereenvoudigen van het datamodel. De gemakkelijkste tabellen om weg te laten met minimale impact zijn **Afrekentransacties** en **Beoordelingen**, gevolgd door **Onderscheiding**, **Uitgever**, **Verkoop** of **Informatie** en **Serie**.

## Bookshop Libraries

Het bestand BookshopLibraries.xlsx introduceert nieuwe tabellen rond bibliotheken met als doel veel-op-veel-relaties te ondersteunen. De tabel Catalogus heeft betrekking op de tabel Editie op ISBN-nummer. De tabel Bibliotheekprofielen heeft betrekking op de tabel Catalogus als een veel-op-veel-relatie (n:n) op LibraryID.

![](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bookshop_libraries_schema.png)

### Datawoordenboek

Bibliotheekprofiel

- Het veld **Bibliotheek** is de naam van de bibliotheek.
- Het veld **Bibliotheek-ID** is een ID die ook in de tabel Catalogus wordt gebruikt.
- Het veld **Consortiumlid** is een ja/nee-veld dat aangeeft of de bibliotheek deel uitmaakt van een groter netwerk van bibliotheken dat interbibliothecair leenverkeer aanbiedt en andere services deelt.
- Het veld **Privé** is een ja/nee-veld dat aangeeft of deze bibliotheek een openbare instelling is of alleen toegankelijk is voor leden.
- **Personeelstype** en **Aantal medewerkers** beschrijven samen hoeveel bibliothecarissen, bibliotheekassistenten en bibliotheektechnici voor elke bibliotheek werken.

Catalogus

- **Leen-ID** is een unieke identificatie voor de combinatie van ISBN-nummer en bibliotheek die wordt gebruikt om het **Aantal exemplaren** te volgen dat een bibliotheek heeft. Als de Bibliotheek voor inactieve uren bijvoorbeeld twee paperback-exemplaren en één hardcover-exemplaar van een titel heeft, zijn er twee Leen-ID's.
- Het veld **Bibliotheek-ID** is een ID die ook wordt gebruikt in de tabel Bibliotheekprofiel.

Structuur van de tabel Bibliotheekprofiel

De tabel Bibliotheekprofiel is oorspronkelijk opgemaakt als een niet-gedraaide tabel met een kolom voor elk type medewerker:

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col><col><col></colgroup><tbody><tr><td>Bibliotheek</td><td>Bibliotheek-ID</td><td>Consortiumlid</td><td>Privé</td><td>Bibliothecarissen</td><td>Bibliotheektechnici</td><td>Bibliotheekassistenten</td></tr><tr><td><p>Bibliotheek voor inactieve uren</p></td><td>L-IHL</td><td>ja</td><td>Nee</td><td>53</td><td>61</td><td>16</td></tr><tr><td><p>The Bibliophile’s Shelves</p></td><td>L-BS</td><td>ja</td><td>ja</td><td>4</td><td>3</td><td>0</td></tr><tr><td><p>Armchair Athanaeum</p></td><td>L-AA</td><td>Nee</td><td>ja</td><td>6</td><td>0</td><td>0</td></tr><tr><td>Old Friend Library</td><td>L-OFL</td><td>ja</td><td>Nee</td><td>3</td><td>5</td><td>17</td></tr><tr><td>Bide Awhile</td><td>L-BA</td><td>ja</td><td>Nee</td><td>9</td><td>20</td><td>6</td></tr><tr><td>IndieUnBound</td><td>L-IUB</td><td>ja</td><td>Nee</td><td>7</td><td>2</td><td>47</td></tr><tr><td><p>Pagina Station Book Exchange</p></td><td>L-PS</td><td>Nee</td><td>ja</td><td>3</td><td>1</td><td>4</td></tr></tbody></table>

De tabel draaide over de kolommen Bibliothecarissen, Bibliotheektechnici en Bibliotheekassistenten. Het uiteindelijke formaat heeft een kolom voor Personeelstype en een kolom voor Aantal medewerkers. Dit betekent echter dat er voor elke bibliotheek meer dan één rij is. De Bibliotheek-ID-waarden zijn daarom niet uniek en de gedraaide versie van de tabel moet veel-op-veel gerelateerd zijn aan de tabel Catalogus.

Hoewel dit het voordeel heeft dat er een veel-op-een-relatie tussen Catalogus en Profiel mogelijk is, is het niet ideaal voor [Data structureren voor analyse](https://help.tableau.com/current/pro/desktop/nl-nl/data_structure_for_analysis.htm).

## Verkennen

Deze dataset, hoewel fictief, ondersteunt verschillende analytische scenario's en veel onderzoek. Enkele suggesties zijn onder meer:

- Welke boeken zijn het populairst? Het minst populair? Is dat gebaseerd op verkopen, recensies, afrekentransacties of een andere statistiek?
- Wie was de jongste debuutauteur? Wie was de oudste?
- Lijken sommige uitgeverijen zich op de een of andere manier te specialiseren?
- Wat was de langste tijd tussen edities van hetzelfde boek?
- Zijn er seizoenstrends voor de verkoop? Hoe zit het met afrekentransacties? Zijn er titels of genres met seizoensschommelingen?
- Zijn er correlaties tussen afrekentransacties, afdrukformaten, beoordelingen van boekrecensies en verkoopvolume?
- Hebben de auteurs die de meeste tijd aan het schrijven hebben besteed de meest succesvolle boeken? Hebben ze het hoogste aantal pagina's?
- Wanneer worden de meeste boeken gepubliceerd? Zijn er afwijkingen?
- Zijn er trends op het gebied van genre, formaat en prijs?
- Hoe zijn de beoordelingen verdeeld? Verschillen die verdelingen per boek? Op genre? Lijken ze in lijn te zijn met onderscheidingen?
- Hoe zou u de verkoopprijs berekenen, aangezien er soms (maar niet altijd) korting wordt gegeven op het moment van de verkoop?
- Benadert de verkoop het Pareto-principe?
- Zijn er patronen in de kortingen?
- Lijken bepaalde tabellen in het bijzonder vervuilde data te bevatten?

Boekwinkel-dataset Paaseieren

- _Etaoin Shrdlu_ is een verwijzing naar linotype hot-type machines. _Palimpsest_ is een referentie voor het maken van manuscripten.
- Auteursnamen zijn afgeleid van een lijst van beroemde Amerikaanse auteurs, waarbij hun voor- en achternaam door elkaar zijn geschud.
- De publicatiedatums zijn tegenwoordig meestal op dinsdag. Dit kwam tot uiting in de data, die ervan uitgaan dat deze industriestandaard ook in het jaar 2178 geldt.
- Eén boek heeft geen recensies, afrekentransacties of verkopen.
- De data van Afrekentransacties zijn gebaseerd op werkelijke bibliotheekdata, waarbij Boek-ID’s zijn toegewezen aan titels, zodat de afrekentrends realistisch zijn.
- De data van Beoordelingen zijn gebaseerd op daadwerkelijke boekbeoordelingsdata, waarbij Boek-ID's zijn toegewezen aan titels, zodat de verdeling van de beoordelingen voor een bepaald boek reëel is.
- Het aandeel van de verkopen voor één boek versus meerdere boeken is gebaseerd op data uit de praktijk van een onafhankelijke boekwinkel.
- De data van Verkopen worden volledig gegenereerd, maar zijn gebaseerd op daadwerkelijke seizoens- en weekdagtrends voor een vakantieoord met een op toerisme gebaseerde economie (proportioneel per maand en dag van de week, en voor de voorjaarsvakantie en de wintervakanties). 
    - De verkoop stijgt tijdens lange weekenden en de voorjaarsvakantie.
    - De verkoop is veel hoger in het weekend en het laagst op dinsdag en donderdag.
    - Het hoogseizoen is de zomer tussen 4 juli en Labor Day (eerste maandag in september).
    - De verkoop stijgt onmiddellijk na Thanksgiving en in de weken voorafgaand aan Kerstmis.
- De ISBN-nummers in de dataset zijn fictief, maar opgebouwd volgens de ISBN-13-principes:
    - EAN—989 (niet daadwerkelijk in gebruik)
    - Groepsnummer—28
    - Registratie-element uitgever—variërende lengte (2-4 cijfers)
    - Titelelement, variërende lengte (3-5 cijfers, afhankelijk van de lengte van het registratie-element)
    - Controlecijfer, gemaakt met de modulaire rekenkundige berekening van het ISBN-13-controlecijfer
- Een van de ontwikkelaars die aan deze functie werkte, stelde een boek voor zonder edities, en de titel _The Deep Grey_, dus de Boek-ID eindigt met de laatste drie cijfers van zijn zakelijke telefoonnummer.
- Er staat een (opzettelijke) fout in de tabel Editie waarin twee edities van Boek-ID PA169 zijn gelabeld als Palimpsest Printing, maar het ISBN-nummer geeft aan dat ze daadwerkelijk zijn gedrukt door Etaoin Shrdlu Press.

De persoon die deze dataset heeft gemaakt, beleefde veel plezier aan het maken ervan en heeft duidelijk een grote liefde voor boeken. Ze hoopt dat u plezier zult beleven aan de dataset en dat u hierdoor de kracht, elegantie en schoonheid van relaties in Tableau zult leren waarderen.