---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e9ac0811c0bca285449d0f1da3593afbf0873a80a8631db963154570003ce54
title: Gevulde kaarten met cirkeldiagrammen maken in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bf66fdee1c959c9ce5a8df20fafca983b723ca1c08840bb1bc4b22c201db135
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gevulde kaarten met cirkeldiagrammen maken in Tableau

Het cirkelmarkeringstype kan handig zijn om eenvoudige verhoudingen tot een relatief geheel te tonen. Cirkeldiagrammen kunnen bijvoorbeeld effectief zijn als u het winstpercentage van een product per geografische locatie wilt tonen.

In dit voorbeeld wordt het cirkelmarkeringstype gebruikt met het markeringstype voor gevulde kaarten om het winstpercentage voor kantoorbenodigdheden, meubels en technologie te tonen ten opzichte van de totale winst per staat. Hier wordt de databron Voorbeeld - Superstore gebruikt die bij Tableau Desktop wordt geleverd.

## De kaartweergave maken met behulp van lagen

1. Open in Tableau een nieuwe werkmap en maak verbinding met de databron Voorbeeld - Superstore.
2. Klik op de pagina Databron op Blad 1 om naar een nieuw werkblad te gaan.
3. Open in het deelvenster Data, onder de tabel Orders, de map Locatie en dubbelklik op Staat.
    
    Tableau maakt een symboolkaart met een datapunt voor elke staat in de databron Voorbeeld - Superstore.
4. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer het markeringstype **Kaart**.
    
    ![Het vervolgkeuzemenu in de kaart Markeringen is uitgevouwen en toont verschillende grafiektypeopties, met de kaart geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie1.png)
5. Sleep vanuit het deelvenster Data de categorie **Winst** naar **Kleur** op de kaart Markeringen.
6. Open in het deelvenster Data, onder de tabel Orders, de map Locatie en sleep Staat naar de kaart. Wanneer het veld zich boven de kaart bevindt, ziet u een optie voor Een markeringslaag toevoegen. Zet Staat hier neer om een nieuwe laag te maken.  
    ![Het vak Een markeringslaag toevoegen dat verschijnt wanneer u een geografisch veld naar een canvas sleept dat al een kaart bevat.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_marks_layer.png)  
    
    U hebt nu een kaart met twee lagen: gevulde staatsveelhoeken die Winst tonen en puntlocaties in het midden van elke staat. In de volgende stappen zullen we deze punten omzetten in cirkeldiagrammen.
7. Als u uw lagen wilt ordenen en een naam wilt geven, klikt u op de vervolgkeuzepijl rechts van de laagnaam, selecteert u Naam wijzigen en wijzigt u de naam van de laag in een naam die de inhoud ervan weerspiegelt, bijvoorbeeld "Cirkeldiagram".
8. Klik op de laag Cirkeldiagram op de vervolgkeuzelijst Markeringstype en selecteer het markeringstype Cirkel.  
    ![Vervolgkeuzelijst van de kaart Markeringen met het markeringstype Cirkeldiagram geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_marks_pie_mark.png)
9. Sleep vanuit de tabel Orders in het deelvenster Data het veld Verkoop naar Formaat op de kaart Markeringen op de laag Cirkeldiagram.
    
    De som van de verkopen voor elke staat wordt getoond in een cirkel met een proportioneel formaat.
10. Open de map Product onder de tabel Orders in het deelvenster Data en sleep het veld Categorie naar Kleur op de kaart Markeringen.  
    Tip: Als cirkeldiagrammen te klein zijn, klikt u op Formaat op de kaart Markeringen en past u het formaat aan.  
    De kaart wordt bijgewerkt om de som van de winst en de som van de verkopen voor elke categorie en staat te tonen.

![Een kaart met de verkopen per categorie in de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie4.png)

## De kaartweergave maken met behulp van een dubbele as

1. Open in Tableau een nieuwe werkmap en maak verbinding met de databron Voorbeeld - Superstore.
2. Klik op de pagina Databron op Blad 1 om naar een nieuw werkblad te gaan.
3. Open in het deelvenster Data, onder de tabel Orders, de map Locatie en dubbelklik op Staat.
    
    Tableau maakt een symboolkaart met een datapunt voor elke staat in de databron Voorbeeld - Superstore.
4. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer het markeringstype **Kaart**.
    
    ![Het vervolgkeuzemenu in de kaart Markeringen is uitgevouwen en toont verschillende grafiektypeopties, met de kaart geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie1.png)
5. Sleep vanuit het deelvenster Data de categorie **Winst** naar **Kleur** op de kaart Markeringen.
6. Sleep vanuit het deelvenster Data **Breedtegraad (gegenereerd)** naar de container **Rijen** en plaats deze rechts van het andere veld Breedtegraad.
    
    U hebt nu twee identieke kaartweergaven.
7. Klik in de container Rijen op het tweede veld **Breedtegraad** en selecteer **Dubbele as**.  
    ![Vervolgkeuzemenu dat is uitgevouwen vanuit een veld op de container Rijen, waarbij de optie Dubbele as is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie3.png)  
    
    De tweede kaart wordt nu bovenop de eerste kaart gelegd. Er zijn nu drie vervolgkeuzelijsten op de kaart Markeringen: één voor elke kaartweergave en één voor beide weergaven (Alles). Dit zijn drie afzonderlijke kaarten Markeringen waarmee u de visuele details voor elk van de kaartweergaven kunt regelen.
8. Klik op de kaart Markeringen op een van de tabbladen Breedtegraad (gegenereerd), klik vervolgens op de vervolgkeuzelijst Markeringstype en selecteer het markeringstype Cirkel.
9. Sleep vanuit de tabel Orders in het deelvenster Data het veld **Verkoop** naar **Formaat** op de Breedtegraad (gegenereerd) van de kaart Markeringen die u hebt geselecteerd.
    
    De som van de verkopen voor elke staat wordt getoond in een cirkel met een proportioneel formaat.
10. Open de map Product onder de tabel Orders en sleep het veld **Categorie** naar **Kleur** op dezelfde kaart Markeringen.

Tip: Als de cirkeldiagrammen te klein zijn, klikt u op Formaat op de kaart Markeringen om het formaat aan te passen.

De kaartweergave toont nu de som van de winst, evenals de som van de verkopen voor elke categorie, voor elke staat.

![Een kaart met de verkopen per categorie in de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/filled_pie4.png)

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[Aan de slag met kaarten maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_maps.htm)