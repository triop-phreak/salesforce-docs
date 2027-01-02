---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7246f4f0f419689091b9c122902600b2131469ae945f96f2bde390c7d352c628
title: Konfigurera Azure AD för OAuth och modern autentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/config_oauth_azure_ad.md
canonical_url: https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4b468cc780549c45de59460c244e56bd37b026c273af19f95f578b898256156
description: Configure Azure AD OAuth and modern authentication for Azure and Microsoft connectors in Tableau Server.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Azure AD för OAuth och modern autentisering

Kopplingarna för Azure Synapse, Azure SQL-databasen, Azure Databricks, Azure Data Lake Gen2, OneDrive, SharePoint Online och SharePoint-listor (JDBC) har stöd för autentisering via Azure AD med konfiguration av en OAuth-klient för Tableau Server.

**Obs!** Uppdateringstoken för engångsbruk (kallas även rullande eller roterande uppdateringstoken) stöds för närvarande inte för Azure/Entra ID OAuth-anslutningar till Tableau. Stöd för dessa token planeras för en framtida version.

**Obs!** OAuth-stöd för Azure AD är endast tillgängligt på [Microsoft SQLServer-drivrutinversion 17.3](https://docs.microsoft.com/sv-se/sql/connect/odbc/using-azure-active-directory?view=sql-server-ver15) och senare.

## Steg 1: Registrera Oauth-klienten för Azure

Följ stegen nedan för att registrera och konfigurera en OAuth-applikation för Azure under en specifik Azure-klient.

1. Logga in på [Azure-portalen](https://portal.azure.com/).
2. Om du har åtkomst till flera klienter ska du välj den där du vill registrera ett program.
3. Sök efter och välj **Azure Active Directory** .
4. Välj **Programregistreringar**, under **Hantera**, och sedan **Ny registrering**.
5. Ange ”Tableau Server OAuth” eller liknande värde under **Namn**.
6. Välj vem som kan använda det här programmet under fältet **Kontotyper som stöds** på programmets registreringssida.

**Obs!** Om du vill använda programmets klient-ID och klientens hemliga värde för konton på en annan klient väljer du det andra alternativet (Flera klienter).

8. I fältet **Omdirigerings-URI** (valfritt) väljer du **Webb** och skriver sedan serverns internetadress följt av strängen `/auth/add_oauth_token` i slutet.

Till exempel: `https://your_server_url.com/auth/add_oauth_token`

10. Välj **Registrera**. När registreringen är slutförd visar Azure-portalen rutan Översikt för programregistreringen och denna inkluderar dess program-ID (klient). Det här värdet kallas även _klient-ID_ och identifierar programmet på Microsofts identitetsplattform.
11. Kopiera ID:t då det kommer att användas som fältet `[your_client_id]` i följande steg.
12. Välj **Certifikat och hemligheter** i det vänstra fältet och välj sedan **Ny klienthemlighet**.
13. Lägg till a beskrivning av hemligheten.
14. Markera **Livslängd på klientens hemlighet.**
15. Välj **Lägg till** och kopiera sedan det hemliga värdet. Det hemliga värdet kommer att användas som `[your_client_secret_value]` i följande steg.
16. Markera **API-behörigheter** i det vänstra fältet.
17. Välj **Lägg till behörigheter**.
18. Välj Microsoft Graph.
19. Välj Delegerade behörigheter.
20. Under Välj behörigheter markerar du alla OpenId-behörigheter (email, offline\_access, openid och profile).
21. Välj Lägg till behörigheter.
22. Lägg till ytterligare behörigheter. Följ stegen nedan för de kopplingar du aktiverar:
    - Azure SQL-databas
        1. Klicka på Lägg till en behörighet.
        2. Välj Mina API:er.
        3. Klicka på Azure SQL-databas och sedan på Delegerade behörigheter.
        4. Välj user\_impersonation och klicka sedan på Lägg till behörigheter.
    - OneDrive och SharePoint Online
    
    1. Klicka på Lägg till en behörighet.
    2. Välj Microsoft Graph.
    3. Klicka på Delegerade behörigheter.
    4. Under Välj behörigheter, i filtersökrutan, skriver du in och lägger till följande behörigheter:
    
    - Files.Read.All
    - Sites.Read.All
    - User.Read
    
    - SharePoint-listor (JDBC)
    
    1. Klicka på Lägg till en behörighet.
    2. Välj Microsoft Graph.
    3. Klicka på Delegerade behörigheter.
    4. Under Välj behörigheter, i filtersökrutan, skriver du in och lägger till User.Read-behörigheten.
    5. Klicka på Lägg till en behörighet igen.
    6. Välj SharePoint.
    7. Klicka på Delegerade behörigheter.
    8. Utöka delen AllSites och välj och lägg till AllSites.Manage-behörigheten.

## Steg 2: Konfigurera Tableau Server för Azure

Du måste köra ett TSM-kommando (Tableau Server Manager) för att konfigurera Tableau Server. En annan kommandouppsättning krävs för Azure Data Lake Storage Gen2 än det vanliga kommandot som används för Azure Synapse, Azure SQL-databasen och Databricks.

### Konfigurera OAuth-standardklient för Azure Data Lake Storage Gen2

Följande konfigurationsparametrar krävs för att konfigurera Tableau Server för Data Lake Storage Gen2:

- **Azure OAuth-klient-ID:** Klient-ID:t skapas under steg 1. Kopiera det här värdet för `[your_client_id]` i det första tsm-kommandot.
- **Azure OAuth-klientens hemliga värde:** Klientens hemliga värde skapas under steg 1. Kopiera det här värdet för `[your_client_secret_value]` i det andra tsm-kommandot.
- **Tableau Server-URL**: Ange URL-adressen för Tableau Server, till exempel `https://myco.com`. Kopiera det här värdet för `[your_server_url]` i det tredje tsm-kommandot.

Kör följande tsm-kommandon för att konfigurera Tableau Server OAuth för Azure Data Lake Storage Gen2:

- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Konfigurera standardklient för Azure Synapse, Azure SQL-databasen eller Databricks

Följande konfigurationsparametrar krävs för att konfigurera Tableau Server:

- **Azure OAuth-klient-ID:** Skapas under steg 1. Kopiera det här värdet för `[your_client_id]` i tsm-kommandot.
- **Azure OAuth-klientens hemliga värde:** Skapas under steg 1. Kopiera det här värdet för `[your_client_secret_value]` i det andra tsm-kommandot.
- **Tableau Server-URL**: Detta är URL:en för Tableau Server, till exempel `https://myco.com`.
- **Konfigurations-ID:** Värdet för parametern `oauth.config.id` i följande tsm-kommando. Giltiga värden:
    - Azure Synapse: `azure_sql_dw`
    - Azure SQL-databas: `azure_sqldb`
    - Databricks: `databricks`

Kör följande tsm-kommando för att konfigurera Azure AD för Azure Synapse, Azure SQL-databasen eller Databricks. Använd för att t.ex. ställa in Azure Synapse:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### Konfigurera en OAuth-standardklient för OneDrive och SharePoint Online

Följande konfigurationsparametrar krävs för att konfigurera Tableau Server för OneDrive och SharePoint Online:

- **Azure OAuth-klient-ID:** Klient-ID:t skapas under steg 1. Kopiera det här värdet för \[your\_client\_id\] i det första tsm-kommandot.
- **Azure OAuth-klientens hemliga värde:** Klientens hemliga värde skapas under steg 1. Kopiera det här värdet för \[your\_client\_secret\_value\] i det andra tsm-kommandot.
- **Tableau Server-URL**: Detta är URL:en för Tableau Server, till exempel `https://myco.com`. Kopiera det här värdet för \[your\_server\_url\] i det tredje tsm-kommandot.

Kör följande tsm-kommandon för att konfigurera Tableau Server OAuth för OneDrive och SharePoint Online:

- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Konfigurera en OAuth-standardklient för SharePoint-listor (JDBC)

Följande konfigurationsparametrar krävs för att konfigurera Tableau Server för SharePoint-listor (JDBC):

- **Azure OAuth-klient-ID:** Klient-ID:t skapas under steg 1. Kopiera det här värdet för \[your\_client\_id\] i det första tsm-kommandot.
- **Azure OAuth-klientens hemliga värde:** Klientens hemliga värde skapas under steg 1. Kopiera det här värdet för \[your\_client\_secret\_value\] i det första tsm-kommandot.
- **Tableau Server-URL**: Detta är URL:en för Tableau Server, till exempel `https://myco.com`. Kopiera det här värdet för \[your\_server\_url\] i det första tsm-kommandot.

Kör följande tsm-kommandon för att konfigurera Tableau Server OAuth för SharePoint-listor (JDBC):

- `tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"cdata_sharepoint\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`
- `tsm pending-changes apply`

### Konfigurera en OAuth-standardklient för OneDrive (inaktuell)

Följande konfigurationsparametrar krävs för att konfigurera Tableau Server för OneDrive (inaktuell):

- **Azure OAuth-klient-ID:** Klient-ID skapas under steg 1. Kopiera det här värdet för \[your\_client\_id\] i det första tsm-kommandot.
- **Azure OAuth-klientens hemliga värde:** Klientens hemliga värde skapas under steg 1. Kopiera det här värdet för \[your\_client\_secret\_value\] i det andra tsm-kommandot.
- **Tableau Server-URL**: Detta är URL:en för Tableau Server, till exempel `https://myco.com`. Kopiera det här värdet för \[your\_server\_url\] i det tredje tsm-kommandot.

Fortsätta att köra följande tsm-kommandon för att konfigurera Tableau Server OAuth för OneDrive (inaktuell):

- `tsm configuration set -k oauth.onedrive.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### Scenarier för serveromstart

När du har konfigurerat standardklienten för OAuth kan följande scenarier inträffa.

- Det visas en kommandotolk för omstart om de väntande ändringarna kräver omstart av servern.
- Du kan utelämna kommandotolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet.
- Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

### Ange flera kopplingar

Om du har angett flera kopplingar måste du inkludera alla i ett enda kommando. Till exempel:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"databricks\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

## Konfigurera anpassad OAuth för en plats

Du kan konfigurera anpassade klienter för Azure Data Lake Storage Gen2, Azure Synapse, Azure SQL-databaser, Databricks OAuth, OneDrive, Sharepoint Online och Sharepoint-listor (JDBC) för en plats.

Överväg att konfigurera en anpassad OAuth-klient för att 1) åsidosätta en OAuth-klient om den är konfigurerad för servern eller 2) aktivera stöd för säker anslutning till data som kräver unika OAuth-klienter.

När en anpassad OAuth-klient konfigureras har konfigurationen på platsnivå företräde framför alla konfigurationer på serversidan och alla nya OAuth-uppgifter som skapas använder OAuth-klienten på platsnivå som standard. Ingen omstart av Tableau Server krävs för att konfigurationerna ska träda i kraft.

**Viktigt:** Befintliga OAuth-uppgifter som upprättats innan den anpassade OAuth-klienten konfigureras är tillfälligt användbara, men både serveradministratörer och användare måste uppdatera sina sparade autentiseringsuppgifter för att säkerställa oavbruten dataåtkomst.

### 1: Förbereda klient-ID:t, klientens hemliga värde och omdirigerings-URL:en för OAuth

Innan du kan konfigurera den anpassade OAuth-klienten behöver du ha informationen nedan. När du har förberett denna information kan du registrera den anpassade OAuth-klienten för platsen.

- **Klient-ID och klientens hemliga värde för OAuth:** Registrera först OAuth-klienten hos dataleverantören (anslutaren) för att hämta klient-ID:t och det hemliga värde som genereras för Tableau Server.
- **Omdirigerings-URL:** Notera korrekt omdirigerings-URL. Du behöver detta under registreringsprocessen i **steg 2** nedan.
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    Till exempel https://example.com/auth/add\_oauth\_token

### 2: Registrera klient-ID:t och klienthemligheten för OAuth

Följ proceduren som beskrivs nedan för att registrera den anpassade OAuth-klienten på platsen.

1. Logga in på din Tableau Server-plats med dina administratörsuppgifter och navigera till sidan Inställningar.
2. Klicka på knappen Lägg till OAuth-klient under Register för OAuth-klienter.
3. Ange nödvändig information, inklusive information från **Steg 1** ovan:
    
    1. För Anslutningstyp, välj den anslutare vars anpassade OAuth-klient du vill konfigurera.
    2. URL för OAuth-instans krävs om flera OAuth-klienter registreras. Annars är det valfritt.
    3. För Klient-ID, Klienthemlighet och Omdirigera URL ska du ange informationen som du förberedde i **Steg 1** ovan.
    4. Klicka på knappen Lägg till OAuth-klinet för att slutföra registreringsprocessen.
    
    ![Ett formulär för att skapa en OAuth-klient, inklusive fält för anslutningstyp, URL för OAuth-instans, klient-ID, klienthemlighet och omdirigerings-URL.](/tableau/current/sv-se/server/sv-se/Img/oauth_custom.png)
4. (Valfritt) Upprepa steg 3 för alla kontakter som stöds.
5. Klicka på knappen Spara längst ned eller högst upp på sidan Inställningar för att spara ändringarna.

### 3: Validera och uppdatera sparade inloggningsuppgifter

För att säkerställa oavbruten dataåtkomst måste du (och dina platsanvändare) ta bort de tidigare sparade inloggningsuppgifterna och lägga till dem igen för att använda den anpassade OAuth-klienten för platsen.

1. Gå till sidan Mina kontoinställningar.
2. Gör följande under Sparade inloggningsuppgifter för datakällor:
    
    1. Klicka på Ta bort bredvid befintliga sparade inloggningsuppgifter för den koppling vars anpassade OAuth-klient du konfigurerade i **Steg 2** ovan.
    2. Bredvid anslutningsnamnet klickar du på Lägg till och följer anvisningarna för att 1) ansluta till den anpassade OAuth-klienten som konfigurerats i **Steg 2** ovan och 2) spara de senaste användaruppgifterna.

### 4: Meddela användarna att de ska uppdatera sina sparade inloggningsuppgifter

Se till att du meddelar dina platsanvändare att de ska uppdatera sina sparade autentiseringsuppgifter för den anslutare vars anpassade OAuth-klient du konfigurerade i **Steg 2** ovan. Platsanvändare kan uppdatera sina sparade inloggningsuppgifter genom att följa stegen som beskrivs i [Uppdatera sparade inloggningsuppgifter](https://help.tableau.com/current/server/sv-se/manage_stored_credentials.htm#oauth_update_credentials).

## Proxy för vidarebefordran med OAuth-autentisering

Se [Konfigurera en Proxy för vidarebefordran med OAuth-autentisering](https://help.tableau.com/current/pro/desktop/sv-se/config_proxy_oauth.htm#server) i Tableau-hjälpen för mer information om hur du konfigurerar en proxy för vidarebefordran med OAuth-autentisering för Tableau Server (endast Windows).