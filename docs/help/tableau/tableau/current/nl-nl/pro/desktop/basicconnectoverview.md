---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19a1f6246eef57929fab6da04ab1b3e97d2ba5f867f68aa256e15939900170f8
title: Verbinding maken met uw data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d06f6e855aa66956dc53e91123af77a6534cbecb4699fce9b6493b64fbc11481
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbinding maken met uw data

Voordat u een weergave kunt opbouwen en uw data kunt analyseren, moet u Tableau Desktop eerst verbinden met uw data.Tableau Desktop ondersteunt de mogelijkheid om verbinding te maken met een grote verscheidenheid aan data, opgeslagen op verschillende locaties.Uw data kunnen bijvoorbeeld op uw computer worden opgeslagen in een spreadsheet of een tekstbestand, of in een big data-, relationele of kubusvormige (multidimensionale) database op een server in uw onderneming.Of u kunt verbinding maken met data uit het openbare domein die beschikbaar zijn op internet, zoals informatie van het Census Bureau van de VS, of met een databasebron in de cloud, zoals Google Analytics, Amazon Redshift of Salesforce.Bekijk de trainingsvideo [Verbinding maken met data met Tableau Desktop](https://www.tableau.com/nl-nl/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (3 minuten) voor een visuele uitleg van dit proces.

Vanaf 2019.3 is Tableau Catalog beschikbaar als onderdeel van het Databeheer\-aanbod voor Tableau Server en Tableau Cloud.Wanneer Tableau Catalog is ingeschakeld in uw omgeving, kunt u niet alleen verbinding maken met gepubliceerde databronnen, maar ook met databases en tabellen van Tableau Server op het deelvenster Verbinding maken in Tableau Desktop.Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.Vanaf 2021.4 bevat Databeheer virtuele verbindingen, een centraal toegangspunt tot data.Zie 'Over virtuele verbindingen en databeleid' in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_vconn_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) voor meer informatie.

Zie [Met Tableau Desktop verbinding maken met data](https://www.tableau.com/nl-nl/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) voor gerelateerde bronnen en video's.

## Tableau Desktop en Tableau Studio

In Tableau Studio kunt u rechtstreeks vanaf de werkbalk verbinding maken met uw data door Verbinding maken te selecteren.Kies in het menu Verbinding maken uit de volgende verbindingsopties:

Gepubliceerde databronnen: uw aangewezen Tableau Server- of Tableau Cloud-site weergeven of hier verbinding mee maken.

Bestanden: verbinding maken met een lokaal spreadsheet-, tekst- of databestand.In het dialoogvenster Verbinding maken met een bestand kunt u een bestand naar de uploadzone slepen en neerzetten of op Bladeren klikken om bestanden op uw computer te zoeken.

Connectors: maak verbinding met een server, database of cloudtoepassing.In het dialoogvenster Connectors kunt u kiezen uit aanbevolen connectors, waaronder Microsoft SQL Server, MySQL, Oracle en Amazon Redshift, of de zoekbalk gebruiken om een connector te vinden in de volledige lijst met zakelijke cloud- en databasebronnen.

Opgeslagen databronnen: maak verbinding met een opgeslagen databron.In het dialoogvenster Opgeslagen databronnen gebruikt u de zoekbalk om uw opgeslagen verbindingen te filteren of selecteert u een kaart in de lijst.

Wanneer u Tableau Desktop start, worden de voor u beschikbare dataconnectors vermeld op het deelvenster **Verbinding maken**, het linkerdeelvenster op de **Startpagina**.Onder Zoek naar data selecteert u Tableau Server om data te vinden met behulp van Tableau Server of Tableau Cloud.Vervolgens worden de bestandstypes vermeld, gevolgd door veelgebruikte servertypes of servers waarmee u onlangs verbinding hebt gemaakt.Klik op **Meer** om de volledige lijst met dataconnectors te bekijken die u kunt gebruiken.

Voor ondersteunde bestanden en databases biedt Tableau native connectors die zijn gebouwd en geoptimaliseerd voor dat soort data.Als uw bestands- of databasetype wordt vermeld onder Verbinding maken, gebruikt u deze native connector om verbinding te maken met uw data.Als uw bestands- of databasetype niet in de lijst staat, hebt u mogelijk de optie om uw eigen verbinding te maken met behulp van Andere databases (JDBC), Andere databases (ODBC), een Web Data Connector of een Connector-plug-in die is gebouwd met behulp van de Tableau Connector SDK.Tableau biedt beperkte ondersteuning voor verbindingen die u met deze opties maakt.

Welke dataconnectors door uw exemplaar van Tableau Desktop worden ondersteund, wordt bepaald door de versie die u hebt gekocht.Zie de lijst met [dataconnectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) op de Tableau-website voor meer informatie.Nadat u verbinding hebt gemaakt met data kunt u de verbindingen opslaan, zodat ze onder de sectie **Opgeslagen databronnen** op het deelvenster **Verbinding maken** worden weergegeven.

Voor elke dataverbinding die u wilt maken, geeft u verschillende gegevens op.Voor de meeste dataverbindingen moet u bijvoorbeeld een servernaam en uw aanmeldingsgegevens opgeven.Met sommige dataverbindingen kunt u de instructies voor [Initiële SQL uitvoeren](https://help.tableau.com/current/pro/desktop/nl-nl/connect_basic_initialsql.htm) gebruiken en voor SSL ingeschakelde servers vereisen dat u het selectievakje SSL vereisen aanvinkt wanneer u verbinding maakt.In de volgende secties wordt de specifieke informatie besproken die u moet opgeven voor elk type data waarmee u verbinding wilt maken.

**Tip:** U kunt snel een databron in Tableau maken door data te kopiëren en te plakken via het klembord.Zie [Een databron maken of een nieuwe verbinding toevoegen met klemborddata](https://help.tableau.com/current/pro/desktop/nl-nl/clipboard_datasource.htm) voor meer informatie.

## Tableau Server- en Tableau Cloud-webauthoring

Meld u aan bij uw Tableau-site en selecteer Nieuw > Werkmap maken op de startpagina om de pagina Verbinding maken met data te openen.Welke tabbladen u op de pagina's ziet, is afhankelijk van het product dat u hebt.

Selecteer op Tableau Server een van de volgende tabbladen om verbinding te maken met data:

- **Op deze site**.Blader of zoek naar gepubliceerde databronnen.Als u Databeheer hebt, kunt u ook verbinding maken met data via een virtuele verbinding.Als u Databeheer hebt met Tableau Catalog ingeschakeld, kunt u bovendien verbinding maken met externe assets zoals databases, bestanden en tabellen.
- **Bestanden**.Upload Excel- of op tekst gebaseerde databronnen (.xlsx, .csv, .tsv) rechtstreeks in uw browser.
- **Connectors**.Maak verbinding met data in een cloud-database of op een server in uw onderneming.

Zie [Creators: Verbinding maken met data op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_connect.htm) voor meer informatie over verbinding maken met data.

Selecteer in Tableau Cloud een van de volgende tabbladen om verbinding te maken met data:

- **Op deze site**.Blader of zoek naar gepubliceerde databronnen.Als u Databeheer hebt, kunt u ook verbinding maken met data via een virtuele verbinding.Als u Databeheer hebt met Tableau Catalog ingeschakeld, kunt u bovendien verbinding maken met externe assets zoals databases, bestanden en tabellen.
- **Bestanden**.Upload Excel- of op tekst gebaseerde databronnen (.xlsx, .csv, .tsv) rechtstreeks in uw browser.
- **Connectors**.Maak verbinding met data in een cloud-database of op een server in uw onderneming.
- **Startpakketten voor het dashboard**.Gebruik deze om data uit Oracle Eloqua, Salesforce, ServiceNow ITSM en QuickBooks Online te schrijven en te analyseren.

Zie [Creators: Verbinding maken met data op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_connect.htm) voor meer informatie over verbinding maken met data.

De dataconnectors die door uw Tableau-site worden ondersteund, worden bepaald door de server van uw site en uw licentieniveau.Zie [Wat kan ik doen met een Tableau-site?](https://help.tableau.com/current/pro/desktop/nl-nl/web_author_overview.htm) voor meer informatie.

Nadat u verbinding hebt gemaakt met data kunt u de verbindingen opslaan, zodat ze in de sectie **Databronnen** van uw site worden weergegeven.

## Een nieuwe connector aanvragen

Als Tableau geen native (ingebouwde) connector voor uw data hebt, kunt u overwegen er een aan te vragen via Tableau Community.Gebruik [Ideeën](https://community.tableau.com/community/ideas) op Community om naar uw connector te zoeken en te zien of deze is aangevraagd, en als dat zo is, stem er dan op.Als de connector niet in de lijst staat, voeg deze dan toe.Tableau beoordeelt Ideeën op Community regelmatig om te helpen bepalen welke functies aan het product moeten worden toegevoegd.

## Andere artikelen in deze sectie