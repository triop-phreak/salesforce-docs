---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c275f89b8167da7119fc100113648a4941cb0c29351a4bfe327e1e6830abba96
title: Highlights voor legenda's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_highlight_colorlegend.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_colorlegend.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 733ef7e7eea7996dea3844ad91c18c177096006fa3d6e604e58d5e0362c096be
description: Turn on legend highlighting to emphasize marks tied to a color legend item and dim the rest.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Highlights voor legenda's

U kunt highlights voor legenda's gebruiken om de aandacht van uw gebruikers te vestigen op specifieke markeringen in een weergave. Als highlights voor legenda's zijn ingeschakeld, krijgen de aan het legenda-item gekoppelde markeringen een highlight en worden de andere markeringen grijs weergegeven.

U kunt highlights in één ![Pictogram van highlighter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/oneway_highlight_icon.png) of twee richtingen ![Dubbelzijdig pictogram van highlighter: een pen met een getekende lijn eronder.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/twoway_highlight_icon.png) inschakelen om markeringen in de weergave te highlighten. Het pictogram bovenaan de legenda geeft aan welke modus u gebruikt.

- Met highlights in één richting kunt u markeringen highlighten met behulp van de waarden in de legenda.
- Met highlights in twee richtingen kunt u markeringen highlighten met behulp van de legenda of de weergave. Dit is de standaardinstelling. Wanneer u markeringen in de weergave een highlight geeft, wordt het overeenkomende lid in de legenda ook gehighlight.

U kunt highlights voor de werkmap of het werkblad ook uitschakelen via de werkbalk. Deze actie verbergt het highlightpictogram in de legenda. Zie [Werkbalkknop Highlighten](https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_toolbar.htm) voor meer informatie over het gebruik van de highlightoptie op de werkbalk.

In de onderstaande weergaven ziet u bijvoorbeeld de relatie tussen het aantal bestellingen en de winst voor enkele producten. De weergave aan de linkerkant maakt gebruik van de standaardfunctionaliteit voor de kleurlegenda, waarbij alle markeringen zijn ingekleurd op basis van hun verzendmethode. De weergave aan de rechterkant geeft door middel van legendahighlights aan welke producten via de verzendmethode Niet urgent zijn geleverd.

<table><tbody><tr><td style="text-align: left;"><b>Normale kleurlegenda</b></td><td style="text-align: left;">&nbsp;</td><td style="text-align: left;"><b>Highlights voor kleurlegenda ingeschakeld</b></td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/legend_highlight3.png" alt="Standaardkleurlegenda in een visualisatie waarin alle markeringen gekleurd zijn op basis van hun verzendmodus."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/legend_highlight4.png" alt="Highlighting van kleurlegenda is ingeschakeld in een legenda in een visualisatie die de aandacht vestigt op producten die via tweede klas verzending worden geleverd."></td></tr></tbody></table>

Met behulp van het legendakaartmenu kunt u eenvoudig schakelen tussen het highlighten van de legenda en de normale modi. Als de manier waarop een weergave wordt gehighlight u bevalt, kunt u de highlightkleuren aan het kleurenpalet toewijzen. De oude kleuren worden vervangen door de highlightkleuren.

## Highlights voor legenda's inschakelen

1. Klik op de knop Highlighten ![Pictogram van highlighter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_highlight.png) bovenaan de legenda.
    
    Als u Tableau Desktop gebruikt, kunt u legendahighlights ook inschakelen door Geselecteerde items highlighten te selecteren in het legendakaartmenu.
    
    Dit voorbeeld illustreert highlights met behulp van de kleurlegenda. Highlights voor kleurlegenda's zijn standaard ingeschakeld.
    
    ![Highlighterpictogram op een kleurlegenda.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/highlight8.png)
2. Selecteer een item in de kleurlegenda.
    
    Nadat highlights voor legenda's zijn ingeschakeld, kunt u zich snel op specifieke data in de weergave concentreren door verschillende items in de kleurlegenda te selecteren. Wanneer u highlights voor legenda's inschakelt, wordt er een highlightactie gemaakt die u kunt wijzigen in het dialoogvenster Acties.

## Highlights voor legenda's uitschakelen

Klik op de knop Highlighten ![Pictogram van highlighter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/symbol_highlight.png) bovenaan de legenda. Hierdoor verandert de highlight naar een highlight in één richting en kunt u de legenda gebruiken om overeenkomende markeringen in de weergave te highlighten.

### Highlights voor legenda's in Tableau Desktop

Als u Tableau Desktop gebruikt, kunt u highlights voor legenda's ook uitschakelen door Geselecteerde items highlighten te selecteren in het legendakaartmenu. Wanneer u highlights voor legenda's uitschakelt, wordt de actie verwijderd uit het dialoogvenster Acties.

Als u tevreden bent met de manier waarop de weergave is gehighlight en u wilt dat een specifiek lid gehighlight blijft, zelfs als u de modus voor highlights voor legenda's uitschakelt, kunt u de highlightkleuren toewijzen aan het bestaande kleurenpalet. De oorspronkelijke kleurlegenda wordt verwijderd en de highlightkleuren worden het nieuwe kleurenpalet voor de legenda.

Selecteer Highlightkleuren toewijzen aan palet in het menu van de kleurlegendakaart om de highlightkleuren aan het kleurenpalet toe te wijzen.

![Contextmenu met de optie om highlightkleuren aan het palet toe te wijzen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/highlight6.png)