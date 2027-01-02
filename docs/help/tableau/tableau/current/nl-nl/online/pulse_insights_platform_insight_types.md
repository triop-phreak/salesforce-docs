---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c03a52b8c3449c82e28995dd0b4db202b8dc1648eb5202afbeaab12008686b0e
title: Het inzichtenplatform en inzichttypen in Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b4228af295dcb62730d4601788a9a3f3181f137482235acc1f69955817aab55
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het inzichtenplatform en inzichttypen in Tableau Pulse

Wanneer u een statistiek in Tableau Pulse maakt, krijgt u automatisch de inzichten te zien die Tableau Pulse voor elke statistiek detecteert. Het inzichtenplatform in Tableau Pulse detecteert drivers, trends, bijdragers en uitschieters voor statistieken. Het markeert en beschrijft proactief inzichten die van belang zijn met behulp van natuurlijke taal en visuele uitleg. Het beste inzicht voor elke statistiek wordt bij de statistiek weergegeven.

Tableau Pulse laat ook vragen zien over de inzichten die het voor een statistiek detecteert. Deze begeleide vraag-en-antwoordervaring levert geleidelijk inzichten op in de context van de statistiek. Wanneer u door de voorgestelde vragen over de data klikt, worden de antwoorden weergegeven in grafieken met inzichten over de onderliggende data.

Zie [Tableau Pulse: proactieve antwoorden op uw veelvoorkomende zakelijke vragen met geautomatiseerde inzichten](https://www.tableau.com/nl-nl/blog/tableau-pulse-automated-business-insights) en [Hoe Tableau Pulse NLP benadert met vragen en antwoorden om iedereen slagvaardiger te maken](https://www.tableau.nl/blog/how-tableau-pulse-approaches-nlp-with-qa) voor meer informatie.

## Typen inzichten gedetecteerd door Tableau Pulse

De vragen die gebruikers doorgaans stellen over statistieken, kunnen worden gegroepeerd in bekende analysepatronen: beschrijvend, diagnostisch, voorspellend en aanbevelend.

- Beschrijvende vragen: Wat is er met mijn statistiek gebeurd?
- Diagnostische vragen: Waarom is dit gebeurd?
- Voorspellende vragen: Wat zal er nu waarschijnlijk gaan gebeuren?
- Aanbevelende vragen: Welke acties moet ik ondernemen?

Het inzichtenplatform in Tableau Pulse is bedoeld om gebruikers te helpen bij het beantwoorden van eenvoudige beschrijvende vragen die ze hebben over hun statistieken, zoals:

- Hoeveel is een statistische waarde veranderd sinds de vorige periode of dezelfde periode vorig jaar?
- Hoe ontwikkelt een statistiek zich in de loop van de tijd?
- Welke leden van een dimensie dragen het meest bij aan een statistische waarde?
- Welke andere dimensies sturen een statistische waarde in een gunstige richting?

Met inzichten in Tableau Pulse kunnen gebruikers worden gewaarschuwd voor verborgen wijzigingen of afwijkingen in Tableau Pulse-statistieken, zodat ze problemen beter kunnen diagnosticeren. Bijvoorbeeld:

- Is de statistische waarde hoger of lager dan normaal?
- Is de statistische waarde ongebruikelijk geconcentreerd in een paar entiteiten van een dimensie?
- Is de trend van de statistiek onlangs veranderd?
- Zijn er ongebruikelijk grote records of uitschieters die de statistische waarde beïnvloeden?

## Inzichttypen in Tableau Pulse

De volgende inzichttypen worden gebruikt in Tableau Pulse:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Inzichttype</b></td><td><b>Beschrijving</b></td><td><b>Configureerbaar?</b></td></tr><tr><td><p>Periode-na-periodeverandering</p></td><td><p>Geeft weer hoe een statistiek is veranderd tussen twee perioden.</p><p>Dit inzicht wordt weergegeven als onderdeel van elke statistiek.</p></td><td><p>Staat standaard altijd aan</p><p>Tableau Pulse neemt het inzicht Periode-na-periodeverandering mee in inzichtsamenvattingen.</p></td></tr><tr><td>Gecorreleerde statistieken (Tableau+-licentie-editie vereist)</td><td>Geeft een relatie weer tussen twee statistieken op basis van de kandidaten die in aanmerking komen voor correlatie.</td><td>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities. Vereist de selectie van maximaal vijf mogelijke correlatiekandidaten die vergeleken moeten worden met één statistiekdefinitie. Zie <a href="https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Inzichten configureren</a> voor meer informatie.</td></tr><tr><td><p>Uitschieters op recordniveau</p></td><td><p>Toont opvallend hoge of lage waarden voor een statistiek, in de context van waarden op rijniveau van de statistiek gedurende een bepaalde periode.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities. Vereist de selectie van een record-ID-veld. Zie <a href="https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Inzichten configureren</a> voor meer informatie.</p></td></tr><tr><td><p>Prognose (Tableau+-licentie-editie vereist)</p></td><td><p>Toont de verwachte waarden voor een statistiek voor de resterende periode, samen met een betrouwbaarheidsbereik voor de prognose. Prognoses worden berekend op basis van historische statistische data en worden alleen in het overzichtsdiagram voor een statistiek weergegeven als Tableau Pulse vertrouwen heeft in de prognose. De betrouwbaarheid van de prognose wordt beïnvloed door de kwaliteit en variantie van de data, door hoe recent de data zijn, en door het aantal datumperioden op basis waarvan de prognose wordt gemaakt. U kunt een prognose met een laag vertrouwensniveau bekijken door op de knop Vragen te klikken op de pagina met statistiekinzichten.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Huidige trend</p></td><td><p>Toont huidige trends om de mate van verandering, de richting en fluctuaties voor de statistiekwaarde te communiceren.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Melding van trendwijziging</p></td><td><p>Toont nieuwe trends die aanzienlijk afwijken van de huidige trend. Dit inzicht communiceert de mate van verandering, de richting en fluctuaties voor de statistiekwaarde.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Onverwachte waarden</p></td><td><p>Geeft aan of de waarde van een statistiek voor een bepaald tijdsbereik hoger of lager is dan het verwachte bereik op basis van historische observaties van de statistiek.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p><p>Schakel dit inzicht uit om de tekstbeschrijving en het verwachte bereik (blauwe band in de grafiek) voor het inzicht Onverwachte waarden te verbergen.</p><p>Tableau Pulse neemt het inzicht Onverwachte waarden mee in samenvattingen van inzichten.</p></td></tr><tr><td><p>Uitsplitsing van doelen en drempelwaarden</p></td><td><p>Geeft de voortgang naar het doel of de drempelwaarde weer in het overzicht van een statistiek.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Tempo richting doel (Tableau+-licentie-editie vereist)</p></td><td><p>Geeft aan of een statistiek met een som- of aantal-aggregatie op schema ligt om het doel aan het einde van de periode te bereiken. Hiervoor moet het inzicht Prognose zijn ingeschakeld.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities. Als u het inzicht Prognose uitschakelt, wordt het inzicht Tempo richting doel ook uitgeschakeld.</p></td></tr><tr><td><p>Belangrijkste drivers</p></td><td><p>Toont waarden voor dimensieleden die het meest veranderden in dezelfde richting als de waargenomen verandering in de statistiek.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Belangrijkste negatieven</p></td><td><p>Geeft waarden weer voor dimensieleden die het meest zijn gewijzigd in de tegenovergestelde richting van de waargenomen wijziging in de statistiek.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Waarschuwing voor geconcentreerde bijdrage (riskante monopolie)</p></td><td><p>Wordt weergegeven wanneer een klein aantal dimensieleden een meerderheid (50% of meer) van de bijdrage aan een statistiek vormt.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr><tr><td><p>Meest bijdragende</p></td><td><p>Toont de hoogste waarden in een dimensie voor een statistiek in een gegeven tijdsbereik.</p><p>Een meest bijdragende is een dimensielid dat in de top N staat qua bijdrage aan de waarde van de statistiek binnen het bereik, geaggregeerd over een bepaald tijdsbereik.</p></td><td><p>Staat standaard altijd aan</p><p>Tableau Pulse gebruikt de inzichten van meest bijdragende in statistieken voor uitsplitsingen.</p></td></tr><tr><td><p>Minst bijdragende</p></td><td><p>Toont de laagste waarden in een dimensie voor een statistiek in een gegeven tijdsbereik.</p><p>Een minst bijdragende is een dimensielid dat in de laagste N staat qua bijdrage aan de waarde van de statistiek binnen het bereik, geaggregeerd over een bepaald tijdsbereik.</p></td><td><p>Kan worden in- of uitgeschakeld op het tabblad Inzichten in de instellingen voor statistiekdefinities.</p></td></tr></tbody></table>

## Hoe Tableau Pulse betrouwbare inzichten genereert en onderhoudt

Hier volgen enkele manieren waarop het inzichtenplatform geautomatiseerde zakelijke inzichten genereert waarop gebruikers kunnen vertrouwen:

- De Inzichtenservice van Tableau Pulse begint met het gebruik van gestandaardiseerde, deterministische statistische modellen om feiten te detecteren over statistieken waarvan de nauwkeurigheid gegarandeerd is. Deze feiten vormen de basiswaarheid bij het genereren van inzichten.
- Elk inzicht dat wordt gegenereerd, is beperkt tot de databeveiligingscontext (zoals RLS-instellingen) van de gebruiker die de aanvraag heeft gedaan. Deze aanpak zorgt ervoor dat gebruikers alleen de data kunnen zien waarvoor ze geautoriseerd zijn.
- Analisten kunnen de verschillende inzichten die voor een statistiek worden gedetecteerd, in- of uitschakelen. Zo kunnen ze bepalen wat er aan hun gebruikers wordt geleverd.

Zo brengt Tableau Pulse alles samen: de statistische service van het inzichtenplatform gebruikt de analytische context van de gevolgde of bekeken statistiek om automatische statistische analyses uit te voeren die feiten over de statistiek genereren. Deze feiten beantwoorden de verschillende vragen met behulp van de context van de databeveiliging van de gebruiker.

Inzichtsamenvattingen worden gegenereerd met behulp van natuurlijke taal, gebaseerd op statistische waarheden. De meest relevante feiten worden verwerkt door AI in Tableau. Deze feiten worden gebruikt als basiswaarheden om taalgeneratie te contextualiseren. De hieruit voortvloeiende feiten worden gebundeld en in verschillende functies in Tableau Pulse weergegeven als samenvattingen van inzichten wanneer AI in Tableau voor een site is ingeschakeld.

## Hoe het inzichtenplatform relevantie bepaalt

Om ruis te verminderen, toont Tableau Pulse alleen de meest relevante en bruikbare inzichten. Er worden geen ruis veroorzakende of onjuiste bevindingen weergegeven. Het inzichtenplatform houdt rekening met de volgende factoren om ervoor te zorgen dat de inzichten die gebruikers zien relevant en nuttig zijn:

- **De analytische context voor inzichten is gebaseerd op de Tableau Pulse-statistiekdefinitie**. In tegenstelling tot andere oplossingen die naar inzichten in alle kolommen in de data zoeken, beperkt het inzichtenplatform de analyse tot de meetwaarden en dimensies waarnaar wordt verwezen in de statistiekdefinitie, zoals samengesteld door analisten. Bovendien wordt bij het genereren van inzichten alleen rekening gehouden met de gefilterde context van de statistische gebruiker die deze bekijkt of volgt.
- **Inzichten worden gerangschikt op basis van de impact op de statistiek**. Elk feit dat door het inzichtenplatform wordt gedetecteerd, krijgt een score op basis van de impact die het heeft op de statistische waarde. Alleen de feiten waarvan is vastgesteld dat ze statistisch gezien het meest van invloed zijn op de statistische waarde, worden als eerste geretourneerd.
- **Feedback personaliseert inzichten verder**. Gebruikers kunnen feedback geven (duimpje omhoog of omlaag) op de inzichten die ze zien. Zo kunnen ze aangeven of de inzichten nuttig zijn. Het inzichtenplatform leert hiervan om de soorten inzichten die het aan een gebruiker toont, verder te personaliseren.
    
    **Opmerking**: Wanneer de site-instelling Gepersonaliseerde rangschikking van inzichten is ingeschakeld voor uw Tableau-site, kunnen gebruikers feedback geven over de inzichten (duimpje omhoog of omlaag). Deze instelling is standaard ingeschakeld. Zie [Gepersonaliseerde rangschikking van inzichten uitschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#PersonalizedInsightRankingSet) voor meer informatie.

Wanneer deze factoren in combinatie worden toegepast, zorgen ze ervoor dat van alle inzichten die voor een statistiek worden gevonden, alleen de inzichten die het meest nuttig zijn, aan gebruikers in Tableau Pulse worden getoond.

## Hoe AI in Tableau inzichten belicht in Tableau Pulse

Wanneer de vereiste site-instellingen voor AI in Tableau zijn ingeschakeld, presenteert Tableau Pulse inzichten in de vorm van samenvattingen in natuurlijke taal en op een manier zodat u de gegevens in gespreksstijl kunt verkennen.

### Inzichtsamenvattingen belichten interessante statistieken

Als overzichten met inzichten ingeschakeld zijn en u twee of meer statistieken volgt, biedt Tableau Pulse een overzicht waarmee u de nieuwste inzichten krijgt in de statistieken. Dit overzicht met inzichten wordt bovenaan de samenvattingen en op de startpagina van Tableau Pulse weergegeven. Zie [Statistische inzichtsamenvattingen inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#pulse-insight-summaries) voor informatie over het inschakelen van samenvattingen van inzichten.

Tableau Pulse kijkt naar de statistieken die u volgt en maakt gebruik van AI in Tableau om de belangrijkste wijzigingen samen te vatten. Voor samenvattingen van inzichten worden de inzichttypen Periode-na-periodeverandering en Onverwachte waarden in aanmerking genomen.

Overzichten met inzichten maken gebruik van een large language model om een gepersonaliseerd overzicht in begrijpelijke taal te bieden. AI in Tableau is gebaseerd op de Einstein Vertrouwenslaag en maakt betrouwbare, ethische en door open AI gestuurde ervaringen mogelijk zonder dat dit ten koste gaat van de databeveiliging en privacy. Zie [AI in Tableau voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai) en [Einstein Generatieve AI voor Tableau](https://help.tableau.com/current/tableau/nl-nl/about_tableau_gai.htm) voor meer informatie.

### Tableau Agent in Pulse toont relevante inzichten voor groepen statistieken

Wanneer Tableau Agent in Pulse is ingeschakeld, wordt deze weergegeven op de startpagina van Tableau Pulse voor statistieken die zijn gegroepeerd op databron, definitie of tijdsbereik. Wanneer u een vraag selecteert, wordt u doorgestuurd naar een pagina met belangrijke inzichten, relevante visualisaties, bronvermeldingen en voorgestelde vervolgvragen. Omdat deze optie wordt aangestuurd door AI in Tableau, kunt u vragen stellen in uw eigen woorden en krijgt u antwoorden in natuurlijke taal over uw data.

Tableau Agent in Pulse is een functie van Tableau+ die moet worden ingeschakeld in de site-instellingen van Tableau Cloud. Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) en [Tableau Agent in Pulse inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-enhancedQA-discover) voor meer informatie.