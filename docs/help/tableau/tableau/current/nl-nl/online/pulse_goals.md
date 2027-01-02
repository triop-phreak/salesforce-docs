---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a65d00b8a4386978cc09ba63f735f2768ca3564ed06503281d3bbb6e7ef9d27
title: Handmatig doelen en drempels instellen met Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95d98ad0710326031d69cfe79316e3cd1ee8c29374c91e69402edd1a215523e3
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Handmatig doelen en drempels instellen met Tableau Pulse

Met Tableau Pulse kunt u belangrijke statistieken bijhouden en updates ontvangen, overal waar u werkt: via e-mail of Slack. Als een doel of drempel instelt in Tableau Pulse, kunt u de prestaties van een statistiek ten opzichte van die waarde bijhouden. Bij doelen toont Tableau Pulse de vorderingen van een statistiek richting de doelwaarde. Als het inzicht voor het tempo richting doel is ingeschakeld, ziet u ook of de statistiek naar verwachting aan het eind van de periode het doel zal bereiken. Bij drempelwaarden toont Tableau Pulse hoe ver de statistiek boven of onder de drempelwaarde ligt.

Er zijn twee manieren om doelen en drempels te definiëren in Tableau Pulse: als onderdeel van de databron of handmatig. Doelen en drempels voor databronnen worden ingesteld op basis van een statistiekdefinitie. Deze doelen en drempels zijn afhankelijk van een veld in uw databron om een dynamische waarde weer te geven die kan worden gefilterd. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) voor meer informatie over doelen en drempels voor databronnen.

Een handmatig doel of handmatige drempel wordt ingesteld voor een individuele statistiek en is een enkel statisch getal. Als u een handmatig doel of een handmatige drempel instelt voor een statistiek met een doel of drempel voor de databron, overschrijft de handmatige waarde de databronwaarde. Het handmatige doel of de handmatige drempel die u maakt, is zichtbaar voor iedereen die de metriek bekijkt.

## Een handmatig doel of handmatige drempel maken

Wanneer u een handmatig doel of een handmatige drempel maakt, is dit doel of deze drempel gebaseerd op de filters die op de huidige statistiek worden toegepast. Zo heeft een maand-tot-nu-toe-statistiek bijvoorbeeld een maandelijkse doelwaarde.

1. Open een statistiek in uw e-mail- of Slack-samenvatting, of op de startpagina van Tableau Pulse.
2. Selecteer het menu Acties (...) in de rechterbovenhoek.
3. Selecteer Doel of drempel instellen. Als er al een doel of drempel voor een databron bestaat, is de optie Doel of drempel overschrijven.
4. Voor Type, kies of u een doel of drempel wilt instellen.
5. Voer de waarde in. U kunt positieve getallen, negatieve getallen of 0 invoeren.
6. Als u een drempelwaarde instelt, moet u voor de optie Ongunstig bereik aangeven wat ongunstig is: een te hoge waarde, of juist een te lage drempelwaarde. Het ongunstige bereik wordt rood gearceerd op het statistische diagram. Wanneer de totale statistiekwaarde dit bereik overschrijdt, ontvangen volgers een melding. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie.
7. Als u het label voor het doel of de drempelwaarde wilt wijzigen, voert u een naam in bij **Aangepast doellabel**. Dit aangepaste label wordt weergegeven op de voortgangsindicator van het doel, op de grafiek en bij de inzichten.
8. Selecteer Opslaan.

Nadat een handmatig doel of een handmatige drempel is gemaakt, is dat doel of die drempel te zien in uw Tableau Pulse-samenvattingen en op uw Tableau Pulse-startpagina.

![Een Tableau Pulse-statistiek die 53,6% van het doel van 30.000 heeft behaald. Er zijn nog 9 dagen om dit doel te bereiken.](/tableau/current/nl-nl/online/nl-nl/Img/Pulse_goals.png)

Om de waarde te wijzigen, gaat u terug naar de pagina Inzichtenanalyse. Hier kiest u het menu Acties (...) en vervolgens selecteert u Doel of drempel bewerken. U kunt ook Verwijderen selecteren in het dialoogvenster Handmatig doel of handmatige drempel instellen. Na het bewerken of verwijderen wordt het doel of de drempel gewijzigd voor alle gebruikers die die statistiek volgen.

## Beheren wie een handmatig doel of een handmatige drempel kan maken, bewerken of verwijderen

Standaard kunnen alle gebruikers handmatige doelen en drempels maken, bewerken en verwijderen. Als u toegang hebt om de statistiekdefinitie te bewerken, kunt u beperken wie handmatige doelen en drempels kan wijzigen. Zie [Het bewerken van definities en handmatige doelen en drempelwaarden beperken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#edit-permissions) voor informatie over de machtigingsinstellingen voor statistiekdefinities.

## Beperkingen begrijpen

U kunt geen handmatige doelen of drempels instellen voor statistieken die zijn gefilterd op de laatste volledige periode. Hiertoe behoren statistieken met het datumbereik gisteren, vorige week, vorige maand, vorige kwartaal en vorig jaar.

Als een statistiekdefinitie wordt bewerkt, worden alle statistieken die op die definitie zijn gebaseerd, ook bijgewerkt. Als een definitie bijvoorbeeld wordt bewerkt om een andere meetwaarde of tijddimensie te gebruiken, blijven de bestaande handmatige doelen en drempels behouden, ook al zijn de statistiekdata mogelijk gewijzigd. Controleer eventuele reeds bestaande handmatige doelen of drempels om te bevestigen dat deze nog steeds zinvol zijn voor de bijgewerkte statistiekdata.