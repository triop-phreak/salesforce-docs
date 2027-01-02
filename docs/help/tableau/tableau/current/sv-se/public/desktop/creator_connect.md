---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 587e96a68612c7d34b2a88d6517e24f8ec90d37d3be49de63183c4002559eda2
title: "Creators: Ansluta till data på webben"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f601bc51b0646e96c9ff480716d362221096104195c8053550d7fce6e89ebd4
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Creators: Ansluta till data på webben

Innan du kan skapa en arbetsbok och bygga en vy på webben för att analysera data på webben, måste du ansluta till dessa data.Tableau har stöd för anslutning till datakällor på webben som publiceras via Tableau Desktop eller ansluter till data direkt via Tableau Cloud, Tableau Server eller Tableau Public.

Från och med 2019.3 ingår Tableau Catalog som en del av Data Management\-utbudet för Tableau Server och Tableau Cloud.När Tableau Catalog är aktiverat i en miljö kan du, förutom att navigera och ansluta till data från Explore, navigera och ansluta till fler typer av data såsom databaser och tabeller från Tableau Catalog. Se ”Om Tableau Catalog” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Online](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm) för mer information om Tableau Catalog.Från och med version 2021.4 innehåller Data Management virtuella anslutningar, en central åtkomstpunkt för data.Mer information finns i ”Om virtuella anslutningar och datapolicyer” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

## Öppna sidan Anslut till data

På webben använder du sidan Anslut till data för att komma åt data som du vill ansluta till.När du har loggat in på Tableau Server eller Tableau Cloud kan du öppna den här sidan på två sätt:

- Start \> Ny > Arbetsbok
- Utforska > Ny > Arbetsbok

Om du befinner dig på Tableau Public kan du öppna den här sidan från din utvecklarprofil:

- Min profil \> Skapa en visualisering

I dialogrutan Ansluta till data visas en rullningsbar lista över blandat innehåll som är populärt.Om du har en Data Management\-licens kan du ansluta till data med en virtuell anslutning. Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till extern resurser såsom databaser, filer och tabeller.

I det responsiva sökfältet visas en lista med förslag som uppdateras när du skriver in text.Filtrera sökresultat per typ av data, certifieringsstatus eller andra filter som beror på typen av data som har valts.Vissa typer av data kan till exempel låta dig filtrera baserat på taggar, anslutningstyp, datakvalitetsvarningar eller andra kriterier.Äldre versioner av dialogrutan ser något annorlunda ut och fungerar något annorlunda, men den övergripande funktionen är snarlik.

![Ansluta till data i Tableau Cloud med alternativ för att ansluta till datakällor, virtuella anslutningar, databaser och filer eller tabeller.](/tableau/current/sv-se/public/desktop/sv-se/Img/connect_to_data.png)

På sidan Anslut till data beror flikarna du ser på den produkt du har.

På Tableau Server väljer du bland följande flikar för att ansluta till data: På den här platsen, Filer och Kopplingar.

### Ansluta till data på den här platsen

1. Välj På den här platsen för att bläddra eller söka efter publicerade datakällor.
2. Välj datakälla under Namn och klicka på knappen Anslut.

**Obs!** Om du har Data Management kan du, förutom att ansluta till datakällor, använda På den här platsen för att ansluta till data via en virtuell anslutning.När Tableau Catalog är aktiverat kan du också ansluta till databaser, filer och tabeller.

### Ansluta till filer

Tableau stöder uppladdning av Excel-format, format för textbaserade datakällor (.xlsx, .csv, .tsv) och rumsliga filformat som bara kräver en enda fil (.kml, .geojson, .topojson, .json, samt Esri-shapefilsdata och geodatabaser i Esri-filformat som packas i en .zip-fil) direkt i din webbläsare.På fliken Filer i rutan Anslut till data kan du ansluta till en fil genom att dra den till och släppa den i fältet eller genom att klicka på Ladda upp från dator.Den maximala filstorleken du kan ladda upp är 1 GB.

### Använda kopplingar

På fliken Kopplingar kan du ansluta till data som finns i en molndatabas eller på en server på ditt företag.Du måste ange anslutningsinformation för varje enskild anslutning som skapas.För de flesta dataanslutningar måste till exempel ett servernamn och inloggningsuppgifter anges.

[Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) innehåller information om hur du ansluter Tableau till var och en av dessa kopplingstyper för att ställa in din datakälla.Om du inte ser den koppling som du behöver på fliken Kopplingar, kan du ansluta till data via Tableau Desktop och publicera din datakälla till Tableau Cloud eller Tableau Server för webbredigering.Läs mer om hur du gör detta i [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm) i Tableau Desktop.

När Tableau framgångsrikt ansluter till dina data öppnas sidan Datakälla så att du kan förbereda data för analys och börja bygga din vy.Mer information finns i [Creators: Förbereda data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_data_prep.htm).

#### Tableau Server-kopplingar

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB för MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora för MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster-databas*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Esri Connector‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum-databas‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP&nbsp;HANA (endast för virtuella anslutningar)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>SharePoint-listor‡</p><p>SingleStore (tidigare MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Ej tillgängligt på Linux-servrar.

\*\*Google BigQuery kräver OAuth när datakällor skapas från webben.Läs mer om hur serveradministratörer kan [konfigurera OAuth för Google.](https://help.tableau.com/current/server/sv-se/config_oauth_google.htm)

\*\*\*Teradatas webbredigering har för närvarande inte stöd för funktionaliteten frågemärkning (”query banding”).Mer information finns i avsnittet: [Teradata](https://help.tableau.com/current/pro/desktop/sv-se/examples_teradata.htm).

‡Stöder virtuella anslutningar om du har Data Management.Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/server/sv-se/dm_vconn_overview.htm) i Tableau Server-hjälpen för mer information.

#### Tableau Catalog Kopplingar som stöds

Tableau Catalog stöder upprättande av anslutning med en delmängd av de datakopplingar som Tableau Server stöder.Om en datakälla, databas, fil eller tabell är gråmarkerad kan du inte ansluta från Tableau Server.Förutsatt att du har rätt behörigheter kan du emellertid ansluta från rutan Anslut i Tableau Desktop.

På Tableau Cloud väljer du från följande flikar för att ansluta till data: På den här platsen, Filer, Kopplingar och Mall för instrumentpanel.

### Ansluta till data på den här platsen

1. Välj På den här platsen för att bläddra eller söka efter publicerade datakällor.
2. Välj datakälla under Namn och klicka på knappen Anslut.

**Obs!** Om du har Data Management kan du, förutom att ansluta till datakällor, använda På den här platsen för att ansluta till data via en virtuell anslutning.När Tableau Catalog är aktiverat kan du också ansluta till databaser, filer och tabeller.

### Ansluta till filer

Med Tableau kan du ladda upp Excel-datakällor och textbaserade datakällor (.xlsx, .csv eller .tsv) direkt till webbläsaren.På fliken Filer i rutan Anslut till data kan du ansluta till en Excel-fil eller textfil genom att dra filen till och släppa den i fältet eller klicka på Ladda upp från dator.Den maximala filstorleken du kan ladda upp är 1 GB.

### Använda kopplingar

På fliken Kopplingar kan du ansluta till data som finns i en molndatabas eller på en server på ditt företag.Du måste ange anslutningsinformation för varje enskild anslutning som skapas.För de flesta dataanslutningar måste till exempel ett servernamn och inloggningsuppgifter anges.

Information om hur du kopplar Tableau till data med hjälp av kopplingar finns i avsnittet [Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm).Om du inte ser den koppling som du behöver på fliken Kopplingar, kan du ansluta till data via Tableau Desktop och publicera din datakälla till Tableau Cloud eller Tableau Server för webbredigering.Läs mer om hur du gör detta i [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm) i Tableau Desktop.

**Obs!** Om du inte kan ansluta till dina data från Tableau Cloud kontrollerar du om databasen är allmänt tillgänglig.Tableau Cloud kan endast ansluta till data som är tillgängliga från det offentliga internet.Om dina data ligger på ett privat nätverk kan du ansluta med Tableau Bridge.Mer information finns i [Utgivare: Använda Tableau Bridge för att hålla Tableau Cloud-data uppdaterade](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm).

#### Tableau Cloud-kopplingar

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB för MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora för MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(SQL&nbsp;Server-kompatibelt)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(MySQL-kompatibelt)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum-databas‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (endast för virtuella anslutningar)‡</p><p>SharePoint-listor‡</p><p>SingleStore (tidigare MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Mer information om hur du använder OAuth 2.0-standarden för Google BigQuery-, OneDrive- och Dropbox-anslutningar i Tableau Cloud finns i [OAuth-kopplingar](https://help.tableau.com/current/online/sv-se/protected_auth.htm).

\*\*Teradatas webbredigering har för närvarande inte stöd för funktionaliteten frågemärkning (”query banding”). Mer information finns i avsnittet: [Teradata](https://help.tableau.com/current/pro/desktop/sv-se/examples_teradata.htm).

‡Stöder virtuella anslutningar om du har Data Management. Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm) i hjälpen för Tableau Cloud för mer information.

§Tableau Cloud stöder inte SSL med Google Cloud SQL.

#### Tableau Catalog Kopplingar som stöds

Tableau Catalog stöder upprättande av anslutning med en delmängd av datakopplingar som Tableau Cloud stöder.Om en datakälla, databas, fil eller tabell är gråmarkerad kan du inte ansluta från Tableau Cloud.Förutsatt att du har rätt behörigheter kan du emellertid ansluta från rutan Anslut i Tableau Desktop.

### Använda mall för instrumentpanel

På Tableau Cloud kan du utveckla och analysera data från LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM och QuickBooks Online med hjälp av Mall för instrumentpanel.På fliken Mall för instrumentpanel väljer du ett alternativ i listan över färdiga designer och klickar sedan på Använd instrumentpanel.Mer information finns i[Mall för instrumentpanel för molnbaserade datakällor](https://help.tableau.com/current/pro/desktop/sv-se/starters.htm).

### Webbredigering med Tableau Bridge

När du redigerar datavyer eller arbetar direkt på webben via Tableau Cloud har Tableau Bridge fullt stöd för frågor i en mängd olika databaser och molndatamiljöer:

- **Namngivna kopplingar**: Du kan upprätta helt nya dataanslutningar direkt under webbredigeringssessioner för alla namngivna kopplingar som stöds och som visas i rutan för Tableau Cloud-anslutning.
- **Icke-namngivna/allmänna kopplingar**: Webbredigering är helt kompatibelt med vissa icke-namngivna databaskopplingar när du ändrar innehåll som redan hänvisar till en funktionell, befintlig Bridge-baserad arkitektur. Detta omfattar följande:
    
    - Alternativet Redigera datakälla kanske inte är tillgängligt för alla icke-namngivna anslutningar.
    - Redigera en inbäddad datakälla i en befintlig, fungerande molnarbetsbok.

Tableau stöder inte redigering av publicerade datakällor via webbredigering i alla scenarier. Begränsningarna är följande:

- Alternativet **Redigera datakälla** kan vara otillgängligt för publicerade datakällor som använder icke-namngivna (generiska) kopplingar. Knappen visas nedtonad.
- Det finns för närvarande inte stöd för redigering av publicerade livedatakällor som innehåller flera anslutningar till Bridge-datakällor, och eventuella försök leder till fel.

Mer information finns i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

Välj bland följande flikar för att ansluta till data: I Tableau Public, Filer och Kopplingar.

### Ansluta till data i Tableau Public

1. Välj I Tableau Public för att bläddra eller söka efter publicerade datakällor.
2. På en datakälla klickar du på knappen Anslut.

### Ansluta till filer

Med Tableau kan du ladda upp Excel-datakällor och textbaserade datakällor (.xlsx, .csv eller .tsv) direkt till webbläsaren.På fliken Filer i rutan Anslut till data kan du ansluta till en Excel-fil eller textfil genom att dra filen till och släppa den i fältet eller klicka på Ladda upp från dator.Den maximala filstorleken du kan ladda upp är 1 GB.

Om du inte har någon datauppsättning kan du kolla in de kostnadsfria [provdatauppsättningarna](https://public.tableau.com/sv-se/s/resources?qt-overview_resources=1#qt-overview_resources) på Tableau Public-webbplatsen.

### Använda kopplingar

På fliken Kopplingar kan du ansluta till data som finns i en molndatabas.Du måste ange anslutningsinformation för varje enskild anslutning som skapas.För de flesta dataanslutningar måste du till exempel ange inloggningsuppgifter.

Information om hur du kopplar Tableau till data med hjälp av kopplingar finns i avsnittet [Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm).Om du inte ser den koppling som du behöver på fliken Kopplingar kan du ansluta till data via Tableau Desktop och skapa ett dataextrakt.

**Obs!** Om du inte kan ansluta till dina data från Tableau Public kontrollerar du om databasen är offentligt tillgänglig.Tableau Public kan endast ansluta till data som är tillgängliga från det offentliga internet.

#### Tableau Public-kopplingar

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## När du har anslutit

När Tableau ansluter till dina data öppnas sidan Datakälla så att du kan förbereda data för analys och börja bygga din vy.Mer information finns i [Creators: Förbereda data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_data_prep.htm).

## Håll data uppdaterade i webbredigeringen

**Uppdatera uppladdade filer i Tableau Cloud eller Tableau Server**: Om du manuellt laddar upp en fil (Excel eller text) för webbredigering kan Tableau inte uppdatera filen automatiskt.För att uppdatera dina data väljer du ”Redigera anslutning” för att ladda upp en ny version av filen.

Gå till din visualisering i Tableau Public och klicka på Begär uppdatering.Du kan också hålla data uppdaterade automatiskt genom att välja ”Keep this data in sync” (Håll dessa data synkroniserade) i Tableau Desktop Public Edition.

**Uppdatera filbaserade publicerade datakällor i Tableau Cloud**: Om du har en publicerad datakälla i Tableau Cloud (publicerad via Tableau Desktop) som använder filbaserade data kan du hålla denna uppdaterad med hjälp av Tableau Bridge.Mer information finns i [Expandera alternativ för dataaktualitet genom att använda Tableau Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

Alla scenarier har inte stöd för redigering av publicerade datakällor via webbredigering.Begränsningarna är följande:

- Alternativet Redigera datakälla är inte tillgängligt för publicerade datakällor som använder kopplingar utan namn (allmänna).Knappen kan vara nedtonad.
- Om du redigerar en publicerad livedatakälla – oavsett om den skapats via webbredigering eller publicerats från Tableau Desktop – kan det leda till ett anslutningsfel.Tableau Cloud kan försöka göra en direktanslutning till databasen i stället för att dirigera via Bridge, vilket kan leda till att begäran misslyckas.
- Redigering av publicerade livedatakällor som innehåller flera anslutningar till Bridge-datakällor stöds inte just nu och kommer att ge upphov till fel.

Förstå fel vid webbredigering med Bridge

De felmeddelanden som visas vid webbredigeringsfel anger inte alltid tydligt om ett problem är Bridge-relaterat eller inte.Vanliga scenarier och vad de innebär:

- Ett timeoutfel i nätverket eller vid inloggningen (till exempel ”A network-related or instance-specific error has occurred” (Ett nätverksrelaterat eller instansspecifikt fel har inträffat) eller ”Login timeout expired” (Tidsgränsen för inloggning har nåtts)) kan tyda på att Tableau Cloud återgick till ett direktanslutningsförsök i stället för att dirigera via Bridge.Kontrollera att Bridge-klienten är ansluten och tilldelad rätt pool.
- Ett fel av typen NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL anger att inga Bridge-agenter har tilldelats den namngivna pool som konfigurerats för platsen.Tilldela en aktiv Bridge-klient för att lösa detta.
- Om knappen Redigera datakälla är nedtonad använder datakällan en icke-namngiven koppling som för närvarande saknar stöd för redigering via webbredigering.