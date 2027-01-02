---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79b4cca0be2bb749b8e8c9bd0edf501a90e1b58a4a5a438438ec9b3aae436301
title: Anslutningar med Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e79ff77101edd3c2afb094758ce6e50a8cc522f23cb3176f9eaa3862e1d33c3f
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Anslutningar med Bridge

När datakällor eller virtuella anslutningar ansluter till privata nätverksdata som Tableau Cloud inte kan nå direkt används Tableau Bridge för att underlätta anslutningen.

## Anslutningstyper

Tableau Bridge har stöd för lokala data eller data i ett virtuellt moln som ligger bakom brandväggen. Data kan vara .csv-filer i ett privat nätverk eller data lagrade i ett datalager.

För molndata som Tableau Cloud kan nå direkt är det nästan alltid ett bättre val att ställa in uppdateringsscheman direkt med Tableau Cloud. Du kanske till exempel kan ansluta till en MySQL-databas som finns på en molnplattform. I ett scenario som det här kan du ställa in ett uppdateringsschema för extrakt som ansluter till den här typen av data direkt med Tableau Cloud.

**Extraktuppdateringar**

När datakällor eller virtuella anslutningar använder extrakt för att ansluta till privata nätverksdata kan Bridge användas för att utföra schemalagda uppdateringar av de extrakten. Uppdateringar kan i de flesta fall schemaläggas av innehållsägaren som en del av publiceringsprocessen. Mer information om extraktuppdateringskrav finns i [Ytterligare krav för extraktanslutningar](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#conn_extract).

**Liveanslutningar**

Bridge stöder datakällor eller virtuella anslutningar med liveanslutningar till privata nätverksdata med hjälp av en funktion som kallas livefrågor. Om innehållsägaren publicerar en datakälla eller virtuell anslutning som använder en liveanslutning till data och som Tableau Cloud upptäcker inte kan nås direkt används livefrågor automatiskt. Mer information om livefrågekrav finns i [Ytterligare krav för liveanslutningar](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#conn_live).

- Bridge har inte stöd för liveanslutningar med vissa molnbaserade datakällor. De inkluderar Google Cloud SQL, OData och Progress OpenEdge. Använd extraktanslutningar för att hålla data aktuella.
- Bridge har inte stöd för liveanslutningar med vissa privata molnbaserade datakällor. Dessa inkluderar Google Drive, Box, OneDrive, Dropbox och Azure Data Lake Storage Gen2. Använd extraktanslutningar för att hålla data aktuella.
- Liveanslutningar till filbaserade data som .csv-, text-, Excel- och statistiska (.sas7bdat) filer stöds inte.

**Virtuella anslutningar**

Bridge har stöd för virtuella anslutningar, vilket skapar en delbar central åtkomstpunkt till data.

- Snowflake stöds inte vid användning med virtuella anslutningar.
- OAuth för virtuella anslutningar stöds inte vid användning med Tableau Bridge.

**Fildata**

Den senaste versionen av Windows-klienten och Bridge för Linux för behållare har stöd för att extrahera fildata, inklusive .csv- och Excel-filer, textfiler, statistiska filer (.sas7bdat), PDF-filer och spatialfiler.

- Extraktuppdateringar för publicerade datakällfiler stöds. Du bör använda UNC-formatet för fildataanslutning. Om du ansluter till en lokal filsökväg måste du använda standardpoolen.
- Extraktuppdateringar för inbäddade datakällfiler stöds. Du måste använda en konfigurerad pool för inbäddade datakällor och filsökvägen måste anges i UNC-format.
- Extraktuppdateringar och livefråga av Hyper-filer på en fildelning stöds inte.
- Extraktuppdateringar kan inte utföras för datakällor som ansluter till platta filer när arbetsboken laddas upp direkt från en webbläsare.
- Liveanslutningar till filbaserade data stöds inte.
- Uppdatering av data i platta filer med Bridge stöds inte för Prep Conductor-flöden. För att försäkra dig om att uppdateringar av Prep Conductor-flöden lyckas flyttar du den platta filen till en plats som är direkt tillgänglig för Tableau Cloud (till exempel Google Drive, Box eller Dropbox).

**Anslutningar till kubbaserade data**

Kubbaserade data stöds inte.

**Inbäddade datakällor**

Tableau Bridge har stöd för datakällor som är inbäddade i arbetsböcker.

- Liveanslutningar för fildata som .csv-, text-, Excel-filer och statistiska filer (.sas7bdat) stöds inte.
- Standardpoolen har inte stöd för inbäddade datakällor. Du måste använda en pool som har konfigurerats. Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

**Publicerade datakällor**

Schemalagda extrakt av publicerade datakällor stöder inte flera pooler.

**Tableau Prep Builder**

Från och med version 2025.1 stöds privata nätverksanslutningar för Tableau Prep via Tableau Bridge. Tableau Bridge-klienten måste konfigureras för att använda en Bridge-klientpool (inte standardpoolen). Mer information finns i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

Du kan använda en Tableau Bridge-klient för att ansluta till och uppdatera data i Tableau Cloud. Mer information finns i ”Databaser” i delen Tableau Cloud i [Publicera ett flöde från Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Från och med version 2026.2 kan du ansluta till lokala SAP HANA-datakällor som inkluderar variabler och parametrar via Tableau Bridge när du redigerar Tableau Prep-flöden i Tableau Cloud. Mer information finns i avsnittet ”Ansluta till SAP HANA-data” i [Anslut till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge har inte stöd för följande:

- Köra Tableau Prep Conductor för att uppdatera Tableau Prep-flöden som ansluter till platta filer.
    
    För att försäkra dig om att uppdateringar av Prep Conductor-flöden lyckas flyttar du den platta filen till en plats som är direkt tillgänglig för Tableau Cloud (till exempel Google Drive, Box eller Dropbox).
- [Skriva utdata till externa databaser](https://help.tableau.com/current/prep/sv-se/prep_save_share.htm#write_to_DB) med hjälp av Bridge för Prep Conductor-flöden.

**Funktioner för användarattribut**

[Funktioner för användarattribut](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html) stöds inte i Tableau Bridge-arbetsflöden.

## Anslutningar och datatyper

Bridge stöder en kombination av kopplingar som [Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_connect_live_sql.htm#connectors) stöder. Anslutningar som inte stöds och begränsningar för anslutningar och datatyper listas nedan.

**Inkludera externa filer**

Inkludera externa filer stöds inte. Se [Ansluta till platta filer och filbaserade extrakt](#remote-share) nedan.

**Privata molndata**

I de flesta fall kommer Tableau Cloud att upptäcka Bridge-klienten automatiskt. I vissa fall kan du behöva konfigurera din anslutning manuellt för att se till att Bridge används. Mer information finns i [Ansluta till privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm)

**Anslutningar som inte stöds**

- Anslutningar som är byggda av tredje part och som inte finns i Tableau Exchange stöds inte.
- Vissa Exchange-kopplingar stöds inte. Se avsnittet nedan.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Exchange-kopplingar**

Tableau Bridge kan användas för att ställa frågor till data med hjälp av de kopplingar som finns tillgängliga på [sidan med Tableau Exchange-kopplingar](https://exchange.tableau.com/connectors). Exchange-kopplingarna som stöds är följande:

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle Netsuite
- Palantir Foundry
- REST API Connector
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint-listor (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow, och SingleStoreDB JDBC.

Om du vill använda Exchange-kopplingar med Tableau Bridge följer du de här stegen för varje Exchange-koppling och varje Bridge-klient i poolen som kommer åt måldatakällan.

1. Ladda ner .taco-filen från [sidan med Tableau Exchange-kopplingar](https://exchange.tableau.com/connectors).
2. Lägg till .taco-filen i Tableau-lagringsplatsens kopplingskatalog:
    
    - På Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - På Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - För Data Connect, kör följande kommando för att skapa Connector-katalogen i din basbild: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Följ anvisningarna i Tableau Exchange för din koppling för att ladda ner den drivrutin som krävs.
4. Installera drivrutinen på Bridge-klienten.
5. Starta om Bridge-klienten.

**Kopplingar som inte har stöd för liveanslutningar**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Platta filer

**SAP HANA**

Standardkonfiguration stöds.

**Snowflake**

Snowflake stöds inte vid användning med virtuella anslutningar.

**Data som används i en datakälla med flera anslutningar**

Tableau Bridge kan användas för att uppdatera datakällor med korsdatabaskoppling. De databasanslutningar som definieras i arbetsboken eller datakällan avgör hur du kan publicera och hålla data uppdaterade på Tableau Cloud. Datakällan med korsdatabaskoppling kan uppdateras så länge som alla individuella dataanslutningar är av en typ som Tableau Bridge kan uppdatera.

**Andra databaser**

- Tableau tillhandahåller begränsad kundsupport för anslutningar med hjälp av JDBC. Se [Tableau-support för anslutningar med Andra databaser (JDBC)](https://help.tableau.com/current/pro/desktop/sv-se/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau tillhandahåller begränsad kundsupport för anslutningar med hjälp av ODBC. Se [Tableau-support för anslutningar med Andra databaser (ODBC)](https://help.tableau.com/current/pro/desktop/sv-se/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Webbdatakopplingar**

- Bridge kan inte ansluta till data från Webbdatakoppling 3.0. Mer information finns i [Kopplingar skapade med Webbdatakoppling 3.0 SDK](https://help.tableau.com/current/pro/desktop/sv-se/examples_wdc_connector_sdk.htm).
- Webbdatakoppling 2.0 är inaktuell från och med version 2023.1. Se [Webbdatakoppling 2.0](https://help.tableau.com/current/pro/desktop/sv-se/examples_web_data_connector.htm).
- Tableau har inte stöd för kopplingar eller andra program som interagerar med WDC-API:t.

## Webbredigering med Tableau Bridge

När du redigerar datavyer eller arbetar direkt på webben via Tableau Cloud har Tableau Bridge fullt stöd för frågor i en mängd olika databaser och molndatamiljöer:

- **Namngivna kopplingar**: Du kan upprätta helt nya dataanslutningar direkt under webbredigeringssessioner för alla namngivna kopplingar som stöds och som visas i rutan för Tableau Cloud-anslutning.
- **Icke-namngivna/allmänna kopplingar**: Webbredigering är helt kompatibelt med vissa icke-namngivna databaskopplingar när du ändrar innehåll som redan hänvisar till en funktionell, befintlig Bridge-baserad arkitektur. Detta omfattar följande:
    
    - Alternativet Redigera datakälla kanske inte är tillgängligt för alla icke-namngivna anslutningar.
    - Redigera en inbäddad datakälla i en befintlig, fungerande molnarbetsbok.

Tableau stöder inte redigering av publicerade datakällor via webbredigering i alla scenarier. Begränsningarna är följande:

- Alternativet **Redigera datakälla** kan vara otillgängligt för publicerade datakällor som använder icke-namngivna (generiska) kopplingar. Knappen visas nedtonad.
- Det finns för närvarande inte stöd för redigering av publicerade livedatakällor som innehåller flera anslutningar till Bridge-datakällor, och eventuella försök leder till fel.

### Krav för Bridge-agenten

En aktiv Bridge-klient måste vara ansluten och tilldelad till en pool för att webbredigeringssessioner ska fungera. Om ingen agent finns tillgänglig kan Tableau Cloud försöka göra en direktanslutning till databasen.

Det här fallback-beteendet kan:

- Utlösa allmänna anslutningsfel som döljer den verkliga orsaken (en Bridge-agent som saknas eller är offline).
- Orsaka oväntade fel för organisationer som kräver att all trafik dirigeras genom Bridge för säkerhet i privata nätverk.

För att förhindra oväntade fel kontrollerar att minst en Bridge-klient är online och tilldelad till en pool innan du startar en webbredigeringssession.

### Operativa krav

Platsadministratörer måste kontrollera att följande grundläggande krav uppfylls för att webbredigeringen ska fungera smidigt:

- Justering av routingregler: I alla scenarier måste måldatabasens domän eller värdadress aktivt registreras i en explicit definierad, namngiven Bridge-pool.
- Drivrutinens tillgänglighet: För databasredigeringsscenarier måste de matchande databasdrivrutinerna som krävs av målinfrastrukturen installeras manuellt direkt på den fysiska värddator som kör den aktiva Bridge-klienten.
- Proxy- och nätverksregler: I specialiserade eller begränsade konfigurationer för privata moln kan du behöva publicera datakällorna. Mer information finns i [Ansluta till privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm) .
- Tidsgränser för sessioner: Alla webbredigeringsinteraktioner, sessioner med datafrågor och kraftiga analysändringar på webben omfattas fortfarande av Tableau Clouds standardgränser, inklusive en tidsgräns på två timmar.

### Fel under webbredigering med Bridge

Felmeddelanden som visas vid webbredigeringsfel kanske inte tydligt anger något Bridge-relaterat problem. Vanliga scenarier är följande:

- Ett nätverks- eller inloggningsfel (till exempel ”A network-related or instance-specific error has occurred”, ett nätverksrelaterat eller instansspecifikt fel har inträffat, eller ”Login timeout expired”, tidsgränsen för inloggning har gått ut) kan indikera att Tableau Cloud gjort ett direkt anslutningsförsök istället för att dirigera via Bridge. Kontrollera att Bridge-klienten är ansluten och tilldelad rätt pool.
- Ett fel av typen **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POO** anger att inga Bridge-agenter har tilldelats den namngivna pool som konfigurerats för platsen. Tilldela en aktiv Bridge-klient för att lösa detta.
- Om knappen **Redigera datakälla** är nedtonad använder datakällan en icke-namngiven koppling som för närvarande saknar stöd för redigering via webbredigering.

## Bridge för Linux

Tableau Bridge har stöd för ett Linux-baserat operativsystem designat för behållarbelastningar. Exempel på begränsningar och skillnader:

- Bridge för Linux har inte stöd för äldre scheman.
- Bridge för Linux körs i bakgrunden, vilket motsvarar serviceläget i Tableau Bridge på Windows.
- Om du vill spara loggfiler kopierar du filerna eller mapparna mellan din Docker-behållare och ditt lokala filsystem.
- För närvarande installeras Bridge för Linux genom att köra kommandon i en körbar behållare med hjälp av Docker-körbara filer.
- Bridge för Linux har inte stöd för Windows-integrerad autentisering.
- Bridge för Linux har bara stöd för Exchange-kopplingar som har en Linux-drivrutin.

### Ansluta till platta filer och filbaserade extrakt

Från och med februari 2025 kan du konfigurera Bridge för Linux till att ansluta till fjärresurser.

Till skillnad från arbetsböcker, som ibland kan ”Inkludera externa filer” som en statisk uppladdning, kräver publicerade datakällor som anslutits till platta filer Tableau Bridge för all uppdateringsaktivitet:

- Tableau Cloud har inte stöd för inbäddning av fysiska platta filer i en fristående publicerad datakälla.
- När du publicerar ska du se till att datakällan hänvisar till en fullständig UNC-sökväg (t.ex. \\\\InternalServer\\Data\\file.xlsx). Om ”Inkludera externa filer” väljs under publiceringen av en fristående källa kan resultatet bli att Bridge söker efter filen i en tillfällig molnkatalog som inte finns, vilket kan orsaka uppdateringsfel.

Lämna alltid ”Inkludera externa filer” avmarkerat när du publicerar fristående datakällor avsedda för Bridge-uppdatering.

![](/tableau/current/sv-se/online/sv-se/Img/to_bridge_liinux_map_drive_557x470.png "till")

#### Anpassa fjärresurser

1. Skapa och ställ in åtkomstbehörigheter för fjärresursen. Till exempel `SharedWB_1`. Den resulterande UNC-sökvägen för den här datorn, host1, skulle vara `//host1/SharedWB_1`.
2. Montera fjärresursen i det lokala filsystemet på värddatorn där du kör Bridge-klienten. Till exempel `/mnt/remotes/H1_WB`.
3. Skapa en UNC-karta i en textfil med formatet: `//<remote UNC>:/<local mount>`. Till exempel `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Konfigurera fjärresursen för Docker-innehållet genom att inkludera följande innehåll i Docker-filen. Exemplet på fjärresurskonfigurationen nedan motsvarar diagrammet ovan.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Bridge-klienten läser med jämna mellanrum från UNC-kartfilen för att kontrollera om det förekommer ändringar. Behåll dina monterade kataloger och platsen för UNC-kartfilen i samma katalog för att undvika att Bridge startas om efter eventuella ändringar.
5. Kör följande för att slutföra konfigurationen:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Autentisering

Alternativet Ansluten klient måste vara aktiverat för att platsen ska tillåta att Bridge-klienter körs oövervakade och om det är aktiverat måste det ha stöd för flerfaktorsautentisering med Tableau-autentisering. Om anslutna klienter inaktiveras för platsen kan Bridge endast stödja autentisering via användarnamn och lösenord till Tableau.

**OAuth**

- Tableau Bridge för Windows och Bridge för Linux har inte stöd för OAuth för Azure SQL, Azure Synapse och Dremio.
- OAuth med inbäddade datakällor och publicerade datakällor för Google Drive och OneDrive stöds.
- När du använder din egen identitetsprovider med Amazon Athena-kopplingen måste du konfigurera OAuth-klientens konfigurationsfil. Se [Använda din egen identitetsprovider (IdP) med Amazon Athena](https://help.tableau.com/current/pro/desktop/sv-se/amazon_athena_idp.htm).

**Windows-autentisering**

Windows-användarkontot måste vara medlem i den lokala administratörsgruppen för att köra klienten i tjänstläge. Om användaren inte är lokal administratör kan de köra Bridge-klienten i programläge, men de måste förbli inloggade på Windows-datorn.

**Kerberos**

Bridge för Windows stöder integrerad Windows-autentisering via ”kör som”-kontot för både filer och vissa databaser.

**Obs!**Tableau Bridge har inte stöd för SQL-impersonering med inledande SQL.

## Andra artiklar i det här avsnittet