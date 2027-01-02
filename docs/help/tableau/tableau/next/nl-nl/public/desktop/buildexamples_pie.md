---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09d05c9aee1ce0b5fd891a34e8360687e35d74054f04e745a7749dd69baf08ab
title: Een cirkeldiagram maken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 861f85b512b4dad06e7f900764f3f1081a8fd4a8d087d6eaaf4d75cf0f353600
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

![Staafdiagram van winst per categorie](/tableau/next/nl-nl/public/desktop/nl-nl/Img/pie_1_10.0.png)5. Klik op Laten zien in de werkbalk en selecteer vervolgens het diagramtype Taart. Cirkeldiagrammen vereisen ten minste één dimensie en een of twee meetwaarden. Geaggregeerde velden, zoals Winstratio, dragen niet bij aan deze vereisten.

![Menu Laten zien met meerdere diagramtypen](/tableau/next/nl-nl/public/desktop/nl-nl/Img/pie_2.png)

Er gebeuren drie dingen als u op het cirkelpictogram in Laten zien klikt:

- Het markeringstype verandert in **Cirkel**.
- De meetwaarde **Winst** die u op de container **Kolommen** hebt geplaatst en die is geaggregeerd als SOM, wordt verplaatst naar zowel de eigenschap **Formaat** als **Hoek** op de kaart Markeringen.
- De dimensie **Categorie** die u op de container **Rijen** plaatst, wordt verplaatst naar de eigenschap **Kleur** op de kaart Markeringen.

![Een cirkeldiagram](/tableau/next/nl-nl/public/desktop/nl-nl/Img/pie_3_10.0.png)

Het resultaat is een vrij klein cirkeldiagram. Het diagram groter maken:

1. Navigeer naar het menu Passend maken op de werkbalk en selecteer Volledige weergave.
2. Klik op de eigenschap **Formaat** op de kaart Markeringen en sleep de schuifregelaar totdat het cirkeldiagram de gewenste grootte heeft.

12. Voeg labels toe door de dimensie Categorie van het deelvenster Data naar Label op de kaart Markeringen te slepen.

![Een cirkeldiagram met subcategorielabels](/tableau/next/nl-nl/public/desktop/nl-nl/Img/pie_4.png)

**Opmerking:** cirkeldiagrammen kunnen ook worden gebruikt als markeringstype in een visualisatie. Zie [Cirkeldiagrammarkering](https://help.tableau.com/v0.0/public/desktop/nl-nl/viewparts_marks_marktypes.htm#PieMark) voor meer informatie.