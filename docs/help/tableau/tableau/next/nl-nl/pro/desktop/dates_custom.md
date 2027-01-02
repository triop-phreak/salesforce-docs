---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc23f554921d7cebb2f78ad21d3c3febe9776c9efe19bd36b22609bbdfd1e66a
title: Aangepaste datums
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7170cd663c429996a7e7ebe7a19aa16b734d87b990b52cd433dfb8c9c60741d
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste datums

Aangepaste datums zijn handig als u altijd een datum op een specifiek niveau wilt gebruiken of als u berekeningen wilt maken die afhankelijk zijn van een ingekorte of afgekapte datum.

U kunt een aangepaste datum aanmaken in het deelvenster Data of schrijf een berekening met de functies `DATEPART`of `DATETRUNC`.

1. Klik met de rechtermuisknop (control+klik op Mac) op een datumveld in het deelvenster Data en selecteer Maken > Aangepaste datum maken.
2. Selecteer in de lijst Detail het gewenste niveau.
3. Geef op of u wilt dat de aangepaste datum discreet is (Gedeelten van datum) of continu (Datumwaarde).
    
    ![Interface voor het maken van een aangepast datumfilter met opties voor detaillering per kwartaal.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/customdate1.png)
4. Optioneel: Voer uw eigen naam in voor het veld.
5. Klik op OK als u klaar bent.

Aangepaste datums die op deze manier zijn gemaakt, verschijnen als nieuwe velden in het deelvenster Data.

## Voorbeeld: Kolomkopteksten opmaken als Maand, Dag, Jaar

In dit voorbeeld wordt de databron Voorbeeld - Superstore gebruikt.

1. Sleep \[Besteldatum\] naar Kolommen.
2. Sleep Verkoop naar Rijen.
3. Klik met de rechtermuisknop op \[Besteldatum\] in de container Kolommen en kies Meer > Aangepast.
4. Kies in het dialoogvenster Aangepaste datum Maand/dag/jaar in de Detail\-vervolgkeuzelijst.

De weergave heeft nu de kolomkoppen in de juiste notatie:

![Een lijndiagram van de verkooptrends van 4 januari 2011 tot en met 2 februari 2011.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/month_day_year.png)