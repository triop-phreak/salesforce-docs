---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a710fc9434d11c04bed9dbe76db45d62dd2988679bfc7da60015a12315de2474
title: Markeringen verwijderen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cf8a9bf81f96580e6900df61c186114eacec2511c14bc5f36df65515a2e8995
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
    
    ![Contextmenu voor de as met optie om markeringen naar de voorste geselecteerde positie te verplaatsen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/movemarks_front.png)
    
    Door de markering Sales naar voren te verplaatsen, kunt u nu zien dat rubber bands lager dan $ 100.000 in Sales, terwijl ze voorheen vrijwel onzichtbaar waren.
    
    ![Een spreidingsdiagram en een bellendiagram met winst- en verkoopdata, gecategoriseerd per product- en subproductlijn. Een tekstvak vestigt de aandacht op de specifieke cijfers voor kantoorbenodigdheden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/movemarks_front2.png)