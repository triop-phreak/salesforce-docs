---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edf63536af846001ace70c2621f342a93a726f6d72ad64d517cf3c918d4d55be
title: Afbeeldingen uit Google Maps en OpenStreetMap toevoegen als achtergrondafbeeldingen in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/bkimages_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/bkimages_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6941249920ffb753f2afe933fd033f26b1a395319f785e6253a49a7b31930afc
description: Add Google Maps or OpenStreetMap images as static backgrounds and plot data using coordinates.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Afbeeldingen uit Google Maps en OpenStreetMap toevoegen als achtergrondafbeeldingen in Tableau

U kunt afbeeldingen uit Google Maps of OpenStreetMap toevoegen als statische achtergrondafbeeldingen in Tableau, en er vervolgens datapunten op plotten. Om datapunten op een achtergrondafbeelding van Google Maps of OpenStreetMap te plotten, hebt u de coördinaten van zowel de breedtegraad als van de lengtegraad van uw data nodig.

In dit onderwerp wordt beschreven hoe u breedte- en lengtegraadcoördinaten kunt verkrijgen voor Google Maps en OpenStreetMap, en hoe u deze kunt plotten op een achtergrondafbeelding in Tableau.

## Stap 1: Uw kaartcoördinaten zoeken

Volg de onderstaande stappen om kaartcoördinaten voor Google Maps of OpenStreetMaps te vinden.

### Optie 1: Datapunten in kaart brengen op Google Maps

1. Ga naar [http://www.gorissen.info/Pierre/maps/googleMapLocation.php](http://www.gorissen.info/Pierre/maps/googleMapLocation.php) en zoek het geografische gebied waarin u datapunten wilt plotten.
2. Zodra u het gewenste gebied hebt gevonden, beweegt u de muis over de meest oostelijke zijde van het gebied en noteert u de lengtegraadcoördinaat (weergegeven in de rechterbenedenhoek van de kaart). Doe hetzelfde voor de meest westelijke zijde van het gebied.
3. Beweeg met de muis over het meest noordelijke deel van het gebied en noteer de breedtegraadcoördinaat. Doe hetzelfde voor het meest zuidelijke deel van het gebied.
    
    U zou nu twee breedtegraadcoördinaten moeten hebben (één boven en één onder) en twee lengtecoördinaten (één oost en één west).
    
    ![Vier vakken geven kaartcoördinaten weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bkimages_maps1.png)
    
    U gebruikt deze coördinaten om de schaal van uw achtergrondafbeelding te definiëren in Tableau en om ervoor te zorgen dat u datapunten op de afbeelding kunt plotten met behulp van breedte- en lengtegraadcoördinaten.
4. Maak een screenshot van uw kaart en sla deze op uw computer op.
5. Volg de stappen in "[Stap 2: Uw kaartafbeelding toevoegen als achtergrondafbeelding](#Step2)" om de afbeelding toe te voegen als achtergrondafbeelding in Tableau.

### Optie 2: Datapunten in kaart brengen op een kaart in OpenStreetMap

1. Ga naar [http://www.openstreetmap.org](http://www.openstreetmap.org/#map=11/47.6076/-122.5484) en zoom in op het geografische gebied waarin u de datapunten wilt plotten.
2. Klik in de bovenste menubalk op **Exporteren**.
    
    Het deelvenster Exporteren geeft de breedte- en lengtegraadcoördinaten van het gebied in de weergave weer. U kunt deze coördinaten bewerken om een ander gebied te selecteren.
3. Noteer de coördinaten die in het vak worden weergegeven.
4. Klik aan de rechterkant van de pagina op het pictogram Delen en klik vervolgens op de knop **Downloaden**.
5. Volg de stappen die worden vermeld in "[Stap 2: Uw kaartafbeelding toevoegen als achtergrondafbeelding](#Step2)" om de afbeelding toe te voegen als achtergrondafbeelding in Tableau.

## Stap 2: Uw kaartafbeelding toevoegen als achtergrondafbeelding

1. Open Tableau Desktop en maak verbinding met de data die u op de kaartafbeelding wilt plotten.
2. Selecteer Kaarten\> Achtergrondafbeeldingen en selecteer de databron die u wilt gebruiken om data op uw achtergrondafbeelding te plotten.
3. Klik in het dialoogvenster Achtergrondafbeeldingen op Afbeelding toevoegen.
4. Klik in het dialoogvenster Achtergrondafbeelding toevoegen op Bladeren en navigeer vervolgens naar de locatie van de kaartafbeelding die u eerder hebt gemaakt in Stap 1: Uw kaartcoördinaten zoeken.
5. In het dialoogvenster Achtergrondafbeelding toevoegen doet u het volgende:
    
    - In de vervolgkeuzelijst voor het **X-veld**, selecteer Lengtegraad (gegenereerd).
    - In het vak **Links**, typ de meest oostelijke lengtegraad in uw kaartafbeelding.
    - In het vak **Rechts**, typ de meest westelijke lengtegraad in uw kaartafbeelding.
    - In de vervolgkeuzelijst voor het Y-veld, selecteer Breedtegraad (gegenereerd).
    - In het vak Onder, typ de meest zuidelijke breedtegraad in uw kaartafbeelding.
    - In het vak Boven, typ u de meest noordelijke breedtegraad in uw kaartafbeelding.
6. Als u klaar bent, klikt u op OK in zowel het dialoogvenster Achtergrondafbeelding toevoegen als Achtergrondafbeeldingen.
7. Selecteer Kaarten\>Achtergrondkaarten\>Geen.
    
    De achtergrondafbeelding wordt alleen weergegeven als er geen achtergrondkaart is.
8. Sleep vanuit het deelvenster Meetwaarden de optie **Breedtegraad (gegenereerd)** naar de container Rijen en **Lengtegraad (gegenereerd)** naar de container Kolommen.
    
    Uw achtergrondafbeelding zou in de weergave moeten verschijnen. Als dit niet het geval is, of als de afbeelding op de verkeerde schaal verschijnt, voer dan de volgende stappen uit om uw assen te repareren.
9. Dubbelklik in de weergave op de Y-as.
10. Selecteer in het dialoogvenster As bewerken onder Bereik de optie **Vast**.
11. In het tekstvak **Vast begin** voert u de onderste lengtegraad in uw kaartafbeelding in.
12. In het tekstvak **Vast einde** voert u de hoogste lengtegraad in uw kaartafbeelding in.
13. Klik op **OK**.
14. Herhaal stappen 9 - 13 voor de andere as.

Zie stappen 1, 2 en 4 in [Coördinaten van achtergrondafbeelding zoeken](https://help.tableau.com/current/public/desktop/nl-nl/bkimages_coordinates.htm) voor meer informatie over het plotten van uw data op de achtergrondafbeelding.

## Zie ook:

[Achtergrondafbeeldingen gebruiken in uw weergaven](https://help.tableau.com/current/public/desktop/nl-nl/bkimages.htm)

[Coördinaten van achtergrondafbeelding zoeken](https://help.tableau.com/current/public/desktop/nl-nl/bkimages_coordinates.htm)

[Mapbox-kaarten gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_mapbox.htm)

[WMS-servers (Web Map Service) gebruiken](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources_wms.htm)

[Achtergrondkaarten selecteren](https://help.tableau.com/current/public/desktop/nl-nl/maps_mapsources.htm)