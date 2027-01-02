---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e97b22e8695ef3761ebbf8276b6bf31b7a1f96a809c69301b281f1fa3582d82
title: Een staafdiagram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16d6f93a1fdd656d94b5d993036b3caa5cefdaa6b694369aa8f1b9760472a967
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een staafdiagram maken

Gebruik staafdiagrammen om data uit verschillende categorieën te vergelijken. U maakt een staafdiagram door een dimensie op de container Rijen en een meetwaarde op de container Kolommen of andersom te plaatsen.

Een staafdiagram maakt gebruik van het markeringstype Staaf. Tableau selecteert dit markeringstype wanneer de dataweergave overeenkomt met een van de twee verderop weergegeven veldindelingen. U kunt extra velden aan deze containers toevoegen. Zie [Staafmarkering](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm#BarMark) voor meer informatie over het markeringstype Staaf.

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Creëert verticale staven</b></td><td><b>Creëert horizontale staven</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dataview_examples_bar1a.png" alt="De meetwaarde Categorie op de container Kolommen en de meetwaarde Som van winst op de container Rijen."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/dataview_examples_bar1b.png" alt="De meetwaarde Som van winst op de container Kolommen en de meetwaarde Categorie op de container Rijen."></td></tr></tbody></table>

Volg deze stappen om een staafdiagram te maken dat de totale verkoop over een periode van vier jaar weergeeft:

**Opmerking**: aan het einde van de procedure is een extra stap die u kunt nemen om de totalen bovenaan de staven weer te geven.

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met voorbeelddata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Besteldatum naar Kolommen en sleep de meetwaarde Verkoop naar Rijen.

Merk op dat de data per jaar worden geaggregeerd en dat er kolomkopteksten verschijnen. De meetwaarde Verkoop wordt geaggregeerd als een som en er wordt een as gemaakt, terwijl de kolomkopteksten naar de onderkant van de weergave worden verplaatst. Tableau gebruikt Lijn als het markeringstype omdat u de datumdimensie hebt toegevoegd.

![Een lijndiagram geeft de opwaartse trend in de verkoop weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_1.png)

5. Selecteer op de kaart **Markeringen** Staaf in de vervolgkeuzelijst.

![De vervolgkeuzeoptie Staafdiagram op de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_2.png)

De weergave verandert in een staafdiagram.

![Een staafdiagram met de jaarlijkse verkoopcijfers van 2011 tot en met 2014.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_3.png)

De markeringen (in dit geval staven) zijn verticaal omdat de as verticaal is. De lengte van elke markering vertegenwoordigt de som van de verkopen voor dat jaar. De werkelijke cijfers die u hier ziet, komen mogelijk niet overeen met de cijfers die u ziet omdat de voorbeelddata van tijd tot tijd veranderen.

![In knopinfo wordt het jaar en de totale verkoop voor de geselecteerde staaf weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_4.png)

11. Sleep de dimensie Verzendmodus naar Kleur op de kaart **Markeringen**.

De weergave laat zien hoe verschillende verzendmodi hebben bijgedragen aan de totale verkoop in de loop van de tijd. De verhoudingen zien er van jaar tot jaar consistent uit.

![Een gestapeld staafdiagram dat de verkoop per verzendmethode en jaar weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_21.png)

14. Sleep de dimensie Regio naar Rijen en zet het neer aan de linkerkant van Verkoop om meerdere assen te produceren voor verkoop per regio.

![Een gestapeld staafdiagram dat de verkoop per regio en jaar weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_22.png)

16. Als u alleen data in de regio West wilt bekijken, kunt u de andere regio's uitfilteren. Hiervoor sleept u de dimensie Regio opnieuw, dit keer van het deelvenster Data naar de container Filters.

![Het deelvenster Data, de container Pagina's, de container Filters en de kaart Markeringen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_23.png)

18. Schakel in het dialoogvenster Filter \[Regio\] de selectievakjes Centraal, Oost en Zuid uit en klik vervolgens op OK.

![Een gestapeld staafdiagram dat de verkoop per verzendmethode en jaar voor de regio West weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_25.png)

Deze weergave geeft u inzicht in uw data, bijvoorbeeld hoe de verzendmodus in de regio West in de afgelopen vier jaar is veranderd.

## Een stap verder: totalen toevoegen aan gestapelde staafdiagrammen

Voor het toevoegen van totalen aan de bovenkant van de staven in een diagram hoeft u soms alleen maar op het pictogram Markeringslabels tonen in de werkbalk te klikken. Maar wanneer de staven worden uitgesplitst op kleur of grootte, wordt elk afzonderlijk segment gelabeld, in plaats van het totaal voor de staaf. Met een paar stappen kunt u bovenaan elke staaf een label voor totalen toevoegen, zelfs als de staven onderverdeeld zijn. In de volgende procedure voegt u technisch gezien een referentielijn toe. Maar door die "lijn" op een bepaalde manier te configureren, krijgt u uiteindelijk de gewenste labels.

1. Sleep vanaf het venster Analyse een Referentielijn naar de weergave en zet deze neer op Cel.
    
    ![Het deelvenster Analyse met de optie om een aangepaste referentielijn toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_26.png)
2. Stel in het dialoogvenster de aggregatie voor SUM(Verkoop) in op Som, stel Label in op Waarde en stel Lijn onder Opmaak in op Geen:
    
    ![Dialoogvenster voor het bewerken van de referentielijn, band of box van een grafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_27.png)
    
    Klik vervolgens op OK om het dialoogvenster Referentielijn, band of vak bewerken te sluiten.

Uw weergave bevat nu valutatotalen bovenaan elke staaf.

![Een gestapeld staafdiagram geeft de verkoop in de regio West per jaar weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_28.png)

Mogelijk moet u de weergave aanpassen zodat deze er precies goed uitziet. Als de staven te smal zijn, worden de cijfers afgekapt. Om dit op te lossen, drukt u op Ctrl + rechts op het toetsenbord om de staven breder te maken. Of als u de totalen over de staven wilt centreren (ze zijn standaard links uitgelijnd), doet u het volgende:

6. Klik met de rechtermuisknop op een van de totalen in het staafdiagram en selecteer Opmaak.
7. In het venster Opmaak in het gebied Label referentielijn opent u het besturingselement Uitlijning en selecteert u de optie Centreren voor horizontale uitlijning:
    
    ![Dialoogvenster waarin u een referentielijn kunt opmaken en een aangepaste uitlijning voor labels van referentielijnen kunt instellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bar_29.png)

## Andere resources

[Een gegroepeerd staafdiagram maken](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=nl-nl) (in het Engels) Een Knowledgebase-artikel met ingesloten video's waarin wordt beschreven hoe u gegroepeerde staafdiagrammen kunt maken, ook wel naast elkaar staande staafdiagrammen genoemd.