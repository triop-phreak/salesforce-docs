---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3e3710e60f904807a20044e0990dd01ef74c3437eed1bfe248e3cb09274ca44
title: Datums en tijden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a3e923d90057355e2eb370e4579728b4087edf502a9347be9c5ff21cf5610f4d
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

Voor relationele databronnen zijn datums en tijden dimensies die worden herkend aan het datumpictogram ![Het pictogram Datumwaarden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/symbol_date.png) of het datum-tijdpictogram ![datum- en tijdwaarden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/symbol_datetime.png). Hier worden bijvoorbeeld de dimensies Besteldatum en Verzenddatum uit een Excel-databron weergegeven.

![Het deelvenster Data, met twee velden onder de besteltabel gemarkeerd: Besteldatum en Verzenddatum.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dates_2.png)

Wanneer u een relationele datum in een container plaatst, wordt de veldnaam automatisch aangepast om het standaarddatumniveau weer te geven. Tableau definieert het standaarddatumniveau als het niveau waarop er meerdere instanties zijn. Als het datumveld bijvoorbeeld meerdere jaren bevat, is het standaardniveau jaar. Als het datumveld echter data bevat voor slechts één jaar, maar meerdere maanden omvat, is het standaardniveau maand.

Als u niet wilt dat Tableau automatisch een datumniveau selecteert en de voorkeur geeft aan een doorlopend veld, kun u met de rechtermuisknop klikken (control-klikken op Mac) op het veld in het deelvenster Data en Converteren naar Doorlopend selecteren. De dimensie wordt dan groen in het venster Data. Wanneer u die dimensie nu in een weergave gebruikt, zal deze continu zijn. U kunt dit eenvoudig terugdraaien door Converteren naar Discreet te selecteren vanuit het contextmenu van het deelvenster Data. U kunt een veld in de weergave ook omzetten in Doorlopend terwijl het in een container staat door Doorlopend te selecteren in het contextmenu (klik met de rechtermuisknop (control-klik op Mac) op het veld). Het veld in de container wordt groen, maar het veld in het venster Data is nog steeds discreet.

## Datums in multidimensionale databronnen (kubus)

In Tableau Desktop worden multidimensionale databronnen (kubus) alleen ondersteund in Windows.

Voor kubusdatabronnen zijn datumdimensies doorgaans georganiseerd in hiërarchieën die niveaus bevatten zoals jaar, kwartaal en maand. Bovendien is voor sommige multidimensionale databronnen tijdintelligentie ingeschakeld, waardoor het mogelijk is om op verschillende manieren naar dataniveaus te kijken, zoals maanden per kwartaal, weekenden, enz. Deze niveaus worden weergegeven als kenmerken van de hiërarchie. Hiërarchieën en kenmerken worden gedefinieerd wanneer de kubus wordt gemaakt en u kunt deze niet wijzigen in Tableau. De dimensie Jaar uit een Oracle Essbase-databron wordt hier bijvoorbeeld weergegeven.

![Het menu Dimensie met opties voor scenario, markt, product en jaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/dates_1.png)

Wanneer u een multidimensionale datum in een container plaatst, wordt het veld behandeld als elke andere dimensie. U kunt bijvoorbeeld meer details weergeven, minder details weergeven, enzovoort.

## Andere artikelen in deze sectie