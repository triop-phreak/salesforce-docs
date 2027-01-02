---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f1472f5088c9a47833c6174b4a7d8247de536413644b0df8e566f696ffbbbff
title: Voorbeeld – spotlighting met behulp van berekeningen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 877aac31804f7ba2cf7a7584b37a13291101526deac688a9e2a9731a83cb0936
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voorbeeld – spotlighting met behulp van berekeningen

Spotlighting is een techniek voor het weergeven van discrete drempels op basis van de waarden van een meetwaarde. U wilt verkoopbedragen bijvoorbeeld een kleurcode geven, zodat de bedragen boven 10.000 groen verschijnen, en die onder 10.000 rood. Een spotlightberekening is een speciale soort berekening die resulteert in een discrete meetwaarde. Een discrete meetwaarde is een berekening die een afhankelijke variabele (en dus een meetwaarde) is, maar die resulteert in een discreet resultaat (in tegenstelling tot een continu resultaat). Vandaar de term discrete meetwaarde. Hier is een voorbeeld:

![Dialoogvenster Berekening met een formule die de IIF-functie gebruikt om te controleren of aan een voorwaarde is voldaan. Er wordt een bepaalde waarde geretourneerd indien Waar, een andere waarde indien Onwaar en een optionele derde waarde of NULL indien onbekend.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/calc_spotlight1.png)

De formule in dit voorbeeld definieert een discrete meetwaarde met de naam Sales Spotlight. Discrete meetwaarden verschijnen altijd met een blauw abc\-pictogram in het deelvenster Data. Sales Spotlight wordt in Tableau geclassificeerd als een meetwaarde omdat het een functie van een andere meetwaarde is. Dit type berekening produceert discrete waarden ('Good' en 'Bad'). Hier is een voorbeeld van het gebruik van deze categorische meetwaarde:

![Een tabel in een visualisatie met de verkoop voor verschillende categorieën en subcategorieën in drie segmenten: consumenten, bedrijven en thuiskantoor.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/calc_spotlight2.png)

Hier staat Sales Spotlight op Kleur in de kaart Markeringen. Het verschijnt met het AGG\-voorvoegsel omdat het een geaggregeerde berekening is. Waarden boven de 10.000 en onder de 10.000 krijgen respectievelijk verschillende kleuren.