---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0e0f10a8f4877ec8d02321461033be7275660750aeb60fd35a2a8e18f980b22
title: Använda tillägg för instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 124e3968d8f1b3cc8bbbcf5a9ffe5c929a506e5bf7df454299f0b4b6b26ee1af
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda tillägg för instrumentpaneler

Med tillägg kan du lägga till unika funktioner till instrumentpaneler eller direkt integrera dem med program utanför Tableau.Det är enkelt att lägga till tillägg. Du integrerar dem helt enkelt i instrumentpanel-layouter precis som med andra instrumentpanelsobjekt.

Med tillägg ger du instrumentpanelen fler funktioner, med hjälp av webbprogram som skapats av tredjepartsutvecklare.Om du är en utvecklare och vill skapa egna tillägg bör du läsa [dokumentationen om Tableaus tilläggs-API](https://tableau.github.io/extensions-api/) (på engelska) på GitHub.

**Obs!** Tableau-administratörer kan inaktivera instrumentpanelstillägg för [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/sv-se/dashboard_extensions_server.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm).

## Lägg till ett tillägg i en instrumentpanel

1. I en Tableau-arbetsbok öppnar du ett instrumentpanelsblad.
2. Från avsnittet Objekt drar du Tillägg till instrumentpanelen.
    
    ![En pil som visar hur man lägger till ett tillägg på en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/dashboard_extension_add.png)
3. Gör något av följande i dialogrutan ”Lägg till ett tillägg”:
    
    - Sök efter och välj ett tillägg.
    - Klicka på Öppna lokala tillägg och gå till den .trex-fil som du laddade ner tidigare.
4. Vid uppmaning beviljar eller nekar du tillägget för instrumentpaneler åtkomst till data i arbetsboken.Mer information finns i [Datasäkerhet, Tableau Trusted och nätverksaktiverade tillägg](#Data).
    
    Om du beviljar åtkomst följer du anvisningarna på skärmen för att konfigurera tillägget.
    
    **Obs!** Om du använder Tableau Server eller Tableau Cloud är tilläggsobjekt tomma i utskrifter, PDF-filer och bilder på instrumentpaneler (inklusive bilder i prenumerationsmejl).

### Konfigurera ett tillägg för instrumentpaneler

Vissa tillägg för instrumentpaneler ger konfigurationsalternativ som gör att du kan anpassa funktioner.

1. Välj ett tillägg i instrumentpanelen och välj Konfigurera på listrutemenyn uppe till höger.
2. Följ anvisningarna på skärmen för att konfigurera tillägget.
    
    ![Snabbmenyn för att konfigurera ett tillägg på en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/dashboard_extension_configure.png)

### Läs in ett tillägg för instrumentpaneler på nytt

Om ett tillägg för instrumentpaneler slutar svara kan det hända att du behöver läsa in det på nytt, vilket i princip är samma sak som att uppdatera en sida i en webbläsare.

1. Välj tillägget i instrumentpanelen och välj Läs in på nytt på listrutemenyn uppe till höger.
    
    Tillägget för instrumentpaneler uppdateras och återgår till sitt ursprungliga tillstånd.
2. Om tillägget inte återgår till ett användbart tillstånd efter en ny inläsning kan du prova att ta bort det från instrumentpanelen och lägga till det igen.

## Datasäkerhet, Tableau Trusted och nätverksaktiverade tillägg

Tillägg är webbprogram och de finns i två olika former:

- _Tableau-betrodda tillägg_ har granskats specifikt av och driftsatts på värdar som hanteras av Tableau.Här ingår tillägg som utvecklats och hanteras av Tableau, tillägg som skapats av Tableau Exchange-partners och driftsatts genom Tableaus gransknings och värdtjänst för tillägg samt tillägg som ligger inom vår äldre värd för tillägg i begränsat läge.
- _Nätverksaktiverade tillägg_ hanteras av en tredjepartsvärd.Med de här tilläggen kan utvecklare hantera leveransen av sina tillägg utan Tableaus hjälp.Bland dessa finns tillägg som hanteras direkt av partner för att tillhandahålla bättre produktionsstöd, tillägg som finns och driftsätts inom ert lokala nätverk samt tillägg som kräver kommunikation med tredjepartstjänster utanför Tableau.

Innan du beviljar ett nätverksaktiverat tillägg ska du vara säker på att du litar på utvecklaren och den webbplats som är värd för tillägget.

Som standard använder tillägg HTTPS-protokollet, vilket garanterar en krypterad kanal för att skicka och ta emot data samt en viss nivå av sekretess och säkerhet.Mer information om datasäkerheten när du använder tillägg för instrumentpaneler finns i [Tillägg och säkerhet – bästa praxis för driftsättning](https://help.tableau.com/current/server/sv-se/security_extensions.htm).

### Tillåta eller neka ett nätverksaktiverat tillägg

Som standard måste nätverksaktiverade tillägg begära tillstånd för att köras.Den här behörighetsdialogrutan innehåller information om den tredjepartsserver som är värd och den dataåtkomstnivå som tillägget kräver.Vi rekommenderar att du granskar den här informationen innan du tillåter att tillägget körs.

Tillägg har vanligtvis tillgång till synliga data i en vy.Ett tillägg kan begära djupare dataåtkomst i arbetsboken genom att begära ”Fullständig dataåtkomst”.Detta kan innefatta åtkomst till fullständiga namn på underliggande data, tabeller och fält från datakällor samt information om anslutningar till datakällor.Innan du tillåter att tillägget körs i arbetsboken bör du granska den deklarerade informationen i dialogrutan för tilläggsbehörighet och bestämma om du vill tillåta eller neka tillägget att köras och komma åt dessa data.

Om du visar en instrumentpanel med ett tillägg som kräver åtkomst till fullständiga data och sådan åtkomst har nekats, visas ett meddelande i stället för tillägget.Om du litar på tillägget och vill använda det kan du återställ behörigheterna och bevilja tillägget tillstånd att köra.

![Snabbmenyn för att återställa behörigheter för ett tillägg på en instrumentpanel.](/tableau/current/sv-se/public/desktop/sv-se/Img/dashboard_extension_reset_perms.png)

1. Välj tillägget i instrumentpanelen och välj Återställ behörigheter på listrutemenyn uppe till höger.
2. Klicka antingen på Bevilja för att låta tillägget köra och öppna data, eller på Neka för att förhindra tillägget från att köras.

### Kontrollera att JavaScript har aktiverats i Tableau Desktop

Tillägg för instrumentpaneler interagerar med data med hjälp av Tableaus bibliotek av tilläggs-API, ett JavaScript-bibliotek.Om du vill använda tillägg ska du kontrollera att JavaScript har aktiverats i säkerhetsinställningarna för instrumentpanelen:

Välj Hjälp > Inställningar och prestanda > Ange säkerhet för webbvisning av instrumentpanelen > Aktivera JavaScript.

## Kontrollera att tillägg körs på Tableau Cloud eller Tableau Server

Du kan lägga till tillägg till arbetsböcker som du publicerar från Tableau Desktop eller direkt i webbredigeringsläge för Tableau Cloud och Tableau Server.En Tableau-administratör måste bevilja tillägg tillstånd att köras på en plats och lägga till nätverksaktiverade tillägg i en godkännandelista.Administratörer bör endast tillåta tillägg som du har testat och litar på.

Om du vill använda ett tillägg för instrumentpaneler på Tableau Cloud eller Tableau Server hänvisar du din administratör till [Hantera tillägg för instrumentpaneler i Tableau Cloud](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm) eller [Hantera tillägg för instrumentpaneler i Tableau Server](https://help.tableau.com/current/server/sv-se/dashboard_extensions_server.htm).

### Kontrollera att tillägget har åtkomstbehörighet till arbetsboken eller vyn

Om du publicerar en arbetsbok som innehåller ett tillägg bör du kontrollera att tillägget har åtkomst till synliga data i vyn.Synliga data kallas även sammanfattningsdata.Om du vill bevilja sådan åtkomst på Tableau Server eller Tableau Cloud ska du kontrollera att arbetsboken eller vyn tillåter behörigheten Ladda ner sammanfattningsdata.Tillägget laddar inte ned några data.Tillägget behöver bara behörigheten för att kunna interagera med data i vyn.

Behörigheten Ladda ner sammanfattningsdata ska anges på antingen arbetsboks- eller vynivå, beroende på om du valde att visa blad som flikar när du publicerade arbetsboken.Om bladen inte visas som flikar ska behörigheten anges på vynivå.

Tillägget behöver åtkomst till synliga data även om du publicerar arbetsboken eller vyn till Tableau Public.Du kan bevilja behörigheten genom att öppna Inställningar och välja Bevilja åtkomst.

### Webbläsare som stöds för tillägg i begränsat läge

Tillägg i begränsat läge körs i alla webbläsare som stöds av [Tableau Server](https://www.tableau.com/sv-se/products/techspecs#server) och [Tableau Cloud](https://www.tableau.com/sv-se/products/techspecs#online), med undantag för Internet Explorer 11.

### Versioner av Tableau Server som stöds för tillägg i begränsat läge

Du kan använda tillägg i begränsat läge i Tableau Server 2019.4 och senare.

## Få support för tredje parters och partners tillägg för instrumentpaneler

Det går inte att få support för tillägg som skapats av Tableau-partners och tredje part direkt från Tableau.Men om du behöver hjälp finns det några ställen där du kan leta efter mer information.

- Vissa partnersidor på Tableau Exchange har en direktlänk till **Stöd** för att hjälpa dig.
- Kontakta skaparna av tillägget via länken **Webbplats för utvecklare** i Tableau Exchange.

Utvecklare uppmanas att dela med sig av frågor om Extensions API och söka hjälp via [Slack-kanalen DataDev](https://tableau-datadev.slack.com/archives/CHJ9BHKG9)eller [ärenderapporteringen på GitHub](https://github.com/tableau/extensions-api/issues) för Extensions API.