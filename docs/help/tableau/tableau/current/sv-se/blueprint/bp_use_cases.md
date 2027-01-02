---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8eac02f195f8ed4648b955857b1298d0aaadd9ee6126085b9aef056e8371ca5
title: Tableau-användningsfall och -datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_use_cases.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_use_cases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ac1b886ef5316d71b5f604a8f47d54e0ca95330fbba47e74dbaca8e01e214ab
description: Blueprint guidance on identifying initial Tableau use cases and data sources with the Planner worksheet.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-användningsfall och -datakällor

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

För att identifiera initiala användningsfall bör projektgruppen fylla i arbetsbladet Use Cases and Data Sources (Användningsfall och datakällor) som finns i [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx) efter att [Tableaus data- och analysenkät](https://help.tableau.com/current/blueprint/sv-se/bp_data_analytics_survey.htm) har samlats in för varje avdelning/team. På så sätt kan de upptäcka och prioritera vilka datakällor som är mest betydelsefulla för affärsteamen som deltar. När du prioriterar vilka datakällor som ska publiceras och certifieras på Tableau Server eller Tableau Cloud, börja med låg komplexitet och stor påverkan för att visa snabba resultat. Publicera och certifiera datakällor, skapa arbetsböcker för att besvara affärsfrågor. I takt med att nya datakällor identifieras, kan de läggas till med tiden. Utöver de första användningsfallen ger detta en repeterbar process för att lägga till nya datakällor allteftersom driftsättningen fortgår.

## Användningsfall

Om du övergår från en traditionell, toppstyrd BI-metod som styrs av IT eller om du föredrar en stegvis delegering av ansvar till kontrollerad självbetjäning, är det en fördel för IT eller ett centraliserat BI-team att bygga upp de initiala användningsfallen på alla avdelningar, inklusive certifierade datakällor och instrumentpaneler.

Med tiden, när analyskompetensen ökar och användarna uppmuntras att ställa och besvara sina egna frågor, kommer det tillgängliga betrodda innehållet att växa organiskt till ett bredare utbud av analytiskt innehåll för självbetjäning.

![Ett diagram som visar hur Creator- och Explorer-användare kan engagera sig i både betrott innehåll och ad hoc-innehåll.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_use_cases_1.png)

Från initiala användningsfall till självbetjäning

## Lämpar sig för initiala användningsfall

Dessutom erbjuder Tableau [färdiga mallar för instrumentpaneler](https://www.tableau.com/sv-se/products/dashboard-starters) för populära affärsprogram för att påskynda skapandet av innehåll. Innehållskonsumenter kan visa och interagera med de första användningsfallen medan de utvecklar sina analytiska färdigheter. Efter att de har genomgått en viss utbildning kan de första användningsfallen bli utgångspunkten för att bygga nytt innehåll. Nedan listas några vanliga första användningsfall per avdelning: 

- IT – inventering av hård- och mjukvarutillgångar, samtalsvolymer/lösningstid för kundtjänst, resursallokering, efterlevnad av säkerhetskorrigeringar
- Ekonomi – budgetplanering och budgetutnyttjande, leverantörsreskontra, resekostnader
- Marknadsföring – kampanjengagemang, webbengagemang, leads
- Personalresurser – omsättningshastighet, personalstyrka, personalomsättning, personalnöjdhet
- Försäljning – uppföljning av försäljning/kvot, pipeline-täckning, genomsnittlig transaktionsstorlek, vinst/förlustprocent

- Anläggningar/verksamheter – fysiska platser, volym/arbetsbelastning i callcenter, volym/lösningstid för arbetsförfrågningar

Se [hur människor använder Tableau](https://www.tableau.com/sv-se/solutions) om du vill veta mer om bransch- och avdelningslösningar.

Med CRM Analytics finns mallar för analysappar tillgängliga för vissa användningsfall och branscher i avsikt att maximera tiden till värde. Dessa appar är omedelbart konfigurerbara och kan användas för att skapa datauppsättningar från din data och generera färdiga instrumentpanelmallar och förutsägelser.

- [CRM Analytics app för försäljningsanalys – Sales Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_sales_wave.htm&type=5). Med Sales Analytics får du tillgång till kraften i Analytics i Sales Cloud på alla enheter som har stöd för Analytics. Med intuitiva visualiseringar baserade på din Salesforce-data kan du med Sales Analytics snabbt gå från insikt till handling och omvandla data till smartare försäljning.
- [CRM Analytics Services-appen – Service Analytics](https://help.salesforce.com/articleView?id=sf.bi_app_service_wave.htm&type=5). Service Analytics-mallen hjälper dig att snabbt komma igång med Analytics och ger dig en tydlig väg genom din Service Cloud-data på vilken enhet som helst. Oavsett om du är servicechef eller agent får du allt du behöver på ett och samma ställe och kan få fram viktiga datainsikter som hjälper dig att utveckla verksamheten.
- [CRM Analytics for Financial Services](https://help.salesforce.com/articleView?id=sf.bi_app_financial_services_analytics.htm&type=5). CRM Analytics for Financial Services ger finansiella rådgivare och personliga bankmän en omfattande kundinformationslösning baserad på CRM Analytics-plattformen. Den innehåller Einstein Discovery, som gör att du kan skapa automatiserade modeller för artificiell intelligens på alla datauppsättningar utan att skriva kod.
- [Revenue Operations Analytics](https://help.salesforce.com/articleView?id=sf.bi_template_rev_ops.htm&type=5). Använd mallen Revenue Operations Analytics för att hjälpa säljteamen att få insikter om prestanda och bygga starkare pipelines, förbättra prognosprecisionen och generera mer intäkter.
- [B2B Marketing Analytics-appen](https://help.salesforce.com/articleView?id=sf.bi_app_B2B_marketing_wave.htm&type=5). B2B Marketing Analytics erbjuder avancerad analys för den datadrivna marknadsföraren och låter dig utforska både marknadsförings- och försäljningsdata på ett och samma ställe. Med kraftfulla instrumentpaneler som konsoliderar Pardot- och Sales Cloud-data kan du snabbt utforska data, förstå marknadsföringens inverkan på intäkterna och vidta omedelbara åtgärder för att förbättra marknadsföringsresultaten.
- [Mallen Analytics for Retail Banking](https://help.salesforce.com/articleView?id=sf.bi_app_financial_retail_banking_analytics.htm&type=5). Analytics for Retail Banking är en del av en serie CRM Analytics-appar för kunder i Financial Services Cloud. Dess instrumentpaneler visualiserar alla mätvärden och Key Performance Indicators (KPI:er) som personliga bankmän behöver för att utveckla kundrelationer.
- [Mallen Consumer Banking Starter Analytics](https://help.salesforce.com/articleView?id=sf.bi_template_retail_banking.htm&type=5). Consumer Banking Starter Analytics är en del av en serie CRM Analytics-appar för kunder i Financial Services Cloud. Det ger dig ett snabbt sätt att skapa en analyslösning som personliga bankmän kan använda för att flytta kunderna uppåt i värdekedjan.

Fler mallar för Analytics-appar finns i [Deploy CRM Analytics Prebuilt Apps (Driftsätta förbyggda CRM Analytics-appar)](https://help.salesforce.com/articleView?id=sf.bi_app_prebuilt.htm&type=5).