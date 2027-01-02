---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53572393d728e6c9f5d75416b5b02162d47913f9f1b9263d64e8675fb9e818e2
title: Een veld toevoegen aan de primaire databron
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/multipleconnections_create_primary_group.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_create_primary_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 724b69b4dda4cd6842d883d9ed75eae6941cecf769f46896e07f09b4261df089
description: Use a primary group to bring only needed fields from a secondary data source.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een veld toevoegen aan de primaire databron

Datacombinatie is een methode voor het combineren van data. Bij datacombinatie worden de data in de primaire databron aangevuld met de data in de secundaire databron.

In gevallen waarin u mogelijk slechts _een deel_ van de data in de secundaire databron nodig hebt, kunt u een primaire groep maken om alleen de velden die u nodig hebt in de primaire databron te plaatsen. Hierdoor is geen secundaire databron meer nodig. Hierdoor wordt de werkmap kleiner en kunnen prestaties verbeteren.

Stel dat u twee databronnen hebt: Superstore en Population. De databron Superstore bevat veel data. Maar het belangrijkste is dat deze data bevat over staten en de regio waaraan elke staat is gekoppeld. De databron Population bevat data over de staat en de bevolkingsomvang, maar niet over regio's. In dit geval kunt u de databronnen Population en Superstore samenvoegen om een primaire groep te maken. Vervolgens kunt u het veld Regio uit de databron Superstore overnemen in de databron Bevolking. Hierdoor is de databron Superstore helemaal niet meer nodig.

### Om twee databronnen te combineren en een primaire groep te creëren

1. Download en open de volgende werkmap van Tableau Public.
    
    1. Ga naar [https://public.tableau.nl/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1](https://public.tableau.nl/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1).
    2. Klik op Werkmap downloaden in de rechterbovenhoek en open vervolgens de werkmap.
    
    In de werkmap bevindt de dimensie Status zich al in de container Rijen. Hierdoor wordt dit het eerste veld in de weergave en wordt de databron Populatie ingesteld als primaire databron voor het werkblad. De databron Superstore is ook opgenomen in de werkmap en fungeert als secundaire databron.
2. Selecteer in het deelvenster Data Superstore en sleep vervolgens de dimensie Region naar de container Rijen en plaats deze vóór State.
    
    In de weergave worden de regio's uit de databron Superstore (secundair) en de staten in de databron Population (primair) weergegeven die aan die regio's zijn gekoppeld. Er zijn twee staten, Alaska en Hawaï, in de databron Population (primair) die niet aan een specifieke regio zijn gekoppeld. Deze twee staten worden toegewezen aan een 'null'-regio.
    
    ![Een tabel met Alaska en Hawaï toegewezen aan de regio Null.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/create-primary-group-null.png)
3. Klik met de rechtermuisknop op het veld Region in de container Rijen uit de Superstore-databron (secundair) en selecteer Primaire groep maken...
4. Sleep in het dialoogvenster Groep bewerken Alaska en Hawaï (vanuit het gebied 'null') naar de regio **West**. Door deze taak worden de staten in de databron Population (primair) in de regio 'null' toegewezen aan een regio.
    
    ![Het dialoogvenster Groep bewerken om Alaska van de groep Zuid naar de groep West te verplaatsen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/create-primary-group-edit-group.png)
5. Klik op OK om het dialoogvenster Groep bewerken te sluiten.
6. Selecteer in het deelvenster Data de databron State (secundair). Nu ziet u een nieuw groepsveld in de databron Population (primair) met de naam State (group).
7. Sleep de dimensie **State (group)** over de dimensie Region in de container Rijen om deze te vervangen.
8. Sleep de meetwaarde 2016 Population naar de container Kolommen om de bevolking te bekijken op basis van de regio's uit de (secundaire) databron Superstore.
9. (Optioneel) U kunt de databron Superstore (secundair) sluiten en vervolgens doorgaan met uw analyse. U kunt de databron of werkmap ook publiceren zonder de secundaire databron. Dit komt doordat het veld dat u gebruikte uit de secundaire databron **Regio**, wordt vervangen door het primaire groepsveld dat u in de primaire gegevensbron hebt gemaakt.