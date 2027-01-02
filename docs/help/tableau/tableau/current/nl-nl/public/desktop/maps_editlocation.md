---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 182d2766e52b8e50463ccf3da1652890a19c299206a08867c6be1d0356a6127a
title: Onbekende of dubbelzinnige locaties bewerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_editlocation.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_editlocation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29077c4bbe58be89b1c72063a56b8a716ec86deab215d14ba4aff94da19ff925
description: Edit unknown or ambiguous locations that Tableau does not recognize on a map.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Onbekende of dubbelzinnige locaties bewerken

Soms herkent Tableau een of meer locatienamen in uw data niet. Wanneer dit gebeurt, worden deze waarden gemarkeerd als **onbekend** in de rechterbenedenhoek van de kaartweergave. Dit kan gebeuren als er een locatie of afkorting is die Tableau niet herkent, of als de locatie dubbelzinnig is en op meerdere plaatsen kan voorkomen.

Wanneer dit gebeurt, kunt u aanvullende informatie aan de weergave toevoegen om locaties te definiëren of de namen van onbekende locaties bewerken, zodat deze overeenkomen met bekende locaties.

## Meer velden toevoegen aan de weergave

Als uw dataset dubbelzinnige locaties bevat (bijvoorbeeld "Aberdeen", dat in meerdere staten of landen kan voorkomen), kunt u een extra geografisch veld, zoals Staat of Land, aan de weergave toevoegen om de juiste locatie voor die data te definiëren. Als er een hiërarchie in het deelvenster Data bestaat, gebruikt Tableau automatisch de juiste niveaus van de hiërarchie om dubbelzinnigheden in de locatie op te lossen.

## Locaties bewerken in het menu Speciale waarden

Soms worden locaties als onbekend weergegeven vanwege een spelfout of een ander probleem. Wanneer dit gebeurt, kunt u de onbekende of dubbelzinnige locaties in uw data corrigeren met behulp van het menu Speciale waarden. Om dit te doen: 

1. Klik in de rechterbenedenhoek van de weergave op de indicator voor speciale waarden die het aantal onbekende locaties op uw kaart vermeldt. Hiermee opent u het menu Speciale waarden.
2. Selecteer in het dialoogvenster Speciale waarden de optie Locaties bewerken.
    
    ![Een kaart van de Verenigde Staten met blauwe cirkels die datapunten aangeven. Er wordt een bericht weergegeven over drie onbekende locaties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/editlocation1.png)

**Opmerking:** Als de indicator voor speciale waarden niet zichtbaar is, kunt u ook Kaart \> Locaties bewerken selecteren

Met het dialoogvenster Locaties bewerken kunt u niet-herkende en dubbelzinnige waarden voor locaties in Tableau verduidelijken.

### Dubbelzinnige locaties bewerken

Zowel niet-herkende als dubbelzinnige locaties kunnen worden vermeld in het dialoogvenster Locaties bewerken.

U kunt enkele dubbelzinnige locaties corrigeren door Land/regio en/of Staat/provincie voor elke stad vanuit een specifiek veld in uw data op te geven. Dit kunt u doen door een waarde hard te coderen als uw data alleen betrekking hebben op één staat of land, of door Tableau te vertellen naar welke velden moet worden verwezen voor die informatie. Deze optie bevindt zich in de sectie Geografische rollen van het dialoogvenster Locaties bewerken. Als u bijvoorbeeld meerdere steden hebt die dubbelzinnig zijn, kunt u een staat/provincie opgeven om dit te corrigeren.

![Venster Locaties bewerken met de vervolgkeuzelijst Staat/Provincie uitgevouwen, met een wijziging van het veld Geen naar het veld Van (staat of provincie).](/tableau/current/nl-nl/public/desktop/nl-nl/Img/editlocation4.png)

Als er dubbelzinnige of onbekende locaties staan op de tabbladen Land/regio of Staat/provincie in het menu Locaties bewerken, kunt u deze eerst corrigeren, waardoor sommige dubbelzinnige locaties in kleinere geografische rollen, zoals steden, ook worden opgelost.

### Onbekende locaties bewerken

Klik in het dialoogvenster Locaties bewerken op een van de cellen Niet-herkend om een bekende locatie te matchen met uw onbekende data. Wanneer u op een niet-herkende cel klikt, verschijnt er een zoekvak. Zodra u begint met typen in het zoekvak, genereert Tableau een lijst met mogelijke locaties. Selecteer een locatie in de lijst.

![Venster Locaties bewerken met opties voor het instellen van geografische rollen en een vervolgkeuzelijst met stadsopties, uitgebreid in de sectie Waarden afstemmen op locaties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/editlocation2_482x412.png)

U kunt er ook voor kiezen om de breedtegraad en lengtegraad in te voeren om handmatig een waarde aan een puntlocatie op de kaart toe te wijzen. Om dit te doen, begin met typen in de niet-herkende cel en selecteer Lengtegraad en breedtegraad invoeren in de vervolgkeuzelijst.

![Open het dialoogvenster Breedtegraad en Lengtegraad voor niet-herkende geografische data.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_editlocation.png)

**Opmerking:** Wanneer u een breedtegraad en lengtegraad intypt, voert u de waarden in decimale opmaak in. Bijvoorbeeld, Addis Abeba heeft breedtegraad: 9,033140, lengtegraad: 38,750080.

### Locaties in de lijst beperken

Standaard worden alle mogelijke locaties in het vervolgkeuzemenu vermeld. Om de lijst te beperken tot locaties die nog niet aan uw data zijn gekoppeld, selecteert u de optie Alleen niet-overeenkomende locaties tonen in de vervolgkeuzelijst in de linkerbenedenhoek van het dialoogvenster Locaties bewerken.

## Zie ook:

[Geografische rollen toewijzen](https://help.tableau.com/current/public/desktop/nl-nl/maps_geographicroles.htm)

[Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven](https://help.tableau.com/current/public/desktop/nl-nl/maps_data.htm)