---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fdef2f4d302e289ecc8390a1386e366001d1912011bd1fe5e9ebe2986abdef6
title: Vanliga frågor om Tableau Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_faq.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50f1a4335ca85d481f87a60d18b9001b1e7e0e6e84928ce212588088f304824a
description: Frequently asked questions about Tableau Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Vanliga frågor om Tableau Bridge

Hitta svar på vanliga frågor om Tableau Bridge.

## Grunderna i Bridge

### Vad är Tableau Bridge?

Tableau Bridge är en proxyklient som körs på en dator i nätverket och används för att ansluta privata nätverksdata till Tableau Cloud. Bridge installeras bakom organisationens brandvägg. Programmet kan komma åt data i lokala och virtuella moln (isolerade privata moln som finns i ett offentligt moln) via en etablerad och säker utgående anslutning från data till Tableau Cloud.

Se [Använda Tableau Bridge](https://help.tableau.com/current/online/sv-se/data_fresh_sync_section.htm).

### Vad använder du Tableau Bridge till?

Om en del av eller alla data finns lokalt eller i ett virtuellt moln bakom brandväggen kan du använda Bridge för att på ett säkert sätt komma åt och ansluta data till Tableau Cloud. Data kan vara .csv-filer i ett privat nätverk eller lagras i ett datalager.

Bridge håller även data aktuella. Om du har en visualisering som måste uppdateras när data ändras kan Bridge hålla data uppdaterade i Tableau Cloud, antingen genom att uppdatera extrakt automatiskt eller genom att skicka live-begäranden till de lokala datakällorna.

### Vad kostar Tableau Bridge?

Tableau Bridge är en kostnadsfri klient som stöds och som används med Tableau Cloud.

### Vilka är de operativsystem som stöds och minimikraven för maskinvara för Tableau Bridge?

Bridge stöds på 64-bitars Windows-datorer och Linux. För Bridge för Linux måste du skapa en anpassad Docker-avbildning. Mer information om minimikraven på maskinvara finns i [Rekommenderad programvara och maskinvara](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#system).

### Behöver vi en separat installation av Tableau Bridge för varje Tableau Cloud\-plats?

Ja. Tableau Bridge kan endast ansluta till en Tableau Cloud\-plats vid en given tidpunkt. Tableau rekommenderar att Bridge-klienten installeras bakom brandväggen på en dedikerad virtuell dator, så att den inte konkurrerar med resurser från andra program. Endast en klient kan installeras per dator. Mer information finns i [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm).

### Kan jag använda Bridge även om jag kan ansluta till data direkt från Tableau Cloud?

Du behöver inte använda Bridge om Tableau Cloud kan komma åt data direkt. Bridge fungerar som en proxy och beroende på genomströmning är det möjligt att Bridge kommer att vara långsammare än en direkt anslutning till datakällan.

### Hur installerar jag Bridge?

(Windows) Ladda ner installationsprogrammet från sidan [Nedladdningar](https://www.tableau.com/sv-se/support/releases/bridge?_ga=2.221107416.1990179398.1663001829-720568525.1657234993) och följ anvisningarna i [Installera Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm). Läs mer i [Rekommenderad programvara och maskinvara](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#system).[](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm#system)

(Linux) Du måste skapa en anpassad Docker-avbildning, installera RPM-paketet och därefter köra Bridge inifrån behållaravbildningen för att använda Bridge för Linux.

## Säkerhet

### Hur skyddar Bridge data?

All trafik mellan Bridge och Tableau Cloud skyddas med TLS. Bridge gör en inledande utgående anslutning och all kommunikation initieras bakom en brandvägg med portarna 80 och 443. Efter den första utgående anslutningen är kommunikationen dubbelriktad. Data som överförs till och från Tableau Bridge krypteras. Bridge använder följande protokoll, beroende på vilken typ av anslutning som används av innehållet:

- För liveanslutningar och extraktuppdateringar som använder uppdateringsscheman för Bridge, säkra WebSockets (wss://).
- För extraktuppdateringar som använder Bridge-scheman (äldre version) används HTTP Secure (https://).

För att säkerställa att dina data endast överförs till Tableau Cloud kan du implementera domänbaserad filtrering på utgående anslutningar (filtrering vid proxy för vidarebefordran) från Bridge-klienten.

Läs mer i [Säkerhet i Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_security.htm).

### Finns det andra sätt att skydda data?

Du kan använda godkännandelistor för att identifiera platser som har åtkomst till dina data och utesluta platser som inte ingår i listan. Vissa datakällor är alltid molnbaserade, t.ex. Amazon Athena, Redshift, Azure SQL Database och Google Cloud SQL. I dessa fall förväntar sig Tableau Cloud att ansluta direkt via IP-godkännandelistor som standard när den inbyggda kopplingen används.

Det går att konfigurera Tableau Bridge att använda molnbaserade datakällor om data är isolerade från internet i ett privat undernät (varför IP-godkännandelistor inte är ett alternativ).

### Vilka behörigheter behöver jag?

- Du behöver åtkomst till det Tableau Cloud\-konto som används för att logga in på Tableau Bridge-klienten och platsen som är associerad med datan.
- Om du vill tilldela Bridge-klienten till en pool (antingen en standardpool eller en namngiven pool) behöver du antingen rollen Platsadministratör – Creator eller Platsadministratör – Explorer.
- Så här kör du uppdatering av extrakt:
    - För uppdateringsscheman för Bridge behöver användaren Creator eller Explorer (kan publicera). Bridge-klienten måste konfigureras korrekt av platsadministratören.
    - För äldre Bridge-scheman: Eftersom schemat måste tilldelas till en viss Bridge-klient måste användaren antingen vara ägare till den Bridge-klienten (om kunden endast har behörigheten Creator eller Explorer (kan publicera)) eller vara platsadministratör.
- Rollerna Creator eller Explorer (kan publicera) och Data Management-licens krävs för att publicera virtuella anslutningar och uppdatera data med Bridge.
- (Windows) Windows-kontot som kör Bridge måste ha åtkomst till alla datakällor som ansluts till.
- (Windows) Windows-användarkontot måste vara medlem i den lokala administratörsgruppen för att köra klienten i tjänstläge. Om användaren inte är lokal administratör kan de köra Bridge-klienten i programläge, men de måste förbli inloggade på Windows-datorn.

### Vilka inloggningsuppgifter används för åtkomst till data?

För extrakt med äldre Bridge-scheman ska åtkomstinformation vara inbäddad i Bridge-klienten. Bridge-klientens ägare måste logga in på Windows-datorn och ange inloggningsuppgifterna manuellt. Den här processen gör att inloggningsuppgifter för databas lagras på datorn med hjälp av Windows Autentiseringshanteraren.

För uppdateringsscheman för Bridge kan inloggningsuppgifterna bäddas in för den publicerade datakällan i Tableau Cloud.

För datakällor som nås via Windows-autentisering finns det inga inloggningsuppgifter att bädda in, men det Windows-konto som Bridge körs under måste ha tillgång till källdatabasen.

Tableau Bridge har stöd för OAuth vid anslutning till privata data som använder OAuth och offentliga data som använder OAuth när programmet är anslutet till privata data. Både sparade inloggningsuppgifter och kopplingar för hanterade nyckelringar stöds av OAuth – funktionstypen varierar beroende på vilken koppling som används. Bridge stöder både live- och extraktuppdateringar för datakällor med OAuth-autentisering.

**Obs!** Stöd för uppdateringstoken för engångsbruk (kallas ibland engångsuppdateringstoken, rullande uppdateringstoken eller rotation av uppdateringstoken) för OAuth-anslutningar har lagts till i Tableau Cloud version 2025.2 (sommaren 2025) och i Tableau Server version 2025.3 och kan användas om datakällans identitetsprovider har stöd för det. Dessa stöds ännu inte för Tableau Bridge-anslutningar till Tableau Cloud. Om du använder den externa OAuth-konfigurationen för anslutningen finns mer information i [dokumentationen om konfiguration och användning av OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-konfigurationsdokument") på GitHub (på engelska).

Tableau Bridge har stöd för integrerad Windows-autentisering som använder Kerberos. Läs mer i [Integrerad Windows-autentisering](https://learn.microsoft.com/en-us/aspnet/web-api/overview/security/integrated-windows-authentication) (på engelska). Bridge har emellertid inte stöd för anslutningar som använder Kerberos som fristående autentisering.

### Vilka är kraven på flerfaktorsautentisering?

Om flerfaktorsautentisering (MFA) är aktiverat med Tableau-autentisering måste alternativet Ansluten klient vara aktiverat för att platsen ska tillåta att Bridge-klienter körs oövervakade och om det är aktiverat måste det ha stöd för flerfaktorsautentisering med Tableau-autentisering. Om anslutna klienter inaktiveras för platsen kan Bridge endast stödja autentisering via användarnamn och lösenord till Tableau.

Läs mer i [Öppna platser från anslutna klienter](https://help.tableau.com/current/online/sv-se/to_connected_clients.htm#bridge).

## Anslutningar

### Vilka anslutningstyper har Bridge stöd för?

**Extraktanslutning**: När datakällor eller virtuella anslutningar använder extrakt för att ansluta till privata nätverksdata kan Bridge användas för att utföra schemalagda uppdateringar av de extrakten. Läs mer i [Ytterligare krav för extraktanslutningar](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#conn_extract).

**Live-anslutning**: Bridge har stöd för datakällor eller virtuella anslutningar med liveanslutningar till ett privat nätverk. Om innehållsägaren publicerar en datakälla eller virtuell anslutning som använder en direktanslutning till data som Tableau Cloud detekterar inte kan nås direkt, används liveförfrågningar för att hålla innehållet uppdaterat. Läs mer i [Ytterligare krav för liveanslutningar](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#conn_live).

Den typ av data som Bridge kan stödja faller inom en av följande kategorier:

- Relationsdata
- Fildata, inklusive Excel-, text- och statistikfiler (.sas7bdat).
- Privata molndata, inklusive Amazon Redshift, Teradata och Snowflake. Mer information finns i [Ansluta till privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm)
- (Begränsad) JDBC-data.
- (Begränsad) ODBC-data.
- Webbdatakoppling 2.0 SDK. Mer information finns i [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm).
- Data som används i en datakälla med flera anslutningar (dvs. datakällor som innehåller en korsdatabaskoppling) när alla kopplingar stöds av Bridge. Läs mer i [Uppdatera korsdatabaskopplade datakällor på Tableau Bridge](https://kb.tableau.com/articles/HowTo/refreshing-federated-multi-connection-data-sources-on-tableau-bridge?lang=sv-se) i Tableaus kunskapsbas.

### Vilka anslutningstyper stöds inte av Bridge?

Kopplingar som inte stöds:

- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse
- Vissa kopplingar (.taco) som har skapats med [Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/) och kopplingar som är tillgängliga via [Tableau Exchange](https://exchange.tableau.com/connectors). Se [Anslutningar och datatyper](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm#Connecto).

Anslutningstyper som inte stöds:

- Liveanslutningar till filbaserade data (Excel, .csv osv.)
- Liveanslutningar till Google Cloud SQL, OData, Progress OpenEdge och Tableau-extrakt
- Alla anslutningar till kubbaserade data
- Snowflake vid användning med virtuella anslutningar

### Kan Bridge ställas in för att köras kontinuerligt?

(Windows) Bridge kan köras i två olika lägen: programläge och tjänstläge. Tableau rekommenderar att Bridge körs i tjänstläge. Om klienten har konfigurerats för att köras i tjänstläge behöver du inte vara inloggad på den dator som kör klienten, men datorn måste vara påslagen. Som standard körs klienten som ett program. Det innebär att Windows-användaren måste vara inloggad på datorn där klienten körs för att schemalagda uppdateringar ska slutföras. Efter inloggning öppnas Bridge-klienten från systemfältet.

(Linux) Bridge för Linux körs i bakgrunden i Linux, vilket motsvarar serviceläget i Tableau Bridge på Windows.

Läs mer i [Program- kontra tjänstläge](https://help.tableau.com/current/online/sv-se/to_bridge_client.htm#application--versus-service-mode).

### Kan jag ansluta till en datakälla inbäddad i en arbetsbok?

Ja. Tableau Bridge har stöd för publicering av en arbetsbok direkt till Tableau Cloud med hjälp av inbäddade datakällor.

## Belastningsutjämnning och poolning

### Hur kan jag belastningsutjämna datauppdateringar med Bridge?

Du kan konfigurera en pool för att fördela datauppdateringsuppgifter mellan tillgängliga Bridge-klienter. Pooler mappas till domäner, vilket gör att du kan dedikera pooler för att hålla specifika data aktuella och upprätthålla säkerhet genom att begränsa åtkomst till skyddade domäner i det privata nätverket.

Läs mer i [Konfigurera Bridge-klientpoolen](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

## Skalning och distribution

### Hur kan jag skala med Bridge?

Som utgångspunkt rekommenderar vi att du initialt konfigurerar minst två Tableau Bridge-klienter för redundans och i många Bridge-driftsättningar krävs mer än en Bridge-klient för att stödja behoven av datauppdateringar.

Bridge har stöd för upp till 10 samtidiga extraktuppdateringar av publicerade datakällor som standard. Det här värdet kan ändras baserat på arbetsbelastning och maskinvarukrav. Se [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm). Fastställ hur många extrakt från publicerade datakällor som behövs i det tillgängliga tidsfönstret. I många fall finns det flera koncentrerade tidsblock när extrakt måste ske. Du behöver tillräckligt många Bridge-klienter för att slutföra alla nödvändiga extraktuppdateringar inom tidsfönstret. Om du till exempel måste köra 7-timmars extraktuppdateringar och du har ett 4-timmarsfönster att köra dem i är det rimligt att använda 2 Bridge-klienter.

Bridge har stöd för 16 live-frågor per klient. Bestäm antalet samtidiga användare. Platsadministratörer kan övervaka trafiken till datakällor med liveanslutningar med hjälp av en inbyggd administratörsvy i Tableau Cloud. Detta ger en överblick över hur ofta åtkomst till särskilda datakällor med liveanslutningar sker.

Som en del av pilotprojektet och distributionen bör du övervaka användningen över tid.

Läs mer i [Planera driftsättningen av Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_scale.htm).

## Övervakning

### Hur kan jag övervaka Bridge?

Du kan använda administratörsvyn för [Trafik till Bridge-anslutna datakällor](https://help.tableau.com/current/online/sv-se/adminview_bridge_datasources.htm) för att se användning av datakällor med liveanslutningar. Den här vyn kan hjälpa dig att avgöra vilka datakällor som används mest och vilka som används mindre ofta.

Administratörsvyn för [Bridge-extrakt](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm) registrerar de senaste 30 dagarnas uppdateringsaktivitet av Tableau Bridge. Endast jobb som har startats av Bridge-klienten har en post i administratörsvyn Bridge-extrakt.

På sidan Jobb kan du hovra över schemalagda jobb som pågår eller har slutförts för att visa information om den Bridge-klient och pool som använts för jobbet.

Händelseinformation om Tableau Bridge-jobb visas också i aktivitetsloggen. Läs [bridge\_job](https://help.tableau.com/current/online/sv-se/activity_log_schema.htm#bridge-job) i avsnittet Referens för platshändelsetyper i aktivitetsloggen.