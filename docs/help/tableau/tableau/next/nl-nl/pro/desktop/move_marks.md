---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb9a85767e95f4ff56f8048ec8f8eebb6463ac466d5d362d4742f647982d59ff
title: Markeringen verwijderen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac78a0d25dd64131ea9dc6ae2c6005b69b34022b0c7eb72dc53c145f5c261133
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Markeringen verwijderen

In een weergave met twee assen met veel markeringen kunnen sommige markeringen achter andere verborgen raken, waardoor het lastig wordt om details te zien. Tableau biedt een optie **Markeringen verplaatsen** om geselecteerde markeringen vooruit of achteruit te verplaatsen, afhankelijk van de as die u selecteert.

Om markeringen vooruit of achteruit te verplaatsen, klikt u met de rechtermuisknop op een van de assen en selecteert u een van de volgende opties:

- Markeringen naar voren verplaatsen
- Markeringen naar achteren verplaatsen

### Voorbeeld: markeringen vooruit verplaatsen

Stel dat u in dit voorbeeld een weergave hebt die de het markeringstype Cirkel gebruikt op een dubbele as en afdeling Sales en Profit voor elke Category toont.

De vorm van elke markering vertegenwoordigt Sales en Profit, terwijl Category is gecodeerd als Kleur. De rechteras vertegenwoordigt de markering Sales, terwijl de linkeras de markering Profit vertegenwoordigt.

Omdat de winstmarkeringen vooraan staan, is het moeilijk om de markeringen voor Sales in de categorie Office Supplies.

Om de markeringen Sales te verplaatsen vóór de markeringen Profit doet u het volgende:

1. Klik met de rechtermuisknop op de as Sales.
2. Selecteer Markeringen naar voren verplaatsen vanuit het contextmenu.
    
    ![Contextmenu voor de as met optie om markeringen naar de voorste geselecteerde positie te verplaatsen.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/movemarks_front.png)
    
    Door de markering Sales naar voren te verplaatsen, kunt u nu zien dat rubber bands lager dan $ 100.000 in Sales, terwijl ze voorheen vrijwel onzichtbaar waren.
    
    ![Een spreidingsdiagram en een bellendiagram met winst- en verkoopdata, gecategoriseerd per product- en subproductlijn. Een tekstvak vestigt de aandacht op de specifieke cijfers voor kantoorbenodigdheden.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/movemarks_front2.png)