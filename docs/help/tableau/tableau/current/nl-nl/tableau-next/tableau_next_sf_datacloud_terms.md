---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4328839cf7de42be87e5d715693890db50e2585612812ff165117352ad1fb9c
title: Salesforce- en Data Cloud-termen leren kennen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/nl-nl/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 215bfbb2eb1b66ef165ba9b57f6b54bfdf8d4d8d607cbd1d4d8a848bb41f52f6
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Salesforce- en Data Cloud-termen leren kennen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Naarmate we sterkere integraties blijven bouwen voor [Tableau Next en Tableau](https://help.tableau.com/current/online/nl-nl/tableau_next_tableau_product_overview.htm), voegen we de mogelijkheid toe om analyses uit te voeren waar u maar wilt, ongeacht waar uw data zich bevinden. Dit betekent dat de terminologie en filosofie van Tableau en Data 360 steeds meer op elkaar gaan lijken. Gebruikers die bekend zijn met het ene ecosysteem, vinden het andere ecosysteem misschien verwarrend of vreemd, maar uiteindelijk draait het allemaal om data.

Dit onderwerp is bedoeld om gebruikers op weg te helpen, ongeacht het systeem waaraan ze gewend zijn of waarmee ze moeten werken.

## Essentiële dataterminologie en -concepten

Er zijn talloze woorden om data te beschrijven. In de meest algemene zin is een **dataset** de verzameling data waarmee u werkt.

- Een **database** is het technologieplatform waarin de data daadwerkelijk zijn opgeslagen, zoals Amazon Redshift, Firebird, Google Spreadsheets of Oracle.
- Data worden vaak opgeslagen als een **tabel** met data. In een database kunnen meerdere tabellen of weergaven voorkomen. In Excel of Google Spreadsheets is elk tabblad een tabel. In een CSV-bestand is het hele bestand de tabel.
- Als de data die u nodig hebt, zijn verspreid over meerdere tabellen, moeten deze met elkaar worden verbonden in een **datamodel**. Een datamodel is de abstracte weergave van hoe tabellen met elkaar zijn verbonden (de data-objecten en hoe ze zijn gerelateerd).

## Data in Salesforce

In Data 360 worden data opgesplitst in verschillende concepten.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th>Datatype</th><th>Beschrijving</th></tr></thead><tbody><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Datastream</a></strong></td><td><p>De verbindingsgegevens, zoals de oorspronkelijke bron (S3, Amazon, Google BigQuery, etc.), maar ook welke velden worden geïmporteerd, welk veld de primaire sleutel is, hoe vaak de data worden vernieuwd, etc.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Gegevens-lakeobject (DLO)</a></strong></td><td><p>Data die in Data 360 worden opgenomen of waarnaar wordt verwezen vanuit een extern systeem, zoals Snowflake, worden opgeslagen in een DLO. De in een DLO opgeslagen data worden opgeschoond, getransformeerd en voorbereid voor berekening en analyse.</p><p>Elke datatabel is zijn eigen DLO.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Gegevensmodelobject (DMO)</a></strong></td><td><p>Een Data 360-object dat de structuur en het schema beschrijft van data die in een of meer data-lakeobjecten zijn opgeslagen. Een DMO is een tabel met data, maar deze kunnen afkomstig zijn van een of meer DLO's. Het DMO neemt de DLO-data en zet deze om in een betrouwbare indeling. Regelsets voor identiteitsresolutie en andere op sjablonen gebaseerde opmaak worden toegepast in het DMO. Er zijn standaard en aangepaste DMO's.</p><p>De <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">datamapping</a> van een DLO aan een DMO en de op sjablonen gebaseerde aard van de meeste DMO's is de harmoniserende kracht van Data 360.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Berekend-inzichtobject (CIO)</a></strong></td><td>Een gegevensmodelobject dat wordt gemaakt nadat een berekend inzicht is verwerkt. Met berekende inzichten kunt u statistieken in kubusindeling opbouwen met meetwaarden en dimensies van Data 360-data. U kunt verbinding maken met een bestaand CIO in Data 360 en het als een data-asset toevoegen aan uw werkruimte.</td></tr><tr><td><strong>Door komma's gescheiden waarden (CSV)</strong></td><td><p>Een tekstbestand waarin data in een tabelachtige indeling zijn opgeslagen. CSV-bestanden worden vaak gebruikt om data tussen toepassingen en programma's te verplaatsen.</p><p><i>Voor <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></i>: een CSV-bestand kan naar een <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-werkruimte worden gebracht en de data kunnen als een DLO worden geüpload en opgeslagen in Data 360.</p></td></tr></tbody></table>

### Een opmerking over Salesforce-dataobjecten voor Tableau-gebruikers

De datastream is de verbindingsinformatie.

Het DLO wordt gevormd door de ruwe data uit de datastream. Elk DLO is één tabel.

Er is geen direct equivalent van een DMO in Tableau. Een DMO kan worden toegewezen vanuit meerdere DLO's (vergelijkbaar met een 'weergave' in een database) en elk DMO is één tabel.

Er is geen equivalent van een CIO in Tableau, waar berekeningen gewoon velden in de databron zijn, net als alle andere velden.

## Data in Tableau

Een Tableau-[databron](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources_about.htm) bestaat uit informatie over de databaseverbinding, het datamodel, informatie over hoe u de data kunt openen (referenties, enz.) of vernieuwen, semantische informatie en mogelijk zelfs de data zelf. De twee belangrijkste UI-elementen voor het maken en bewerken van een databron zijn het tabblad Databron en het deelvenster Data.

**Tabblad Databron:** op het tabblad Databron worden de dataverbindingen met de onderliggende database of bestanden tot stand gebracht en wordt het datamodel opgebouwd door tabellen uit een of meer databases te combineren tot één databron met behulp van [relaties, verbindingen en verenigingen](https://help.tableau.com/current/pro/desktop/nl-nl/datasource_plan.htm#methods-of-combining-data). Als de data in de originele database blijven staan, is er sprake van een liveverbinding. U kunt ook een kopie van de data als extract naar Tableau zelf importeren en dit extract indien gewenst vernieuwen.

**Deelvenster Data:** in het deelvenster Data wordt semantische informatie vastgelegd, zoals veldnamen, lid-aliassen, hiërarchieën, groepen, sets, berekeningen, standaardaggregaties en -kleuren en veldbeschrijvingen.

**Databron:** De wijzigingen die zijn aangebracht op het tabblad Databron en in het deelvenster Data vormen samen de _databron_. Een databron kan een gepubliceerd asset zijn, een bestand of kan zich bevinden in de werkmap waarin deze is gemaakt.

- Een gepubliceerde databron (PDS) is een zelfstandig asset in Tableau Cloud of Tableau Server.
- Lokaal kunnen er ook op bestanden gebaseerde versies van een Tableau-databron zijn:
    - `.tds` is de bestandsextensie voor een Tableau-databron die de niet-data-informatie bevat (dus alleen de verbinding en semantiek).
    - `.tdsx` is de bestandsextensie voor een in een pakket opgenomen Tableau-databron die de niet-data-informatie en de data zelf bevat.
    - `.hyper` is de bestandsextensie voor een extract (voorheen `.tde`) dat een kopie van de data bevat (de data zelf).

**Opmerking**: Een gepubliceerde databron is het dichtstbijzijnde equivalent in Tableau voor een semantische laag of semantisch model.

### Een opmerking over Tableau-data voor Salesforce-gebruikers

Tableau werkt met data uit een groot aantal databases en technologieën, zowel lokaal als in de cloud. Aangezien de data niet afkomstig zijn uit een Salesforce-cloud met alle bijbehorende specifieke dataobjecten, is er veel flexibiliteit in hoe het model en de data kunnen worden gemodelleerd, en bestaat er niet echt een concept van op sjablonen gebaseerde data-indelingen.

Standaardisatie en semantische modellen worden meestal vastgelegd in gepubliceerde databronnen (PDS).

![](/tableau/current/nl-nl/tableau-next/nl-nl/Img/tab_next_data_flow_500x708.png)

## Basisprincipes van datasemantiek

- **Data** zijn de onbewerkte feiten (cijfers, observaties en metingen).
- **Informatie** is de interpretatie van die data of de kennis die voortkomt uit het verwerken en begrijpen van de data.
- **Semantiek** is de tussenstap tussen de onderliggende data en de informatie die daaruit wordt afgeleid.

De term komt van het taalkundige concept van semantiek versus syntaxis. Syntaxis is de manier waarop u iets zegt, semantiek is wat het betekent. Het concept _semantiek is wat het betekent_ geldt ook voor semantiek binnen de context van de data. Semantiek omvat zaken als hoe tabellen worden gecombineerd in het datamodel, informatie over de velden of kolommen met data en de interactie tussen deze velden of kolommen, aanvullende informatie, zoals standaardaggregatie, en berekeningen die op de ruwe data worden uitgevoerd.

Een dataset kan alle informatie bevatten die u nodig hebt, maar [als u er geen betekenis uit kunt halen hebt u er niets aan](https://help.tableau.com/current/pro/desktop/nl-nl/find_good_datasets.htm#4-een-goede-dataset-heeft-metadata-of-een-datawoordenboek). Om nuttig te zijn, is semantiek nodig.

Het zakelijke nut kan niet los worden gezien van de details van de semantiek. Semantiek is de beschrijving van de data of de bedrijfscontext ervan. Semantiek kan worden onderverdeeld in categorieën zoals datamodellering; metadata en beschrijvingen van velden; standaardaggregaties; hiërarchieën, groepen en sets; en berekeningen.

Enkele voorbeelden:

- **Datamodellering**
    - Hoe de tabellen met data met elkaar verbonden kunnen worden. Moeten de vier tabellen voor kwartaalverkoop worden verenigd? Moet de artsentabel direct gekoppeld worden aan de patiëntentabel of moeten ze beide worden gekoppeld aan de afsprakentabel?
- **Metadata van velden** (veldnaam, datatype, lid-aliassen)
    - Is _Naam_ de naam van een account of van een contactpersoon?
    - Is _Korting_ een Booleaans veld voor het al dan niet toepassen van korting, een tekenreeksveld voor het type korting of een discrete meetwaarde voor het kortingsbedrag?
- **Veldbeschrijvingen**
    - Zoals een opmerking dat _APR_ voor deze dataset verwijst naar Aangepaste Pitching Runs, niet naar rendement op jaarbasis en dat het wordt berekend als `APR = L * IP - R / pf(P)`, waarbij L verwijst naar het gemiddelde aantal runs per gepitchte inning in de competitie, IP naar gepitchte innings, R naar toegestane runs en pf(P) naar parkfactor voor het thuisveld van speler P.
- **Standaardaggregaties**
    - Moeten vermeldingen worden samengevoegd als COUNT (elk exemplaar wordt geteld) of als COUNTD (alleen unieke waarden worden geteld)?
    - Moet de standaard aggregatie van een meetwaarde SUM of AVG zijn?
- **Hiërarchieën, sets en groepen**
    - Binnen een verzameling afdelingen aan een universiteit kan de technische afdeling een eigen faculteit zijn, terwijl de afdelingen geschiedenis, literatuur, filosofie en politicologie samen de faculteit Vrije kunsten kunnen vormen.
- **Berekeningen**
    - Velden die zijn afgeleid van velden die in de data zelf voorkomen, maar die moeten worden bewerkt of gecombineerd, zoals een ondersteuningscase definiëren als verouderd als deze 10 dagen openstaat in geval van een standaardaccount, maar na slechts 2 dagen in geval van een premiumaccount.

## Semantiek in Tableau en Tableau Semantiek

Zonder een herbruikbare semantische laag worden datamodellen, semantische definities en berekende velden mogelijk steeds opnieuw gemaakt als eenmalige elementen. Dit leidt tot inefficiëntie en de kans op fouten of onjuiste afstemming.

### Semantiek in Tableau

Semantiek is niet nieuw voor Tableau-gebruikers. Het maakt gewoon deel uit van de databron, met name van gepubliceerde databronnen (PDS). In de gepubliceerde databron bepaalt u de semantische definities van uw data.

Gezien de in Tableau gehanteerde filosofie van de [cyclus van visuele analyse](https://help.tableau.com/current/blueprint/nl-nl/bp_cycle_of_visual_analysis.htm) is semantiek ook in het verleden nooit in een aparte laag ondergebracht. De authoringomgeving is de plaats waar het datamodel (het tabblad Databron) en de semantiek (het deelvenster Data) samen worden ontwikkeld.

### Tableau Semantiek

[Tableau Semantiek](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) hanteert de aanpak om semantiek te scheiden in een aparte laag van de analyse zodat semantische modellen slechts eenmaal moeten worden gebouwd en daarna kunnen worden gebruikt in verschillende analyses of zelfs producten. Tableau Semantiek fungeert in de Data 360- en Tableau Next\-omgeving als de stap tussen data en analyse. De eenheid van de semantische laag is een _semantisch model_. Het semantische model bevat zowel het datamodel als semantische definities voor de data. In Tableau Semantiek is de semantische modelsamensteller is de gebruikersinterface voor het maken van een semantisch model. Deze semantische modellen kunnen worden gemaakt in Data 360 of Tableau Next.

## Interoperabiliteit

Met de [Tableau Semantics-connector](https://help.tableau.com/current/pro/desktop/nl-nl/examples_tableau_semantics.htm) voor Tableau kunt u analyses uitvoeren in Tableau met behulp van een semantisch model van Tableau Next. En door een [semantisch model te maken op basis van een gepubliceerde databron (PDS),](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) kunt u ook analyses uitvoeren in Tableau Next behulp van een databron uit Tableau.