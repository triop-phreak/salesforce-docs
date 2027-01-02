---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c86112c5a4072bccd404edb36e24eab49d140c5403cb69117ebeafc2aa1c5874
title: Een dicht op elkaar gepakt bellendiagram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 470d7ca09cfa8c9e52f420243ada0bfd6363d596e47f7b74f5688249f9f977d1
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een dicht op elkaar gepakt bellendiagram maken

Gebruik dicht op elkaar gepakte bellendiagrammen om data in een cluster van cirkels weer te geven. Dimensies definiëren de afzonderlijke bellen en meetwaarden definiëren de grootte en kleur van de afzonderlijke cirkels.

De basisbouwstenen voor een dicht op elkaar gepakt bellendiagram zijn als volgt:

- **Markeringstype**: Cirkel
- **Detail**: Dimensie
- **Formaat**: Meetwaarde
- **Kleur**: Dimensie of meetwaarde
- **Label (optioneel)**: Dimensie of meetwaarde

Volg deze stappen om een dicht op elkaar gepakt basisbellendiagram te maken waarin verkoop- en winstinformatie voor verschillende productcategorieën wordt weergegeven:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met voorbeelddata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Categorie naar Kolommen. Op een horizontale as worden productcategorieën weergegeven.
3. Sleep de meetwaarde Verkoop naar Rijen. De meetwaarde wordt geaggregeerd als een som en er verschijnt een verticale as. Tableau maakt een staafdiagram: het standaard grafiektype wanneer de container Kolommen een dimensie en de container Rijen een meetwaarde bevat.
4. Klik op Laten zien in de werkbalk en selecteer vervolgens het diagramtype Bellen.
    
    ![Het deelvenster Laten zien met verschillende opties voor visualisatietype. Dicht op elkaar gepakte bellen is geselecteerd en de tekst luidt: "Voor dicht op elkaar gepakte bellen probeert u 1 of meer dimensies, 1 of 2 meetwaarden".](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bubbles_1.png)
    
    Tableau maakt dit compacte bellendiagram:
    
    ![Bellendiagram met drie afzonderlijke cirkels die zijn gelabeld met de categorieën Meubilair, Kantoorartikelen en Technologie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bubbles_2_10.0.png)
5. Sleep Regio naar Detail op de kaart Markeringen om meer bellen in de weergave op te nemen.
    
    ![Bellendiagram met vier afzonderlijke cirkels die zijn gelabeld voor elk van de categorieën Meubilair, Kantoorartikelen en Technologie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bubbles_3_10.0.png)

Vervolgens voegen we nog een informatielaag toe aan de weergave.

1. Sleep Winst naar Kleur op de kaart Markeringen:
    
    ![Bellendiagram met afzonderlijke cirkels, gesorteerd in de regio's Oost, Centraal, Zuid en West voor elk van de volgende categorieën: Meubilair, Kantoorartikelen en Technologie. De kleuren van de bellen zijn afhankelijk van de meetwaarde Som (Winst).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bubbles_4_10.0.png)
2. Sleep Regio naar **Label** op de kaart Markeringen om duidelijk te maken wat elke bel vertegenwoordigt.
    
    ![Bellendiagram met vier afzonderlijke cirkels die zijn gelabeld voor elk van de categorieën Meubilair, Kantoorartikelen en Technologie. De kleuren van de bellen variëren afhankelijk van de meetwaarde Som (Winst).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bubbles_5_10.0.png)
    
    De grootte van de bellen toont de verkoop voor verschillende combinaties van regio en categorie. De kleur van de bellen geeft de winst aan (hoe donkerder de kleur blauw, hoe groter de winst).
    
    Zie [Markeringslabel weergeven, verbergen en opmaken](https://help.tableau.com/current/public/desktop/nl-nl/annotations_marklabels_showhideworksheet.htm) voor meer informatie over het opmaken van markeringslabels.

Als u deze weergave verder wilt uitwerken, kunt u de kleuren voor Winst aanpassen om negatieve winst in een andere kleur weer te geven. U kunt ook een berekend veld maken dat de winst gedeeld door de verkoop (oftewel de winstmarge) weergeeft en dat in plaats van de absolute winst neerzetten op Kleur. Zie [Kleurpaletten en -effecten](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_markproperties_color.htm) voor meer informatie.