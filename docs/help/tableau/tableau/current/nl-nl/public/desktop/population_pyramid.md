---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91486ffadd0b2ba5f9da1a09e144942a58ff2cc6b0fbd2e49af42f189b238706
title: Een bevolkingspiramide maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/population_pyramid.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/population_pyramid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fcd246b58943be0662aebeeb6e0651dd53effa6cb5ea1197c66c7e43e62aab6
description: Create a population pyramid to show distribution of age groups in a population.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een bevolkingspiramide maken

Een bevolkingspiramide, ook wel leeftijdsstructuurdiagram genoemd, geeft de verdeling van verschillende leeftijdsgroepen in een bevolking weer.

Een veelgebruikte distributie bij dit type visualisatie is de verdeling van vrouwelijke en mannelijke bevolking naar leeftijd. Om een bevolkingspiramide te maken met Tableau, verdeelt u eerst de bevolking (meetwaarde) in twee groepen, vrouwen en mannen. Vervolgens maakt u bins voor de leeftijdscohorten die u in de bevolkingspiramide wilt weergeven.

Stel bijvoorbeeld dat u werkt met een tabel van het United States Census Bureau die data over de bevolking, het geslacht en de leeftijd bevat.

Om een bin te maken en een meetwaarde in twee groepen te verdelen.

1. Download en open de volgende werkmap van Tableau Public.
    1. Ga naar [https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1](https://public.tableau.com/nl-nl/profile/tableau.docs.team#!/vizhome/CreateaPopulationPyramid/Sheet1) (in het Engels).
    2. Klik op Werkmap downloaden in de rechterbovenhoek en open vervolgens de werkmap.
2. Selecteer Worksheet > Clear > Sheet.
3. Klik in het deelvenster Data met de rechtermuisknop op het veld **Age** en selecteer Create > Bins.
4. Voer in het dialoogvenster Create Bins een bingrootte in op basis van de leeftijdsgroepen waarop u zich wilt richten en klik vervolgens op OK.
    
    In dit voorbeeld is de bingrootte 10. Dit betekent dat de leeftijdscohorten worden gedefinieerd in stappen van 10 jaar.
    
    ![Dialoogvenster Bins bewerken om een nieuwe veldnaam toe te voegen en de grootte van de bins te specificeren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pop_pyra_bin.png)
5. Sleep de bin die u net hebt gemaakt naar de container Rijen.
    
    ![Een tabel met leeftijdscategorieën van 0 tot 80.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pop_pyra_initial.png)
6. Selecteer Analysis > Create a Calculated Field en doe dan het volgende:
    
    - Voer een naam voor de berekening in. Voer voor dit voorbeeld **Male Population** in.
    - Voer een formule zoals de volgende om het mannelijke bestanddeel uit de bevolking te isoleren:
        
        `IF [Gender] = 1 THEN [ESTBASE2010] END`
        
        In dit geval is de waarde Gender voor mannen in de volkstellingsdata gedefinieerd als 1. Het veld ESTBASE2010 bevat geschatte bevolkingswaarden.
7. Vergelijkbaar met stap 5, selecteer Analysis > Create a Calculated Field, en doe dan het volgende:
    
    - Voer een naam voor de berekening in. Voer voor dit voorbeeld **Female Population** in.
    - Voer een formule zoals de volgende om het vrouwelijke bestanddeel uit de bevolking te isoleren:
        
        `IF [Gender] = 2 THEN [ESTBASE2010] END`
        
        In dit geval is de waarde Geslacht voor vrouwen in de volkstellingsdata gedefinieerd als 2. Het veld ESTBASE2010 bevat geschatte bevolkingswaarden.
8. Sleep de berekende velden die u hebt gemaakt naar de container Kolommen en het veld **Gender** naar het de container Kleur.
    
    **Opmerking:** Om de kleurtoewijzingen te wijzigen, klikt u op de container Color en vervolgens op Edit Colors.
9. Klik met de rechtermuisknop op de as voor Male Population en selecteer Edit Axis en selecteer vervolgens het selectievakje voor Reversed om de volgorde waarin de waarden op de as worden weergegeven om te draaien en klik vervolgens op OK.
    
    ![Een dialoogvenster voor het bewerken van een as, compleet met opties voor bereik, schaal en titels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pop_pyra_axis.png)

Nadat u de sorteervolgorde van de bin hebt gewijzigd, ziet de bevolkingspiramide er als volgt uit:

![Staafdiagram waarin de vergelijking van mannelijke en vrouwelijke populaties per leeftijdsgroep wordt geïllustreerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pop_pyra_final.png)