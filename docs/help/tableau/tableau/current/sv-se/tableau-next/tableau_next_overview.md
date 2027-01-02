---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d61fbd425ce59cd92f8c6482ef766fe511c1159f35e68ab9e47c09f2acbdea2
title: Översikt av Tableau Next
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58aabeb30b9c8ec7b08d2d842bf5a49205a827a7e6e65639d280a1af5503e266
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Översikt av Tableau Next

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Tableau Next är en flexibel, API-fokuserad analysplattform byggd med ett enhetligt datalager och betrodd semantik, och integrerar Salesforce med Agentforce. Är du nyfiken på hur Tableau Next fungerar ihop med Tableau? Se [Tableaus produkter och funktioner](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_tableau_product_overview.htm).

**Tips:** Mer information om Tableau Next finns i [Tableau Next\-dokumentationen](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) i Salesforces hjälpcenter (på engelska).

Tableau Next är uppbyggt kring konceptet att [arbetsytor](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) fungerar som organisatoriska enheter för [resurser](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Resurser är ”bitarna” som används i analyser – från data som berikas med semantik, följt av analys med visualiseringar och mätvärden, och slutligen presenteras resurserna på instrumentpaneler.

Typer av resurser och var de skapas och finns:

- **[Data](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** är alltid ett Data 360-objekt: DMO, DLO, CIO eller CSV som lagras som DLO. Mer information finns i [Grundläggande datatermer och begrepp](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- **[Semantiska modeller](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** kan skapas i Data 360 eller Tableau Next. De skapas med den semantiska modellbyggaren.
- **[Mätvärden](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** skapas från en semantisk modell, antingen i Data 360 eller Tableau Next.
- **[Visualiseringar](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** skapas i Tableau Next. Visualiseringar skapas med visualiseringsbyggaren.
- **[Instrumentpaneler](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** skapas i Tableau Next. Instrumentpaneler skapas med instrumentpanelsbyggaren.

![](/tableau/current/sv-se/tableau-next/sv-se/Img/tab_next_data.png)

Analyser är inte användbara förrän de visas och åtgärder vidtas utifrån dem. [Delning och inbäddning](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) av Tableau Next\-resurser sker i arbetsflödet och i [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). Eftersom [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) finns med innebär det att du alltid har en agent som hjälper dig skapa eller använda analyser inom räckhåll.

## Arbetsytor för att organisera, bygga och dela analysresurser

Arbetsytor kan innehålla de här resurserna eller innehålla referenser till resurser. Resurser kan finnas på själva arbetsytan, på en annan arbetsyta eller i Data 360. En referens till en resurs är en länk till en resurs som finns utanför arbetsytan. Listan över resurser på en arbetsyta är en lista över möjliga delar som kan användas tillsammans för en analys.

![En arbetsyta som visar de olika resurstyperna](/tableau/current/sv-se/tableau-next/sv-se/Img/tableau_next_workspace.png)

Du bör i regel skapa en ny arbetsyta när du arbetar med ett diskret projekt som behöver en egen samling resurser. Om samma resurser behövs för relaterad analys kan samma arbetsyta användas. Det kan vara användbart att skapa en annan arbetsyta när analysfrågan är annorlunda, även om vissa av samma resurser kan vara relevanta.

En resurs kan bara finnas på en arbetsyta. Resurser kan dock användas på flera arbetsytor genom att referenser till befintliga resurser läggs till. Resursen kopieras inte till den andra arbetsytan när den läggs till som referens, utan bokmärks helt enkelt där för enkel åtkomst.

## Typer av resurser på arbetsytor

**Data** kan finnas i Data 360 eller vara externa och hänvisas till av ett Data 360-objekt. En Tableau Next\-arbetsyta visas bara datans anslutningsinformation.

- Tableau Next kan ansluta till DMO:er (datamodellobjekt), DLO:er (datasjöobjekt) och CIO:er (beräknade insiktsobjekt) från Data 360.
- En CSV-fil kan anslutas till en Tableau Next\-arbetsyta och data laddas upp och lagras i Data 360 som ett DLO.

Du hittar en djupdykning i data i kontexten Tableau och Tableau Next i [Grundläggande datatermer och begrepp](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

**Semantiska modeller** utgör det semantiska lagret och består av en datamodell (vilka datamodellobjekt som ska användas och hur de är relaterade till varandra) och affärsdefinitioner för datan (fältnamn, aggregeringar, beräkningar och så vidare). I grund och botten tillför semantik mening genom att ge kontext till rådata. Semantiska modeller byggs med den semantiska modellbyggaren, som finns i Tableau Next och Data 360. Tekniken som driver de semantiska modellerna är Tableau-semantik, som även styr de frågor som krävs för analys.

Mer information om semantiska modeller i samband med Tableau och Tableau Next finns i [Grunderna i datasemantik](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

**Mätvärden** bygger på semantiska modeller i Tableau Next eller [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) och är ett smidigt sätt att spåra ändringar av ett mätvärde över tid. Mätvärden kan grupperas och filtreras efter olika dimensioner. Till skillnad från visualiseringar har mätvärden ett konsekvent format som ger en snabb inblick i viktiga datatrender.

**Visualiseringar** är analysenheterna. En visualisering är ett enskilt diagram eller en enskild graf som har skapats med en visualiseringsbyggare med dra-och-släpp-funktion. Det kan till exempel vara stapeldiagram, linjediagram eller punktdiagram.

**Instrumentpaneler** kan innehålla mätvärden från Tableau Next eller Data 360, visualiseringar från Tableau Next och instrumentpanelsspecifika widgetar som text, filter och knappar. Instrumentpaneler kan även hämta åtgärder som drivs av Salesforce-flöden. Eftersom du kan formatera en instrumentpanel och lägga till mer kontext än vad du kan med en visualisering bör de flesta analyser som används av företagsanvändare vara baserade på instrumentpaneler snarare än visualiseringar.

## Arbeta med Tableau Next

### Dina data och din semantik där du befinner dig

I takt med att [Tableau Next och Tableau](https://help.tableau.com/current/online/sv-se/tableau_next_tableau_product_overview.htm) fortsätter att bygga starkare integreringar gör vi det möjligt att göra analyser var du vill, oavsett var dina data finns.

Varför skulle jag ha data på ett ställe och vilja göra analyser på ett annat? Du kanske vill utföra analyser i en miljö som skiljer sig från miljön där dina data befinner sig av flera olika skäl:

- Du vill arbeta i en mer välbekant miljö.
- Du måste använda funktioner som endast är tillgängliga på en specifik plattform.
- Du vill göra analysen där dina analysanvändare finns.

### Interoperabilitet

Tableau Cloud, Tableau Server och Tableau Desktop har en [koppling för Tableau-semantik](https://help.tableau.com/current/pro/desktop/sv-se/examples_tableau_semantics.htm) för åtkomst till och användning av semantiska modeller från Tableau-semantik.

Tableau Next har funktioner för att skapa en [semantisk modell från en publicerad datakälla (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) på en Tableau Cloud-plats.

- **Obs!** För att det ska gå att skapa en semantisk modell från en publicerad datakälla måste det finnas en länk mellan Salesforce-användaren och en Tableau Cloud-användare. Mer information finns i [Konfigurera förtroende mellan Salesforce och Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) i Salesforce-hjälpen (på engelska).

### Agentforce för analys

Agentforce är en integrerad del av Tableau Next. [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5) gör att du kan omvandla data till insikter snabbare med Data Pro, Concierge och Inspector.

### Tableau Next\-konfiguration för platsadministratören

Tableau Next är djupt integrerat med Data 360. Att få analytiker och analysanvändare till Tableau Next omfattar flera steg:

1. Konfigurera Data 360 för Tableau Next
2. Konfigurera Tableau-semantik
3. Skapa Tableau Next\-administratören
4. Aktivera Tableau Next
5. Tilldela en användare Tableau Next\-behörighetsuppsättningen

Mer information finns i [Admin: Konfigurera Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) (på engelska) i hjälpen för Tableau Next eller [Konfigurationsguide för Tableau Next](https://help.tableau.com/current/tableau-next/sv-se/tableau_next_setup_guide.htm) i Tableau-hjälpen.