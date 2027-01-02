---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c162d0c56f40fa40a361d4026fcb287a9c07f68a8914b087fb9bbc524ec27c9
title: Konfigurera Tableau-appen för Microsoft 365
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/teams_set_up.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/teams_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 841d2739fb9bc5e20f198c642eda4c7d42772f65ca1429c77e73c44156456c84
description: Set up and deploy the Tableau app for Microsoft 365, including the Teams app and the Word and PowerPoint add-in.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera Tableau-appen för Microsoft 365

Med Tableau-appen för Microsoft 365 kan användarna visa och förstå sina data utan att behöva lämna sitt vanliga arbetsflöde.Med Teams-appen kan användarna interagera med Tableau-vyer (visualiseringar) och mätvärden samt få Tableau Pulse-sammanfattningar och aviseringar för de mätvärden som de följer.Med tilläggen för Word och PowerPoint kan dina användare lägga till ögonblicksbilder av vyer och mätvärden i sina dokument och bilder och uppdatera ögonblicksbilderna så att de hålls aktuella.Med Excel-tillägget kan du exportera data från Tableau-vyer och publicerade datakällor till ett arbetsblad, uppdatera det på begäran och publicera Excel-data tillbaka till Tableau Cloud.

Som Tableau-administratör kan du ansluta din befintliga Tableau-plats till din Microsoft 365-driftsättning genom att helt enkelt installera och konfigurera appen.Appen för Tableau Cloud kan installeras direkt från Microsoft Marketplace.Du installerar appen för Tableau Server genom att ladda ner appen direkt från oss.

Mer information om Tableau-appen för Microsoft 365 finns i [Visa Tableau-innehåll i Microsoft 365](https://help.tableau.com/current/server-linux/sv-se/teams_explore.htm).Den här artikeln handlar om hur du konfigurerar appen.

Obs! Om du har ställt in språket i Tableau eller Microsoft 365 till ett annat språk som stöds av Tableau än engelska (USA), kan det visas text på engelska som inte är lokaliserad.

## Se även

- [Vanliga frågor om Tableau-appen på GitHub](https://github.com/tableau/tableau-app-msft-teams)
- [Versionsinformation på GitHub](https://github.com/tableau/tableau-app-msft-teams/blob/main/ReleaseNotes.md)
- [Komma igång-handledning på YouTube](https://www.youtube.com/watch?v=nsa123RgCO0)

## Förutsättningar

Följande appar, konton och konfigurationer krävs för att konfigurera Tableau-appen för Microsoft 365.

- Tableau Cloud eller Tableau Server (version 2023.1 eller senare)
- Ett platsadministratörskonto för Tableau Cloud eller ett serveradministratörskonto för Tableau Server
- En Microsoft 365 for Enterprise-prenumeration
- Microsoft Teams, Word och PowerPoint
- Ett Microsoft 365-administratörskonto
- Användarlicenser för både Tableau och Microsoft 365 som kan mappas till varandra baserat på något av attributen för användarmappning
- IP-adressintervallen `4.152.0.0/15` och `20.2.0.0/16` läggs till i godkännandelistan (endast om IP-filtrering är aktiverat på Tableau Cloud-platsen)

### Attribut för användarmappning

För att möjliggöra enkel inloggning till Tableau måste du mappa användarkontona i Microsoft 365 till användarkontona i Tableau.Mappningen kan konfigureras för att använda antingen attribut från SDK:t för Microsoft Teams eller från en användares Microsoft Entra-profil.

#### Attribut från SDK:t för Microsoft Teams

| Attribut | Beskrivning |
| --- | --- |
| [Preferred\_Username](https://learn.microsoft.com/en-us/microsoftteams/platform/tabs/how-to/authentication/tab-sso-code#:~:text=user%27s%20display%20name.-,preferred_username,-%3A%20The%20app%20user%27s) | Microsoft Teams-användarens e-postadress.I vissa fall kan det här värdet skilja sig från den e-postadress som definierats i Microsoft Entra. |
| [User Principal Name](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/plan-connect-userprincipalname#what-is-userprincipalname) | Användares primära inloggningsalternativ för Microsoft Entra. |

#### Profilattribut för Microsoft Entra

| Attribut | Beskrivning |
| --- | --- |
| [Primary Email](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mail,-String) | Motsvarar attributet `user.mail` och representerar användarens e-postadress. |
| [Mail Nickname](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%24select.-,mailNickname,-String) | Motsvarar attributet `user.mailNickname` och representerar ett alias för användaren. |
| [Anställnings-ID](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=a%20user.-,employeeId,-String) | Motsvarar attributet `user.employeeId` och representerar ett anställnings-ID som tilldelats av organisationen. |
| [On-Premise Distinguished Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesDistinguishedName,-String) | Motsvarar attributet `user.onPremiseDistinguishedName` och representerar det unika namnet (DN) som synkroniserats från en lokal Active Directory-katalog. |
| [On-Premise User Principal Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=on%20null%20values\).-,onPremisesUserPrincipalName,-String) | Motsvarar attributet `user.onPremiseUserPrincipalName` och representerar det userPrincipalName som synkroniserats från en lokal Active Directory-katalog. |
| [On-premise SAM Account Name](https://learn.microsoft.com/en-us/graph/api/resources/user?view=graph-rest-1.0#properties:~:text=%2C%20le\).-,onPremisesSamAccountName,-String) | Motsvarar attributet `user.onPremiseSamAccountName` och representerar det samAccountName som synkroniserats från en lokal Active Directory-katalog. |
| [Extension Attribute X](https://learn.microsoft.com/en-us/graph/extensibility-overview?tabs=http) | I Microsoft Entra går det att lägga till upp till 15 tilläggsattribut till en användares Entra-profil.Om Tableau-användarnamnet inte finns i Microsoft Entra kan du använda ett tilläggsattribut där du kan lagra varje Entra-användares Tableau-användarnamn. |

### Ytterligare förutsättningar för Tableau Server

Tableau-appen använder API-anrop för kommunikation med Tableau Server och inbäddning av interaktivt innehåll.Anropen måste kunna nå Tableau Server.

- Om Tableau Server ligger bakom en brandvägg ska du tillåta inkommande HTTP-anrop från IP-intervallen 4.152.0.0/15 och 20.2.0.0/16.
- Se till att användarna kan få åtkomst till Tableau Server på samma sätt som de får åtkomst till Microsoft 365.
    - Om användare måste använda ett VPN för att få åtkomst till Microsoft 365 så måste Tableau Server vara tillgängligt via samma VPN.
    - Om användare kan få åtkomst till Microsoft 365 via det offentliga Internet så måste Tableau Server vara tillgängligt via det offentliga internet.
    - Om användare kan få åtkomst till Microsoft 365 via mobilappar så måste Tableau Server vara tillgängligt från mobila enheter.

## Installera appen för Tableau Server

Om du vill installera appen för Tableau Server redigerar du först appmanifestet och anpassar värdnamnet.Sedan kan du välja att installera Microsoft Teams-appen, Word- och PowerPoint-tilläggen eller både ock.Om du vill installera Tableau-appen för Tableau Cloud, se [Konfigurera Tableau-appen för Microsoft Teams](https://help.tableau.com/current/online/sv-se/teams_set_up.htm).

### Ladda ned och redigera appmanifestet

1. [Ladda ned appmanifestet](https://github.com/tableau/tableau-app-msft-teams/raw/main/appManifest/tableau-app-for-teams-server.zip)från GitHub.
2. Extrahera filerna från manifestfilen `tableau-server-app-for-teams.zip`.
3. Öppna filen `manifest.json` i en textredigerare.
4. Sök efter `*.online.tableau.com` i `manifest.json` och ersätt domännamnet med värdnamnet för din egen Tableau Server-miljö.Om din URL för Tableau Server till exempel var `https://analytics.company.com`, så skulle värdnamnet vara `analytics.company.com`.
5. Spara ändringarna i `manifest.json`.
6. Komprimera filerna i mappen `tableau-app-for-teams-server` till en zip-fil som innehåller din ändrade fil.

### Driftsätta Teams-appen

#### Ladda upp appmanifestet till Microsoft Teams

Det är din organisations appolicyer som avgör om du kan installera Microsoft Teams-appar.Det kan vara så att ett Microsoft 365-administratörskonto krävs för att installera appar.

1. Öppna [administrationscentret för Microsoft Teams](https://admin.teams.microsoft.com).
2. I navigeringsrutan väljer du Teams-appar > Hantera appar.
3. Välj Åtgärder > Ladda upp ny app.
4. Ladda upp din redigerade version av filen `tableau-server-app-for-teams.zip`.Ett bekräftelsemeddelande visas med en länk som du kan använda om du vill hantera appen.

#### Installera och fäst appen åt användarna

Du kan installera appen så att den blir tillgänglig för alla dina användare, eller för en delmängd av dem.Du kan också fästa appen så att den visas i användarnas appfält.

1. Öppna [administrationscentret för Microsoft Teams](https://admin.teams.microsoft.com).
2. I navigeringsrutan väljer du Teams-appar > Installationsprinciper.
3. Välj Lägg till appar under Installerade apparoch lägg sedan till Tableau-appen.
4. Du kan också välja Lägg till apparunder Fästa apparoch sedan lägga till Tableau-appen.
5. Spara ändringarna.

Det kan dröja upp till 24 timmar från det att du lagt till Tableau-appen innan appen blir tillgänglig för användarna.

### Installera tilläggen för Word, Excel och PowerPoint

Tilläggen för Word, Excel och PowerPoint installeras inte när du installerar appen för Microsoft Teams.Tilläggen kan installeras separat från Administrationscenter för Microsoft 365.

1. Öppna [administrationscentret för Microsoft 365](https://admin.cloud.microsoft.com).
2. Välj Agenter > Alla agenter i navigeringsrutan.
3. Välj Ladda upp anpassad agent.
4. Ladda upp din redigerade version av filen `tableau-server-app-for-teams.zip`.
5. Välj om du vill publicera appen för alla användare eller specifika användare samt om du vill förinstallera appen.
6. Godkänn behörigheterna.
7. Granska och slutför driftsättningen.

Det kan dröja upp till 72 timmar från det att du slutför driftsättningen innan tilläggen blir tillgängliga för användarna.

## Konfigurera Tableau-appen

När du har installerat Tableau-appen får du ett meddelande i Microsoft Teams om att du behöver konfigurera appen.Du måste konfigurera din platsinformation för att kunna ansluta appen till din Tableau-plats.

### 1.Skapa ett anslutet program

Tableau-appen för Microsoft 365 använder ett anslutet program för att autentisera användare med enkel inloggning.Så här skapar du det här anslutna programmet i Tableau Cloud eller Tableau Server.

1. Skapa ett direkt betrott anslutet program i Tableau Cloud eller Tableau Server.Mer information finns i [Konfigurera anslutna program med direkt förtroende (direkt betrodd) för Tableau Cloud](https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm) eller [Konfigurera anslutna program med direkt förtroende (direkt betrodd) för Tableau Server](https://help.tableau.com/current/server/sv-se/connected_apps_direct.htm#create-a-connected-app).
    
    - Om du har begränsat listan med tillåtna domäner för det anslutna programmet till angivna domäner lägger du till följande domäner i godkännandelistan.
        - `tableau-ms-teams-prod-gycea7csh5hsbfh5.a02.azurefd.net`
        - `teams.microsoft.com`
        - `*.teams.microsoft.com`
    - Om användarna ska få åtkomst till appen från andra Microsoft-plattformar kan du lägga till ytterligare domäner från listan över [URL:er för Microsoft 365](https://learn.microsoft.com/sv-se/microsoft-365/enterprise/urls-and-ip-address-ranges?view=o365-worldwide).
2. Aktivera det anslutna programmet.
3. Generera en hemlighet för det anslutna programmet.
4. Kopiera klient-ID, hemlighets-ID och hemligt värde för det anslutna programmet.Spara värdena.Du kommer behöva dem när du ska konfigurera din Tableau-plats i Microsoft 365.

### 2.Lägg till platskonfigurationen i Tableau-appen

När du öppnar Tableau-appen i Microsoft Teams visas en konfigurationsskärm om du inte redan har konfigurerat appen.Om du vill komma åt alternativen för platskonfiguration i Word och PowerPoint väljer du knappen Inställningar längst ned på tilläggspanelen.

1. Ange ett namn på platsen i Etikett.Det här namnet kommer visas för användare i Microsoft 365-appen.Om du inte anger någon etikett visas platsnamnet i appen.Det här fältet är valfritt.
2. I fältet Tableau-platsnamn anger du platsnamnet så som det visas i platsens URL.För URL:en `https://us-west-2b.online.tableau.com/#/site/mysitename/home` skulle du alltså ange `mysitename`.Om du ska ansluta appen till Tableau Server och vill använda standardplatsen kan du lämna det här fältet tomt.
3. I Bas-URL anger du den del av webbplatsens URL som slutar med `tableau.com`, till exempel `https://us-west-2b.online.tableau.com`.
4. Under Attribut för användarmappning väljer du det Microsoft Entra-attribut som används för att autentisera användaren med enkel inloggning.
5. Klistra in värdena du kopierade när du skapade det anslutna programmet i fälten ID för anslutet program, Hemlighets-ID för anslutet programoch Hemligt värde för anslutet program.
6. Välj Lägg till platskonfiguration.

Tableau-appen testar anslutningen innan konfigurationsinformationen sparas.Ingen platskonfiguration läggs till om appen inte kan ansluta till Tableau.Felet kan bero på att det anslutna programmet inte kan autentiseras, att det anslutna programmet inte har aktiverats, att platsinformationen är felaktig eller att kontot du använder inte är ett Tableau-administratörskonto.Det kan också bero på att det är en brandvägg i vägen och appen inte kan nå Tableau Server.

## Lägga till eller ta bort platskonfigurationer

När du har lagt till en platskonfiguration kan du lägga till ytterligare platser eller ta bort befintliga platskonfigurationer.

1. I Tableau-appen för Microsoft Teams väljer du fliken Konfiguration .Alternativt kan du välja knappen **Inställningar** på Word- eller PowerPoint-tilläggspanelen.
2. Under Konfiguration väljer du fliken Tableau-platskonfiguration .
3. Om du vill lägga till en plats väljer du Lägg till platsinformation.Om du istället vill ta bort en plats väljer du borttagningsikonen för den platsen.De här alternativen visas bara om du är platsadministratör på den Tableau-plats som du just nu är ansluten till.