---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62068c53eb1890f15076767b8866567dc84c8c4d7585be755084dcfaac1f2f8b
title: Null-waarden en andere speciale waarden afhandelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_specialvalues.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_specialvalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b035d43977730826e48e58d7245f3cbf409e6f59c40ab585e0d37b65bd49512
description: Handle null and other special values that Tableau cannot plot, using the special values indicator.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Null-waarden en andere speciale waarden afhandelen

Sommige data vereisen een speciale behandeling in Tableau. Specifiek:

- null-waarden
- niet-herkende of dubbelzinnige geografische locaties
- negatieve of nulwaarden bij het werken met een logaritmische schaal
- negatieve of nulwaarden bij het werken met structuurkaarten

## Speciale waardenindicator

Wanneer uw data een van deze speciale waarden bevat, kan Tableau deze niet in de weergave weergeven. In plaats daarvan wordt een indicator weergegeven in de rechter benedenhoek van de weergave. Klik op de indicator om opties te zien voor het omgaan met deze waarden.

![Het dialoogvenster Speciale waarden met opties om locaties te bewerken, data te filteren of data op een standaardpositie weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datafields_specialvalues1.png)

Als u niet weet hoe u met de waarden moet omgaan, kunt u de indicator voor speciale waarden laten staan. Over het algemeen moet u de indicator blijven weergeven, zodat u weet dat er data is die niet in de weergave wordt weergegeven. U kunt er echter ook voor kiezen om de indicator te verbergen. Als u de indicator verbergt, worden de gegevens niet gewijzigd.

### De indicator tonen en verbergen

Om de indicator te verbergen, kunt u hier met de rechtermuisknop op klikken (Control en klik op een Mac) en selecteert u Indicator verbergen. U kunt ook het menu Analyse openen en Speciale waarden > Verbergen selecteren.

Als u de indicator voor speciale waarden hebt verborgen en deze wilt terughalen, opent u het menu Analyse en selecteert u Speciale waarden > Tonen.

## Nulgetallen en datums, en negatieve waarden op logaritmische assen

Een null-waarde is een leeg veld en duidt op ontbrekende of onbekende waarden.

Wanneer u een meetwaarde of continue datum naar de weergave sleept, worden de waarden langs een continue as weergegeven. Als het veld null-waarden bevat, of als een logaritmische as nullen of negatieve waarden omvat, kan Tableau deze niet schetsen. Wanneer deze waarden bestaan, geeft Tableau rechtsonder in de weergave een indicator weer die aangeeft dat er onbekende waarden zijn. Klik op de indicator en kies uit de volgende opties:

- Data filteren: sluit de null-waarden van de weergave uit met behulp van een filter. Wanneer u data filtert, worden de null-waarden ook uitgesloten van alle berekeningen die in de weergave worden gebruikt.
- Data op standaardpositie weergeven: toon de data op een standaardlocatie op de as. De null-waarden worden nog steeds meegenomen in de berekeningen. De standaardpositie is afhankelijk van het datatype. In de onderstaande tabel worden de standaardinstellingen gedefinieerd.
    
    | Type data | Standaardpositie |
    | --- | --- |
    | Nummers | 0 |
    | Datums | 31-12-1899 |
    | Negatieve waarden op een logaritmische as | 1 |
    | Onbekende geografische locatie | (0,0) |

### Null-waarden verwijderen

- Als u null-dimensies of discrete meetwaarden wilt filteren, sleept u de pil naar de container Filters en deselecteert u deze **Null**. De null-waarde wordt weergegeven in de lijst met discrete waarden, waar u deze vervolgens kunt verwijderen.
- Wanneer een meting null-waarden bevat, worden deze in een weergave doorgaans als nul weergegeven. Als u andere opties wilt zien, waaronder hoe u deze null-waarden helemaal kunt onderdrukken, gaat u naar [Null-waarden opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_numbers.htm#Format_null_values).

**Opmerking**: zien [Logische functies](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_logical.htm) voor functies, zoals ISNULL() en IFNULL(). Deze kunt u gebruiken om null-waarden te verwerken met een berekend veld.

## Onbekende geografische locaties

Bij het werken met kaarten en geografische velden worden onbekende of dubbelzinnige locaties geïdentificeerd door de indicator in de rechter benedenhoek van de weergave. Klik op de indicator en kies uit de volgende opties:

- Locaties bewerken: corrigeer de locaties door uw data toe te wijzen aan bekende locaties.
- Data filteren: sluit de onbekende locaties van de weergave uit met behulp van een filter. De locaties worden niet meegenomen in de berekeningen.
- Data op standaardpositie weergeven: toon de waarden op de standaardpositie (0, 0) op de kaart.

## Nul- en negatieve waarden in structuurkaarten

Wanneer u met structuurkaarten werkt, worden alle null-waarden weergegeven in de indicator in de rechter benedenhoek van de weergave. Klik op de indicator en kies uit de volgende opties:

- Data filteren: sluit de onbekende locaties van de weergave uit met behulp van een filter. De locaties worden niet meegenomen in de berekeningen.
- Absolute waarden gebruiken: gebruik de absolute waarde om de grootte van het overeenkomstige gebied in de weergave te bepalen. De waarden 5 en -5 worden bijvoorbeeld als dezelfde grootte weergegeven.