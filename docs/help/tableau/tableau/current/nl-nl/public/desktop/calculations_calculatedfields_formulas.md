---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fd800bf1ed03f19c9bcf7b761bd6dcd5f4a05c888f8e83e88a9058d65124929
title: Een eenvoudig berekend veld maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5021d72fef143a10837faeba871a5f972b09159973c2c08ded23d006f6f78e1
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een eenvoudig berekend veld maken

Soms ontbreekt in uw databron een veld dat (of kolom die) u nodig hebt voor uw analyse. Uw databron kan bijvoorbeeld velden bevatten met waarden voor Verkoop en Winst, maar niet voor Winstpercentage. Als dit het geval is, kunt u een berekend veld voor het winstpercentage maken met behulp van data uit de velden Verkoop en Winst.

In dit onderwerp wordt aan de hand van een voorbeeld gedemonstreerd hoe u een eenvoudig berekend veld maakt.

## Stap 1: het berekende veld maken

1. Selecteer in een werkblad in Tableau de opties Analyse \> Berekend veld maken.
2. Geef het berekende veld een naam in de Berekeningseditor die wordt geopend. In dit voorbeeld heeft het berekende veld de naam **Profit Ratio** (winstpercentage).

## Stap 2: een formule invoeren

1. Voer in de Berekeningseditor de volgende formule in:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    Formules gebruiken een combinatie van functies, velden en operators. Zie [Berekeningen opstellen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions_operators.htm) en [Functies in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions.htm) voor meer informatie over het maken van formules in Tableau.
2. Klik op **OK** als u klaar bent. Het nieuwe berekende veld wordt aan het deelvenster Data toegevoegd met het teken = vóór het datatypepictogram om aan te geven dat het een berekend veld is.

U bent nu klaar om het berekende veld in de weergave te gebruiken.

## Controleer uw werk. Kijk hoe u een eenvoudig berekend veld maakt:

## Zie ook

[Aan de slag met berekeningen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_create.htm)

[Berekeningen opstellen in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions_operators.htm)

[Functies in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/functions.htm)

[LOD-expressies maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/calculations_calculatedfields_lod.htm)

[Waarden transformeren met tabelberekeningen](https://help.tableau.com/current/public/desktop/nl-nl/calculations_tablecalculations.htm)