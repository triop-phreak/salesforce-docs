---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a015cd864b70814edb2ed246c266e6ccaf8ae4df7f477d089e0b5799ac22e698
title: Een spreidingsdiagram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8851d79cfa99696a314036c89ee2c58fa27d82360b423e0279ab2ea8b6ab82e8
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een spreidingsdiagram maken

Gebruik spreidingsdiagrammen om relaties tussen numerieke variabelen te visualiseren.

In Tableau maakt u een spreidingsdiagram door ten minste één meetwaarde op de container Kolommen en ten minste één meetwaarde op de container Rijen te plaatsen. Als deze containers zowel dimensies als meetwaarden bevatten, plaatst Tableau de meetwaarden als de binnenste velden, wat betekent dat de meetwaarden altijd rechts staan van de dimensies die u ook in deze containers hebt geplaatst. Het woord "binnenste" verwijst in dit geval naar de tabelstructuur.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Maakt een eenvoudige spreidingsdiagram</b></td><td><b>Maakt een matrix van spreidingsdiagrammen</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dataview_examples_scatter1a.png" alt="De meetwaarde Som van verkoop op de container Kolommen en de meetwaarde Som van winst op de container Rijen."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dataview_examples_scatter1b.png" alt="Meetwaarden Regio en Som van verkoop op de container Kolommen en de meetwaarden Categorie en Som van winst op de container Rijen."></td></tr></tbody></table>

Een spreidingsdiagram kan verschillende markeringstypen gebruiken. Standaard gebruikt Tableau het markeringstype Vorm. Afhankelijk van uw data wilt u mogelijk een ander markeringstype gebruiken, zoals een cirkel of een vierkant. Zie [Het type markering in de weergave wijzigen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm) voor meer informatie.

Volg deze stappen om spreidingsdiagrammen en trendlijnen te gebruiken om de verkoop met de winst te vergelijken:

1. Open de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met voorbeelddata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de meetwaarde Verkoop naar Kolommen.
    
    Tableau aggregeert de meetwaarde als een som en creëert een horizontale as.
3. Sleep de meetwaarde Winst naar Rijen.
    
    Tableau aggregeert de meetwaarde als een som en creëert een verticale as.
    
    Meetwaarden kunnen bestaan uit continue numerieke data. Wanneer u het ene getal tegen het andere uitzet, vergelijkt u twee getallen. Het resulterende diagram is analoog aan een cartesiaanse grafiek met x- en y-coördinaten.
    
    Nu hebt u een spreidingsdiagram met één markering:
    
    ![Een spreidingsdiagram waarin de som van de verkoop en de winst aan de hand van één markering wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_16.png)
4. Sleep de dimensie Categorie naar Kleur op de kaart Markeringen.
    
    Hierdoor worden de data in drie markeringen opgesplitst (één voor elk dimensielid) en worden de markeringen gecodeerd met behulp van kleur.
    
    ![Een spreidingsdiagram dat de som van de verkoop en de winst weergeeft aan de hand van drie markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_18.png)
5. Sleep de dimensie Regio naar Detail op de kaart Markeringen.
    
    Nu bevat de weergave nog veel meer markeringen. Het aantal markeringen is gelijk aan het aantal unieke regio's in de databron, vermenigvuldigd met het aantal categorieën. (Als u nieuwsgierig bent, gebruikt u de knop Ongedaan maken op de werkbalk om te zien wat er gebeurt als u de dimensie Regio op **Vorm** zou hebben neergezet in plaats van op Detail.)
    
    ![Een spreidingsdiagram van verkoop en winst per productcategorie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_19.png)
6. Om trendlijnen toe te voegen, sleept u vanaf het venster Analyse het trendlijnenmodel naar de weergave en zet u het vervolgens neer op het modeltype.
    
    ![Proces voor het toevoegen van een lineaire trendlijn aan een spreidingsdiagram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_22.png)
    
    Een trendlijn kan een statistische definitie geven van de relatie tussen twee numerieke waarden. Om trendlijnen aan een weergave toe te voegen, moeten beide assen een veld bevatten dat als een getal kan worden geïnterpreteerd. Dat is per definitie altijd het geval bij een spreidingsdiagram.
    
    Tableau voegt drie lineaire trendlijnen toe: één voor elke kleur die u gebruikt om de drie categorieën te onderscheiden.
    
    ![Een spreidingsdiagram van verkoop en winst per productcategorie met trendlijnen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_20.png)
7. Beweeg de cursor over de trendlijnen om statistische informatie te bekijken over het model dat werd gebruikt om de lijn te maken:
    
    ![Knopinfo voor een spreidingsdiagram met trendlijnen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/scatter_21.png)
    
    Zie [De significantie van de trendlijn beoordelen](https://help.tableau.com/current/public/desktop/nl-nl/trendlines_add.htm#significance) voor meer informatie. U kunt de trendlijn ook aanpassen om een ander modeltype te gebruiken of om betrouwbaarheidsbanden op te nemen. Zie [Trendlijnen toevoegen aan een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/trendlines_add.htm) voor meer informatie.
    
    ### Zie ook
    
    [Voorbeeld: spreidingsdiagrammen, aggregatie en granulariteit](https://help.tableau.com/current/public/desktop/nl-nl/calculations_aggregation.htm#ExampleScatter)