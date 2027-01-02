---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c71cd86b7a9dd0d8c8b524ce60699605f3c2a94faf435e791e1f1c8923db94b7
title: Gestapelde markeringen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c4f1b7ffebad5bafabaf66dc522a0ed9c947dc7438ef9f6b453e8f2b8ba9a31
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

![Gestapeld staafdiagram van de winst per klantsegment en verzendwijze.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/stackmarks_4.png)

## Voorbeeld: Gestapelde lijnen

Bekijk de onderstaande dataweergave. Deze werd gemaakt door een datumdimensie in de container Kolommen te plaatsen, een meetwaarde in de container Rijen te plaatsen en door een dimensie een kleurcodering toe te laten wijzen aan de data (dat wil zeggen, het neerzetten van een dimensie op Kleur op de kaart Markeringen). Omdat het markeringstype Lijn is, worden de markeringen niet automatisch gestapeld. In plaats daarvan worden ze onafhankelijk van de horizontale as getekend.

![Lijndiagram van de winst per klantensegment.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/stackmarks_2.png)