---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5dfeea343abeea255a9c91d988dbf7a1d7fc6c4a55defc495a1d2dae474c3545
title: Stappen, acties en velden kopiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f94680a3e9ac225da8bfcfdd9115df0207867ae255cbda85fb4d877780c066bd
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stappen, acties en velden kopiëren

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

Bij het opschonen van uw data voert u dezelfde bewerkingen of acties voor opschonen vaak steeds opnieuw uit in uw flow. U kunt het opschonen en vormgeven van uw data efficiënter maken door bewerkingen of acties in uw flow te kopiëren en plakken. U kunt zelfs geselecteerde stappen of groepen kopiëren en opslaan, zodat u bewerkingen of acties voor opschonen één keer kunt uitvoeren en deze vervolgens kunt hergebruiken waar u deze nodig hebt. U kunt zelfs velden dupliceren om te experimenteren met verschillende bewerkingen voor opschonen.

Zie [Stappen groeperen](https://help.tableau.com/current/prep/nl-nl/prep_build_flow.htm#group_steps) voor meer informatie over het maken van groepen in uw flow.

## Stappen kopiëren en plakken

Kopieer een of meer stappen om ze in een ander gebied van dezelfde flow te gebruiken. Deze optie is niet beschikbaar voor invoerstappen met een vereniging in de invoerstap.

1. Selecteer in het deelvenster Flow een of meer stappen of groepen in de flow.
2. Klik met de rechtermuisknop of Ctrl-klik (MacOS) op de geselecteerde stap en selecteer vervolgens Kopiëren.
    
    ![Contextmenu voor een stap in een Tableau Prep-flowvenster waarbij de optie Kopiëren is gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_copy1.png)
3. Om de gekopieerde stappen te plakken, doet u het volgende:
    
    - Beweeg de cursor over een stap- of flowlijn totdat het pictogram plus ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) wordt getoond. Klik vervolgens op het pictogram en selecteer Plakken uit het menu.
    - Klik met de rechtermuisknop of Ctrl-klik (MacOS) in een willekeurige witruimte in het canvas en klik Plakken.
    
    ![De optie Plakken bij het maken van een flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_paste1.png)
4. Als u de stappen in de witruimte van de flow hebt geplakt, sleept u de stappen naar de gewenste plek in de flow. Als u stappen toevoegt aan het einde van een flowstap, worden de stappen automatisch aan het einde van de stap toegevoegd. Als u stappen tussen bestaande flowstappen invoegt, verplaatst u de stappen naar de gewenste positie in de flow en herstelt u eventuele fouten.
    
    Indien nodig kunt u flowlijnen verwijderen of stappen verplaatsen. Om bijvoorbeeld een stap te verbinden met de gekopieerde stappen, verwijdert u de eventuele bestaande flowlijn, sleept u de bestaande stap naar de nieuwe stap en zet u deze neer op Toevoegen.
    
    ![Flowlijnen worden verwijderd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_paste_fix.png)
    
    Zie [De lay-out van uw flow opnieuw ordenen](https://help.tableau.com/current/prep/nl-nl/prep_build_flow.htm#move_steps)voor meer informatie over het organiseren van uw flow.

## Kopieer- en plakbewerkingen voor opschonen

U kunt bewerkingen voor opschonen kopiëren en plakken in dezelfde flow om uw acties opnieuw te gebruiken met een van de volgende opties:

- Kopieer een bewerking uit het deelvenster Wijzigingen in één stap en plak de in het deelvenster Wijzigingen voor dezelfde of een andere stap om dezelfde bewerking in die stap toe te passen.
- Sleep een bewerking van het deelvenster Wijzigingen en zet deze neer in andere velden in het deelvenster Profiel voor die stap om die bewerking op meerdere velden toe te passen. Deze optie is niet beschikbaar voor bewerkingen die van invloed zijn op meerdere velden, zoals berekende velden.

Om een wijziging in een stap te kopiëren en te plakken naar dezelfde stap of een andere stap, doet u het volgende:

1. Selecteer in het deelvenster Wijzigen de velden die u wilt analyseren.
2. Klik met de rechtermuisknop of Ctrl-klik (MacOS) op het item dat u wilt wijzigen en selecteer vervolgens Kopiëren uit het menu.
    
    ![Contextmenu in het deelvenster Wijzigingen, met de optie Kopiëren gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_copy_changes1.png)
3. Klik met de rechtermuisknop of Ctrl-klik (MacOS) in het deelvenster Wijzigingen waar u de wijziging wilt plakken en selecteer Plakken. Selecteer de wijziging en klik op Bewerking om indien nodig aanpassingen door te voeren.
    
    ![Het deelvenster Wijzigingen met de optie Plakken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_paste_change1.png)

Om een wijziging naar andere velden in de stap te slepen en neer te zetten, doet u het volgende:

1. Selecteer in het deelvenster Wijzigen de velden die u wilt analyseren.
2. Sleep de wijziging naar het veld waarop u deze wilt toepassen en laat deze los. Herhaal deze handeling indien nodig.
    
    ![Een scherm waarop te zien is dat u een staafdiagram kunt verslepen en neerzetten.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_paste_change_drag.png)

## Velden kopiëren

Vanaf in Tableau Prep Builder versie 2019.2.3 en later en op het web kunt u uw velden kopiëren als u wilt experimenteren met uw bewerkingen voor opschonen op een veld, maar de oorspronkelijke data niet wilt wijzigen.

1. Selecteer in het deelvenster Profiel, het dataraster, het deelvenster Resultaten of de lijstweergave het veld dat u wilt kopiëren.
2. Selecteer in het menu Meer opties Dubbel veld.
    
    ![De menuoptie Dubbel veld in het menu Meer opties op een profielkaart in de flow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_duplicate_field.png)

Er wordt een nieuw veld gemaakt met dezelfde naam en een waarde voor wijziging. Bijvoorbeeld: ’Verzenddatum -1’.

![De resultaten van de optie Dubbel veld tonen het nieuwe veld 'Verzenddatum -1' dat is aangemaakt.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_duplicate_field2.png)

## Herbruikbare flowstappen maken

_Ondersteund in Tableau Prep Builder versie 2019.3.2 en later._

**Opmerking**: herbruikbare flowstappen kunnen niet op het web worden gemaakt, maar u kunt ze wel gebruiken in uw webflows. Herbruikbare stappen met op bestanden gebaseerde invoerstappen worden nog niet op internet ondersteund.

Als u vaak dezelfde acties steeds opnieuw uitvoert met uw data en u wilt dezelfde stappen toepassen in andere flows, kunt u in Tableau Prep Builder versie 2019.3.2 en hoger een of meer flowstappen of -groepen en de bijbehorende acties of de volledige flow selecteren en deze lokaal opslaan in een bestand op uw computer. U kunt ook publiceren op Tableau Server of Tableau Cloud om te delen met anderen.

Wanneer de flowstappen op uw server worden gepubliceerd, wordt de tag Opgeslagen stappen automatisch toegevoegd. Zo kunt u ze eenvoudig zoeken en vinden wanneer u ze aan uw flows toevoegt.

Vanaf versie 2022.1.1 kunt u herbruikbare stappen maken die parameters bevatten. Wanneer de stappen worden opgeslagen, wordt de parameter omgezet naar een statische waarde met de parameter Huidige waarde. Zie [Parameters in flows maken en gebruiken](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm) voor meer informatie over het gebruik van parameters in flows.

### Herbruikbare stappen maken

1. Selecteer een of meer stappen.
2. Klik met de rechtermuisknop of Ctrl-klik (MacOS) op een geselecteerde stap en selecteer Stappen opslaan als flow.
    
    ![Een flowdiagram met de optie om stappen op te slaan als een flow of te publiceren op een server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_saved_steps_menu.png)
3. Selecteer Opslaan in bestand om de flow lokaal op te slaan of Publiceren op server om de flow te publiceren naar Tableau Server of Tableau Cloud.
4. Als u de flow publiceert naar Tableau Server of Tableau Cloud, meld u zich indien nodig aan bij uw server en vult u vervolgens de velden in het dialoogvenster Publicatieflow in en klikt u vervolgens op Publiceren.
    
    ![Het dialoogvenster 'Flow naar Tableau Server publiceren'.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_saved_steps_publish.png)

### Herbruikbare stappen in een flow invoegen

1. Open een flow.
2. Voer in het deelvenster Flow een van de volgende acties uit:
    
    - Beweeg de cursor over een stap- of flowlijn totdat het pictogram plus ![Een knop met een plusteken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addicon.png) wordt getoond. Klik vervolgens op het pictogram en selecteer Voeg flow in.
    - Klik met de rechtermuisknop of Ctrl-klik (MacOS) in het witte gebied van het canvas en klik op Voeg flow in of klik op Bewerken > Voeg flow in uit het bovenste menu.<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>Menu Flowstap</th><th>Canvasmenu</th></tr><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_flow_menu.png" alt="Het Plus-menu in het Flow-canvas."></td><td><p><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_saved_steps_add.png" alt="Een flow voor orderverwerking met het menu Flow invoegen."></p></td></tr></tbody></table>
3. Kies in het dialoogvenster Flow toevoegen uit flows die zijn opgeslagen in uw lokale bestand of op uw server, en klik vervolgens op Toevoegen. De lijst met flows wordt automatisch gefilterd om flows te tonen die zijn getagd met Opgeslagen stappen. Om andere flows in te voegen, wijzigt u het Flowtype naar Alle flows.
    
    In Tableau Prep Builder versie 2019.4.2 en later en op het web kunt u klikken op Flow bekijken om de gepubliceerde flow te openen en te bekijken op de server waarop u bent aangemeld.
    
    ![Het dialoogvenster Flow toevoegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_saved_steps_insert.png)
4. De flow wordt toegevoegd aan het deelvenster Flow. Als u een flow toevoegt aan het einde van een flowstap, worden de flowstappen aan het einde van de stap automatisch toegevoegd. Als u flowstappen tussen bestaande flowstappen invoegt, verplaatst u de stappen naar de gewenste positie in de flow en herstelt u eventuele fouten.
    
    ![Een flow die een aantal foutvlaggen bevat.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_saved_steps_add2.png)