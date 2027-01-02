---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6d01748444b9891af0dee7a87cdb9d7215b1fe0b23eade283755cedddb9452e
title: Een histogram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aa679a56af5c88e9fa54c35eaaefd1a185619a11d78b164fd7d7c8c37a721c2
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een histogram maken

Een histogram is een diagram dat de vorm van een distributie weergeeft. Een histogram ziet eruit als een staafdiagram, maar groepeert waarden voor een continue meetwaarde in bereiken of bins.

De basisbouwstenen voor een histogram zijn als volgt:

- **Markeringstype**: Automatisch
- **Container Rijen**: Doorlopende meetwaarde (geaggregeerd op Aantal of Aantal uniek)
- **Container Kolommen**: Bin (doorlopend of discreet). _**Opmerking**: deze bin moet worden gemaakt op basis van de doorlopende meetwaarde op de container Rijen. Zie [Bins maken van een continue meetwaarde](https://help.tableau.com/current/public/desktop/nl-nl/calculations_bins.htm) voor meer informatie over het maken van een bin op basis van een continue meetwaarde._

In Tableau kunt u een histogram maken met Laten zien.

1. Maak verbinding met de databron **Voorbeeld - Superstore** (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep Hoeveelheid naar Kolommen.
3. Klik op Laten zien in de werkbalk en selecteer vervolgens het diagramtype Histogram. Het diagramtype Histogram is beschikbaar in Laten zien wanneer de weergave één meetwaarde en geen dimensies bevat.
    
    ![Het Menu Laten zien met een geselecteerd histogram.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram1.png)
    
    Er gebeuren drie dingen nadat u op het histogrampictogram in Laten zien hebt geklikt:
    
    - De weergave verandert en toont verticale staven, met een continue x-as (1 – 14) en een continue y-as (0 – 5.000).
    - De meetwaarde Hoeveelheid die u op de container Kolommen hebt geplaatst en die als SOM is geaggregeerd, wordt vervangen door een continue dimensie Hoeveelheid (bin). (De groene kleur van het veld op de container Kolommen geeft aan dat het veld continu is.)
    - De meetwaarde Hoeveelheid wordt naar de container Rijen verplaatst en de aggregatie verandert van SOM in CNT (Aantal).
    
    ![Een histogram dat de distributie van hoeveelheden weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram3_10.0.png)

De meetwaarde Hoeveelheid legt het aantal items in een bepaalde volgorde vast. Uit het histogram blijkt dat ongeveer 4.800 bestellingen twee items bevatten (de tweede staaf), dat ongeveer 2.400 bestellingen vier items bevatten (de derde staaf), enzovoort. De bingrootte is 1,77, zodat de staven niet op één lijn liggen met de maatstreepjes op de as. (De bingrootte weergeven of aanpassen: klik in het deelvenster Data met de rechtermuisknop op de bin en selecteer Bewerken....)

![In het dialoogvenster Bins bewerken wordt de bingrootte aangegeven](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram_binsize.png)

Laten we nog een stap verder gaan met deze weergave en Segment toevoegen aan Kleur om te zien of we een relatie kunnen detecteren tussen het klantsegment (consument, zakelijk of thuiskantoor) en het aantal items per bestelling.

1. Sleep Segment naar Kleur.
    
    ![Een gestapeld histogram dat de hoeveelheidsdistributie per segment weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram4_10.0.png)
    
    De kleuren laten geen duidelijke trend zien. Laten we het percentage van elke staaf weergeven dat bij elk segment hoort.
2. Houd de Ctrl-toets ingedrukt en sleep het veld CNT(Hoeveelheid) van de container Rijen naar Label.
    
    Door de Ctrl-toets ingedrukt te houden, kopieert u het veld naar de nieuwe locatie zonder het van de oorspronkelijke locatie te verwijderen.
3. Klik met de rechtermuisknop (Control-klik op een Mac) op het veld CNT(Hoeveelheid) op de kaart Markeringen en selecteer Snelle tabelberekening > Percentage van totaal.
    
    Nu toont elke gekleurde sectie van elke staaf het respectievelijke percentage van de totale hoeveelheid:
    
    ![Een gestapeld histogram dat de totale hoeveelheid per segment en bin weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram6_10.0.png)
    
    Maar we willen de percentages per staaf zien.
4. Klik opnieuw met de rechtermuisknop op het veld CNT(Hoeveelheid) op de kaart Markeringen en selecteer Tabelberekening bewerken.
5. Wijzig in het dialoogvenster Tabelberekening de waarde van het veld Berekenen met naar Cel.
    
    ![Een venster voor tabelberekening dat het proces voor het berekenen van het percentage van de totale hoeveelheid illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram7_10.0.png)

Nu hebben we de weergave die we willen:

![Een gestapeld histogram dat de totale hoeveelheid per segment weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/histogram8_10.0.png)

Er is nog steeds geen bewijs dat de percentages per klantsegment een trend vertonen naarmate het aantal items in een bestelling toeneemt.