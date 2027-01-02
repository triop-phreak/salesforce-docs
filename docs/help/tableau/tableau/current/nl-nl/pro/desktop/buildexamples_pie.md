---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9001701b3ac469441e9a318ee605db3fb940f7ce839f3de17e4ce0f88dc5b9e7
title: Een cirkeldiagram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 619f29af62e33756d91bbc0a8c3611899683ff4b5c971f3354c63bc227d59469
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een cirkeldiagram maken

Gebruik cirkeldiagrammen om de verhoudingen van een geheel weer te geven. Het is verstandig om alleen cirkeldiagrammen met een beperkt aantal segmenten te gebruiken.

De basisbouwstenen voor een cirkeldiagram zijn als volgt:

- **Markeringstype**: Cirkel
- **Kleur**: Dimensie.
    - Elk lid van de dimensie wordt weergegeven als een segment of wig in de cirkel. U kunt beter geen dimensies met meer dan vijf unieke waarden gebruiken.
- **Hoek**: Meetwaarde. De eigenschap **Hoek** wordt weergegeven op de kaart Markeringen wanneer het markeringstype is ingesteld op Cirkel.

Volg deze stappen om een cirkeldiagram te maken waarin wordt weergegeven hoe verschillende productcategorieën bijdragen aan de totale winst:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de meetwaarde Winst naar Kolommen en sleep de dimensie Categorie naar Rijen.

Tableau aggregeert de meetwaarde Verkoop als een som. Standaard geeft Tableau een staafdiagram weer.

![Staafdiagram van winst per categorie](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pie_1_10.0.png)5. Klik op Laten zien in de werkbalk en selecteer vervolgens het diagramtype Taart. Cirkeldiagrammen vereisen ten minste één dimensie en een of twee meetwaarden. Geaggregeerde velden, zoals Winstratio, dragen niet bij aan deze vereisten.

![Menu Laten zien met meerdere diagramtypen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pie_2.png)

Er gebeuren drie dingen als u op het cirkelpictogram in Laten zien klikt:

- Het markeringstype verandert in **Cirkel**.
- De meetwaarde **Winst** die u op de container **Kolommen** hebt geplaatst en die is geaggregeerd als SOM, wordt verplaatst naar zowel de eigenschap **Formaat** als **Hoek** op de kaart Markeringen.
- De dimensie **Categorie** die u op de container **Rijen** plaatst, wordt verplaatst naar de eigenschap **Kleur** op de kaart Markeringen.

![Een cirkeldiagram](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pie_3_10.0.png)

Het resultaat is een vrij klein cirkeldiagram. Het diagram groter maken:

1. Navigeer naar het menu Passend maken op de werkbalk en selecteer Volledige weergave.
2. Klik op de eigenschap **Formaat** op de kaart Markeringen en sleep de schuifregelaar totdat het cirkeldiagram de gewenste grootte heeft.

12. Voeg labels toe door de dimensie Categorie van het deelvenster Data naar Label op de kaart Markeringen te slepen.

![Een cirkeldiagram met subcategorielabels](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pie_4.png)

**Opmerking:** cirkeldiagrammen kunnen ook worden gebruikt als markeringstype in een visualisatie. Zie [Cirkeldiagrammarkering](https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_marktypes.htm#PieMark) voor meer informatie.