---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c7bb80930e26418ed4d512f5a35836a1cbcb933d006c9c29245466a88500c7c
title: Datums en tijden
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/dates.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b1413b717f6c90449dccb3b8a9e187dd174f3d05e569e354b92fa09bf0f5775
description: Understand how Tableau handles dates and times in relational versus cube data sources.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datums en tijden

Hoe u met datums in Tableau werkt, hangt ervan af of u een relationele databron of multidimensionale databron (kubus) gebruikt. In deze sectie worden de verschillen besproken.

## Datums in relationele databronnen

Voor relationele databronnen zijn datums en tijden dimensies die worden herkend aan het datumpictogram ![Het pictogram Datumwaarden.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/symbol_date.png) of het datum-tijdpictogram ![datum- en tijdwaarden.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/symbol_datetime.png). Hier worden bijvoorbeeld de dimensies Besteldatum en Verzenddatum uit een Excel-databron weergegeven.

![Het deelvenster Data, met twee velden onder de besteltabel gemarkeerd: Besteldatum en Verzenddatum.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/dates_2.png)

Wanneer u een relationele datum in een container plaatst, wordt de veldnaam automatisch aangepast om het standaarddatumniveau weer te geven. Tableau definieert het standaarddatumniveau als het niveau waarop er meerdere instanties zijn. Als het datumveld bijvoorbeeld meerdere jaren bevat, is het standaardniveau jaar. Als het datumveld echter data bevat voor slechts één jaar, maar meerdere maanden omvat, is het standaardniveau maand.

Als u niet wilt dat Tableau automatisch een datumniveau selecteert en de voorkeur geeft aan een doorlopend veld, kun u met de rechtermuisknop klikken (control-klikken op Mac) op het veld in het deelvenster Data en Converteren naar Doorlopend selecteren. De dimensie wordt dan groen in het venster Data. Wanneer u die dimensie nu in een weergave gebruikt, zal deze continu zijn. U kunt dit eenvoudig terugdraaien door Converteren naar Discreet te selecteren vanuit het contextmenu van het deelvenster Data. U kunt een veld in de weergave ook omzetten in Doorlopend terwijl het in een container staat door Doorlopend te selecteren in het contextmenu (klik met de rechtermuisknop (control-klik op Mac) op het veld). Het veld in de container wordt groen, maar het veld in het venster Data is nog steeds discreet.

## Datums in multidimensionale databronnen (kubus)

In Tableau Desktop worden multidimensionale databronnen (kubus) alleen ondersteund in Windows.

Voor kubusdatabronnen zijn datumdimensies doorgaans georganiseerd in hiërarchieën die niveaus bevatten zoals jaar, kwartaal en maand. Bovendien is voor sommige multidimensionale databronnen tijdintelligentie ingeschakeld, waardoor het mogelijk is om op verschillende manieren naar dataniveaus te kijken, zoals maanden per kwartaal, weekenden, enz. Deze niveaus worden weergegeven als kenmerken van de hiërarchie. Hiërarchieën en kenmerken worden gedefinieerd wanneer de kubus wordt gemaakt en u kunt deze niet wijzigen in Tableau. De dimensie Jaar uit een Oracle Essbase-databron wordt hier bijvoorbeeld weergegeven.

![Het menu Dimensie met opties voor scenario, markt, product en jaar.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/dates_1.png)

Wanneer u een multidimensionale datum in een container plaatst, wordt het veld behandeld als elke andere dimensie. U kunt bijvoorbeeld meer details weergeven, minder details weergeven, enzovoort.

## Andere artikelen in deze sectie