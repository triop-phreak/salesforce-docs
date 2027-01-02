---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24e797e0bfd6167f1e4ae7e3552a6649e5e8a4f8af7fad5e291cf4a1be72d183
title: Skapa vyer och utforska data med Tableau Agent
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b3a69d02868491bb34e49d1dd056f3103381ad223029c1764928fc4ac735732
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa vyer och utforska data med Tableau Agent

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

_Stöds i Tableau Desktop version 2025.1 och senare._

Tableau Agent är en generativ AI-funktion, som finns i Tableau Desktop, Tableau Cloud och Tableau Server (version 2025.3 och senare) och som kan hjälpa dig att hitta insikter med hjälp av en konversationsbaserad assistent.

Med Tableau Agent kan du göra följande:

- Utforska dina data
- Skapa visualiseringar
- Skapa och förklara beräkningar
- Konfigurera inställningar för Tableau Agent på instrumentpaneler.

Anslut till en arbetsbok eller datakälla och använd naturligt språk för att utföra visuella analyser.Använd Tableau Agent i kombination med Tableau för att hitta insikter snabbare.Med Tableau Agent slipper du sitta och stirra på en tom arbetsyta.

![Ett Tableau Desktop-arbetsblad som visar välkomstskärmen för Tableau Agent.](/tableau/current/sv-se/pro/desktop/sv-se/Img/tab_gai_desktop_welcome.png "flik")

Använd Tableau Agent för att göra exempelvis följande:

- **Snabbt komma igång med analyser**: Tableau Agent kan föreslå analytiska frågor baserat på data
- **Bygga en visualisering**: ”Hur många actionfilmer har varje regissör gjort?”
- **Välja den bästa diagramtypen för en analys**: ”Visa hur elevernas betyg är fördelade”
- **Utföra tidsserieanalys**: ”Vilken månad visade störst tillväxt i antal givare jämfört med föregående månad?”
- **Skapa beräknade fält**: ”Skapa ett fält som beräknar skillnaden mellan när ett ärende öppnades och avslutades och runda av uppåt till veckor”
- **Förklara beräkningar**: ”Förklara beräkningen ”Antal faktiska leveransdagar””
- **Filtrera och sortera data**: ”Titta bara på saltvatten och visa fiskarna med de minsta akvariealternativen”

## Tableau Agent på instrumentpaneler

Med Tableau Agent på instrumentpaneler kan instrumentpanelsanvändare få en sammanfattning om panelen eller hitta insikter snabbt.De kan även ställa djupgående frågor om data på naturligt språk.

**Obs!** Från och med version 2026.3 kan du bara konfigurera inställningar för Tableau Agent på instrumentpaneler i Tableau Desktop.För att komma åt den här funktionen måste du vara ansluten till en Tableau Cloud-plats med Tableau Cloud+ eller Tableau+ (eller en plats med en provversion av Tableau Cloud) med Tableau Agent på instrumentpaneler aktiverat.Tableau Agent på instrumentpaneler är inte tillgängligt när du är ansluten till en Tableau Server-plats.Om du vill använda alla funktioner i Tableau Agent på instrumentpaneler öppnar du instrumentpanelen på webben.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).

### Konfigurera Tableau Agent på instrumentpaneler

Om du vill ge instrumentpanelsanvändarna tillgång till funktionerna Instrumentpanelsöversikt, Instrumentpanelsinsikter och Frågor och svar för instrumentpaneler kan du aktivera och avaktivera var och en av funktionerna.

**Obs!** Du måste även ge dem behörigheterna AI-åtkomst och Fråga om fullständiga data.Genom att bevilja användarna de här behörigheterna aktiveras alla funktioner som standard och är tillgängliga på instrumentpanelen.Från och med version 2026.3.1 kan användare även begära behörighet direkt i Tableau Agent.Mer information finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).

Tableau Agent på instrumentpaneler har stöd för följande funktioner:

- **Frågor och svar för instrumentpaneler**: används för att ställa frågor om vad som händer och varför det händer på naturligt språk.Exempel: ”Vilka anläggningar i Kalifornien som klassificeras som akutsjukvård har en genomsnittlig väntetid på > 90 minuter?”Varför har kund A en hög negativ vinst?Med den här funktionen kan användare fördjupa sig i data på instrumentpanelen samt i den underliggande datakällan om de beviljas behörigheten Fråga om fullständiga data.
- **Instrumentpanelsöversikt**: läser av visualiseringarna på en instrumentpanel och returnerar en sammanfattning som berättar för användaren vad instrumentpanelen handlar om.På så sätt får användarna snabbt en bild av panelens sammanhang och om panelen är något för dem.
- **Instrumentpanelsinsikter**: skapar en uppsättning sammanfattande insikter utifrån visualiseringarna på instrumentpanelen.Med Instrumentpanelsinsikter kan användarna snabbt fokusera på de insikter som är viktigast, visualisering för visualisering.
    
    ![Rutan Konfigurera inställningar i Tableau Agent.](/tableau/current/sv-se/pro/desktop/sv-se/Img/tab_gai_dashboard_config_desktop_264.png)

Som instrumentpanelsutvecklare kan du också ändra insiktsinställningarna så att de bara inkluderar visualiseringar som du vill att funktionen Instrumentpanelsinsikter ska ta hänsyn till.

![Rutan Konfigurera inställningar i Tableau Agent som visar alternativ för att inkludera eller utesluta visualiseringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Mer information finns i Utforska instrumentpaneler med Tableau Agent (beta).

## Tableau Agent och förtroende

Tableau Agent (i Tableau Cloud) bygger på [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm) och ärver alla dess funktioner för säkerhet, styrning och förtroende.När du interagerar med Tableau Agent sparas inte data och konversationer som skickas till den stora språkmodellen (LLM) i modellen.Kunddata används aldrig någonsin för att träna modellen.Mer information om AI i Tableau och Einstein Förtroendelager finns i [AI i Tableau](https://help.tableau.com/current/tableau/sv-se/about_tableau_gai.htm).

Tableau Agent i Tableau Server (version 2025.3 och senare) använder inte Einstein Förtroendelager.Istället ansluter du direkt till leverantören av den stora språkmodellen.Mer information finns i [AI i Tableau och förtroende](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust.htm) och [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

## Faktureringsöverväganden för Tableau Agent

**Obs!** Från och med oktober 2025 förbrukar AI i Tableau inte längre krediter för Einstein-förfrågningar vid AI-användning.Andra tjänster, till exempel Data 360-tjänster, kan fortfarande förbruka andra typer av krediter.Data 360-krediter omfattar Data Services-krediter och Flex-krediter.Typen av krediter och vilket antal som förbrukas varierar beroende på vilken kreditmodell du har valt för din Salesforce-organisation.Mer information finns i [Vanliga frågor om Einstein-förfrågningar och uppdaterad prislista för Flex-krediter](https://help.salesforce.com/s/articleView?id=005197697&type=1) och [Att tänka på vad gäller fakturering för granskning och feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) i Salesforces hjälpcenter (på engelska).

När du använder funktioner för generativ AI när du är ansluten till Tableau Cloud kan det förbruka Data 360-krediter om datainsamling och datalagring med Einstein (kallas även spårningslogg) ingår i konfigurationen av AI i Tableau.Mer information finns i [Användning av AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage.htm).

Om du använder generativa AI-funktioner när du är ansluten till Tableau Server ansluter du till din organisations egen LLM-leverantör.Förfrågningar skickas inte via Einstein Förtroendelager och medför ingen associerad fakturering.Din användning faktureras direkt i enlighet med ert gällande LLM-leverantörsavtal.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

## Komma igång med Tableau Agent

Du kan öppna Tableau Agent genom att välja agentikonen ![Ikon för Tableau Agent](/tableau/current/sv-se/pro/desktop/sv-se/Img/tab_gai_desktop_agent_icon.png) i verktygsfältet bredvid Visa mig eller på den översta raden i beräkningsredigeraren.

Ikonen kommer endast att visas eller vara aktiv om följande villkor är uppfyllda:

- **Tableau Cloud**: Du har en aktiv internetuppkoppling och är [inloggad](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm#tableau-cloud) på en Tableau Cloud-plats med Tableau Cloud+ eller Tableau+ och AI i Tableau aktiverat för webbredigering.Du måste även ha åtkomstbehörighet till Tableau Agent.Mer information finns i [Aktivera AI i Tableau för en plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm).
    
    - Om du inte har en Tableau Cloud-plats med Tableau Cloud+ eller Tableau+ men vill prova Tableau Agent-funktioner kan du registrera dig för en kostnadsfri provversion av Tableau Cloud, som inkluderar Tableau Agent-funktioner.Fyll i det här [formuläret](https://www.tableau.com/sv-se/products/trial) eller kontakta din kontoansvariga för att inleda din provversion.
- **Tableau Server** (version 2025.3 och senare): Du är inloggad på en Tableau Server-plats med AI i Tableau konfigurerat och aktiverat för webbredigering.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).
- Du är på en arbetsbladsflik och ansluten till en datakälla.
- Tableau Agent kan inte användas för berättelser.Från och med version 2026.3 kan du konfigurera inställningar för Tableau Agent på instrumentpaneler om du ansluter till Tableau Cloud, men inga andra funktioner är tillgängliga.Tableau Agent på instrumentpaneler är inte tillgängligt när du är ansluten till en Tableau Server-plats.Mer information finns i [Tableau Agent på instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_narratives_overview.htm).

Tableau Agent ger bäst resultat om funktionen används med dataextrakt eller filbaserade data.Tableau Agent för att visualiseringsredigering fungerar även med liveanslutningar eller uppladdade filer i formaten .hyper, .csv, .txt och .xlsx.Kuber stöds för närvarande inte.

Mer information om vad Tableau Agent kan göra och hur du får bästa möjliga resultat finns i [Utforska dina data med Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein.htm) och [Vanliga frågor om Tableau Agent](https://help.tableau.com/current/online/sv-se/web_author_einstein_faq.htm).