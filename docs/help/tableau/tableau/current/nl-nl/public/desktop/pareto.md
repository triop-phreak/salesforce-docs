---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4c63ec97cac8f051bee501f326b5cd58360cb603a486687affd762f0b579b09
title: Een Pareto-diagram maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/pareto.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/pareto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ec4bcd721cecb7055dbe901273bdd14ee4930b94c67a5a29d00076ad1a93aa5
description: Create a Pareto chart combining bars and a cumulative line using a table calculation.
products:
  - Tableau Desktop
  - Tableau Public
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Pareto-diagram maken

Een Pareto-grafiek is een type grafiek dat zowel balken als een lijndiagram bevat, waarbij individuele waarden in aflopende volgorde worden weergegeven door balken, en het oplopende cumulatieve totaal door de lijn.Het principe is vernoemd naar Vilfredo Pareto, een Italiaanse ingenieur, socioloog, econoom, politicoloog en filosoof, die de formule bedacht die bekend is geworden als het Pareto-principe.Pareto zag dat 80% van het land doorgaans in handen was van 20% van de bevolking.Pareto breidde dit principe uit met de observatie dat 20% van de erwtenpeulen in zijn tuin 80% van de erwten bevatten.Vervolgens werd het principe door anderen verder uitgewerkt met de suggestie dat bij veel gebeurtenissen ongeveer 80% van de effecten voortkomt uit 20% van de oorzaken.In het bedrijfsleven is bijvoorbeeld vaak 80% van de winst afkomstig van 20% van de beschikbare producten.

In Tableau kunt u een tabelberekening toepassen op verkoopdata om een grafiek te maken die het percentage totale verkoop weergeeft dat afkomstig is van de topproducten. Zo kunt u de belangrijkste segmenten van uw klantenbestand identificeren die het belangrijkst zijn voor het succes van uw bedrijf.

De procedure maakt gebruik van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd.

## Voorbereiding op de analyse

Voordat u met uw analyse begint, moet u bepalen op welke vragen u een antwoord wilt hebben.Deze vragen bepalen de categorie (dimensie) en het getal (maat) waarop de analyse wordt gebaseerd.In het volgende voorbeeld is de vraag welke producten (vastgelegd door de dimensie Subcategorie) goed zijn voor de grootste totale verkoop.

Op hoog niveau moet u voor het proces het volgende doen:

1. Maak een staafdiagram dat Verkoop laat zien op Subcategorie, in aflopende volgorde.
2. Voeg een lijndiagram toe dat eveneens Verkoop laat zien op Subcategorie.
3. Voeg een tabelberekening aan het lijndiagram toe om de verkoop op subcategorie weer te geven als een Lopend totaal, en als een Percentage van totaal.

Het scenario maakt gebruik van de databron Voorbeeld - Superstore die bij Tableau Desktop wordt geleverd.

## Een staafdiagram maken dat Verkoop laat zien op Subcategorie, in aflopende volgorde

1. Maak verbinding met de databron Voorbeeld - Superstore.
2. Vanaf het deelvenster Data sleept u Subcategorie naar Kolommen en sleept u vervolgens Verkoop naar Rijen.
3. Klik in Subcategorie op Kolommen en kies Sorteren.
    
    In het dialoogvenster Sorteren doet u het volgende:
    
    1. Kies onder Sorteervolgorde de optie Aflopend.
    2. Kies onder Sorteren op de optie Veld.
    3. Laat alle andere waarden ongewijzigd, inclusief Verkoop als het geselecteerde veld en Som als de geselecteerde aggregatie.
    4. Klik op OK om het dialoogvenster Sorteren af te sluiten.

Producten worden nu gesorteerd van hoogste naar laagste verkoopcijfers.

## Een lijndiagram toevoegen dat eveneens Verkoop laat zien op Subcategorie

1. Sleep Verkoop vanuit het datadeelvenster helemaal naar rechts in de weergave totdat er een stippellijn verschijnt.
    
    ![Een meetwaardeveld naar een staafdiagram slepen om een Pareto-grafiek te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pareto3.png)
    
    Opmerking: in Tableau 2020.2 en hoger worden Dimensies en Meetwaarden niet meer als labels weergegeven in het deelvenster Data.Velden worden weergegeven per tabel of map.
2. Zet Verkoop neer om een weergave met twee assen te creëren.Het is wat lastig te zien dat er op dit punt twee exemplaren van de balken Verkoop, omdat ze identiek zijn geconfigureerd.
3. Selecteer SOM(Verkoop) (2) op de kaart Markeringen en verander het markeringstype in Lijn.
    
    Zo moet de weergave er op dit punt uitzien:
    
    ![Een Pareto-grafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pareto4.png)

## Een tabelberekening aan het lijndiagram toevoegen om de verkoop op subcategorie weer te geven als een lopend totaal en als een percentage van het totaal.

1. Klik op het tweede exemplaar van SOM(Verkoop) voor Rijen en kies Tabelberekening toevoegen.
2. Voeg een primaire tabelberekening toe aan SOM(Verkoop) om de omzet als een lopend totaal weer te geven.
    
    Kies Lopend totaal als Berekeningstype.
    
    Sluit het dialoogvenster Tabelberekening niet.
3. Voeg een secundaire tabelberekening toe om de data weer te geven als percentage van het totaal.
    
    Klik op Secundaire berekening toevoegen en kies Percentage van totaal als Secundair berekeningstype.
    
    Zo moet het dialoogvenster Tabelberekening er op dit punt uitzien:
    
    ![Een formulier voor het berekenen van tabelwaarden, met opties voor primaire en secundaire berekeningen, waaronder berekeningstype, methode en specifieke dimensies.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pareto1.png)
4. Klik op X in de rechterbovenhoek van het dialoogvenster Tabelberekeningen om het te sluiten.
5. Klik op Kleur op de kaart Markeringen om de kleur van de lijn te wijzigen.
    
    ![Een Pareto-grafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pareto5.png)

Het resultaat is nu een Pareto-diagram:

![Een Pareto-grafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/pareto6.png)