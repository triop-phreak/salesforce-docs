---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a78afcd74d379e980346cef0ea4ce230d85e513fcc879c04b3fe2dbfade0370c
title: Datalabels beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dm_labels_manage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dm_labels_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dcbd40533724ab89c5fb5d892e3f938ddc1fd0b9ab37666131d0ef7a6776ec4
description: Use the label manager to create and edit data label names and categories.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datalabels beheren

Als u een Databeheer\-licentie hebt en beheerder bent, kunt u vanaf Tableau Cloud oktober 2023 en Tableau Server 2023.3 de Labelmanager gebruiken om labelnamen en -categorieën aan te maken of te bewerken. Deze aanpassingen hebben invloed op de manier waarop labels in Tableau verschijnen wanneer gebruikers met labels omgaan.

Opmerking: u kunt de methoden labelValues en labelCategories van de REST API ook gebruiken om labels en labelcategorieën te maken en te bewerken. (Sinds Tableau Cloud juni 2023 kunnen Tableau Cloud-beheerders labelnamen en -beschrijvingen maken en wijzigen met de labelValues-methoden.) Zie de Metadatamethoden in de [REST API-referentie](https://help.tableau.com/v0.0/api/rest_api/en-us/REST/rest_api_ref_metadata.htm) voor meer informatie.

## Labelmanager

Om de Labelmanager te gebruiken, meldt u zich aan als beheerder en selecteert u Datalabels in het linker navigatiedeelvenster.

![Het menu-item Datalabels gebruiken om naar de pagina Datalabels te gaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_data_labels_menu_item.png)

Als alternatief, als u bent aangemeld als beheerder en u het dialoogvenster Datalabels opent om een asset te labelen, wordt er een link Labels beheren in de linkerbenedenhoek weergegeven. De link Labels beheren leidt naar de pagina Datalabels. (In Tableau Server 2023.3 en eerder wordt de link Labels beheren in plaats daarvan weergegeven in de vervolgkeuzelijsten voor labelselectie van de dialoogvenster voor individuele certificering, datakwaliteitswaarschuwingen, gevoeligheidslabels en aangepaste labels.)

![Gebruik de link Labels beheren om naar de pagina Datalabels te gaan](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_alt_entry_point_248.png)

De pagina Labelmanager toont een rij voor elk label, gesorteerd op labelcategorie. Elke rij bevat de labelcategorie, de naam (hier bekend als de waarde), een menu Acties (...) om acties uit te voeren op dat label, de zichtbaarheid en de beschrijving.

![De pagina Datalabels en de lijst met labels](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_label_list_246.png)

Gebruik de Labelmanager voor het volgende:

- **Geïntegreerde labels bewerken**
    - Voorbeeld: u wijzigt de naam van de geïntegreerde kwaliteitswaarschuwing 'In onderhoud' in 'Onderhoudsmodus'.
    - Voorbeeld: u wijzigt de zichtbaarheid van labels voor extractvernieuwingscontrole van standaardzichtbaarheid naar hoge zichtbaarheid, zodat ze in weergaven worden weergegeven.
- **Nieuwe labels maken voor de bestaande, geïntegreerde categorieën**
    - Voorbeeld: u voegt een nieuw gevoeligheidslabel toe met de naam 'Vertrouwelijk'.
- **Een geïntegreerd label terugzetten naar de standaardnaam, beschrijving en zichtbaarheid**
    - Voorbeeld: u hebt eerder de naam van de kwaliteitswaarschuwing 'Verouderde data' gewijzigd in 'Verouderd' en u wilt deze terugzetten naar de standaardnaam.
- **Aangepaste categorieën maken**
    - Voorbeeld: u maakt een nieuwe labelcategorie met de naam 'Afdeling' met de bedoeling labels toe te voegen voor verschillende bedrijfsonderdelen.
- **Nieuwe labels in aangepaste categorieën maken**
    - Voorbeeld: u maakt nieuwe labels 'Verkoop', 'Service' en 'Operations' voor de nieuw gemaakte categorie 'Afdeling'.

## Eigenschappen van datalabels

Een label heeft een naam, een categorie en een beschrijving. Labels met de categorie Kwaliteitswaarschuwing of Gevoeligheid hebben ook een zichtbaarheidsniveau.

### Naam

De labelnaam is de algemene naam voor het label zoals deze op verschillende plaatsen voorkomt. Hier is bijvoorbeeld de labelnaam 'Verouderd' geselecteerd in het tabblad Kwaliteitswaarschuwing van het dialoogvenster Datalabels.

![Labelnaam in het dialoogvenster Datakwaliteitswaarschuwing](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_value_name.png)

Hier wordt de labelnaam 'Waarschuwing' bovenaan de tabelpagina 'Slagmensen' weergegeven, en opnieuw in de details van het label.

![Labelnaam bovenaan de tabelpagina](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_value_name_on_sticker.png)

### Categorie

De labelcategorie heeft onder andere invloed op waar en hoe het label wordt weergegeven, of het wordt weergegeven op assets die zich downstream bevinden van de asset waaraan het is gekoppeld en welke onderdelen aanpasbaar zijn. Kwaliteitswaarschuwingen en gevoeligheidslabels worden bijvoorbeeld getoond op downstream assets, maar andere labels met andere categorieën niet. Nog een voorbeeld: u kunt de beschrijving van een certificeringslabel wijzigen, maar niet de naam.

De geïntegreerde categorieën zijn Certificering, Kwaliteitswaarschuwing en Gevoeligheid.

Voor aangepaste categorieën zien gebruikers de categorienaam onder andere op de verticale categorietabbladen van het dialoogvenster Datalabels. Hier wordt bijvoorbeeld de categorienaam 'Afdeling' weergegeven op de verticale categorietabbladen, bovenaan de lijst met labelnamen en op andere plaatsen.

![Categorieselectie in het dialoogvenster Meer datalabels](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_category_in_data_labels_dialog_248.png)

### Beschrijving

De labelbeschrijving wordt weergegeven op verschillende plaatsen, ook in het dialoogvenster Datalabels en helpt de gebruiker te begrijpen waarvoor het label wordt gebruikt. In de labelbeschrijving voor deze kwaliteitswaarschuwing staat bijvoorbeeld: 'Deze asset wordt niet langer onderhouden en mag niet worden gebruikt.'

![Labelbeschrijving in het dialoogvenster Datakwaliteitswaarschuwing](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_value_description.png)

### Zichtbaarheid

De zichtbaarheid van een label bepaalt het uiterlijk ervan. Goed zichtbare labels worden op meer plaatsen getoond en kunnen urgenter overkomen voor de gebruiker. U kunt het zichtbaarheidsniveau alleen instellen voor kwaliteitswaarschuwingen of gevoeligheidslabels. Als een label bovendien de categorie Kwaliteitswaarschuwing heeft, kunnen gebruikers met machtigingen de standaard zichtbaarheid overschrijven voor elke asset waaraan ze een label voor een kwaliteitswaarschuwing koppelen. Zie de onderwerpen [Een datakwaliteitswaarschuwing instellen](https://help.tableau.com/current/server-linux/nl-nl/dm_dqw.htm#high_visibility) en [Gevoeligheidslabels](https://help.tableau.com/current/server-linux/nl-nl/dm_labels_sensitivity.htm#visibility) voor meer informatie.

## Een datalabel maken

Een label maken:

1. Selecteer op de pagina Datalabels Nieuw label.
2. Selecteer een categorie uit de vervolgkeuzelijst voor categorie Label.
3. Voer de labelnaam in het veld Labelwaarde in.
4. Voer de labelbeschrijving in het veld Labelbeschrijving in. U kunt de tekst vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Als u tips voor tekstopmaak wilt zien, beweeg uw cursor dan over het pictogram Informatie (i) boven de knop Opslaan.
5. Als het label de categorie Kwaliteitswaarschuwing of Gevoeligheid heeft, stelt u het zichtbaarheidsniveau in. Zie [Zichtbaarheid](#Visibility) voor meer informatie.
6. Selecteer Opslaan.

![Dialoogvenster Nieuw label](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_new_label_248.png)

### Beperkingen voor het maken van labels

- U kunt geen label maken in de categorie Certificering. De categorie Certificering staat alleen het enkele, geïntegreerde label toe.
- U kunt geen nieuwe waarschuwingen voor monitoren maken. De waarschuwing voor mislukte extractvernieuwingen en de waarschuwing voor mislukte flowuitvoeringen kunnen echter op beperkte manieren worden bewerkt. Dit wordt beschreven in de sectie 'Een label bewerken'.
- De maximale lengte voor een labelnaam is 128 tekens in Tableau Cloud en Tableau Server 2024.2 en later. De maximale lengte voor een labelnaam is 24 tekens in Tableau Server 2023.3 en eerder.
- De maximale lengte voor een labelbeschrijving is 500 tekens.

## Een datalabel bewerken

Een bestaand label bewerken:

1. Selecteer op de pagina Datalabels het menu Acties (...) in de rij van het label. Of selecteer de rij met behulp van het selectievakje aan de linkerkant en klik dan op de vervolgkeuzelijst Acties bovenin de labellijst.
2. Selecteer Bewerken.
3. (Optioneel) Wijzig de labelnaam met het veld Labelwaarde.
4. (Optioneel) Wijzig de labelbeschrijving met het veld Labelbeschrijving.
5. (Optioneel) Als het label de categorie Kwaliteitswaarschuwing of Gevoeligheid heeft, stelt u het zichtbaarheidsniveau in. Zie [Zichtbaarheid](#Visibility) voor meer informatie.
6. Selecteer Opslaan.

### Beperkingen voor het bewerken van labels

- De categorie van een bestaand label kan niet worden gewijzigd.
- De maximale lengte voor een labelnaam is 128 tekens in Tableau Cloud en Tableau Server 2024.2 en later. De maximale lengte voor een labelnaam is 24 tekens in Tableau Server 2023.3 en eerder.
- De maximale lengte voor een labelbeschrijving is 500 tekens.

De verschillende labelcategorieën bieden verschillende gradaties van labelbewerking. De volgende tabel bevat de bewerkbare eigenschappen van labels met de opgegeven categorieën:

<table class="table--plain"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td><p><strong>Labelcategorie</strong></p></td><td><p><strong>Kan labelcategorie bewerken</strong></p></td><td><p><strong>Kan labelnamen bewerken</strong></p></td><td><p><strong>Kan labelbeschrijvingen bewerken</strong></p></td><td><p><strong>Kan zichtbaarheid van labels bewerken</strong></p></td></tr><tr><td><p>Certificering</p></td><td><p>Nee</p></td><td><p>Nee</p></td><td><p>ja</p></td><td><p>N.v.t.</p></td></tr><tr><td><p>Kwaliteitswaarschuwing</p></td><td><p>Nee</p></td><td><p>Ja<sup>1</sup></p></td><td><p>ja</p></td><td><p>Ja<sup>2</sup></p></td></tr><tr><td><p>Gevoeligheid</p></td><td><p>Nee</p></td><td><p>ja</p></td><td><p>ja</p></td><td><p>ja</p></td></tr><tr><td><p>Aangepast</p></td><td><p>Nee</p></td><td><p>ja</p></td><td><p>ja</p></td><td><p>N.v.t.</p></td></tr></tbody></table>

1 _U kunt de labelnaam (labelwaarde) van de waarschuwingen voor extractvernieuwingscontrole of de flowuitvoeringscontrole niet bewerken._  
2 _Het zichtbaarheidsniveau dat u instelt voor kwaliteitswaarschuwingen is de standaardzichtbaarheid. Gebruikers met een machtiging kunnen de standaardzichtbaarheid overschrijven wanneer ze een kwaliteitswaarschuwing aan een asset koppelen. Zie_ [Zichtbaarheid](#Visibility) voor meer informatie_._

## Een datalabel verwijderen

Een bestaand label verwijderen:

1. Selecteer op de pagina Datalabels het menu Acties (...) in de rij van het label. Of selecteer de rij met behulp van het selectievakje aan de linkerkant en klik dan op de vervolgkeuzelijst Acties bovenin de labellijst.
2. Selecteer Verwijderen.

### Beperkingen voor het verwijderen van labels

- U kunt een geïntegreerd label niet verwijderen. Geïntegreerde labels zijn de standaardlabels in Tableau Server.

## Een geïntegreerd datalabel terugzetten naar de standaardwaarden

Als een beheerder eerder een geïntegreerd label heeft bewerkt, bevat het menu Acties voor dat label Terugzetten naar standaardlabel. Als u een label terugzet naar de standaardwaarden, worden de naam (waarde), beschrijving en zichtbaarheid van het label teruggezet naar de geïntegreerde standaardwaarden.

![Een geïntegreerd label terugzetten naar de standaardwaarden](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_revert_built-in_label_246.png)

## Een datalabelcategorie maken

Een labelcategorie maken:

1. Selecteer op de pagina Datalabels Nieuw label.
2. Selecteer in het dialoogvenster Nieuw label Nieuwe categorie.
3. Voer de categorienaam in het veld Categorienaam in.
4. Voer de beschrijving van de categorie in het veld Beschrijving van categorie in. U kunt de tekst vetgedrukt, onderstreept en cursief opmaken, en een link of afbeelding toevoegen. Als u tips voor tekstopmaak wilt zien, beweeg uw cursor dan over het pictogram Informatie (i) boven de knop Opslaan.
5. Selecteer Opslaan.

![Dialoogvenster Nieuwe categorie toevoegen](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_label_manager_new_category_248.png)

### Beperkingen voor het maken van labelcategorieën

- De maximale lengte voor een categorienaam is 128 tekens in Tableau Cloud en Tableau Server 2024.2 en later. De maximale lengte voor een categorienaam is 24 tekens in Tableau Server 2023.3 en eerder.
- De maximale lengte voor een beschrijving van categorie is 500 tekens.

## Een datalabelcategorie bewerken

Een labelcategorie bewerken:

1. Selecteer op de pagina Datalabels de labelcategorie en selecteer vervolgens het potloodpictogram. Of selecteer in de dialoogvensters Nieuw label of Label bewerken de categorie in de vervolgkeuzelijst Labelcategorie. Selecteer vervolgens het potloodpictogram naast Beschrijving van categorie.
2. (Optioneel) Wijzig de categorienaam met het veld Categorienaam.
3. (Optioneel) Wijzig de beschrijving van de categorie via het veld Beschrijving van categorie.
4. Selecteer Opslaan.

### Beperkingen voor het bewerken van labelcategorieën

- U kunt een geïntegreerde categorie niet bewerken.
- De maximale lengte voor een categorienaam is 128 tekens in Tableau Cloud en Tableau Server 2024.2 en later. De maximale lengte voor een categorienaam is 24 tekens in Tableau Server 2023.3 en eerder.
- De maximale lengte voor een beschrijving van categorie is 500 tekens.

## Een datalabelcategorie verwijderen

Momenteel is er geen methode om een labelcategorie via de reguliere interface van Tableau Server te verwijderen. Zie [Methode van labelcategorie verwijderen](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm#delete_label_category) in de REST API-referentie om een categorie te verwijderen met de REST API.

## Scenario's voor aanpassing

### Scenario: een geïntegreerd datalabel aanpassen

Stel dat u besluit dat de datakwaliteitswaarschuwing met de naam 'Waarschuwing' specifieker zou kunnen zijn. Als beheerder wijzigt u de labelnaam van de standaardnaam ('Waarschuwing') in iets dat volgens u nuttiger is voor uw organisatie: 'Niet goedgekeurd'. De labelnaam 'Niet goedgekeurd' wordt nu weergegeven in dialoogvensters bij labels wanneer gebruikers labels selecteren.

Als alternatief kunt u de labelbeschrijving wijzigen, zodat de gebruiker meer te weten komt over de waarschuwing in het dialoogvenster bij het label. Bijvoorbeeld: 'Deze asset voldoet niet aan de kwaliteitsnormen van de marketingafdeling.'

### Scenario: een aangepast datalabel maken

Stel dat u wilt dat gebruikers meer gedetailleerde controle hebben over het indelen van de gevoeligheid van assets. U maakt twee gevoeligheidslabels met de namen 'Openbaar' en 'Persoonsgegevens'. De aangepaste labelnamen 'Openbaar' en 'Persoonsgegevens' worden nu getoond in de vervolgkeuzelijsten en het dialoogvenster bij beschrijvingen van labels, naast het geïntegreerde gevoeligheidslabel.

### Scenario: een nieuwe datalabelcategorie en bijbehorende datalabels maken

Stel dat u een manier nodig hebt om de bedrijfsonderdelen te identificeren die verantwoordelijk zijn voor assets. U maakt een labelcategorie met de naam 'Afdeling'. Vervolgens maakt u drie labels, 'Verkoop', 'Service' en 'Operations' met 'Afdeling' als bijbehorende categorie. De categorie 'Afdeling' en de drie bijbehorende labels worden nu weergegeven in het dialoogvenster Meer datalabels en gebruikers kunnen hiermee aan assets koppelen.