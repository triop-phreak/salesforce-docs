---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47f7d88332d7951249587f404ad8feaf3ec7b1489a3946dd254d5f877cd1b7e0
title: Filters en LOD-expressies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c7b76a9284024043907427f4e9d96aa97457e485941c4e7a98a87aa0e32da7b
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Filters en LOD-expressies

Er zijn verschillende soorten filters in Tableau en deze worden in de volgende volgorde van boven naar beneden uitgevoerd.

![Een lijst met filtertypen bevat extractie-, databron-, context-, dimensie-, meetwaarde- en tabelberekeningsfilters. ](/tableau/current/nl-nl/public/desktop/nl-nl/Img/calculations_lod_filters.png)

De tekst aan de rechterkant laat zien waar LOD-expressies in deze volgorde worden geëvalueerd.

Extractfilters (oranje) zijn alleen relevant als u een Tableau-extract maakt op basis van een databron. Tabelberekeningsfilters (donkerblauw) worden toegepast nadat berekeningen zijn uitgevoerd en verbergen daarom markeringen zonder de onderliggende data die in de berekeningen zijn gebruikt weg te filteren.

Als u bekend bent met SQL, kunt u meetwaardenfilters beschouwen als equivalent aan de HAVING-clausule in een query, en dimensiefilters als equivalent aan de WHERE-clausule.

FIXED berekeningen worden toegepast vóór dimensiefilters, dus tenzij u de velden op uw container Filter bevordert naar [Contextfilters gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/filtering_context.htm), worden deze genegeerd. Bedenk bijvoorbeeld of u de volgende berekening op één container in een weergave hebt, samen met \[Staat\] op een andere container:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Deze berekening geeft u de verhouding tussen de verkoop van een staat en de totale verkoop.

Als u dan \[Staat\] op de container Filters plaatst om enkele staten te verbergen, heeft het filter alleen invloed op de teller in de berekening. Omdat de noemer een FIXED-LOD-expressie is, wordt de verkoop voor de resterende staten in de weergave nog steeds verdeeld over de totale verkoop voor alle staten, inclusief de staten die uit de weergave zijn gefilterd.

INCLUDE- en EXCLUDE-LOD-expressies worden in aanmerking genomen na dimensiefilters. Dus als u wilt dat filters worden toegepast op uw FIXED-LOD-expressie, maar geen contextfilters wilt gebruiken, kunt u ze bijvoorbeeld herschrijven als INCLUDE- of EXCLUDE-expressies.