---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50cc71debc1f26f429d231f0e3586402e9278a1a903f86a3d1d8b90ff4fd1346
title: Insiktsplattformen och insiktstyperna i Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff9cb50cfce1b7c12b8b8de159a8db81fceff5c078699e3fb3ea037a93d22406
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Insiktsplattformen och insiktstyperna i Tableau Pulse

När du skapar ett mätvärde i Tableau Pulse får du automatiskt de insikter som Tableau Pulse identifierar för varje mätvärde. Insights-plattformen i Tableau Pulse upptäcker drivkrafter, trender, bidragsgivare och utstickare för mätvärden. Den flaggar och beskriver proaktivt viktiga insikter på ett naturligt språk och med hjälp av visuella förklaringar. Den översta insikten för varje mätvärde visas tillsammans med mätvärdet.

Tableau Pulse visar även frågor för de insikter som funktionen upptäcker för ett mätvärde. Den här guidade fråge- och svarsupplevelsen avslöjar gradvis insikter i mätvärdets sammanhang. När du klickar dig igenom de föreslagna frågorna om datan visas svaren i lättlästa diagram med insikter om underliggande data.

Mer information finns i [Tableau Pulse: Proactive Answers to Your Common Business Questions with Automated Insights](https://www.tableau.com/sv-se/blog/tableau-pulse-automated-business-insights) och [How Tableau Pulse Approaches NLP with Q&A to Empower Everyone](https://www.tableau.com/sv-se/blog/how-tableau-pulse-approaches-nlp-with-qa) (båda på engelska).

## Typer av insikter som identifieras av Tableau Pulse

Frågorna som användarna vanligtvis ställer om mätvärden kan grupperas i välkända analysmönster: beskrivande, diagnostiska, prediktiva och föreskrivande.

- Beskrivande frågor: Vad hände med mitt mätvärde?
- Diagnostiska frågor: Varför hände det?
- Prediktiva frågor: Vad är troligt att hända härnäst?
- Preskriptiva frågor: Vilka åtgärder ska jag vidta?

Insights-plattformen i Tableau Pulse fokuserar på att hjälpa användare att svara på grundläggande beskrivande frågor de har om sina mätvärden, som:

- Hur mycket har ett mätvärde förändrats sedan förra perioden eller samma period förra året?
- Hur trendar ett mätvärde över tid?
- Vilka medlemmar av en dimension bidrar mest till ett mätvärde?
- Vilka andra dimensioner driver ett mätvärde i en gynnsam riktning?

Insikter i Tableau Pulse kan varna användare om dolda ändringar eller anomalier i Tableau Pulse-mätvärden så att de bättre kan diagnostisera problem. Till exempel:

- Är mätvärdet högre eller lägre än normalt?
- Är mätvärdet ovanligt koncentrerat till ett fåtal enheter av en dimension?
- Har trenden för mätvärdet förändrats nyligen?
- Finns det några ovanligt stora poster eller utstickare som påverkar mätvärdet?

## Insiktstyper i Tableau Pulse

Följande insiktstyper används i Tableau Pulse:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Insiktstyp</b></td><td><b>Beskrivning</b></td><td><b>Konfigurerbar?</b></td></tr><tr><td><p>Förändring mellan olika perioder</p></td><td><p>Visar hur ett mätvärde har förändrats mellan två olika perioder.</p><p>Denna insikt visas som en del av varje mätvärde.</p></td><td><p>Alltid på som standard</p><p>Tableau Pulse tar hänsyn till insikten för Förändring mellan olika perioder för insiktssammanfattningar.</p></td></tr><tr><td>Korrelerade mätvärden (Tableau+-licensutgåva krävs)</td><td>Visar en relation mellan två mätvärden baserat på kandidater som övervägs för korrelation.</td><td>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen. Kräver val av upp till fem möjliga korrelationskandidater som ska jämföras med en enda mätvärdesdefinition. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Konfigurera insikter</a>.</td></tr><tr><td><p>Utstickare på rekordnivå</p></td><td><p>Visar extremt höga eller låga värden för ett mätvärde, i sammanhanget av värden på radnivå för mätvärdet under en tidsperiod.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen. Kräver val av ett postidentifierarfält. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Konfigurera insikter</a>.</p></td></tr><tr><td><p>Prognos (Tableau+-licens krävs)</p></td><td><p>Visar förväntade värden för ett mätvärde under resten av perioden, tillsammans med ett konfidensintervall för prognosen. Prognoser beräknas utifrån historiska mätvärdesdata, och en prognos visas bara i översiktsdiagrammet för ett mätvärde om Tableau Pulse betraktar den som tillförlitlig. Prognosens konfidensgrad påverkas av datas kvalitet, varians och frekvens samt det antal datumperioder som prognosen omfattar. Du kan visa en prognos med låg konfidensgrad med hjälp av knappen Fråga på ett mätvärdes sida för utforskande av insikter.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>Aktuell trend</p></td><td><p>Visar aktuella trender för att kommunicera förändringshastighet, riktning och fluktuationer för mätvärdet.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>Varning om förändrad trend</p></td><td><p>Visar nya trender som skiljer sig betydligt från den nuvarande trenden. Denna insikt kommunicerar förändringshastigheten, riktningen och fluktuationerna för mätvärdet.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>Oväntade värden</p></td><td><p>Visar när mätvärdet för ett givet tidsintervall är högre eller lägre än det förväntade intervallet baserat på historiska observationer av mätvärdet.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p><p>Inaktivera den här insikten för att dölja textbeskrivningen och det förväntade intervallet (blåskuggat band i diagrammet) för insikten Oväntade värden.</p><p>Tableau Pulse tar hänsyn till insikten Oväntade värden för insiktssammanfattningar.</p></td></tr><tr><td><p>Fördelning av mål och tröskelvärde</p></td><td><p>Visar förloppet mot målet eller tröskelvärdet i fördelningsdiagrammet för ett mätvärde.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>Tempo mot mål (Tableau+-licens krävs)</p></td><td><p>Visar om ett mätvärde med en summe- eller antalsaggregering utvecklas planenligt mot sitt mål i slutet av perioden. Kräver att insikten Prognos är aktiverad.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen. Om du inaktiverar insikten Prognos inaktiveras även insikten Tempo mot mål.</p></td></tr><tr><td><p>De största drivkrafterna</p></td><td><p>Visar värden för dimensionsmedlemmar som har förändrats mest i samma riktning som den observerade förändringen i mätvärdet.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>De största motståndarna</p></td><td><p>Visar värden för dimensionsmedlemmar som förändrats mest i motsatt riktning mot den observerade förändringen i mätvärdet.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>Varning om koncentrerade bidrag (riskmonopol)</p></td><td><p>Visar när ett litet antal dimensionsmedlemmar utgör en majoritet (50&nbsp;% eller mer) av bidraget till ett mätvärde.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr><tr><td><p>De största bidragsfaktorerna</p></td><td><p>Visar de högsta värdena i en dimension för ett mätvärde inom ett givet tidsintervall.</p><p>En stor bidragsfaktor är en dimensionsmedlem som rankas i topp N som bidrag till det aktuella mätvärdet, aggregerat inom ett angivet tidsintervall.</p></td><td><p>Alltid på som standard</p><p>Tableau Pulse använder insikten för De största bidragsfaktorerna i mätvärden för uppdelningar.</p></td></tr><tr><td><p>Faktorer med minst inflytande</p></td><td><p>Visar de lägsta värdena i en dimension för ett mätvärde inom ett givet tidsintervall.</p><p>En faktor med minst inflytande är en dimensionsmedlem som rankas bland de nedersta N som bidrag till det aktuella mätvärdet, aggregerat inom ett angivet tidsintervall.</p></td><td><p>Kan slås på eller av på fliken Insikter i inställningarna för mätvärdesdefinitionen.</p></td></tr></tbody></table>

## Så genererar och underhåller Tableau Pulse pålitliga insikter

Här är några sätt som Insights-plattformen genererar automatiska affärsinsikter som användare kan lita på:

- Insiktstjänsten i Tableau Pulse börjar med att använda standardiserade, deterministiska statistiska modeller för att identifiera fakta om mätvärden som garanterat är korrekta. Dessa fakta fungerar som sanningen när de genererar insikter.
- Varje insikt som genereras är begränsad till datasäkerhetskontexten (som RLS-inställningar) för användaren som gjorde begäran. Det här tillvägagångssättet säkerställer att användare endast kan se data de har behörighet att se.
- Analytiker kan aktivera eller inaktivera olika insikter som upptäcks för ett mätvärde så att de kan kontrollera vad som levereras till deras användare.

Så här sammanför Tableau Pulse det hela: statistiktjänsten Insights-plattformen använder det analytiska sammanhanget för mätvärdet som följs eller visas för att köra automatiska statistiska analyser som genererar fakta om mätvärdet. Dessa fakta svarar på de olika frågorna med hjälp av användarens datasäkerhetskontext.

Insiktssammanfattningar genereras på ett naturligt språk baserat på statistiska sanningar. De mest relevanta fakta bearbetas av AI i Tableau. Dessa fakta används som sanningar för att kontextualisera språkgenerering. De resulterande fakta som genereras kombineras och dyker upp som insiktssammanfattningar i flera funktioner i Tableau Pulse när AI i Tableau är aktiverat för en plats.

## Så avgör Insights-plattformen relevans

För att minska bruset tar Tableau Pulse bara fram de mest relevanta, användbara insikterna – och undviker att visa falska resultat. Insights-plattformen tar hänsyn till följande faktorer för att säkerställa att de insikter som användarna ser är relevanta och användbara:

- **Det analytiska sammanhanget för insikter bygger på mätvärdesdefinitionen i Tableau Pulse.** Till skillnad från andra lösningar som letar efter insikter i alla kolumner i datan, begränsar Insights-plattformen sin analys till de mätvärden och dimensioner som refereras till av mätvärdesdefinitionen, som kurerats av analytiker. Dessutom beaktas endast det filtrerade sammanhanget för det mätvärde användaren tittar på eller följer när insikter genereras.
- **Insikter rangordnas baserat på inverkan på mätvärdet.** Varje faktum som upptäcks av Insights-plattformen poängsätts baserat på den inverkan det har på mätvärdet. Endast de fakta som fastställts ha störst statistisk inverkan på mätvärdet returneras först.
- **Feedback ger ännu mer personliga insikter**. Användarna kan ge tummen upp eller tummen ner för insikter de ser för att ange om insikterna är användbara. Insiktsplattformen lär sig av detta och kan ytterligare anpassa vilken sorts insikter som visas för en användare.
    
    **Obs!** När platsinställningen för personlig insiktsrankning är aktiverad för din Tableau-plats kan användare ge tummen upp eller tummen ner om insikter. Den här inställningen är på som standard. Mer information finns i [Stäng av personlig insiktsrankning](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#PersonalizedInsightRankingSet).

När de här faktorerna kombineras garanterar det att bland alla insikter som hittas för ett mätvärde, så visas bara de som anses vara mest användbara för användarna i Tableau Pulse.

## Så här framhäver AI i Tableau insikter i Tableau Pulse

När de nödvändiga platsinställningarna för AI i Tableau har aktiverats visar Tableau Pulse insikter på naturligt språk och du kan utforska data på ett konversationsbaserat sätt.

### Insiktssammanfattningar belyser intressanta mätvärden

När insiktssammanfattningar är aktiverade och du eller andra följer två eller fler mätvärden visar Tableau Pulse en översikt där ni ser de senaste insikterna för dina mätvärden. Den här insiktssammanfattningen visas högst upp i sammanfattningar och på Tableau Pulse-startsidan. Mer information om hur du aktiverar insiktssammanfattningar finns i [Aktivera insiktssammanfattningar för mätvärden](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse tittar på de mätvärden som du följer och utnyttjar AI i Tableau för att sammanfatta de viktigaste förändringarna. Förändring mellan olika perioder och Oväntade värden är de insiktstyper som beaktas för insiktssammanfattningar.

Insiktssammanfattningar använder en stor språkmodell för att ge en personlig översikt i klarspråk. AI i Tableau bygger på Einstein Förtroendelager, vilket innebär att det möjliggör tillförlitliga, etiska och öppna AI-drivna upplevelser utan att kompromissa med datasäkerhet och integritet. Mer information finns i [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai) och [Generativ AI med Einstein för Tableau](https://help.tableau.com/current/tableau/sv-se/about_tableau_gai.htm).

### Tableau Agent i Pulse presenterar relevanta insikter för grupper med mätvärden

När Tableau Agent i Pulse är aktiverat visas det på Tableau Pulse-startsidan för mätvärden som grupperas efter datakälla, definition eller tidsintervall. När du väljer en fråga skickas du vidare till en sida med viktiga insikter, relevanta visualiseringar, källhänvisningar och förslag på uppföljningsfrågor. Eftersom funktionen drivs av AI i Tableau kan du ställa frågor med dina egna ord för att få svar om data på naturligt språk.

Tableau Agent i Pulse är en funktion i Tableau+ som måste aktiveras i platsinställningarna för Tableau Cloud. Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm) och [Aktivera Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-enhancedQA-discover).