---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bebd51ffdc5a91975b7d41733cdab8f29f83e14231b5d6d49035b035ac5aaf2a
title: Logga in i Tableau Cloud Manager
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cloud_manager_signin.md
canonical_url: https://help.tableau.com/current/online/sv-se/cloud_manager_signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6588666693145f968b72c7991ffff330979e15082fb17e06ebef11ec134aa8e5
description: Sign in to Tableau Cloud Manager and navigate between sites and tenants after authenticating.
---
[Hoppa till huvudinnehåll](#main-content)

# Logga in i Tableau Cloud Manager

Molnadministratörer kan logga in i Tableau Cloud Manager (TCM) från inloggningssidan för Tableau Cloud. Om du har åtkomst till fler än en resurs, som platser eller klienter, kan du navigera mellan dem via platsväljarmenyn efter autentisering. När du läggs till som molnadministratör får du ett e-postmeddelande med en länk för att komma åt TCM. Mer information om att lägga till användare finns i [Hantera användare med Tableau Cloud Manager](https://help.tableau.com/current/online/sv-se/cloud_manager_users.htm).

## Inloggningsalternativ och -steg

Du kommer att använda en av följande metoder för att logga in som molnadministratör (även kallade _autentiseringstyper_), beroende på hur Tableau Cloud Manager (TCM) är konfigurerat:

- **Enkel inloggning**
    
    Enkel inloggning innebär att TCM har konfigurerats till att använda samma användarnamn och lösenord (inloggningsuppgifter) som du använder för andra program i företaget.
    
    När du använder enkel inloggning hanteras inloggningsuppgifterna utanför Tableau av en identitetsprovider från tredje part. När du loggar in i TCM är det identitetsprovidern som meddelar Tableau att du är en behörig användare. TCM har stöd för autentisering genom Google, OIDC, Salesforce och SAML.

- **Tableau-inloggning med flerfaktorsautentisering**
    
    När flerfaktorsautentisering är aktiverat med Tableau-autentisering (kallas även TableauID) använder du en kombination av din Tableau-inloggning med flerfaktorsautentisering och en verifieringsmetod för att komma åt TCM.
    
    TableauID-inloggningsuppgifterna består av en e-postadress och ett lösenord som du använder för att komma åt TCM. Dessa inloggningsuppgifter ger dig även tillgång till annat innehåll på Tableaus webbplats, som faktablad. Du kan välja en verifieringsmetod efter att du har registrerat dig för flerfaktorsautentisering. Mer information finns i [Registrera dig för flerfaktorsautentisering](#mfa-register-user).

### Så här vet du vilken typ av inloggningsuppgifter som TCM använder

Om Tableau Cloud Manager (TCM) är konfigurerat för enkel inloggning kommer du att meddelas av en molnadministratör om detta och du använder samma användarnamn och lösenord som för att logga in i andra program inom organisationen.

Om TCM inte är konfigurerat för enkel inloggning kan du logga in genom Tableau-inloggning med flerfaktorsautentisering. I det här fallet får du en inbjudan till TCM via e-post. Att klicka på länken i e-postmeddelandet låter dig skapa ett lösenord. Den e-postadressen och det lösenordet blir ditt TableauID. Därefter uppmanas du att registrera minst en verifieringsmetod för att bekräfta din identitet varje gång du loggar in.

### Logga in i Tableau Cloud Manager

Gör något av följande, beroende på autentiseringstyp:

#### Enkel inloggning

1. Ange din e-postadress och klicka på Logga in på [inloggningssidan för Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ange URI:n (uniform resource identifier) för den Tableau Cloud Manager (TCM) som du vill komma åt och klicka sedan på Fortsätt. Du skickas vidare till inloggningsformuläret för identitetsprovidern för att slutföra autentiseringen.
    
    URI:n är en unik identifierare för TCM och visas i URL:en efter autentisering. Till exempel: https://**cloudmanageruri**.cloudmanager.tableau.com. Bokmärk URL-adressen för att snabbt kunna gå till och autentisera för TCM.
    
    **Obs!** Om du inte kommer ihåg URI:n för Cloud Manager kan du klicka på Glömt URI och följa anvisningarna för att verifiera din e-postadress. Endast en verifieringskod kan utfärdas inom en femminutersperiod. Om du inte får något e-postmeddelande kan du kontrollera om det finns ett meddelande från Tableau i skräpposten. Det är viktigt att ange koden korrekt eftersom flera felaktiga försök kan medföra att koden upphör att gälla. Efter verifieringen skickas du vidare till en lista över de TCM och platser som är kopplade till ditt användarnamn. Du behöver inte verifiera din e-postadress igen under 30 dagar på den här klienten.

#### Tableau-inloggning med flerfaktorsautentisering

1. Ange din e-postadress och ditt lösenord och klicka sedan på Logga in på [inloggningssidan för Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ange URI:n (uniform resource identifier) för den Tableau Cloud Manager (TCM) som du vill komma åt och klicka sedan på Fortsätt.
3. Ange ditt lösenord och klicka på Logga in igen.
4. Slutför inloggningsprocessen genom att följa Tableau Cloud-uppmaningen att verifiera din identitet med den metod du valde under registreringen för flerfaktorsautentisering.
    
    - Om du loggar in i TCM eller registrerar dig för flerfaktorsautentisering för första gången, se [Registrera dig för flerfaktorsautentisering](#mfa-register-user).
    - Om du bara har registrerat en verifieringsmetod (ett inbyggt autentiseringsprogram, en säkerhetsnyckel eller återställningskoder) för inloggning i TCM kommer du att uppmanas att registrera ytterligare en verifieringsmetod att ha som reserv.

### Logga ut

Logga ut genom att välja ditt visningsnamn högst upp till höger på valfri sida och därefter välja Logga ut.

![](/tableau/current/sv-se/online/sv-se/Img/to_signout.png)

Om Tableau Cloud Manager (TCM) använder enkel inloggning och du inte ser något alternativ för att logga ut är det bara att stänga webbläsarfliken eller -fönstret. Utloggningslänken visas inte om TCM och identitetsprovidern som hanterar företagets användarinformation inte är konfigurerade för att stödja enkel utloggning.

## Kom ihåg dina inloggningsuppgifter

Välj Kom ihåg mig på inloggningssidan om du vill att Tableau Cloud ska komma ihåg ditt användarnamn. Om du gör det kommer ditt användarnamn att vara förifyllt nästa gång du loggar in, men du måste fortfarande ange lösenordet.

För autentisering med enkel inloggning kommer Tableau ihåg ditt användarnamn och ställer in en standard-Tableau Cloud Manager (TCM). När du loggar in igen är ditt användarnamn förifyllt och du skickas vidare till identitetsprovidern för autentisering utan att bli ombedd att ange URI:n för Cloud Manager.

Standard-TCM ersätts i båda scenarierna om du gör följande:

- Du loggar in i en annan TCM och väljer Kom ihåg mig igen.
- Du använder djuplänkar eller URL:er som pekar till specifika sidor för att komma åt Tableau Cloud och väljer Kom ihåg mig när du loggar in på den TCM.

Rensa din webbläsares cookies för att få Tableau Cloud att glömma din användarinformation.

## Registrera dig för flerfaktorsautentisering

Flerfaktorsautentisering är en nödvändig säkerhetsåtgärd för alla Tableau Cloud-konton för att säkerställa kontosäkerhet. Om flerfaktorsautentisering är aktiverat måste du registrera minst en verifieringsmetod för att bekräfta din identitet varje gång du loggar in i Tableau Cloud Manager.

Flerfaktorsautentisering är en säker kontoautentiseringsmetod som kräver att du bevisar din identitet genom att tillhandahålla två eller flera typer av verifiering, även kallade ”faktorer”, när du loggar in i Tableau Cloud. Den första faktorn är användarnamnet och lösenordet som du använder för att logga in i Tableau Cloud (dvs. dina TableauID-inloggningsuppgifter). Den andra faktorn är en kod som genereras av en autentiseringsapp, som Salesforce Authenticator eller en app med tidsbaserade engångskoder (TOTP) från tredje part.

För att jämföra verifieringsmetoder som stöds och granska användningskrav, se [Verification Methods for Multi-Factor Authentication](https://help.salesforce.com/articleView?id=sf.mfa_supported_verification_methods.htm) (på engelska) i Salesforce-hjälpen.

Viktigt:

- I de flesta fall består verifieringsmetoderna för Tableau Cloud av mobila autentiseringsappar som du måste installera på en mobiltelefon.
- Alternativet för återställningskoder är bara tillgängligt efter att du har registrerat den första uppsättningen verifieringsmetoder.

Så här registrerar du dig för flerfaktorsautentisering:

1. Logga in i Tableau Cloud Manager med ditt användarnamn och lösenord. Du uppmanas att registrera dig för flerfaktorsautentisering.
2. Välj en verifieringsmetod.
    
    Klicka till exempel på Salesforce Authenticator.
    
    ![](/tableau/current/sv-se/online/sv-se/Img/mfa_methods_prompt.png)
3. Följ stegen i dialogrutan för att länka den valda verifieringsmetoden till ditt Tableau Cloud-konto.
    
    Om du till exempel valde Salesforce Authenticator-appen i steg 2 uppmanas du att göra följande:
    
    1. Om du har en iOS- eller Android-enhet ska du ladda ner och installera den kostnadsfria Salesforce Authenticator-appen från App Store eller Google Play.
    2. Öppna appen på den mobila enheten efter att installationen är slutförd och tryck på Lägg till ett konto.
    3. Ange tvåordsfrasen från appen i dialogrutan och klicka på Anslut.
        
        ![](/tableau/current/sv-se/online/sv-se/Img/mfa_methods_sfauth_prompt.png)
4. Tableau Cloud uppmanar dig att godkänna begäran via autentiseringsappen på den mobila enheten för att slutföra inloggningsprocessen. Du verifierar din identitet genom att godkänna begäran. Du skickas därefter vidare till Tableau Cloud Manager.
    
    Om du till exempel använder verifieringsmetoden Salesforce Authenticator ska du göra följande:
    
    1. Svara på push-meddelandet på den mobila enheten när följande uppmaning visas i Tableau Cloud.
        
        ![](/tableau/current/sv-se/online/sv-se/Img/mfa_desktop_prompt.png)
    2. Kontrollera att uppgifterna i begäran är korrekta i Salesforce Authenticator-appen.
    3. Tryck på Godkänn. Du skickas vidare till Tableau Cloud Manager.