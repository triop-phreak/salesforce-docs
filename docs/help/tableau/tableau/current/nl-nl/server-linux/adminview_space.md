---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ab9c279b0beb8441c058312921c440628e1fd423f7290fa355f3f517d08646f
title: Statistieken voor ruimtegebruik
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_space.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af6a93aea3062efba36d3f3aebbcf60b289d89e646a2d7bfc3fa50e486a07d5c
description: Use the Stats for Space Usage view to identify which content uses the most disk space by user and project.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken voor ruimtegebruik

Met de weergave Statistieken voor ruimtegebruik kunt u identificeren welke Tableau-inhoud de meeste schijfruimte inneemt op de server. Het schijfruimtegebruik wordt weergegeven per gebruiker, per project en op basis van de grootte van de Tableau-inhoud (werkmap, databron, flowuitvoer of virtuele verbinding) en wordt naar beneden afgerond op het dichtstbijzijnde getal.

Houd er rekening mee dat voor virtuele verbindingen Databeheer vereist is. Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm) voor meer informatie.

Om deze weergave te openen, klikt u op Sitestatus in het linkernavigatievenster en klikt u vervolgens onder Dashboard op Statistieken voor ruimtegebruik.

![Een staafdiagram in de beheerdersweergave geeft het ruimtegebruik op een site weer, gecategoriseerd op gebruiker, project, werkmap en databron.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_space.png)

Gebruik het filter Min. grootte om te bepalen welke Tableau-inhoud wordt weergegeven, op basis van de hoeveelheid ruimte die wordt gebruikt.

Drie staafdiagrammen geven u informatie over het ruimtegebruik op uw Tableau Server:

- Welke gebruikers gebruiken de meeste ruimte: dit toont de gebruikers die eigenaar zijn van de databronnen en werkmappen die de meeste ruimte in beslag nemen. Klik op een gebruikersnaam om op de volgende twee diagrammen voor die gebruiker te filteren. Klik op de databronbalk of de werkmapbalk van een gebruiker om op de volgende twee diagrammen voor dat type object voor die gebruiker te filteren. Klik op de geselecteerde gebruiker of balk om de selectie te wissen.
- Welke projecten gebruiken de meeste ruimte: dit toont de projecten met de databronnen en werkmappen die de meeste ruimte in beslag nemen. Als een gebruiker of objecttype is geselecteerd in het diagram Welke gebruikers gebruiken de meeste ruimte, wordt informatie weergegeven die specifiek is voor de selectie.
- Welke werkmappen, databronnen, flows en virtuele verbindingen gebruiken de meeste ruimte: dit laat zien welke Tableau-inhoud de meeste ruimte in beslag neemt. De balken hebben een kleurcode op basis van de tijdsduur sinds de laatste vernieuwing.

Beweeg uw cursor over een balk om gebruiksgegevens weer te geven:

![Gebruikers worden per site georganiseerd en hun ruimtegebruik wordt weergegeven in een staafdiagram in de beheerdersweergave.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_space_usage02.png)

Klik op een balk om deze te selecteren en werk de andere delen van de weergave bij op basis van die selectie.