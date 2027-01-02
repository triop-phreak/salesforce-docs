---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb4eee0145f0fba4b6b33db3bdb8b09720646a6e6ac045ee6a5bb8370cb42342
title: Ändra Salesforce.com OAuth till sparade inloggningsuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/config_oauth_sfdc.md
canonical_url: https://help.tableau.com/current/server/sv-se/config_oauth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34ab6d40ff1a2e5824dd3f9d4006f6a2f9df13ffd25e97675bb32f70d091d8b5
description: Configure Salesforce.com OAuth with saved client ID and secret credentials on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra Salesforce.com OAuth till sparade inloggningsuppgifter

Salesforce.com-kopplingen använder som standard en hanterad nyckelkedja för OAuth-token som genereras för Tableau Server av dataleverantören och delas av alla användare på samma plats. Du kan konfigurera Tableau Server med sparat klient-ID och sparad klienthemlighet. Det finns tre scenarier där du kanske vill göra detta:

- **Salesforce-koppling** – Om du använder Salesforce-kopplingen kan du konfigurera Tableau Server med ett OAuth-klient-ID och en hemlighet, så att kopplingen kan använda sparade inloggningsuppgifter.
- **Skriv till CRM Analytics** – Om du skriver Tableau Prep-flödesdata till Salesforce CRM Analytics (version 2022.3 och senare) konfigurerar du Tableau Server med ett OAuth-klient-ID och en hemlighet, så att flödet kan köras i Tableau Server med sparade inloggningsuppgifter.
- **Einstein Discovery** – Om du integrerar Einstein Discovery-tillägg med Tableau Server måste du göra denna konfiguration av OAuth-klient-ID och hemlighet. Möjligheten att integrera Einstein Discovery och Tableau Server lades till i version 2021.1.0. Mer information finns i [Konfigurera Einstein Discovery-integrering](https://help.tableau.com/current/server/sv-se/config_einstein_extensions.htm).

I det här avsnittet beskrivs hur du konfigurerar dina Salesforce.com-datakällor och Einstein Discovery-tillägg för sparade OAuth-inloggningsuppgifter. Slutför de här stegen för varje instans av Tableau Server.

Mer information om hanterade nyckelringar och sparade inloggningsuppgifter finns i [OAuth-anslutningar](https://help.tableau.com/current/server/sv-se/protected_auth.htm).

**Obs!** 

- Salesforce-kopplingen kräver en hanterad nyckelring (standard), en serveromfattande OAuth eller en platsspecifik OAuth.
- För att använda sparade inloggningsuppgifter för en plats måste serveromfattande OAuth konfigureras först.
- Serveromfattande OAuth kan användas oavsett om platsomfattande OAuth har konfigurerats eller inte.
- Om du använder platsspecifik OAuth måste varje plats konfigureras separat.
- För att stödja liveanslutningsuppmaningar, redigering av anslutningar och webbredigering konverterar du hanterade nyckelringar till sparade inloggningsuppgifter för att undvika fel.

### Sammanfattning av stegen

Följ de här allmänna stegen för att konfigurera OAuth:

1. Konfigurera appintegrering genom att skapa en extern klientapp (rekommenderas) eller ansluten program (inaktuellt) i Salesforce.
2. Använd informationen från steg 1 för att konfigurera Tableau Server.
3. (Valfritt) Konfigurera platsspecifik OAuth.

## Steg 1: Konfigurera appintegrering i Salesforce

Om du vill aktivera Tableau-integrering med Salesforce måste du först konfigurera appintegrering i Salesforce. Vi rekommenderar starkt att du använder externa klientappar. Du kan använda Salesforce-anslutna appar om du har tillgång till dem.

### Extern klientapp (rekommenderas) i Salesforce

Från och med Salesforce-versionen Spring ’26 är externa klientappar nästa generation av anslutna appar. och vi rekommenderat att de används för att möjliggöra Tableau-integration med Salesforce.

1. Logga in på ditt utvecklarkonto för Salesforce.com, klicka på ditt användarnamn i det övre högra hörnet av sidan och välj Settings (inställningar).
2. Välj App Manager (apphanterare) under Apps (appar) i den vänstra navigeringsrutan.
3. I Lightning Experience App Manager (apphanterare för Lightning Experience) klickar du på New External Client App (ny extern klientapp).
4. I External Client App Manager (hanterare för extern klientapp) konfigurerar du den kundnyckel, kundhemlighet och URL för återanrop som behövs i steg 2.
5. Klicka på Create (skapa).
6. När du har skapat appen väljer du fliken Settings (inställningar).
7. Kontrollera Consumer Key (konsumentnyckel) och Secret (hemlighet) i OAuth-inställningarna.

När du är klar går du vidare till **Steg 2: Konfigurera Tableau Server för Salesforce.com OAuth**.

Mer information om hur du skapar en extern klientapp finns i [Skapa en extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) i Salesforce-hjälpen (på engelska).

### Anslutet program (inaktuellt) i Salesforce

> [!WARNING]
> 
> **Viktigt:** Från och med Salesforce-versionen Spring ’26 går det inte längre att skapa anslutna program. Du kan fortsätta att använda befintliga anslutna program under och efter den här versionen, men vi rekommenderar starkt att du använder externa klientprogram istället. Mer information finns i följande avsnitt i Salesforce-hjälpen: [Nya anslutna program kan inte längre skapas i Spring '26](https://help.salesforce.com/s/articleView?id=005228017), [Skapa en extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) samt [Migrera från anslutet program till extern klientapp](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5) (på engelska).

**Obs!** Den här proceduren dokumenterar processen i Salesforce Lightning. Om du använder det traditionella gränssnittet kan navigeringen se annorlunda ut, men konfigurationen är densamma.

1. Logga in på ditt utvecklarkonto för Salesforce.com, klicka på ditt användarnamn längst upp till höger och välj Setup (konfiguration).
2. I den vänstra navigeringsrutan, under Apps (appar), söker du efter ”External Client Apps” (externa klientappar) och väljer sedan External Client App Settings (inställningar för externa klientappar).
3. Klicka på New Connected App (nytt anslutet program).
4. Ge appen ett namn i Grundläggande information, gå genom api-fältet med tabbtangenten så att det fyller i sig självt i korrekt format och ange en e-postkontaktadress för appen.
5. Välj Aktivera OAuth-inställningar i avsnittet API \[Aktivera OAuth-inställningar\].
6. Skriv serverns fullständiga domännamn, med hjälp av `https`\-protokollet, för URL för återanrop i de nya OAuth-inställningar som visas och lägg till följande text till URL:en: `auth/add_oauth_token`.
    
    Exempel:
    
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. Flytta följande objekt från Tillgängliga OAuth-omfång till Valda OAuth-omfång:
    
    - Få åtkomst till identitets-URL-tjänsten (id, profil, e-post, adress, telefon)
    - Hantera användardata via API:er (api)
    - Utför förfrågningar när som helst (refresh\_token, offlineåtkomst)
8. Klicka på Spara.

När du har sparat appen fyller Salesforce i API-avsnittet med följande ID:n som du sedan kommer att använda när du konfigurerar Tableau Server:

- Konsumentnyckel
- Konsumenthemlighet
- URL för återanrop

## Steg 2: Konfigurera Tableau Server för Salesforce.com OAuth

När du har aktiverat Tableau-integrering med Salesforce och du har tillgång till kundnyckeln, kundhemligheten och URL:en för återanrop kan du konfigurera Tableau Server för Salesforce-dataanslutningar och -utdata samt Einstein Discovery.

1. Kör följande kommandon i kommandotolken på Tableau Server-datorn:
    
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`
    
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`
    
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (Valfritt) Skriv följande kommando om du vill ändra standardinloggningsserver:
    
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. Ange följande kommando för att använda ändringarna:
    
    `tsm pending-changes apply`
    
    Om de väntande ändringarna kräver att servern startas om visar kommandot `pending-changes apply` en kommandotolk så att du vet att en omstart kommer att ske. Kommandotolken visas även om servern stoppas, men i så fall sker ingen omstart. Du kan utelämna tolken med alternativet `--ignore-prompt`, men det påverkar inte omstartsbeteendet. Om ändringarna inte kräver omstart används de utan någon kommandotolk. Du hittar mer information i [tsm pending-changes apply](https://help.tableau.com/current/server/sv-se/cli_pending-changes.htm#pending-changes-apply).

## Konfigurera anpassad OAuth för en plats

Du kan konfigurera en anpassad Salesforce OAuth-klient för en plats.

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

## Hantera åtkomsttoken

När du har konfigurerat servern för OAuth kan du låta användarna hantera sina egna åtkomsttoken i profilinställningarna eller så kan du hantera token centralt. Du hittar mer information i [Tillåta sparade åtkomsttoken](https://help.tableau.com/current/server/sv-se/allow_saved_tokens.htm).

## Proxy för vidarebefordran med OAuth-autentisering

Se [Konfigurera en Proxy för vidarebefordran med OAuth-autentisering](https://help.tableau.com/current/pro/desktop/sv-se/config_proxy_oauth.htm#server) i Tableau-hjälpen för mer information om hur du konfigurerar en proxy för vidarebefordran med OAuth-autentisering för Tableau Server (endast Windows).