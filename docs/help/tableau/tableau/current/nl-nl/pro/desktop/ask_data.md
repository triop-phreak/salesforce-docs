---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a504807e737b92e2d3a1edfb2bb12081b2261eea6888f005cbe4391621e18261
title: Automatisch weergaven maken met Data opvragen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/ask_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/ask_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 994c47d3da4fa42dc925d85807a68a5f6c038d199e6718f71e32d46787c68574
description: Belangrijke wijzigingen voor Data opvragen en Statistieken
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Automatisch weergaven maken met Data opvragen

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

Met Data opvragen kunt u een vraag in gewone taal typen en direct in Tableau een antwoord krijgen. De antwoorden komen in de vorm van automatische datavisualisaties, zonder dat u handmatig velden hoeft te slepen en neer te zetten of de nuances van uw datastructuur hoeft te begrijpen.

Met Data opvragen kunt u op natuurlijke wijze geavanceerde vragen stellen, met ondersteuning voor belangrijke analytische concepten zoals tijdreeksen en ruimtelijke analyse en met begrip van informele zinnen als 'vorig jaar' en 'populairst'.  
  
![Maak een visualisatie met behulp van 'Data opvragen'](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/askdata_1.gif)  

## Naar Data opvragen-lenzen navigeren

Voordat u query's kunt opstellen voor een databron met Data opvragen, [moet een Tableau-auteur eerst een lens maken](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_lenses.htm) die de subset van datavelden specificeert die de lens gebruikt.

Hieronder volgen alle plaatsen in Tableau waar u toegang hebt tot een Data opvragen-lens:

- Op de pagina Alle lenzen op het hoogste niveau van uw Tableau Cloud- of Tableau Server-site.
    
    ![De lenzen voor de advertentiecampagnes en verzendanalyse voor Data opvragen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_all_lenses.png)
- Op het tabblad Data opvragen voor een databron waarvoor lenzen zijn gemaakt.
    
    ![De Super Store-databronpagina wordt weergegeven met drie verbonden lensopties gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_connected_lenses.png)
- In een Data opvragen-object op een dashboard.
    
    ![Een dashboard met een kaart, een spreidingsdiagram en een klantenranglijst.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_in_dashboard.png)

## Data opvragen vanuit een lenspagina of dashboardobject

### Naar een lens navigeren en meer leren over de data

1. Navigeer naar een lens via de pagina Alle lenzen voor uw Tableau-site, het tabblad Data opvragen voor een databron of een Data opvragen-object op een dashboard.
2. (Optioneel) Klik onder Aanbevolen visualisaties op een invoer om snel visualisaties te bekijken die de lensauteur voor uw organisatie heeft gemaakt.
    
    Als de aanbevelingen niet voldoen aan uw huidige behoeften op het gebied van data-analyse, kunt u [een query opstellen](#Build) om uw eigen vraag te maken.
3. Wijs in het deelvenster Data aan de linkerkant met de muis kort elk veld aan voor meer informatie over de data die het veld bevat.
    
    ![Visualisatie met de tekenreeks voor het land gehighlight in het zijvenster en de details van het land weergegeven, inclusief het aantal unieke waarden, naast een lijst met landnamen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_tooltip.png)
    
    In een smaller dashboardobject is het deelvenster Data mogelijk verborgen, maar kunt u dezelfde informatie zien door te klikken op het vervolgkeuzemenu Velden.
    
    ![Een dashboard met het menu Velden gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_dashboard_fields.png)

### Query's opstellen door tekst in te voeren

1. Typ de tekst in het vak Velden of waarden doorzoeken om een visualisatie te maken.
    
    ![Zoekveld voor het toevoegen van velden of waarden aan een visualisatie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_ask_textbox.png)
2. Terwijl u typt, doorzoekt Data opvragen datavelden, functies en tekenreekswaarden, en worden de resultaten weergegeven in een vervolgkeuzelijst. Klik op items in de lijst om ze toe te voegen aan uw huidige invoer, weergegeven boven het zoekvak. Als u automatisch een visualisatie wilt maken met de huidige invoer, drukt u wanneer u wilt op Invoeren.
    
    ![De gebruikersinterface van Data opvragen voor zoekacties, met de vervolgkeuzelijst voor automatisch aanvullen weergegeven](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_entity_search.png)
    
    Een query wijzigen door te zoeken naar velden en analytische functies
    
    A. Huidige invoer B. Huidige filters C. Zoekvak D. Geretourneerde velden E. Geretourneerde analytische functies F. Geretourneerde veldwaarden

### Query's opstellen door voorgestelde zinnen toe te voegen

Tableau stelt zinnen voor op basis van de meest voorkomende query's die in uw lens en door anderen in uw organisatie worden gesteld. Wanneer u uw lens opent, ziet u suggesties waarmee u snel antwoord kunt krijgen op veelgestelde vragen.

U kunt deze suggesties aan uw query toevoegen door erop te klikken. Zodra u zinnen aan uw query toevoegt, worden de suggesties dynamisch bijgewerkt met relevantere zinnen. De weergave wordt automatisch opgebouwd bij elke selectie.  
  
![Maak een visualisatie met behulp van 'Data opvragen'](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/askdata_2.gif)  

### Query's opstellen door velden en filters toe te voegen

1. Klik op Veld toevoegen of Filter toevoegen.
    
    ![De functie voor het bouwen van frasen van 'Data opvragen', met de opties Veld toevoegen en Filter toevoegen gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_click_phrasebuilder.png)
2. Klik op het gewenste veld. (Om een lange lijst te beperken, typt u eerst in het vak Zoekvelden.)
    
    ![De functie voor het bouwen van frasen van 'Data opvragen', met de meetwaarde voor verkoop geselecteerd voor visualisatie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_click_phrasebuilder_2.png)
3. Stel eventuele subopties in, zoals het aggregatietype voor een numeriek veld of groepering voor tekenreeks- en datumvelden.
4. Om meer velden of filters toe te voegen, klikt u op het plusteken.
    
    ![De functie voor het bouwen van frasen van 'Data opvragen', met het pluspictogram gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_click_phrasebuilder_3.png)

### Bekijken hoe elementen van uw query worden toegepast

Om te zien hoe elementen van uw query worden toegepast, wijst u met de muis de elementen in het tekstvak of op de interpretatie erboven aan. Woorden die niet worden gebruikt, worden uitgegrijsd, zodat u uw query kunt herformuleren op een manier die duidelijker is voor Data opvragen.

![Toewijzingen van Data opvragen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_mapping.gif)

## Uw vraag herformuleren

U kunt vragen herformuleren door in de gebruikersinterface op opties, datavelden en filters te klikken.

### Het visualisatietype wijzigen

Als de standaardvisualisatie uw data niet volledig weergeeft, klikt u op het menu rechtsboven en kiest u uit deze ondersteunde visualisatietypen:

- Staafdiagram
- Gantt-staaf
- Heatmap
- Histogram
- Lijndiagram
- Kaart
- Cirkeldiagram
- Spreidingsdiagram
- Gestapeld staafdiagram
- Teksttabel
- Treemap

![Een visualisatie van een kaart van de Verenigde Staten geeft de gemiddelde winst per stad weer. Er is een vervolgkeuzemenu gehighlight met de volgende opties voor het wijzigen van het type visualisatie: kaart, staafdiagram, teksttabel, gestapelde staaf, heatmap en treemap.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_viz_change.png)

**Opmerking:** om automatisch bepaalde visualisatietypen te maken, voegt Data opvragen soms velden als Aantal records toe aan uw invoer.

### Velden, filters en weergegeven data wijzigen

Data opvragen biedt u verschillende manieren om nauwkeurig af te stemmen hoe veldwaarden worden weergegeven.

- Om de velden voor de verticale en horizontale assen te verwisselen, klikt u op de knop Assen verwisselen ![De knop Assen omwisselen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/environ_swap.png) links van het visualisatieselectiemenu:
    
    ![Het pictogram voor het verwisselen van assen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_swap_axes_context.png)
- Als u een veld wilt wijzigen, klikt u er eerst op in uw query-invoer en klikt u vervolgens op de veldnaam eronder. (Om velden te wijzigen die worden gebruikt in verschilberekeningen, raadpleegt u [Verschillen in de loop van de tijd vergelijken](#Compare).)
    
    ![De meetwaarde voor CO2-uitstoot is gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_change_field.png)
- Als u het aggregatie- of groeperingstype van een veld wilt wijzigen (bijvoorbeeld van gemiddeld naar som), klikt u op de veldnaam in het tekstvak en kiest u vervolgens een andere aggregatie of groepering.
    
    ![Er worden opties voor het selecteren van de aggregatiemethode weergegeven voor som, gemiddelde of mediaan, waarbij het gemiddelde is geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_aggtype_short.png)
- Voor categorische filters klikt u op waarden (bijvoorbeeld 'Verenigde Staten uitsluiten' in het onderstaande voorbeeld) om specifieke waarden te wijzigen of jokerparameters in te voeren.
    
    ![Filteraanpassing voor 'Data opvragen' wordt weergegeven, met een landwaarde uitgesloten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_adjust_filter.png)
- Als u een numeriek bereik wilt aanpassen, klikt u op woorden als 'hoog' of 'goedkoop'.
    
    ![Filteraanpassing voor 'Data opvragen' wordt weergegeven, met opties voor het aanpassen van het winstbereik.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_adjust_range.png)
- Als u een veld of filter wilt verwijderen, wijst u het aan met de muis en klikt u op de X.

### Datumfilters aanpassen

Als u een datumfilter wilt aanpassen, klikt u op woorden als 'laatste' of 'vorige'. Klik vervolgens op een van de volgende opties:

- Specifieke datums om een specifieke tijdsperiode of datumwaarde in te voeren
- Relatieve datums om een datumbereik ten opzichte van de huidige dag weer te geven
- Datumbereik om specifieke begin- en eindpunten in te voeren

Specifieke datums biedt een aantal unieke opties in het menu Datumdetail:

- De opties voor Tijdsperiode tonen één continu datumbereik
- De opties voor Datumwaarde tonen bereiken die zich in meerdere tijdsperioden kunnen herhalen. Als u bijvoorbeeld de gecombineerde verkoopprestaties voor het eerste kwartaal over meerdere jaren wilt bekijken, kiest u onder Datumwaarde Kwartalen.

![Een datumfilterdialoogvenster voor specifieke datums. ](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_specific_date.png)

## Verschillen in de loop van de tijd vergelijken

Met Data opvragen kunt u tijdsperioden vergelijken met zinnen als 'jaar na jaar' of 'kwartaal na kwartaal'. De resultaten verschijnen als tabelberekeningen met verschil of procentueel verschil in de werkmappen die u opslaat vanuit Data opvragen.

![Lijndiagram waarin het jaar-op-jaarverschil in de som van de verkopen op de besteldatum wordt weergegeven, waarbij het jaar-op-jaarverschil is gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_yoy.png)

Klik in het tekstvak op een verschilberekening om andere velden, aggregatiemethoden en tijdsperioden te kiezen.

![Er verschijnt een dialoogvenster met opties om het verschil in de gemiddelde verkoop op de besteldatum of verzenddatum te berekenen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_yoy_revise.png)

## Eenvoudige berekeningen toepassen

Data opvragen ondersteunt eenvoudige berekeningen tussen twee meetwaarden, die u kunt toepassen met behulp van deze symbolen:

+ telt de meetwaarden bij elkaar op

\- produceert het verschil

\* vermenigvuldigt

/ deelt

In werkmappen die u opslaat vanuit Data opvragen, worden deze berekeningen geen berekende velden, maar ad-hocberekeningen in de containers Kolommen, Rijen of Markeringen. Zie [Ad-hocberekeningen](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_adhoc.htm) voor meer informatie.

![Een visualisatie met de optie Data opvragen gehighlight, waarin een vergelijking wordt weergegeven waarin de som van de winst wordt gedeeld door de som van de verkopen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_calculations.png)

## Bladen met andere visualisaties toevoegen

Als u snel meerdere verschillende visualisaties van een lens wilt maken, voegt u bladen toe in Data opvragen.

Voer onderaan de webpagina een van de volgende handelingen uit:

- Klik op het pictogram Blad toevoegen rechts van benoemde bladen.
    
    ![Tabbladen in werkblad met de labels Blad 1 en Blad 2, en een knop om een nieuw blad toe te voegen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_sheets.png)
- Klik met de rechtermuisknop op een bladnaam en kies Dupliceren of Verwijderen.
    
    (Om de bladen vanuit Data opvragen te hernoemen, moet u ze in een nieuwe werkmap opslaan.)

## Data opvragen-visualisaties via e-mail, Slack of een link delen

U kunt Data opvragen-visualisaties snel delen met iedereen die toegang heeft tot een lens.

1. Klik rechtsboven in de browser op het pictogram Delen.
    
    ![Het pictogram Delen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_link.png)
2. Voer een van de volgende handelingen uit:

- Om de visualisatie via e-mail of Slack te delen, voert u specifieke gebruikersnamen in het tekstvak in. (E-mail- en Slack-integratie moeten vooraf worden geconfigureerd door uw Tableau-beheerder.)
- Als u een URL wilt kopiëren die u in aangepaste e-mails en andere berichten kunt plakken, klikt u op Link kopiëren.

**Tip:** lees om uw Slack-meldingen te vinden [Meldingen ontvangen, en zoeken en delen met de Tableau-app voor Slack](https://help.tableau.com/current/pro/desktop/nl-nl/slack_tableau.htm).

## Feedback verzenden naar de lenseigenaar

Als u vragen hebt over de structuur van een lens of over hoe u deze het beste kunt gebruiken met Data opvragen, kunt u rechtstreeks feedback naar de auteur sturen. (Deze optie is standaard ingeschakeld, maar lensauteurs kunnen deze uitschakelen.)

1. Klik links van het queryvak voor Data opvragen op het pictogram Tips voor Data opvragen.
    
    ![Muis geplaatst op het informatiepictogram zodat de knopinfo voor Data opvragen wordt weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_tips_button.png)
2. Klik onderaan het dialoogvenster met tips op Contact opnemen met de auteur van de lens.

## Tips voor succesvolle query's

Pas deze tips toe om betere resultaten te krijgen terwijl u vragen voor Data opvragen opstelt.

- **Gebruik trefwoorden**: probeer bijvoorbeeld in plaats van 'Ik wil alle landen zien waar deze luchthavens zich bevinden' eens 'op luchthaven en land'.
- **Gebruik exacte bewoordingen voor veldnamen en waarden**: als uw lens bijvoorbeeld de velden Luchthavencode, Luchthavennaam en Luchthavenregio bevat, geeft u deze met hun naam op.
- **Bekijk een gerangschikte lijst**: Data opvragen wijst termen als 'beste' en 'slechtste' toe aan respectievelijk de Top 1 en Laagste 1. Als u een bredere rangschikking wilt zien, gebruikt u in plaats daarvan 'hoog' en 'laag'. Voer bijvoorbeeld 'huizen met lage verkoopprijzen' in.
- **Querytabelberekeningen**: houd er rekening mee dat u in query-expressies voor tabelberekeningsvelden geen 'jaar-op-jaar-verschil' kunt filteren, beperken of opnemen.
- **Plaats ongebruikelijk lange waarden tussen aanhalingstekens**: als u lange veldwaarden wilt analyseren die regeleinden, tabs of meer dan tien woorden bevatten, plaatst u deze tussen aanhalingstekens. Om de prestaties te verbeteren, indexeert Data opvragen geen velden van die lengte en niet meer dan de eerste 200.000 unieke veldwaarden.

## Andere artikelen in deze sectie