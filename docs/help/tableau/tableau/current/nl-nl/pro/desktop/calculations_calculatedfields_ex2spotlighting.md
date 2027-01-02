---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7ef017606cf56150ee8f141b49da04a3dbe6cda341abd772394b2822f42c3d2
title: Voorbeeld – spotlighting met behulp van berekeningen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06f7a193508c4afc24f239a41cf378de6f575d82c95c71913644358f71dba965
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

![Dialoogvenster Berekening met een formule die de IIF-functie gebruikt om te controleren of aan een voorwaarde is voldaan. Er wordt een bepaalde waarde geretourneerd indien Waar, een andere waarde indien Onwaar en een optionele derde waarde of NULL indien onbekend.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_spotlight1.png)

De formule in dit voorbeeld definieert een discrete meetwaarde met de naam Sales Spotlight. Discrete meetwaarden verschijnen altijd met een blauw abc\-pictogram in het deelvenster Data. Sales Spotlight wordt in Tableau geclassificeerd als een meetwaarde omdat het een functie van een andere meetwaarde is. Dit type berekening produceert discrete waarden ('Good' en 'Bad'). Hier is een voorbeeld van het gebruik van deze categorische meetwaarde:

![Een tabel in een visualisatie met de verkoop voor verschillende categorieën en subcategorieën in drie segmenten: consumenten, bedrijven en thuiskantoor.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_spotlight2.png)

Hier staat Sales Spotlight op Kleur in de kaart Markeringen. Het verschijnt met het AGG\-voorvoegsel omdat het een geaggregeerde berekening is. Waarden boven de 10.000 en onder de 10.000 krijgen respectievelijk verschillende kleuren.