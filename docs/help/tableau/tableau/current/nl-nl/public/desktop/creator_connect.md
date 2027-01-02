---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01b20a5098da0c8e1913ae9ad9747b6ca7fae428a8d6bfbc1962713f8f47a5aa
title: "Creators: Verbinding maken met data op het web"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce1973fc051868d4ef1bf4d5cfea73ff4087999e331a937655eba98dac62687a
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Creators: Verbinding maken met data op het web

Voordat u een werkmap kunt maken en een weergave op internet kunt ontwikkelen om de data op het web te analyseren, moet u verbinding maken met de data.Tableau ondersteunt verbinding met databronnen op het web die zijn gepubliceerd via Tableau Desktop, of rechtstreeks verbinding maken met data via Tableau Cloud, Tableau Server of Tableau Public.

Vanaf 2019.3 is Tableau Catalog beschikbaar als onderdeel van het Databeheer\-aanbod voor Tableau Server en Tableau Cloud.Wanneer Tableau Catalog is ingeschakeld in uw omgeving, kunt u niet alleen navigeren naar en verbinding maken met data in Verkennen, maar kunt u ook navigeren naar en verbinding maken met meer soorten data, zoals databases en tabellen van Tableau Catalog. Zie "Over Tableau Catalog" in de [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of Help bij [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.Vanaf 2021.4 bevat Databeheer virtuele verbindingen, een centraal toegangspunt tot data.Zie 'Over virtuele verbindingen en databeleid' in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_vconn_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) voor meer informatie.

## De pagina Verbinding maken met data openen

Op het web gebruikt u de pagina Verbinding maken met data om toegang te krijgen tot data waarmee verbinding mogelijk is.Nadat u zich hebt aangemeld bij Tableau Server of Tableau Cloud, kunt u deze pagina op twee manieren openen:

- Startpagina \> Nieuw > Werkmap
- Verkennen > Nieuw > Werkmap

Als u Tableau Public gebruikt, kunt u deze pagina openen vanuit het auteursprofiel:

- Mijn profiel \> Een visualisatie maken

Het dialoogvenster Verbinding maken met data toont een scrolbare lijst met gemengde, populaire inhoud.Als u over een Databeheer\-licentie beschikt, kunt u verbinding maken met data via een virtuele verbinding en als u Databeheer hebt, waarbij Tableau Catalog is ingeschakeld, kunt u ook verbinding maken met externe assets, zoals databases, bestanden en tabellen.

Het responsieve zoekveld toont een lijst met suggesties die wordt bijgewerkt terwijl u tekst invoert.Filter zoekresultaten op datatype, certificeringsstatus of op basis van andere filters die afhankelijk zijn van het geselecteerde datatype.Voor sommige datatypen kunt u bijvoorbeeld filteren op basis van tags, verbindingstype, datakwaliteitswaarschuwingen of andere criteria.Oudere versies van het dialoogvenster zien er iets anders uit en functioneren net iets anders, maar de uiteindelijke functie is vergelijkbaar.

![Maak verbinding met data in Tableau Cloud met opties om verbinding te maken met databronnen, virtuele verbindingen, databases en bestanden, of tabellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/connect_to_data.png)

Op de pagina Verbinding maken met data zijn de tabbladen die u ziet afhankelijk van het product dat u hebt.

Selecteer op Tableau Server een van de volgende tabbladen om verbinding te maken met data: Op deze site, Bestanden en Connectors.

### Verbinding maken met data op deze site

1. Selecteer Op deze site om naar gepubliceerde databronnen te bladeren of zoeken.
2. Selecteer de databron onder Naam en klik op de knop Verbinding maken.

**Opmerking:** Als u Databeheer hebt, kunt u Op deze site niet alleen gebruiken voor het verbinden met databronnen, maar ook om verbinding te maken met data via een virtuele verbinding.Als Tableau Catalog is ingeschakeld, kunt u ook verbinding maken met databases, bestanden en tabellen.

### Verbinding maken met bestanden

Tableau ondersteunt het uploaden van Excel, op tekst gebaseerde databronnen (.xlsx, .csv, .tsv) en ruimtelijke bestandsindelingen waarvoor slechts één bestand nodig is (.kml, .geojson, .topojson, .json, Esri-shapefiles en Esri File Geodatabases verpakt in een .zip) rechtstreeks in de browser.Op het tabblad Bestanden van het deelvenster Verbinding maken met data kunt u verbinding maken met een bestand door het naar het veld te slepen of door te klikken op Uploaden van computer.De maximale bestandsgrootte die u kunt uploaden is 1 GB.

### Connectors gebruiken

Vanaf het tabblad Connectors, kunt u verbinding maken met data in een cloud-database of op een server in uw onderneming.Voor elke dataverbinding die u maakt, moet u verbindingsgegevens opgeven.Voor de meeste dataverbindingen moet u bijvoorbeeld een servernaam en uw aanmeldingsgegevens opgeven.

[Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) bevat informatie over hoe u Tableau kunt verbinden met elk van deze connectortypen om de databron in te stellen.Als de connector die u nodig hebt niet op het tabblad Connectors verschijnt, kunt u verbinding maken met data via Tableau Desktop en de databron publiceren naar Tableau Cloud of Tableau Server voor webauthoring.Zie [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) in Tableau Desktop voor meer informatie over hoe u dit kunt doen.

Wanneer Tableau succesvol verbinding maakt met de data, wordt de pagina Databron geopend, zodat u de data kunt voorbereiden voor analyse en kunt beginnen met het opbouwen van de weergave.Zie [Creators: Data voorbereiden op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_data_prep.htm) voor meer informatie.

#### Tableau Server-connectors

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB voor MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama van Salesforce‡</p><p>Denodo‡</p><p>Dremio van Dremio‡</p><p>Dropbox‡</p><p>Esri-connector‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL-database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;Connector voor BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP&nbsp;HANA (alleen voor virtuele verbindingen)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>SharePoint-lijsten‡</p><p>SingleStore (voorheen MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Niet beschikbaar op Linux-servers.

\*\*Google BigQuery heeft OAuth nodig bij het maken van databronnen van het web.In [OAuth voor Google instellen](https://help.tableau.com/current/server/nl-nl/config_oauth_google.htm) krijgt u meer informatie over hoe serverbeheerders dit kunnen regelen.

\*\*\*Teradata-webauthoring ondersteunt momenteel geen functionaliteit voor querybanding.Zie [Teradata](https://help.tableau.com/current/pro/desktop/nl-nl/examples_teradata.htm) voor details.

‡Ondersteunt virtuele verbindingen als u Databeheer hebt.Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/server/nl-nl/dm_vconn_overview.htm) in de Help bij Tableau Server voor details.

#### Door Tableau Catalog ondersteunde connectors

Tableau Catalog ondersteunt het maken van een verbinding met een subset van de door Tableau Server ondersteunde dataconnectors.Als een databron, database, bestand of tabel grijs wordt weergegeven, kunt u er geen verbinding mee maken vanaf Tableau Server.U kunt echter wel verbinding maken vanaf het deelvenster Verbinding maken in Tableau Desktop, mits u over de juiste machtigingen beschikt.

Selecteer in Tableau Cloud een van de volgende tabbladen om verbinding te maken met data: Op deze site, Bestanden, Connectors en Dashboard Sitetarters.

### Verbinding maken met data op deze site

1. Selecteer Op deze site om te bladeren of zoeken naar gepubliceerde databronnen.
2. Selecteer de databron onder Naam en klik op de knop Verbinding maken.

**Opmerking:** Als u Databeheer hebt, kunt u Op deze site niet alleen gebruiken voor het verbinden met databronnen, maar ook om verbinding te maken met data via een virtuele verbinding.Als Tableau Catalog is ingeschakeld, kunt u ook verbinding maken met databases, bestanden en tabellen.

### Verbinding maken met bestanden

Tableau ondersteunt het rechtstreeks in de browser uploaden van Excel- of op tekst gebaseerde databronnen (.xlsx, .csv, .tsv).Op het tabblad Bestanden van het deelvenster Verbinding maken met data kunt u verbinding maken met een Excel- of tekstbestand door het naar het veld te slepen of door te klikken op Uploaden van computer.De maximale bestandsgrootte die u kunt uploaden is 1 GB.

### Connectors gebruiken

Vanaf het tabblad Connectors, kunt u verbinding maken met data in een cloud-database of op een server in uw onderneming.Voor elke dataverbinding die u maakt, moet u verbindingsgegevens opgeven.Voor de meeste dataverbindingen moet u bijvoorbeeld een servernaam en uw aanmeldingsgegevens opgeven.

[Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) bevat informatie over hoe u Tableau met de data kunt verbinden via connectors.Als de connector die u nodig hebt niet op het tabblad Connectors verschijnt, kunt u verbinding maken met data via Tableau Desktop en de databron publiceren naar Tableau Cloud of Tableau Server voor webauthoring.Zie [Een databron publiceren](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources.htm) in Tableau Desktop voor meer informatie over hoe u dit kunt doen.

**Opmerking**: Als u geen verbinding kunt maken met de data vanuit Tableau Cloud, controleer dan of de database openbaar toegankelijk is.Tableau Cloud kan alleen verbinding maken met data die toegankelijk zijn via het openbare internet.Als de data zich binnen een privénetwerk bevinden, kunt u verbinding maken via Tableau Bridge.Zie [Uitgever: Tableau Bridge gebruiken om Tableau Cloud-data actueel te houden](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm) voor meer informatie.

#### Tableau Cloud-connectors

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB voor MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatibel met SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama van Salesforce‡</p><p>Denodo‡</p><p>Dremio van Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibel met MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL-database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (alleen voor virtuele verbindingen)‡</p><p>SharePoint-lijsten‡</p><p>SingleStore (voorheen MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Zie [OAuth-verbindingen](https://help.tableau.com/current/online/nl-nl/protected_auth.htm) voor meer informatie over het gebruik van de OAuth 2.0-standaard voor Google BigQuery-, OneDrive- en Dropbox-verbindingen in Tableau Cloud.

\*\*Teradata-webauthoring ondersteunt momenteel geen functionaliteit voor querybanding. Zie [Teradata](https://help.tableau.com/current/pro/desktop/nl-nl/examples_teradata.htm) voor details.

‡Ondersteunt virtuele verbindingen als u Databeheer hebt. Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) in de Help bij Tableau Cloud voor details.

§Tableau Cloud ondersteunt geen SSL met Google Cloud SQL.

#### Door Tableau Catalog ondersteunde connectors

Tableau Catalog ondersteunt het maken van een verbinding met een subset van de door Tableau Cloud ondersteunde dataconnectors.Als een databron, database, bestand of tabel grijs wordt weergegeven, kunt u er geen verbinding mee maken vanaf Tableau Cloud.U kunt echter wel verbinding maken vanaf het deelvenster Verbinding maken in Tableau Desktop, mits u over de juiste machtigingen beschikt.

### Dashboard Starters gebruiken

In Tableau Cloud kunt u data van LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM en QuickBooks Online creëren en analyseren met behulp van Dashboard Starters.Selecteer een optie uit de lijst met kant-en-klare ontwerpen op het tabblad Dashboard Starter en klik op Dashboard gebruiken.Zie [Dashboard Starters voor cloudgebaseerde databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/starters.htm) voor details.

### Webauthoring met Tableau Bridge

Wanneer u authoringdataweergaven maakt of rechtstreeks op het web werkt binnen Tableau Cloud, biedt Tableau Bridge volledige queryondersteuning voor een breed scala aan databases en clouddataomgevingen:

- **Benoemde connectors**: u kunt tijdens webauthoringsessies rechtstreeks gloednieuwe dataverbindingen tot stand brengen voor alle ondersteunde benoemde connectors die beschikbaar zijn in het deelvenster Tableau Cloud-verbinding.
- **Niet-benoemde/generieke connectors**: webauthoring is volledig compatibel met bepaalde niet-benoemde databaseconnectors bij het wijzigen van inhoud die al verwijst naar een functionele, reeds bestaande architectuur die door Bridge wordt ondersteund. Dit omvat:
    
    - De optie Databron bewerken is mogelijk niet beschikbaar voor alle niet-benoemde connectors.
    - Het bewerken van een ingesloten databron in een bestaande, functionerende cloudwerkmap.

Tableau ondersteunt niet in alle scenario's het bewerken van gepubliceerde databronnen via webauthoring. De beperkingen zijn als volgt:

- De optie **Databron bewerken** is mogelijk niet beschikbaar voor gepubliceerde databronnen die niet-benoemde (generieke) connectors gebruiken. De knop wordt grijs weergegeven.
- Het bewerken van een live gepubliceerde databron die meerdere verbindingen met Bridge-databronnen bevat, wordt momenteel niet ondersteund en zal resulteren in een fout.

Zie [Connectiviteit met Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor meer informatie.

Selecteer een van de volgende tabbladen om verbinding te maken met data: Op deze site, Bestanden en Connectors.

### Verbinding maken met data op Tableau Public

1. Selecteer Op deze site om naar gepubliceerde databronnen te bladeren of zoeken.
2. Klik bij een databron op de knop Verbinding maken.

### Verbinding maken met bestanden

Tableau ondersteunt het rechtstreeks in de browser uploaden van Excel- of op tekst gebaseerde databronnen (.xlsx, .csv, .tsv).Op het tabblad Bestanden van het deelvenster Verbinding maken met data kunt u verbinding maken met een Excel- of tekstbestand door het naar het veld te slepen of door te klikken op Uploaden van computer.De maximale bestandsgrootte die u kunt uploaden is 1 GB.

Als u geen dataset hebt, bekijk dan de gratis [steekproefdatasets](https://public.tableau.com/nl-nl/s/resources?qt-overview_resources=1#qt-overview_resources) op de Tableau Public-website.

### Connectors gebruiken

Vanaf het tabblad Connectors kunt u verbinding maken met data in een cloud-database.Voor elke dataverbinding die u maakt, moet u verbindingsgegevens opgeven.Voor de meeste dataverbindingen moet u bijvoorbeeld uw aanmeldingsgegevens opgeven.

[Ondersteunde connectors](https://help.tableau.com/current/pro/desktop/nl-nl/exampleconnections_overview.htm) bevat informatie over hoe u Tableau met de data kunt verbinden via connectors.Als de connector die u nodig hebt niet op het tabblad Connectors verschijnt, kunt u verbinding maken met data via Tableau Desktop en een data-extract maken.

**Opmerking**: Als u geen verbinding kunt maken met de data vanuit Tableau Public, controleer dan of de database openbaar toegankelijk is.Tableau Public alleen verbinding maken met data die toegankelijk zijn via het openbare internet.

#### Tableau Public-connectors

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## Nadat u verbinding hebt gemaakt

Wanneer Tableau verbinding maakt met de data, wordt de pagina Databron geopend, zodat u de data kunt voorbereiden voor analyse en kunt beginnen met het opbouwen van de weergave.Zie [Creators: Data voorbereiden op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_data_prep.htm) voor meer informatie.

## Data actueel houden tijdens webauthoring

**Geüploade bestanden in Tableau Cloud of Tableau Server bijwerken**: Als u handmatig een bestand (Excel of tekst) uploadt voor webauthoring, kan Tableau het bestand niet automatisch vernieuwen.Om de data bij te werken, selecteert u “Verbinding bewerken” om een nieuwe versie van het bestand te uploaden.

Ga in Tableau Public naar de visualisatie en klik op Update aanvragen.U kunt de data ook automatisch actueel houden door "Keep this data in sync" (Deze data synchroon houden) te selecteren in Tableau Desktop Public Edition.

**Op bestanden gebaseerde gepubliceerde databronnen in Tableau Cloud bijwerken**: als u een gepubliceerde databron in Tableau Cloud hebt (gepubliceerd via Tableau Desktop) die gebruikmaakt van op bestanden gebaseerde data, kunt u deze actueel houden met Tableau Bridge.Zie [De opties voor nieuwheid van data uitbreiden met behulp van Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm) voor meer informatie.

Het bewerken van een gepubliceerde databron via webauthoring wordt niet in alle scenario's ondersteund.De beperkingen zijn als volgt:

- De optie 'Databron bewerken' is niet beschikbaar voor gepubliceerde databronnen die gebruikmaken van niet-benoemde (generieke) connectors.De knop kan grijs worden weergegeven.
- Het bewerken van een live PDS, of deze nu is gemaakt via webauthoring of gepubliceerd vanuit Tableau Desktop, kan leiden tot een verbindingsfout.Tableau Cloud probeert mogelijk een directe verbinding met de database te maken in plaats van via Bridge te routeren, waardoor de aanvraag mislukt.
- Het bewerken van een live PDS die meerdere verbindingen met Bridge-databronnen bevat, wordt momenteel niet ondersteund en zal resulteren in een fout.

Inzicht in fouten tijdens webauthoring met Bridge

Foutberichten die worden weergegeven tijdens mislukte webauthoring-bewerkingen wijzen niet altijd duidelijk naar een probleem met Bridge.Veelvoorkomende scenario's en wat ze betekenen:

- Een netwerk- of time-outfout bij inloggen (bijvoorbeeld 'Er is een netwerkgerelateerde of instantiespecifieke fout opgetreden' of 'Time-out bij inloggen verlopen') kan erop duiden dat Tableau Cloud is teruggevallen op een directe verbindingspoging in plaats van routering via Bridge.Controleer of uw Bridge-client is verbonden en aan de juiste pool is toegewezen.
- De fout NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL geeft aan dat er geen Bridge-agents zijn toegewezen aan de benoemde pool die voor uw site is geconfigureerd.Wijs een actieve Bridge-client toe om dit op te lossen.
- Als de knop Databron bewerken grijs is, gebruikt de databron een niet-benoemde connector waarvoor bewerking via webauthoring momenteel niet wordt ondersteund.