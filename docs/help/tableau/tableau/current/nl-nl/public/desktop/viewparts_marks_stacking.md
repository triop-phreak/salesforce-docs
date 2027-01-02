---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23fd7d6c9e4562acd861891751f04cf6f816457b240c4b7a42f1c71ec724ad80
title: Gestapelde markeringen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7c27e9d2606cd961c68279e5203cefb6ab18d5617bcf80be75a99596056de73
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gestapelde markeringen

Het stapelen van markeringen is relevant wanneer uw dataweergave numerieke assen bevat. Dat wil zeggen dat er minstens één meetwaarde in de container Rijen of de container Kolommen is geplaatst. Wanneer markeringen worden gestapeld, worden ze cumulatief langs een as getekend. Wanneer de markeringen niet gestapeld zijn, worden ze onafhankelijk langs een as getekend. Dat wil zeggen dat ze elkaar overlappen.

Het stapelen van markeringen is vooral handig voor staafdiagrammen en daarom stapelt Tableau de staafdiagrammen automatisch. Het stapelen van markeringen kan ook handig zijn voor andere markeringen, zoals lijnen.

U kunt bepalen of markeringen in een bepaalde weergave worden gestapeld of elkaar overlappen door het menu-item Analyse \> Gestapelde markeringen te selecteren.

U kunt Tableau automatisch laten selecteren of de markeringen worden gestapeld of u kunt Aan of Uit opgeven. De standaardinstelling is Automatisch. Wanneer u zich in de automatische modus bevindt, wordt in het menu Gestapelde markeringen getoond of gestapelde markeringen is in- of uitgeschakeld.

Door Aan of Uit te selecteren in het menu Gestapelde markeringen, schakelt u over naar de handmatige modus. Uw selectie blijft behouden, ongeacht welke wijzigingen u in de weergave aanbrengt.

De volgende voorbeelden illustreren gestapelde markeringen.

## Voorbeeld: Gestapelde staven

Bekijk de onderstaande weergave met gestapelde staven. Deze werd gemaakt door een dimensie in de container Kolommen te plaatsen, een meetwaarde in de container Rijen te plaatsen en door een dimensie een kleurcodering toe te laten wijzen aan de data (dat wil zeggen, het neerzetten van een dimensie op Kleur op de kaart Markeringen).

![Gestapeld staafdiagram van de winst per klantsegment en verzendwijze.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/stackmarks_4.png)

## Voorbeeld: Gestapelde lijnen

Bekijk de onderstaande dataweergave. Deze werd gemaakt door een datumdimensie in de container Kolommen te plaatsen, een meetwaarde in de container Rijen te plaatsen en door een dimensie een kleurcodering toe te laten wijzen aan de data (dat wil zeggen, het neerzetten van een dimensie op Kleur op de kaart Markeringen). Omdat het markeringstype Lijn is, worden de markeringen niet automatisch gestapeld. In plaats daarvan worden ze onafhankelijk van de horizontale as getekend.

![Lijndiagram van de winst per klantensegment.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/stackmarks_2.png)