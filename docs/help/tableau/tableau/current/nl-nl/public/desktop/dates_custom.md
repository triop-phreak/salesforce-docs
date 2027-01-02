---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc62ae71b0c13b203ce993f399b9d566da9a8d037406dd1f8d672bc4da9ab8a2
title: Aangepaste datums
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90c770b0fb0c2906432e62b4326dae9d68572ba8709bb85a51959b2c48d68b13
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
    
    ![Interface voor het maken van een aangepast datumfilter met opties voor detaillering per kwartaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/customdate1.png)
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

![Een lijndiagram van de verkooptrends van 4 januari 2011 tot en met 2 februari 2011.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/month_day_year.png)