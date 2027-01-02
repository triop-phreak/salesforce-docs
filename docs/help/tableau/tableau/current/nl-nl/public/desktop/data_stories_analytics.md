---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 554dda5179d3ff1dfec8e409b752c6514203ab7c50c5eaa0d2cf971608d25948
title: "Instellingen voor Tableau-dataverhalen configureren: Analyse"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50c7f74d88499bae1e7bbf6349661d0f9203d405561b227d994f1d63a0872d29
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Analyse

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Binnen uw Tableau-dataverhaal kunt u kiezen over welke analyses u wilt schrijven en wanneer over die analyses wordt geschreven. Er zijn verschillende soorten analyses beschikbaar, afhankelijk van uw verhaaltype en hoeveel dimensies en meetwaarden uw verhaal heeft. Analyses worden momenteel echter niet ondersteund voor verhaaltypen met spreidingsdiagrammen. Zie [Het juiste type verhaal kiezen voor uw Tableau Desktop-dataverhaal](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_story_types.htm) voor meer informatie.

## Analyses configureren voor uw verhaal

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal\-object.
3. Klik op het tabblad Analyse in het dialoogvenster Dataverhaal.
4. Klik op de schakelaars om verschillende soorten analyses in te schakelen.
5. Voor Segmenten en Trendlijn, kunt u Instellingen uitklappen om drempelwaarden in te stellen voor het uitvoeren van die analyses.
6. Klik op Opslaan.

## Verschillende soorten analyses begrijpen

### Correlatie

Gebruik Correlatie om echte statistische correlaties tussen twee reeksen te identificeren. Als u meer dan twee reeksen hebt, worden alle combinaties geanalyseerd op correlaties. U kunt Correlatie bijvoorbeeld inschakelen om te identificeren wanneer twee producten vaak samen worden gekocht.

### Clustering

Gebruik Clustering om verschillende groepen datapunten (clusters) te identificeren met behulp van een enkele statistische analyse. U kunt Clustering bijvoorbeeld inschakelen om te identificeren wanneer een product erg populair is in een specifieke geografische regio.

### Distributie

Gebruik Distributie om datapunten ten opzichte van elkaar te rangschikken met behulp van niet-statistische waarnemingen, zoals gemiddelde, mediaan, scheefheid, enz. U kunt Distributie bijvoorbeeld inschakelen om te bepalen welk product de hoogste winstratio heeft.

### Segmenten

Gebruik Segmenten om opmerkelijke wijzigingen in datapunten binnen een reeks te highlighten. Stel eerst het minimale wijzigingspercentage in waarover u in een segment geschreven wilt hebben. Er wordt niet over wijzigingen geschreven die onder de door u gedefinieerde drempelwaarde vallen. Als u bijvoorbeeld uw segmentdrempelwaarde instelt voor wijzigingen die groter zijn dan 60%, dan schrijft uw verhaal niet over een dieptepunt in een tijdreeks met een daling van 30%.

Nadat u uw drempelwaarde hebt ingesteld, kiest u of u Opmaak wilt toepassenen stelt u het minimale wijzigingspercentage in dat u opgemaakt wilt hebben.

### Trendlijn

Gebruik Trendlijn om een lineair best passende lijn te berekenen en data te identificeren die binnen een bepaald betrouwbaarheidspercentage vallen. Data met een hoge variabiliteit hebben een lager betrouwbaarheidsniveau dan data die consistenter zijn, en dat betrouwbaarheidsniveau beïnvloedt of er over trendlijnen wordt geschreven. U kunt trendlijnen gebruiken voor verhalen die één dimensie en één meetwaarde hebben, of u kunt trendlijnen gebruiken voor het weergeven van meer details. Zie [Instellingen voor Tableau-dataverhalen configureren: Verhaalinstellingen](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_narrative.htm) voor meer informatie over het weergeven van meer details.

Stel het minimale betrouwbaarheidspercentage voor uw trendlijn in. Als u uw drempelwaarde op 95% instelt, maar er kan een trendlijn worden getrokken met een betrouwbaarheid van 90%, dan zal uw verhaal niet over trendlijnen schrijven. Nadat u uw drempelwaarde hebt ingesteld, kiest u of Opmaak wilt toepassen. Stel vervolgens het minimale wijzigingspercentage in dat u opgemaakt wilt hebben.

Tableau-dataverhalen over trendlijnen communiceren de absolute wijziging over een periode. Het verhaal dat over uw trendlijn wordt geschreven, varieert afhankelijk van het niveau van uitgebreidheid dat u voor uw verhaal instelt. Als uw verhaal hoge uitgebreidheid gebruikt, schrijft uw verhaal over de R-kwadraatwaarde, een statistisch concept dat kwantificeert hoe goed uw data op de trendlijn passen. Zie [Instellingen voor Tableau-dataverhalen configureren: Verhaalinstellingen](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_narrative.htm) voor meer informatie over uitgebreidheidsinstellingen.

Binnen de instellingen van de Trendlijn kunt u ook kiezen voor hoeveel perioden in de toekomst u wilt dat uw verhaal voorspellingen schrijft. Wanneer u voorspellingen gebruikt, gebruikt uw verhaal de helling en het snijpunt van de trendlijn om voorspelde waarden voor toekomstige perioden te berekenen. De betrouwbaarheid van de voorspelling voegt boven- en ondergrenzen toe aan de betrouwbaarheidsdrempel die u instelt voor trendlijnen. U kunt voorspellingen gebruiken als uw verhaal minimaal 30 lineaire datapunten bevat.

### Volatiliteit

Gebruik Volatiliteit om standaardafwijkingen in de loop van de tijd te analyseren. Gebruik bijvoorbeeld Volatiliteit wanneer u wilt dat uw verhaal schrijft over waarden die buiten het gemiddelde bereik voor uw data vallen.

## Uitsplitsen hoe analyses worden gebruikt om verhalen te genereren

Op dit punt vraagt u zich misschien af hoe de analyses voor verschillende verhaaltypen werken. Laten we een voorbeeld bekijken voor elk verhaaltype en elke zin in het verhaal uitsplitsen.

### Analyses voor discrete verhalen begrijpen

Omdat continue verhalen trends in de loop van de tijd meten, schrijft Dataverhalen over prestaties, voortgang, gemiddelden, totalen, strepen, volatiliteit, segmenten en voorspellingen.

Het volgende voorbeeld van een continu verhaal gaat over de verkoop per maand:

![Een voorbeeldverhaal met tekstinzichten over de verkoop per maand. De tekst in deze afbeelding is getranscribeerd in de volgende tabel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Voorbeeldverhaal</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Uitsplitsing van het verhaal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Gemiddelde verkoop was <b>$ 47.858</b> over alle <b>48</b> maanden.</li><li>De minimumwaarde was <b>$ 4.520</b> (februari 2014) en de maximumwaarde was <b>$ 118.448</b> (november 2017).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De eerste twee zinnen gebruiken functies voor gemiddelde en bereik om te schrijven over de gemiddelde, maximum- en minimumwaarden gedurende de periode die u analyseert.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De verkoop steeg met <b>489%</b> in de loop van de reeks, maar eindigde met een neerwaartse trend, die in de laatste maand afnam.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De derde zin gaat over de algehele prestaties van de meetwaarde gedurende de periode. Een zin kan bijvoorbeeld gaan over de vraag of de verkoop gedurende een bepaalde periode is gestegen, gedaald of een andere trend heeft vertoond.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De grootste procentuele stijging vond plaats in maart 2014 (<b>+1.132%</b>). De grootste stijging op absolute basis vond echter plaats in september 2014 (<b>$ +53.868</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De vierde zin maakt gebruik van voortgangsanalyse. Deze zin schrijft over de grootste stijging en daling op basis van de meetwaarde gedurende de periode, waarbij zowel een procentuele als een absolute basis wordt gebruikt.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Van de <b>drie</b> reeksen bestond de sterkste relatie tussen het bedrijfskantoor en het thuiskantoor, die een gematigde positieve correlatie vertoonden, wat erop wijst dat naarmate de ene (bedrijfskantoor) toeneemt, de andere (thuiskantoor) dat doorgaans ook doet, of andersom.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deze zin is een <b>Correlatie</b>-inzicht. Dit type analytisch inzicht schrijft over opmerkelijke correlaties tussen verschillende reeksen in uw data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De verkoop ondervond cycliciteit, waarbij elke cyclus ongeveer elke <b>12</b> maanden werd herhaald. Er was ook een patroon van kleinere cycli die zich ongeveer elke <b>drie</b> maanden herhaalden.</li><li>De verkoop vertoonde een <b>significante positieve piek tussen oktober 2014 ($ 31.453) en februari 2015 ($ 11.951), oplopend tot $ 78.629 in november 2014</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deze zin is een <b>Segment</b>-inzicht. Dit type analytisch inzicht schrijft over opmerkelijke stijgingen en dalingen in de loop van de tijd.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>De <b>algehele lineaire trend van de serie steeg naar $ 902 per maand</b> voor een absolute wijziging van <b>$ 42.394</b> in de loop van de reeks. Als deze trend zich de komende maand voortzet, zal de verkoop <b>naar verwachting ongeveer $ 69.958 bedragen</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Deze zin is een <b>Trendlijn</b>-inzicht. Dit type inzicht schrijft over hoe goed trends met een bepaald betrouwbaarheidspercentage bij uw data passen, en met trendlijnen kunt u voorspellingen doen op basis van historische trends.</td></tr></tbody></table>

### Analyses voor discrete verhalen begrijpen

Omdat discrete verhalen u in staat stellen waarden te vergelijken en de distributie van de data te begrijpen, schrijft het verhaal over distributie, gemiddelden, totalen en groeperingen of clusters van de data.

Het volgende voorbeeld van een discreet verhaal gaat over de verkoop per product:

![Een voorbeeldverhaal met tekstinzichten over de verkoop per product. De tekst in deze afbeelding is getranscribeerd in de volgende tabel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Voorbeeldverhaal</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Uitsplitsing van het verhaal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De totale verkoop bedraagt <b>$ 2,3</b> miljoen voor alle <b>17</b> producten.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De eerste zin berekent de totale waarde van uw meetwaarde.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De verkoop van <b>$ 2,3</b> miljoen werd aangedreven door <u>Telefoons</u> met <b>$ 330.007</b>, <u>Stoelen</u> met <b>$ 328.449</b>, en <u>Opslag</u> met <b>$ 223.844</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De tweede zin schrijft over de dimensiedrivers. In dit voorbeeld zijn de dimensiedrivers de producten die het meest hebben bijgedragen aan de totale verkoop.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De distributie is positief scheef als het gemiddelde van <b>$ 135.129</b> hoger is dan de mediaan van <b>$ 114.880</b>.</li><li>De verkoop is relatief geconcentreerd met <b>78%</b> van het totaal vertegenwoordigd door <b>acht</b> van de <b>17</b> producten (<b>47%</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De derde en vierde zinnen analyseren de distributie van de data. Dit analyseert de gemiddelden, medianen, concentratie van data (indien aanwezig) en hoe de data scheef zijn. Dit helpt bij het identificeren hoe evenwichtig deze gegroepeerde variabelen met elkaar worden vergeleken.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De top <b>twee</b> producten samen vertegenwoordigen een kwart (<b>29%</b>) van de totale verkoop.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deze zin gebruikt <span class="uicontrol">Clustering</span> om te schrijven over meetwaarden die gegroepeerd kunnen worden. Dit helpt bij het identificeren of er aparte groepen zijn die opvallen in de data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Telefoons</u> (<b>$ 330.007</b>) is meer dan twee keer groter dan het gemiddelde over alle <b>17</b> producten.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De laatste zin schrijft over opmerkelijke uitschieters.</td></tr></tbody></table>

### Analyses voor verhalen op basis van spreidingsdiagrammen begrijpen

Verhaaltypen op bais van spreidingsdiagrammen kunnen het beste worden gebruikt om inzicht te krijgen in de relatie tussen twee meetwaarden, en om die reden hebben spreidingsdiagramverhalen 2-3 meetwaarden nodig. De spreidingsdiagram-analyse schrijft over de relatie (regressie) tussen twee meetwaarden, en schrijft over groepen (clusters) binnen de data, als deze bestaan.

Het volgende voorbeeld van een spreidingsdiagramverhaal gaat over winst en verkoop in een dimensie:

![Een voorbeeldverhaal met tekstinzichten over winst en verkoop. De tekst in deze afbeelding is getranscribeerd in de volgende tabel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Voorbeeldverhaal</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Uitsplitsing van het verhaal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Naarmate de hoeveelheid toenam en de winst toenam, steeg de verkoop op basis van de verstrekte data. Vooral toen de hoeveelheid toenam met <b>1</b>, steeg de verkoop <b>$ 49,55</b>, en toen de winst toenam met <b>$ 1,00</b>, steeg de verkoop <b>$ 1,20</b>.</li><li>Weinig klanten weken af van deze algemene relatie, wat wijst op een goede match.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De eerste twee zinnen worden aangestuurd gemaakt door regressieanalyses. Regressie laat zien hoe de ene meetwaarde de andere beïnvloedt. U kunt zien dat het verhaal in de eerste zin een relatie tussen winst en verkoop heeft geïdentificeerd.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Wanneer deze worden georganiseerd in groepen met een vergelijkbare winst, hoeveelheid en verkoopwaarden, valt één afzonderlijke groep op. Er waren <b>651</b> klanten met winstwaarden tussen <b>-$ 6.626</b> en <b>$ 1.488</b>, een hoeveelheid tussen <b>2</b> en <b>122</b> en een verkoop tussen <b>$ 4,83</b> en <b>$ 5.690</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De derde zin is afgeleid van clustering. Clusteranalyse probeert sleutelgroepen of clusters te identificeren binnen alle variabelen in de data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u>, en <u>Sanjit Chand</u>waren onder meer uitschieters met hoge winst- en verkoopwaarden. Sean Miller viel op met een lage winst en een hoge verkoopwaarde.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De vierde zin is geschreven over uitschieters: waarden die aanzienlijk boven of onder het gemiddelde liggen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>De minimumwaarde voor winst is <b>-$ 6.626</b> (<u>Cindy Stewart</u>) en de maximumwaarde is <b>$ 8.981</b> (<u>Tamara Chand</u>), een verschil van <b>$ 15.608</b>. De gemiddelde winst per klant bedraagt <b>$ 361</b> en de mediaan is <b>$ 228</b>.</li><li>De minimumwaarde voor hoeveelheid is <b>2</b> (<u>Anthony O'Donnell</u>) en de maximumwaarde is <b>150</b> (<u>Jonathan Doherty</u>), een verschil van <b>148</b>. De gemiddelde hoeveelheid per klant bedraagt <b>47,76</b> en de mediaan is <b>44</b>.</li><li>De distributie van de verkoop varieert van <b>$ 4,83</b> (<u>Thais Sissman</u>) tot <b>$ 25.043</b> (<u>Sean Miller</u>), een verschil van <b>$ 25.038</b>. De gemiddelde verkoop per klant bedraagt <b>$ 2.897</b> en de mediaan is <b>$ 2.256</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De resterende zinnen voor spreidingsdiagramverhalen gebruiken analyses van bereik en gemiddelde om inzichten te schrijven.</td></tr></tbody></table>

### Analyses voor percentage van geheel-verhalen begrijpen

Percentage van geheel-verhaaltypen zijn het beste om te begrijpen welk deel van een geheel een dimensie of meetwaarde vertegenwoordigt.

Het volgende voorbeeld van een percentage van geheel-verhaal gaat over de verkoop per segment:

![Een voorbeeldverhaal met tekstinzichten over verkoop per segment. De tekst in deze afbeelding is getranscribeerd in de volgende tabel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Voorbeeldverhaal</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Uitsplitsing van het verhaal</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>De totale SUM(Verkoop) bedraagt 2,3 miljoen voor alle drie de entiteiten.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De eerste zin berekent de totale waarde van uw meetwaarde.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>De SUM(Verkoop) van 2,3 miljoen werd aangedreven door Consument met 1,2 miljoen, Bedrijf met 706.146 en Thuiskantoor met 429.653.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De tweede zin schrijft over stuurprogramma's. In dit voorbeeld zijn de stuurprogramma's de segmenten die het meest hebben bijgedragen aan de totale verkoop.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>De minimumwaarde is 429.653 (thuiskantoor) en de maximumwaarde is 1,2 miljoen (consument), een verschil van 731.748, gemiddeld 765.734.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De laatste zin analyseert de distributie van de data.</td></tr></tbody></table>