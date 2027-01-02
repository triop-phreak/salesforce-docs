---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3750aca20e7db11e59ca9e811e09805fec229228effd2ab8532e6a39491a208f
title: Een eenvoudige kaart maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ee5c827b4ca767e145f307a23c8b7508031d0091faa80d732a958c92c8df41f
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een eenvoudige kaart maken

U kunt verschillende typen kaarten maken voor uw geografische analyse in Tableau. Als u nog niet bekend bent met kaarten of gewoon wilt profiteren van de ingebouwde kaartfuncties van Tableau, kunt u een eenvoudige punten- of gevulde (veelhoek)kaart maken, vergelijkbaar met de onderstaande voorbeelden.

**Vereisten**: Om een eenvoudige kaart te maken, moet uw databron locatiedata bevatten (bijvoorbeeld locatienamen of breedtegraad- en lengtegraadcoördinaten). Zie de sectie [Kaartdata](https://help.tableau.com/current/public/desktop/nl-nl/maps_data.htm) als uw databron geen locatiedata bevat voor manieren waarop u verbinding kunt maken met locatiedata.

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_simple6.png" alt="Een puntenkaart van de Verenigde Staten met verkoopdata per staat, gecodeerd in markeringsgrootte."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/maps_simple5.png" alt="Een eenvoudige ingevulde kaart van de Verenigde Staten."></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

In dit onderwerp wordt aan de hand van een voorbeeld uitgelegd hoe u een eenvoudige kaart maakt. Om het onderstaande voorbeeld te volgen, opent u Tableau Desktop en maakt u verbinding met de databron **Voorbeeld - Superstore** die bij Tableau wordt geleverd.

## Een eenvoudige puntenkaart maken

1. Navigeer naar een werkblad.
2. Open in het deelvenster **Data** de map Locatie en dubbelklik op Staat.
    
    Er wordt automatisch een kaartweergave gemaakt omdat het veld Staat een geografisch veld is. Zie [Een geografische rol toewijzen aan een veld](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm#AssignRole) voor meer informatie over geografische velden en hoe u deze kunt maken.
    
    ![Maak een eenvoudige puntenkaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple1.png)
3. Sleep vanuit de tabel Orders in het deelvenster Data het veld **Verkoop** naar **Formaat** op de kaart Markeringen.
    
    De datapunten op de kaart worden bijgewerkt om de hoeveelheid verkopen proportioneel weer te geven.
    
    ![Een puntenkaart van de Verenigde Staten met verkoopdata per staat, gecodeerd in markeringsgrootte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple2.png)
4. Selecteer **Kaarten** > **Achtergrondlagen**.
5. Klik in het deelvenster Achtergrond op de vervolgkeuzelijst Stijl en selecteer Normaal.
6. Wis onder Kaartlagen op achtergrond de optie Namen van landen/regio's. De achtergrondkaart wordt bijgewerkt met de nieuwe instellingen.  
    ![Een puntenkaart van de Verenigde Staten met verkoopdata per staat gecodeerd in de markeringsgrootte. Ook wordt het deelvenster Achtergrondlaag weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple7.png)

## Een eenvoudige gevulde (veelhoek)kaart maken

1. Navigeer naar een nieuw werkblad.
2. Open in het deelvenster **Data** de map Locatie en dubbelklik op **Staat**.
    
    Er wordt automatisch een kaartweergave gemaakt.
    
    ![Maak een eenvoudige puntenkaart.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple1.png)
3. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer **Kaart**.
    
    ![Het vervolgkeuzemenu Markeringstype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple3.png)
    
    De kaartweergave wordt bijgewerkt naar een gevulde (veelhoek)kaart.
    
    ![Een kaart van de Verenigde Staten, waarop de staatsgrenzen zijn aangegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple4.png)
4. Sleep vanuit de tabel Orders in het deelvenster Data het veld **Verkoop** naar **Kleur** op de kaart Markeringen.
    
    De veelhoeken op de kaart worden bijgewerkt en geven met behulp van kleur de hoeveelheid verkopen weer.
    
    ![Een eenvoudige ingevulde kaart van de Verenigde Staten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple5.png)

## Een heatmap (dichtheidskaart) maken

Met Heatmaps, ook wel bekend als Dichtheidskaarten, kunt u locaties met meer of minder datapunten identificeren. Heatmaps zijn het meest effectief wanneer u werkt met een dataset met veel datapunten waarbij er sprake is van aanzienlijke overlapping tussen de markeringen op de kaart.

Zie [Heatmaps met trends of dichtheid maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_howto_heatmap.htm) voor meer informatie over heatmaps en om te leren hoe u deze kunt maken en aanpassen.

Om dit voorbeeld te volgen, downloadt u de [Voorbeeldwerkmap Heatmap taxi-instructies.](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/nl-nl/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (Klik op Downloaden in de rechterbovenhoek) en open deze in Tableau Desktop.

1. Navigeer naar een nieuw werkblad.
2. Sleep vanuit het deelvenster Data zowel Breedtegraad ophaallocatie als Lengtegraad ophaallocatie naar het canvas.

Er wordt automatisch een kaartweergave gemaakt.  
![Een kaart van New York City met één blauwe stip die de locatie van een taxistandplaats voorstelt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple10.png)

Opmerking: Omdat Tableau de breedtegraad en lengtegraad van de data als gemiddelde berekent, staat er slechts één markering op het canvas. Dit wordt bijgewerkt wanneer u een meetwaarde toevoegt.

1. Sleep een meetwaardeveld, zoals ID, naar Detail op de kaart Markeringen.
2. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer Dichtheid.  
    ![Het vervolgkeuzemenu Markeringstype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple3.png)

De markeringen op de kaart worden bijgewerkt en tonen de concentratie van taxistandplaatsen per locatie. De

donkere kleuren geven locaties aan met meer ophaallocaties, en lichtere kleuren geven locaties aan met minder ophaallocaties.  
![Een dichtheidskaart van taxistandplaatsen in New York City.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_simple9.png)

## Zie ook:

[Concepten voor het maken van kaarten in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build.htm)

[Kaarten maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_build2.htm)

[De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/public/desktop/nl-nl/maps_options.htm)