---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9bdb68c144f9eb09b591b0a75a66f5ec986f7255f2d5ac999287e2ad4587f1d
title: Aktivera AI i Tableau för en plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ddca61f88efd2f2925b166a7da6f98071b2152d98dc2c2b7ea1b284807d0c35
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Aktivera AI på en Tableau Server-plats

_Stöds i Tableau Server version 2025.3 och senare._

**Obs!** Ytterligare kapacitet för kärnbaserade miljöer krävs inte när du använder Tableau Agent i Tableau Server.

Mer information om hur du konfigurerar Tableau Agent för Tableau Cloud finns i [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).

Som Tableau Server-administratör kan du konfigurera funktioner för generativ AI för din plats.Om du aktiverar AI i Tableau kan användarna interagera med Tableau Agent via webbredigering, Tableau Prep och instrumentpaneler (version 2026.3 och senare) för att underlätta dataanalys, skapa beräkningar samt lära sig mer om sin instrumentpanel, få insikter och ställa frågor om sina data.

Från och med version 2025.3 har Tableau Server stöd för direktanslutning till AI-modeller, och från och med version 2026.3 kan du även dirigera förfrågningar via en anpassad gateway (beta).

Mer information om att använda Tableau Agent finns i följande resurser:

- [Skapa vyer och utforska data med Tableau Agent](https://help.tableau.com/current/pro/desktop/sv-se/desktop_einstein.htm)
- [Skapa Tableau Prep-flöden med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm)
- [Tableau Agent på instrumentpaneler (beta)](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm)

## Överväganden

AI i Tableau i Tableau Server är förutsätter att du ansluter till och använder en egen LLM-leverantör.Tänk på följande när du konfigurerar AI i Tableau för Tableau Server:

### PII och datasäkerhet

Till skillnad från Tableau Cloud ansluter AI i Tableau Server i Tableau antingen direkt från din Tableau Server-driftsättning till den valda LLM-leverantören eller via en anpassad gateway (version 2026.3 och senare).Dina förfrågningar använder inte Einstein Förtroendelager eller dess associerade datastyrningsfunktioner, som inbyggd maskering av personligt identifierbar information.Tableau skickar din användarfråga och ett litet slumpmässigt urval av värden per fält till ditt konto hos LLM-leverantören.Mer information finns i [AI i Tableau och förtroende](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm).

### Fakturering

När du ansluter till Tableau Agent i Tableau Server använder du den egna LLM-leverantörsinstansen.Eftersom data passerar genom den här dedikerade anslutningen passerar dina förfrågningar inte Einstein Förtroendelager och medför därför inte några kostnader hos oss.Din användning faktureras direkt i enlighet med ert gällande LLM-leverantörsavtal.

### Företagsefterlevnad

Istället för att ansluta direkt till din LLM-leverantör kan du från och med Tableau Server version 2026.3 konfigurera en anpassad gateway (beta).Med det alternativet kan du dirigera AI-trafik till den modell du väljer och tillämpa policyer som anpassad loggning, hastighetsbegränsning och nolltillitspolicyer för nätverk.

För att stödja spårning och granskning av användning skickar Tableau den frågande användarens identitet till din gateway som anpassade HTTP-huvuden på varje `/chat/completions` och `/embeddings` -förfrågan, vilket innebär att du kan mäta användning och population av aktiva användare direkt utifrån vad gatewayen tar emot, utan att behöva förlita dig på Tableau Server-loggar.

**Obs!** Identiteten finns i förfrågningshuvudena, inte i brödtexten.I den här betaversionen använder förfråganstexten en anpassad API-specifikation, som inte har något fält för användaren.Aggregera dina loggar på rubrikerna, inte på nyttolasten.

För betaversionen måste du lägga till en mellanliggande gateway som uppfyller specifikationerna för beta-API:et så att din LLM-gateway kan behandla förfrågningar från Tableau Agent.Mer information finns i [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta).

Tableau innehåller följande förfrågningshuvud för användaridentitet:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Förfrågningshuvud</b></td><td><b>Beskrivning</b></td></tr><tr><td><code>Tableau-User</code></td><td>Användarens visningsnamn</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>Användarens e-post</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>Tableau-platsens namn</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>Modellen som anropas</td></tr></tbody></table>

**Bästa möjliga-sökning**: Spårning kräver en lyckad sökning.Till exempel är `Tableau-UserEmail` en bästa möjliga-sökning.Om det huvudet inte finns och utelämnas baserat på din serverkonfiguration, så misslyckas sökningen, men förfrågningen lyckas ändå.För att få korrekt spårning bygger du statistiken för användning/aktiva användare med hjälp av ett huvud som alltid finns med, t.ex `Tableau-User`.

## Förutsättningar för att aktivera AI i Tableau Server

För att konfigurera och aktivera Tableau Agent för Tableau Server behöver du följande:

- Administratörsroll för Tableau Server.Platsinställningen för AI i Tableau är platsspecifik och när den aktiveras kan alla användare med åtkomst till platsen använda AI-funktionen.
- Aktivt konto hos en LLM-leverantörs eller slutpunkt för anpassad gateway.Beroende på vald autentiseringsmetod, en aktiv driftsättning med API-nycklar, slutpunktsadresser eller OAuth-inloggningsuppgifter
- Din API-nyckel.Du behöver den för att ansluta Tableau Server till din OpenAI eller Azure OpenAI LLM-leverantör, eller din anpassade gateway förutsatt att du använder autentiseringsläget för API-nyckel.Vi rekommenderar att du följer vedertagna säkerhetsstandarder och roterar API-nyckeln regelbundet.
- Om du använder Azure OpenAI, en driftsatt chatt-/slutförande- och inbäddningsmodell i Azure.
- De LLM-modeller som du vill att Tableau Agent använder för att utföra uppgifter som att förstå användarförfrågningar och returnera relevanta utdata.Från och med version 2026.3 kan du godkänna de föreslagna standardinställningarna om du använder en direktanslutning till OpenAI.Du kan också välja egna modeller.Om du använder Azure OpenAI eller en anpassad gateway-anslutning måste du välja dina modeller.
    
    Tableau rekommenderar följande modeller för bästa resultat:
    
    - Förstå användarförfrågningar (liten modell/modell för snabba uppgifter): gpt-4o-mini eller senare
    - Utföra analysuppgifter (komplext resonerande eller stor modell): gpt-4o eller senare eller Claude Sonnet 4.6 eller senare
    - Bearbeta datakontexter (inbäddningsmodell): text-embedding-3-small eller liknande liten inbäddningsmodell som stöds av din LLM-leverantör.
- Om du använder en framåtproxy med Tableau Server måste du konfigurera den för kommunikation med språkmodellen.Mer information finns i [Konfigurera en framåtproxy](#configure_fwd_proxy) nedan.

## Anslutningar som stöds

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Anslutningstyp</b></td><td><b>Värd/leverantör som stöds</b></td><td><b>Autentiseringslägen som stöds</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI API</td><td>API-nyckel</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server-version 2026.2 och senare)</td><td>Microsoft Azure OpenAI Service</td><td>API-nyckel</td></tr><tr><td><b>Anpassad gateway (beta)</b> (Tableau Server-version 2026.3 and later)</td><td>Alla modeller</td><td>Ingen autentisering, API-nyckel, OAuth</td></tr></tbody></table>

## Tillgängliga funktioner

Följande AI i Tableau-funktioner är tillgängliga i Tableau Server:

- Tableau Web i utveckling: Skapar visualiseringar eller slutför uppgifter åt dig med hjälp av ett konversationsbaserat användargränssnitt: Gör det möjligt för användarna att utforska data, skapa visualiseringar och beräkningar samt hitta insikter med hjälp av Tableau Agent i Tableau Server-webbredigering och i Tableau Desktop (version 2025.3 och senare).Mer information om Tableau Agent finns i [Utforska data med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm).
- Tableau Agent på instrumentpaneler (beta): Kräver Tableau Server+.Ej tillgängligt om du använder en anpassad gateway med OAuth-autentisering.Du måste registrera dig för betaversionen innan du kan aktivera den här funktionen.Ger användare och utvecklare av instrumentpaneler möjlighet att snabbt få en överblick över sina instrumentpaneler eller insikter om visualiseringarna i sina instrumentpaneler.De kan också ställa frågor om sina data med hjälp av Frågor och svar för instrumentpaneler.Som instrumentpanelsutvecklare kan du aktivera eller inaktivera varje funktion på instrumentpanelsnivå.Du kan även konfigurera instrumentpanelsinsikterna för att inkludera eller utesluta vissa arbetsblad, eller enbart fokusera på vissa typer av insikter.Mer information finns i [Tableau Agent på instrumentpaneler (beta)](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).
    
    **Obs!**Tableau Agent på instrumentpaneler kräver att användare har behörighet för funktionerna AI-åtkomst och Fullständig datafråga i alla arbetsböcker där de vill använda Tableau Agent.Behörigheten Fullständig datafråga säkerställer att Tableau Agent har tillgång till de underliggande data som behövs för att det ska fungera.Mer information finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).
- Tableau Agent i Tableau Prep: Föreslår steg för att rensa och omvandla data: Gör det möjligt för användarna att rensa data, skapa beräknade fält och bygga flöden med hjälp av Tableau Agent.Den här funktionen är tillgänglig i Tableau Prep-webbredigering i Tableau Server och i Tableau Prep Builder (version 2025.3 och senare).Mer information om Tableau Agent i Tableau Prep finns i [Skapa Tableau Prep-flöden med Tableau Agent](https://help.tableau.com/current/prep/sv-se/prep_einstein.htm).

## Konfigurera AI i Tableau

Stegen för att konfigurera AI i Tableau och vilken information du behöver ange skiljer sig åt beroende på vilken LLM-leverantör du väljer.Det finns stöd för att konfigurera olika LLM-leverantörer för olika platser.

### Steg 1: Anslut till din LLM-leverantör eller din anpassade gateway

1. Logga in på Tableau Server som serveradministratör.
2. På den plats där du vill aktivera generativ AI väljer du Inställningar.
3. Under AI i Tableau klickar du på Anslut.
    
    ![Tableau Server-platsinställningen för att ansluta till en LLM-leverantör.](/tableau/current/sv-se/server-linux/sv-se/Img/tab_gai_server_connect_264.png)
4. I dialogrutan Anslut till LLM väljer du din leverantör i listrutan LLM-leverantör.
    
    ![Dialogrutan Anslut till LLM i Tableau Server som visar alternativ för LLM-modelleverantör.](/tableau/current/sv-se/server-linux/sv-se/Img/tab_gai_server_connect_dropdown_264.png)
5. Gör följande, beroende på ditt val:
    
    - OpenAI: Ange din API-nyckel.
    - Azure OpenAI: Ange din API-nyckel och ditt Resursnamn.
        
        **Obs!** Du kan hitta ditt Resursnamn i Azure OpenAI-portalen i din slutpunkts-URL för Azure OpenAI.Om URL:en till exempel är ”https://acme-jsmith.openai.azure.com/” är ditt resursnamn ”acme-jsmith”.Om du vill ha hjälp med att felsöka, se [Felsöka Azure OpenAI-integrering](#Troubleshoot).
    - Anpassad gateway (beta): Godkänn ansvarsfriskrivningen för att registrera dig för betaversionen.
        
        - Ange URL-adressen för din anpassade gateway (exempel: https://gateway.example.com/v1).
            
            **Obs!** Se till att använda rätt version av URL-adressen för din anpassade gateway.
        - Välj Autentiseringsläge:
            
            - Ingen autentisering: Välj det här när gatewayen skyddas med interna nätverksregler (t.ex. IP-godkännandelistor eller VPC/VPN-gräns).
            - API-nyckel: Ange den token/nyckel som krävs av din interna API-gateway.
            - OAuth: Ange de OAuth-klientuppgifter som krävs:
                
                - Klient-ID och Klienthemlighet: Inloggningsuppgifter för program som genereras av din identitetsprovider.
                - Omdirigeringsadress: Den återanropsslutpunkt som krävs av Tableau Server.Ange en giltig URL som slutar med `/auth/add_oauth_token` (exempel: `https://<your-server-name>/auth/add_oauth_token`).Om du använder HTTP istället för HTTPS måste domännamnet vara `localhost`.
                - OAuth-konfigurationsfil: Ladda upp en anpassad XML-konfigurationsfil som har konfigurerats för din identitetsprovider.Mer information finns i [XML-element](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) (på engelska) i Tableau Connector SDK.
6. Klicka på Anslut.

### Steg 2: Konfigurera modellinställningar

Om du använder OpenAI väljer du de rekommenderade modellerna (valda som standard) och klickar sedan på Använd.Tableau rekommenderar de här modellerna för optimala prestanda.Modellerna uppdateras automatiskt när Tableau ändrar den rekommenderade modellen.

Om du använder Azure OpenAI eller en anpassad gateway måste du välja dina modeller.För Azure OpenAI måste modellerna du väljer först driftsättas och namnges.Oavsett vilket namn du använder för den driftsatta modellen ska du ange samma namn i modellfälten.Sedan kan du ange det namnet i fältet.

Manuellt valda modeller måste också underhållas av dig och inställningen måste uppdateras manuellt när modeller inte längre stöds, annars kan användarna förlora åtkomsten till Tableau Agent.

1. Klicka på Redigera modeller.
2. I Modellinställningar väljer eller anger du de specifika modell-ID:n som du fått av din LLM-värd eller gateway:
    
    - Förstå användarförfrågningar: Välj eller ange den lilla modellens ID (till exempel gpt-4o-mini eller senare).
    - Skapa visualiseringar, beräknade fält och bygga flöden: Välj eller ange ID:t för den primära resonemangsmodellen (till exempel gpt-4o eller claude Sonnet 4.6).
    - Bearbeta datakontexter: Välj eller ange ID:t för inbäddningsmodellen (till exempel text-embedding-3-small).
        
        ![Dialogrutan Modellinställningar för Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/tab_gai_server_models_264.png)
3. Klicka på Använd.

### Steg 3: Aktivera AI-funktioner för användare

**Obs!**: Tableau Agent på instrumentpaneler kräver Tableau Server version 2026.3 eller senare och Tableau Server+, och är inte tillgängligt om du använder en anpassad gateway med OAuth-autentisering.

1. Under AI-inställningar efter funktion klickar du på Aktivera för varje funktion som du vill göra tillgänglig för användarna på platsen (Tableau Agent i webbredigering, Tableau Agent i Tableau Prep, Tableau Agent på instrumentpaneler (beta)).
2. Klicka på Spara längst upp på sidan Inställningar.
    
    ![Platsinställningen för AI i Tableau i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/tab_gai_server_AI_site_setting_264.png)

## Autentiseringsupplevelsen för slutanvändare (OAuth-gateway)

När en anpassad gateway har konfigurerats med OAuth uppmanas slutanvändare som öppnar Tableau Agent att logga in på LLM-gatewayen och tillåta åtkomst till Tableau Agent.

1. När du öppnar Tableau Agent i en arbetsbok eller en redigeringssession, efter att du skrivit en fråga, så visar agentrutan Logga in till LLM-gateway.
2. Om du klickar på Logga in öppnas organisationens inloggningsskärm för OAuth/identitetsprovider i ett separat webbläsarfönster.
3. När användaren har autentiserats omdirigeras den tillbaka till Tableau och kan börja interagera med Tableau Agent.

## Konfigurera en framåtproxy

Om Tableau Server konfigurerats för användning med en framåtproxy för internetanslutning kan du konfigurera Tableau Server för att använda de proxyvärden och portinställningar som behövs för anslutning till LLM-modellen.

Använd kommandot [tsm configuration set](https://help.tableau.com/current/server/sv-se/cli_configuration_tsm.htm#TSMSet) för att utföra ändringarna.

- Använd följande nyckelvärdepar för HTTPS-proxyvärdar:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Om din proxyserver till exempel ligger på https://proxy.example.lan:8443, så kör du följande kommandon:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    Det här startar om Tableau Server.Tänk på det när du konfigurerar din produktionsmiljö.
- Använd följande nyckelvärdepar för HTTP-proxyvärdar:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    När du har angett de här nycklarna ska du köra
    
    `tsm pending-changes apply`
    
    Det här startar om Tableau Server.Tänk på det när du konfigurerar din produktionsmiljö.

## Felsöka Azure OpenAI-integrering

Om du stöter på fel när du konfigurerar eller ansluter till Azure OpenAI för Tableau Agent kan du använda följande steg för att testa nätverksåtkomst, verifiera driftsättningsnamn och åtgärda vanliga API-felkoder.

### Kontrollera nätverksanslutning och API-åtkomst

Kör curl-kommandon direkt från en terminal eller kommandotolk på värddatorn för Tableau Server för att kontrollera att nätverkssäkerhetspolicyer, proxyservrar och certifikat tillåter utgående kommunikation till Azure.

#### Testa modellidentifiering

Kör följande curl-kommando för att kontrollera att Tableau Server kan nå din Azure-resursslutpunkt och lista modeller:

**Obs!** Du kan hitta ditt Resursnamn i Azure OpenAI-portalen i din slutpunkts-URL för Azure OpenAI.Om URL:en till exempel är ”https://acme-jsmith.openai.azure.com/” är ditt resursnamn ”acme-jsmith”.

**Windows**

Powershell-kommando:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Testa chattkompletteringar (inferens)

Kör följande curl-kommando för att kontrollera att din specifika driftsättning kan generera svar:

**Windows**

Powershell-kommando:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Bekräfta driftsättningsnamn kontra basmodellnamn

Ett vanligt konfigurationsfel är att namnet på basmodellen (till exempel gpt-4o) anges i webbplatsinställningarna för Tableau i stället för det anpassade Azure-driftsättningsnamnet (till exempel tableau-gpt-4o).

- **Namn på basmodell**: den underliggande LLM-modellen som tillhandahålls av OpenAI (till exempel gpt-4o, text-embedding-3-large).
- **Azure-driftsättningsnamn**: det anpassade aliaset som tilldelades modellen när den skapades i Azure OpenAI Studio eller Azure AI Foundry.

> [!IMPORTANT]
> 
> **Viktigt**: ange alltid driftsättningsnamnet exakt i webbplatsinställningarna för Tableau för både chattmodeller och inbäddade modeller.Kontrollera att modellversionen som tilldelats driftsättningen stöds av Tableau Server.

### Vanliga felkoder och lösningar

Hitta lösningar på vanliga fel.

- **HTTP 500/UNKNOWN\_ERROR**: Det gick inte att hämta modeller
    
    - **Trolig orsak**: problem med nätverksåtkomst, felkonfigurerad slutpunkt eller certifikatblockering på värddatorn.
    - **Åtgärd**: kör curl-kommandot som beskrivs i avsnittet [Testa modellidentifiering](#Test_model_discovery) från Tableau Server-värden.Kontrollera inställningar för proxy/brandvägg och granska tsm-utdata och serverloggar på backend.
        
        **Ytterligare resurser**:
        
        - [tsm security](https://help.tableau.com/current/server/sv-se/cli_security_tsm.htm)
        - [Tableau Server – tjänsten Innehållsutforskning](https://help.tableau.com/current/server/sv-se/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Trolig orsak**: driftsättningsnamnet som anges i inställningarna finns inte hos Azure-resursen.
    - **Åtgärd**: kontrollera att du använder det anpassade Azure-driftsättningsnamnet (till exempel: tableau-gpt-4o) i stället för basmodellnamnet (till exempel: gpt-4o).
- **HTTP 401 / 403**: Unauthorized / Forbidden
    
    - **Trolig orsak**: API-nyckeln är ogiltig eller det saknas behörigheter för Azure RBAC-roller.
    - **Åtgärd**: verifiera API-nyckeln i Tableau Servers Platsinställningar.Kontrollera att nyckeln eller den hanterade identiteten har gällande behörigheter för Azure OpenAI-resursen.