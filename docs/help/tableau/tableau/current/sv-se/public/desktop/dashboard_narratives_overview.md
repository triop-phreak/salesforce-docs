---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7762226c6a4a22b56fd0e8a624960eb3a0f2d93c57cf818564d5b2e6e943838e
title: Tableau Agent på instrumentpaneler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d658ed73396ebac54d9b25f3f0bc22d15e28eb575ce16a37eaebbd85c4eacaff
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Agent på instrumentpaneler

**Obs!** Tableau Agent på instrumentpaneler är tillgängligt i Tableau Server version 2026.3 och senare.Om du ansluter till LLM-leverantören via en anpassad gateway med OAuth-autentisering stöds inte Tableau Agent på instrumentpaneler.Om du vill använda Tableau Agent på instrumentpaneler med Tableau Server måste du registrera dig för betaversionen.Mer information finns i [Aktivera AI på en Tableau Server-plats](https://help.tableau.com/current/server/sv-se/sites_gai_server.htm).

Som dataanalytiker anstränger du dig för att ta fram instrumentpaneler för företagsanvändare för att hjälpa dem att hitta datainsikter snabbt och vidta åtgärder där det behövs som mest.Men det kan ta tid för dem att hitta rätt insikter, gå igenom instrumentpanelen för att hitta rätt data att fokusera på eller ens veta om den här instrumentpanelen är avsedd för dem.

Dessutom kan de ha frågor eller vilja gräva djupare för att förstå vissa datapunkter.Det kan resultera i mer arbete för dig som utvecklare.

Det här är Tableau Agent på instrumentpaneler – en AI-assistent för instrumentpanelsanvändare.Tableau Agent kan tillhandahålla en översikt över data i en instrumentpanel och snabbt skapa relevanta insikter med ett enkelt knappklick.Användare kan även ställa djupgående frågor om underliggande data genom att helt enkelt skriva in frågan på naturligt språk i en textruta.

Tableau Agent kan inte hjälpa dig att bygga en instrumentpanel.Men verktyget kan ge en kort sammanfattning om instrumentpanelen, insikter för diagram och svara på frågor med text och tabeller.

![En Tableau-instrumentpanel med Tableau Agent-rutan öppen och som visar en översikt, insikter och svar på frågor.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_all_264.1.png)

## Det här ingår

Tableau Agent på instrumentpaneler har tre funktioner:

- Instrumentpanelsöversikt
- Instrumentpanelsinsikter
- Frågor och svar för instrumentpaneler

Alla de här funktionerna upprätthåller säkerheten genom att strikt följa alla befintliga Tableau-behörigheter, åtkomstkontroller och säkerhet på radnivå.Användare kommer endast att kunna komma åt de data som du vill att de ska se.Användarna måste tilldelas behörigheterna AI-åtkomst och Fullständig datafråga för att kunna använda de här funktionerna fullt ut.Mer information finns i [Förutsättningar](#Prerequisites).

### Instrumentpanelsöversikt

_Stöds i Tableau Cloud (med Tableau Cloud+ eller Tableau+) och Tableau Server version 2026.3 och senare (med Tableau Server+)_

Instrumentpanelsöversikt läser av visualiseringarna på en instrumentpanel och returnerar en sammanfattning som berättar för användaren vad instrumentpanelen handlar om.Detta hjälper instrumentpanelskonsumenterna att få ett sammanhang för instrumentpanelen, att snabbt komma igång och fastställa om instrumentpanelen är något för dem.

Som instrumentpanelsutvecklare kan du aktivera eller inaktivera den här funktionen per instrumentpanel.Alternativet att konfigurera funktioner i Tableau Agent på instrumentpaneler är tillgängligt i Tableau Desktop och på webben i Tableau Cloud och Tableau Server.

![En Tableau-instrumentpanel med Tableau Agent öppen och som visar en instrumentpanelssammanfattning.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_overview_264.1.png)

### Instrumentpanelsinsikter

_Stöds i Tableau Cloud (med Tableau Cloud+ eller Tableau+) och Tableau Server version 2026.3 och senare (med Tableau Server+)_

Instrumentpanelsinsikter skapar en uppsättning sammanfattande insikter utifrån visualiseringarna på instrumentpanelen.Funktionen varken kommer åt eller inkluderar oanvända fält i datakällan i de insikter som skapas.Med Instrumentpanelsinsikter kan användarna snabbt fokusera på de insikter som är viktigast, visualisering för visualisering.

Som utvecklare kan du aktivera eller inaktivera instrumentpanelsberättelser för konsumenter per instrumentpanel.Du kan också konfigurera instrumentpanelsberättelse för att inkludera eller utesluta vissa arbetsblad, eller enbart fokusera på vissa typer av insikter.

Alternativet att konfigurera funktioner i Tableau Agent på instrumentpaneler är tillgängligt i Tableau Desktop och på webben i Tableau Cloud och Tableau Server.

![En Tableau-instrumentpanel med Tableau Agent öppen och som visar insikter per visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent kan skapa följande typer av insikter:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Insiktstyp</b></td><td><b>Definition</b></td></tr><tr><td>Koncentrerat bidrag</td><td>Visar när ett litet antal dimensionsmedlemmar utgör en majoritet (50&nbsp;% eller mer) av bidraget till ett mätvärde.</td></tr><tr><td>De största drivkrafterna</td><td>Visar värden för dimensionsmedlemmar som har förändrats mest i samma riktning som den observerade förändringen i mätvärdet.</td></tr><tr><td>Aktuell trend</td><td>Visar aktuella trender för att kommunicera förändringshastighet, riktning och fluktuationer för mätvärdet.</td></tr><tr><td>Trendförändring</td><td>Visar nya trender som skiljer sig betydligt från den nuvarande trenden.Denna insikt kommunicerar förändringshastigheten, riktningen och fluktuationerna för mätvärdet.</td></tr><tr><td>Faktorer med minst inflytande</td><td>Visar de lägsta värdena i en dimension för ett mätvärde inom ett givet tidsintervall.</td></tr><tr><td>De största motståndarna</td><td>Visar värden för dimensionsmedlemmar som förändrats mest i motsatt riktning mot den observerade förändringen i mätvärdet.</td></tr><tr><td>Oväntade värden (utstickare)</td><td>Visar när mätvärdet för ett givet tidsintervall är högre eller lägre än det förväntade intervallet baserat på historiska observationer av mätvärdet.</td></tr></tbody></table>

### Frågor och svar för instrumentpaneler

Stöds i Tableau Cloud (med Tableau Cloud+ eller Tableau+) och Tableau Server version 2026.3 och senare (med Tableau Server+)

När du har en fråga om din instrumentpanel eller bara vill gräva djupare i data är Frågor och svar för instrumentpaneler svaret.Med lämpliga behörigheter kan även Viewer-användare ställa frågor om sina data och Tableau Agent frågar den underliggande datakällan.

Med Frågor och svar för instrumentpaneler kan du ställa frågor om vad som händer och varför det händer på naturligt språk.Exempel: ”Vilka anläggningar i Kalifornien som klassificeras som akutsjukvård har en genomsnittlig väntetid på > 90 minuter?””Varför har kund A en hög negativ vinst?”

Tableau Agent kan besvara de här frågorna med hjälp av arbetsbokens datakälla, oavsett om den är publicerad eller inbäddad.

Tableau Agent kan svara med text och tabeller, eller till och med en visualisering, och du kan gräva djupare i svaret för att se hur agenten kom fram till svaret.Frågor och svar för instrumentpaneler visar alla steg i Tableau Agents resonemang för att hitta sitt svar, samt en sammanfattning av de data som användes, så att du kan vara säker på att svaret är korrekt.

Som instrumentpanelsutvecklare kan du aktivera eller inaktivera den här funktionen per instrumentpanel.Alternativet att konfigurera funktioner i Tableau Agent på instrumentpaneler är tillgängligt i Tableau Desktop och på webben i Tableau Cloud och Tableau Server.

Du kan också förbättra svarskvaliteten för Tableau Agent genom att ladda upp företagsinställningar för din organisation, till exempel hur verksamheten använder specifika data eller om ni använder särskild terminologi.Uppladdning av företagsinställningar stöds för närvarande bara i Tableau Cloud.

Om organisationen använder Tableau Knowledge ansluter dessutom Tableau Agent i Frågor och svar för instrumentpaneler direkt till företagets kunskapsgraf.Den utvärderar globala företagsinställningar som definierats för hela grafen till ledning för dess svar, samtidigt som den automatiskt läser in eventuella företagsinställningar på arbetsboksnivå som du laddar upp.Mer information finns i [Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) och [Om Tableau Knowledge](https://help.tableau.com/current/online/sv-se/tableau_knowledge_about.htm).

**Obs!** Tableau Knowledge stöds för närvarande i Tableau Cloud och är inte tillgängligt vid anslutning till Tableau Server.

![En Tableau-instrumentpanel som visar ett svar från Tableau Agent.](/tableau/current/sv-se/public/desktop/sv-se/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent och förtroende

_Gäller enbart Tableau Cloud_

Tableau Agent bygger på [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm) och ärver alla dess funktioner för säkerhet, styrning och förtroende.När du interagerar med Tableau Agent sparas inga data som skickas till den stora språkmodellen (LLM) i modellen, och inga kunddata används någonsin för att träna modellen.

Einstein Förtroendelager kan användas för att maskera personligt identifierande information (PII) med hjälp av mönsterbaserad datamaskering innan den skickas till språkmodellen.Med hjälp av maskininlärning och mönstermatchningstekniker ersätts PII med generiska token i promptar och avmaskeras sedan med de ursprungliga värdena i svaret.Mer information om hur du konfigurerar datamaskering finns i [Välja vilka data som ska maskeras](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) i Salesforce-hjälpen (på engelska).Som ett extra skyddslager garanterar Einstein Förtroendelager att språkmodellen glömmer prompten såväl som svaret när prompten och svaret har behandlats av språkmodellen.

### Tableau Server (version 2026.3 och senare)

AI i Tableau-funktioner passerar inte Einstein Förtroendelager när du är ansluten till Tableau Server.I stället skickas förfrågningarna till LLM-leverantören, antingen direkt eller via en anpassad gateway.Detta inkluderar maskering av personligt identifierbar information för olika språk.Du ansvarar för att deras tjänst och ert avtal på ett effektivt sätt kan identifiera och skydda personligt identifierbar information på de språk som Tableau Agent har stöd för.

## Faktureringsöverväganden för Tableau Agent

**Obs!** Från och med oktober 2025 förbrukar AI i Tableau inte längre krediter för Einstein-förfrågningar vid AI-användning.Andra tjänster, till exempel Data 360-tjänster, kan fortfarande förbruka andra typer av krediter.Data 360-krediter omfattar Data Services-krediter och Flex-krediter.Typen av krediter och vilket antal som förbrukas varierar beroende på vilken kreditmodell du har valt för din Salesforce-organisation.Mer information finns i [Vanliga frågor om Einstein-förfrågningar och uppdaterad prislista för Flex-krediter](https://help.salesforce.com/s/articleView?id=005197697&type=1) och [Att tänka på vad gäller fakturering för granskning och feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) i Salesforces hjälpcenter (på engelska).

När du använder funktioner för generativ AI när du är ansluten till Tableau Cloud kan det förbruka Data 360-krediter om datainsamling och datalagring med Einstein (kallas även spårningslogg) ingår i konfigurationen av AI i Tableau.Mer information finns i [Användning av AI i Tableau](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage.htm).

Du kan se kreditförbrukningen för din Salesforce-organisation med hjälp av förbyggda instrumentpaneler och Digital Wallet (Digital plånbok), eller genom att ansluta till dina Data 360-data från Tableau och skapa visualiseringar med hjälp av data från Digital Wallet-tabeller (Digital plånbok-tabeller). Mer information finns i [Visa kreditförbrukning](https://help.tableau.com/current/tableau/sv-se/tableau_gai_usage_view.htm).

När du ansluter till Tableau Agent i Tableau Server använder du den egna LLM-leverantörsinstansen.Eftersom data passerar genom den här dedikerade anslutningen passerar dina förfrågningar inte Einstein Förtroendelager och medför därför inte några kostnader hos oss.Din användning faktureras direkt i enlighet med ert gällande LLM-leverantörsavtal.

## Förutsättningar

Följande förutsättningar måste uppfyllas innan du kan använda Tableau Agent i Tableau-instrumentpaneler:

- Anslut till en Tableau Cloud-plats med Tableau Cloud+ eller Tableau+, en plats med en provversion av Tableau Cloud eller Tableau Server (version 2026.3 och senare) med Server+.
- (Administratörer) Kontrollera att AI i Tableau-platsinställningen för Tableau Agent på instrumentpaneler är aktiverad.Mer information finns i [Aktivera AI på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm)
- (Administratör, projektledare eller innehållsägare) Bevilja arbetsboksbehörigheterna AI-åtkomst och Fullständig datafråga för instrumentpanelsanvändarna.Om det är aktiverat kan Tableau Cloud-användare även begära åtkomst direkt från Tableau Agent i arbetsboken.Mer information finns i [Konfigurera AI i Tableau](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm#configure-ai-in-tableau) och [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#DashboardAgent).
- (Utvecklare) Använd Tableau Agents [checklista för bästa praxis](https://help.tableau.com/current/online/sv-se/web_author_einstein_best_practice.htm) för att säkerställa att datakällan, arbetsböckerna och instrumentpanelen är optimerade för Tableau Agent.
- (Utvecklare) Skapa en .txt- eller .md-fil med företagsinställningar för att hjälpa Tableau Agent att förstå företagets affärsdata, metoder och terminologi bättre.Mer information finns i [Förbättra svarskvaliteten för Frågor och svar för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Vem kan göra detta?

Din platsroll påverkar vad du kan göra med Tableau Agent på instrumentpaneler.

- **Creator** och **platsadministratör – Creator**: Visa och använda Tableau Agent på instrumentpaneler i redigerings- och visningsläge.Konfigurera inställningar i redigeringsläge.
- **Explorer (kan publicera)** och **platsadministratör – Explorer**: Visa och använda Tableau Agent på instrumentpaneler i redigerings- och visningsläge.Konfigurera inställningar i redigeringsläge.
- **Explorer**: Visa och använda Tableau Agent på instrumentpaneler i visningsläge.
- **Viewer**: Visa och använda Tableau Agent på instrumentpaneler i visningsläge.Arbetsboksbehörigheterna AI-åtkomst och Fullständig datafråga krävs.

## Andra artiklar i det här avsnittet