---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85ad4b47db55548ccd095f8b64bc144f9d61638b2d7cff68ae060a58548644bc
title: INCLUDE-LOD-expressies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6985bf3d00be3defbe1e673e5f6b7f0cfb485ed02597aa3b8c1d353591266b24
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# INCLUDE-LOD-expressies

INCLUDE-LOD-expressies berekenen waarden met gebruik van de opgegeven dimensies in aanvulling op de dimensies in de weergave.

INCLUDE-LOD-expressies kunnen handig zijn als u op gedetailleerd niveau in de database wilt berekenen en vervolgens minder gedetailleerd opnieuw wilt aggregeren en weergeven in de weergave. Velden op basis van INCLUDE-LOD-expressies veranderen als u dimensies aan de weergave toevoegt of eruit verwijdert.

## Voorbeeld 1

Met de volgende INCLUDE-LOD-expressie wordt de totale verkoop per klant berekend:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Wanneer die berekening op de container Rijen wordt geplaatst, wordt geaggregeerd als AVG en de dimensie \[Regio\] op de container Kolommen wordt geplaatst, toont de weergave het gemiddelde klantverkoopbedrag per regio:

![Een staafdiagram met de gemiddelde omzet per klant per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_include_ex1.png)

Als u de meetwaarde \[Verkoop\] vervolgens naar de container Rijen sleept, laat het resultaat het verschil zien tussen de som van de verkoop (ergens tussen € 390.000 en € 700.000 per regio) en de gemiddelde verkoop per klant (tussen € 750 en € 1100 per regio):

![Staafdiagram van de gemiddelde omzet per klant en de totale omzet per regio.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_include_ex1part2.png)

## Voorbeeld 2

Met de volgende INCLUDE-LOD-expressie wordt de totale verkoop per staat berekend:

`{ INCLUDE [State] : SUM(Sales)}`

Typ de berekening rechtstreeks op de container Rijen en wijzig vervolgens de aggregatie in AVG met behulp van het contextmenu van het veld. De resulterende weergave berekent het gemiddelde van de som van de verkoop per staat in verschillende categorieën.

![Een staafdiagram dat de gemiddelde omzet per categorie weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_include_ex2a.png)

De weergave kan verder worden verbeterd door \[Segment\] toe te voegen aan Kolommen en vervolgens de ad-hocberekening te kopiëren van Rijen naar Label (met behulp van Ctrl-slepen). In de onderstaande afbeelding hebben we bovendien Segment naar Kleur gesleept en vervolgens de kleuren bewerkt voor een fraaier effect. Nu kunnen we zien hoe de gemiddelde som van de verkoop per staat varieert per categorie en segment.

![Een staafdiagram dat de gemiddelde omzet per segment en categorie weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_include_ex2.png)