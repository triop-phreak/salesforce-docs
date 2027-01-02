---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 923109bf9104a52e81da3b85e39f7010d52897e2ebd563bff6c7e0d25e9d028f
title: OAuth-anslutningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/protected_auth.md
canonical_url: https://help.tableau.com/current/online/sv-se/protected_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09c1813c7fb18df76e00972b2bbec687d4524478815a65254e958551b1793a4d
description: Use OAuth connections to avoid storing database credentials in Tableau.
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# OAuth-anslutningar

Ett alternativ till att lagra känsliga inloggningsuppgifter för databaser i Tableau Cloud eller Tableau Server är att skapa anslutningar med hjälp av **OAuth 2.0**\-standarden. Följande kopplingar stöder OAuth-autentisering: 

- Amazon Athena
- Anaplan
- Azure Data Lake Storage Gen2, Azure SQL, Azure Synapse
- Box
- Esri ArcGIS-server
- Databricks
- Denodo
- Dremio
- Dropbox
- Google Ads, Google Analytics, Google BigQuery, Google Drive
- Impala
- LinkedIn Sales Navigator
- Marketo
- OneDrive och SharePoint Online
- Oracle Eloqua
- QuickBooks Online
- Salesforce, Salesforce CDP
- SAP HANA
- ServiceNow ITSM
- Snowflake

När användare loggar in till data med en koppling som använder OAuth omdirigeras de från Tableau till autentiseringsleverantörens inloggningssida. Efter att användarna har uppgett sina inloggningsuppgifter och auktoriserat Tableau att komma åt deras data skickar autentiseringsleverantören en **åtkomsttoken** till Tableau som unikt identifierar Tableau och användarna. Denna åtkomsttoken används för att ge användarna tillgång till data. Mer information finns i [Översikt över OAuth-processen](#Overview) nedan.

Här är några av fördelarna med att använda OAuth-baserade anslutningar:

- **Säkra:** Tableau Cloud får aldrig tillgång till inloggningsuppgifterna för databasen och de lagras aldrig där, och åtkomsttoken kan endast användas av Tableau genom och åt användarna.
- **Smidiga:** I stället för att behöva bädda in datakällans ID och lösenord på flera ställen kan du använda en token för en viss dataleverantör för alla publicerade arbetsböcker och datakällor som använder den dataleverantören.
    
    **Obs!** För liveanslutningar till Google BigQuery-data kan varje arbetsboksanvändare tilldelas en unik åtkomsttoken som användarnamn, i stället för att man delar på ett enda användarnamn och lösenord.

## Översikt över OAuth-processen

Följande steg beskriver ett arbetsflöde i Tableau-miljön där OAuth-processen anropas.

1. En användare utför en åtgärd som kräver åtkomst till en molnbaserad datakälla.
    
    Du kan till exempel öppna en arbetsbok som publicerats till Tableau Cloud.
2. Tableau dirigerar användaren till molndataleverantörens inloggningssida. I informationen som skickas till dataleverantören identifieras Tableau som den plats som begäran kommer från.
3. När användaren loggar in för att få åtkomst till data uppmanas han eller hon att bekräfta att Tableau Cloud har tillåtelse att komma åt data.
4. När användaren har bekräftat detta skickar dataleverantören en åtkomsttoken till Tableau Cloud.
5. Tableau Cloud visar arbetsboken och data för användaren.
    
    ![Ett diagram över dataflödet mellan din bärbara dator, Tableau Cloud och din databas.](/tableau/current/sv-se/online/sv-se/Img/protected_auth_online.png)

**Obs!** Stöd för uppdateringstoken för engångsbruk (kallas ibland engångsuppdateringstoken, rullande uppdateringstoken eller rotation av uppdateringstoken) för OAuth-anslutningar har lagts till i Tableau Cloud version 2025.2 (sommaren 2025) och i Tableau Server version 2025.3 och kan användas om datakällans identitetsprovider har stöd för det. Dessa stöds ännu inte för Tableau Bridge-anslutningar till Tableau Cloud. Om du använder den externa OAuth-konfigurationen för anslutningen finns mer information i [dokumentationen om konfiguration och användning av OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-konfigurationsdokument") på GitHub (på engelska).

Följande användarrelaterade arbetsflöden har stöd för OAuth-processen:

- Skapa en arbetsbok och ansluta till datakällan från Tableau Desktop eller från Tableau Cloud.
- Publicera en datakälla från Tableau Desktop.
- Logga in på en Tableau Cloud\-plats från en godkänd _klient_, t.ex. Tableau Mobile eller Tableau Desktop.
- Använda Tableau Bridge för att komma åt lokala data. Läs mer i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm#authentication).

## Kopplingar med sparade inloggningsuppgifter som standard

_Sparade inloggningsuppgifter_ syftar på den funktion som Tableau Cloud använder för att lagra användartoken för OAuth-anslutningar. Den här funktionen gör att användarna kan spara OAuth-inloggningsuppgifterna i sina Tableau Cloud\-användarprofiler. När inloggningsuppgifterna har sparats behöver användarna inte ange dem vid efterföljande publicerings-, redigerings- eller uppdateringsåtgärder via kopplingen.

**Obs!** När du redigerar Tableau Prep-flöden på webben kan du ändå bli ombedd att autentisera dig igen.

Alla kopplingar som stöds visas under Sparade inloggningsuppgifter för datakällor på sidan Mina kontoinställningar i Tableau Cloud. Användarna hanterar sina sparade autentiseringsuppgifter för varje koppling.

### Åtkomsttoken för dataanslutningar

Du kan bädda in inloggningsuppgifter baserat på åtkomsttoken med dataanslutningar om du vill ge direkt åtkomst efter den första autentiseringsprocessen. En åtkomsttoken är giltig tills den tas bort av en Tableau Cloud\-användare eller återkallas av dataleverantören.

Det kan hända att antalet åtkomsttoken som leverantören av datakällan tillåter överskrids. När en användare skapar en ny token används i så fall tiden sedan den senaste åtkomsten för att avgöra vilken token som ska återkallas för att göra plats för den nya.

### Åtkomsttoken för autentisering från godkända klienter

När användarna har loggat in för första gången och angett sina inloggningsuppgifter tillåter Tableau Cloud\-platser som standard att användarna ansluter till platser direkt från godkända Tableau-klienter. Vid den här typen av autentisering används även OAuth-åtkomsttoken för att lagra användarnas inloggningsuppgifter på ett säkert sätt.

Mer information finns i [Öppna platser från anslutna klienter](https://help.tableau.com/current/online/sv-se/to_connected_clients.htm).

## Standardkopplingar för hanterade nyckelringar

_Hanterad nyckelring_ är den funktion som leverantören använder för att generera OAuth-token för Tableau Cloud, som sedan delas av alla användare på samma plats. Första gången en användare publicerar en datakälla uppmanas han eller hon att ange inloggningsuppgifterna för datakällan. Tableau Cloud skickar inloggningsuppgifterna till leverantören av datakällan som skickar tillbaka OAuth-token som Tableau Cloud kan använda för användarens räkning. Vid efterföljande publiceringsåtgärder används den OAuth-token som lagrats av Tableau Cloud för samma klass och användarnamn så att användaren inte behöver ange OAuth-inloggningsuppgifterna. Om lösenordet för datakällan ändras upprepas den föregående processen och den gamla token ersätts med en ny token i Tableau Cloud.

Ingen ytterligare OAuth-konfiguration av Tableau Cloud krävs för standardkopplingar för hanterade nyckelringar:

- Google Analytics, Google BigQuery och Google Kalkylark (inaktuella i mars 2022)
- Salesforce

## Konfigurera anpassad OAuth

Som platsadministratör kan du från och med 2021.2 konfigurera en anpassad OAuth-klient för varje OAuth-dataleverantör (koppling) som stöds om du vill åsidosätta de förkonfigurerade OAuth-klientinställningarna för din plats. En anpassad OAuth-klient är en bra lösning om du behöver säkra anslutningar till data som kräver unika OAuth-klienter.

När en anpassad OAuth-klient har konfigurerats ignoreras standardkonfigurationerna och alla nya OAuth-inloggningsuppgifter som skapas på platsen använder den anpassade OAuth-klienten som standard.

**Viktigt:** Befintliga OAuth-inloggningsuppgifter som skapats innan den anpassade OAuth-klienten konfigurerades kan användas tillfälligt men både platsadministratörer och användare måste uppdatera sparade inloggningsuppgifter för att säkerställa oavbruten åtkomst till data.

### Steg 1: Förbereda klient-ID:t, klienthemligheten och omdirigerings-URL:en för OAuth

Innan du kan konfigurera den anpassade OAuth-klienten måste du samla in informationen som anges nedan. När du har gjort det kan du konfigurera den anpassade OAuth-klienten för alla OAuth-kopplingar som stöds.

- **Klient-ID och klienthemlighet för OAuth:** Börja med att registrera OAuth-klienten med dataleverantören (kopplingen) för att hämta klient-ID:t och klienthemligheten. Här är några exempel på kopplingar som stöds:
    
    - Azure Data Lake Storage Gen2, Azure SQL Database, Azure Synapse
    - Databricks
    - Dremio
    - Dropbox
    - Google Analytics, Google BigQuery, Google Kalkylark (inaktuella i mars 2022)
    - Impala
    - Intuit QuickBooks Online
    - Salesforce, Salesforce CDP
    - Snowflake (mer information finns i [OAuth Configuration and Usage](https://tableau.github.io/connector-plugin-sdk/docs/oauth) i Tableau Connector SDK-dokumentationen \[på engelska\])
- **Omdirigerings-URL:** Notera vilken podd din Tableau Cloud-plats finns på för att vara säker på att du anger rätt omdirigerings-URL i registreringsprocessen i **Steg 2**. Omdirigerings-URL:en har följande format:
    
    https://<din\_podd>.online.tableau.com/auth/add\_oauth\_token
    
    Till exempel https://us-west-2b.online.tableau.com/auth/add\_oauth\_token
    
    **Obs!** Mer information om poddar finns på sidan [Salesforce Trust](https://status.salesforce.com/products/tableau).
    
    Om du har konfigurerat en anpassad domän för platsen måste OAuth-klienten använda den anpassade domänen som omdirigerings-URL. Om den anpassade domänen till exempel är ”analys.exempel.se” är omdirigeringsadressen ”https://analys.exempel.se/auth/add\_oauth\_token”. Mer information finns i [Använda en anpassad domän med Tableau Cloud](https://help.tableau.com/current/online/sv-se/custom_domain.htm).

### Steg 2: Registrera klient-ID:t och klienthemligheten för OAuth

Följ stegen som beskrivs nedan för att registrera den anpassade OAuth-klienten på din plats.

1. Logga in till Tableau Cloud med hjälp av inloggningsuppgifterna för platsadministratören och gå till sidan Inställningar.
2. Klicka på knappen Lägg till OAuth-klient under Register för OAuth-klienter.
3. Ange nödvändig information, inklusive information från **Steg 1** ovan:
    
    **Obs!** Lämna fältet URL för OAuth-instans tomt såvida du inte använder flera OAuth-klienter.
    
    1. Välj ett värde för databasklassen i Anslutningstyp som motsvarar den koppling vars anpassade OAuth-klient du vill konfigurera.
    2. För Klient-ID, Klienthemlighet och Omdirigera URL ska du ange informationen som du förberedde i **Steg 1** ovan.
    3. Klicka på knappen Lägg till OAuth-klinet för att slutföra registreringsprocessen.
    
    ![Ett formulär för att skapa en OAuth-klient, inklusive fält för anslutningstyp, URL för OAuth-instans, klient-ID, klienthemlighet och omdirigerings-URL.](/tableau/current/sv-se/online/sv-se/Img/oauth_custom.png)
4. (Valfritt) Upprepa steg 3 för andra kopplingar.
5. Klicka på knappen Spara längst ned eller högst upp på sidan Inställningar för att spara ändringarna.

### Steg 3: Validera och uppdatera sparade inloggningsuppgifter

För att säkerställa oavbruten åtkomst till data måste du (och platsens användare) ta bort de tidigare sparade inloggningsuppgifterna och lägga till dem igen för att den anpassade OAuth-klienten ska användas i stället för OAuth-standardklienten.

1. Gå till sidan Mina kontoinställningar.
2. Gör följande under Sparade inloggningsuppgifter för datakällor:
    
    1. Klicka på Ta bort bredvid befintliga sparade inloggningsuppgifter för den koppling vars anpassade OAuth-klient du konfigurerade i **Steg 2** ovan.
    2. Klicka på Lägg till bredvid samma koppling och följ anvisningarna för att 1) ansluta till den anpassade OAuth-klienten som du konfigurerade i **Steg 2** ovan och 2) spara de senaste inloggningsuppgifterna.

### Steg 4: Meddela användarna att de ska uppdatera sina sparade autentiseringsuppgifter

Glöm inte att meddela platsens användare att de ska uppdatera sina sparade inloggningsuppgifter för den dataleverantör vars anpassade OAuth-klient du konfigurerade i **Steg 2** ovan. Platsanvändare kan uppdatera sina sparade inloggningsuppgifter genom att följa stegen som beskrivs i [Uppdatera sparade inloggningsuppgifter](https://help.tableau.com/current/online/sv-se/manage_stored_credentials.htm#oauth_update_credentials).

## Andra artiklar i det här avsnittet