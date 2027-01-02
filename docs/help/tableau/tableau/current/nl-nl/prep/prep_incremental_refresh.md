---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a2865b0e3372d4531960024a96448c0dec886dd9584b3a9004988ddd0103a71
title: Flowdata vernieuwen met incrementele vernieuwing
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89632968294893a5079906ae3de42d664103af27b6a7669712f2a34560876dcc
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Flowdata vernieuwen met incrementele vernieuwing

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud. De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie [Tableau Prep op het web](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) in de Help van Tableau Server voor meer informatie over het maken van flows op het web.

Vanaf Tableau Prep Builder versie 2020.2.1 en op het web kunt u uw flowinvoer en -uitvoer configureren om incrementeel te vernieuwen, zodat alleen de nieuwe rijen worden opgehaald en verwerkt wanneer de flow wordt uitgevoerd. Zo bespaart u tijd en resources.

Als uw flow bijvoorbeeld transactiedata bevat die dagelijks worden bijgewerkt, kunt u incrementele vernieuwing instellen om elke dag alleen de nieuwe transacties op te halen en te verwerken. Vervolgens kunt u wekelijks of maandelijks een volledige vernieuwing uitvoeren om al uw flowdata te vernieuwen.

## Vereisten en beperkingen voor incrementele vernieuwing

### Vereisten

Om uw flow uit te voeren met incrementele vernieuwing, heeft Tableau Prep de volgende informatie nodig:

- Het veld dat nieuwe rijen in de invoertabel detecteert.
- Het veld dat moet worden gebruikt om de laatst verwerkte waarden in de flowuitvoer te vergelijken met de waarden in de invoer om te bepalen welke rijen nieuw zijn. Zie [Incrementeel vernieuwen met Toevoegen](#refreshAppend) voor meer informatie.
- Hoe u de nieuwe data naar uw tabellen wilt schrijven. U kunt nieuwe data toevoegen aan uw bestaande tabellen, uw tabeldata overschrijven met de nieuwe data of, met ingang van Tableau Prep Builder versie 2020.3.1 en op het web, data in een bestaande tabel vervangen.

### Beperkingen

- Tableau Prep versie 2021.1.2 of hoger is vereist wanneer u incrementele vernieuwingen van flowinvoer wilt uitvoeren met behulp van de Salesforce-connector.
- Incrementele vernieuwing wordt momenteel niet ondersteund bij het schrijven van flowuitvoer naar Microsoft Excel, Amazon S3, CRM Analytics of Databricks.
- Bij uitvoer van .csv-bestanden wordt alleen de optie Tabel maken ondersteund.
- Bij uitvoer naar lokale of gepubliceerde .hyper-extracten wordt alleen de optie Toevoegen aan tabel ondersteund.

## Opties voor flowvernieuwing

Met Tableau Prep kunt u selecteren hoe uw data worden vernieuwd en hoe uw tabellen worden bijgewerkt met de flowuitvoer. In de onderstaande tabel worden de verschillende opties en hun voordelen beschreven.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Vernieuwingscombinatie</th><th>Verwerkte data</th><th>Bijwerken van tabel</th><th>Voordelen</th></tr><tr><td><span class="uicontrol">Volledig vernieuwen</span> + <span class="uicontrol">Tabel maken</span></td><td>Alle</td><td>Tabel maken of bestaande tabel overschrijven met de volledige dataset.</td><td><p>Alle data bij elke flowuitvoering vernieuwen.</p></td></tr><tr><td><span class="uicontrol">Volledig vernieuwen</span> + <span class="uicontrol">Toevoegen aan tabel</span></td><td>Alle</td><td>Nieuwe rijen toevoegen aan de bestaande tabel.</td><td>Zowel nieuwe als bestaande data bijhouden bij elke flowuitvoering. <span class="uicontrol">Toevoegen aan tabel</span> is niet beschikbaar voor .csv-uitvoertypen.</td></tr><tr><td><span class="uicontrol">Volledig vernieuwen</span> + <span class="uicontrol">Data vervangen</span></td><td>Alle</td><td>Rijen in de bestaande tabel vervangen.</td><td>De bestaande tabelschemastructuur behouden maar alle data bij elke flowuitvoering vervangen.</td></tr><tr><td><span class="uicontrol">Incrementeel vernieuwen</span> + <span class="uicontrol">Tabel maken</span></td><td>Alleen nieuwe rijen</td><td>Tabel maken of bestaande tabel overschrijven met alleen de nieuwe rijen.</td><td>Een nieuwe tabel maken met alleen de nieuwe rijen als volledige dataset.<p>Als de uitvoerdatabron niet bestaat of als er geen verbinding mee kan worden gemaakt wanneer de flow wordt uitgevoerd, mislukt de flow. Er is een volledige vernieuwing nodig om de uitvoer te maken voordat deze incrementeel kan worden gebruikt.</p></td></tr><tr><td><span class="uicontrol">Incrementeel vernieuwen</span> + <span class="uicontrol">Toevoegen aan tabel</span></td><td>Alleen nieuwe rijen</td><td>De nieuwe rijen toevoegen aan de bestaande tabel.</td><td><p>Alleen de nieuwe rijen toevoegen aan de bestaande tabel. <span class="uicontrol">Toevoegen aan tabel</span> is niet beschikbaar voor .csv-uitvoertypen. Zie <a href="#refreshAppend" class="xref">Incrementeel vernieuwen met Toevoegen</a>.</p></td></tr><tr><td><span class="uicontrol">Incrementeel vernieuwen</span> + <span class="uicontrol">Data vervangen</span></td><td>Alleen nieuwe rijen</td><td>Alle rijen in de bestaande tabel vervangen door alleen de nieuwe rijen.</td><td>De bestaande tabelschemastructuur behouden maar alle data vervangen door alleen de nieuwe rijen, waardoor dit uw volledige dataset wordt.</td></tr></tbody></table>

## Incrementeel vernieuwen configureren

Om uw flow te configureren voor incrementele vernieuwing moet u bij de Invoer\- en Uitvoer\-stap instellingen opgeven waar u deze optie wilt gebruiken. Geef bij de Invoer\-stap aan hoe Tableau Prep uw nieuwe rijen moet vinden. Geef bij de Uitvoer\-stap aan hoe de nieuwe rijen naar uw tabel moeten worden geschreven. Wanneer u de flow uitvoert, kunt u kiezen voor volledig of incrementeel vernieuwen.

> [!TIP]
> 
> nadat u uw invoer- en uitvoerstap voor incrementele vernieuwing hebt geconfigureerd, kunt u uw configuraties bewaren en opnieuw gebruiken. Kopieer en plak de stappen om ze elders in uw huidige flow te kunnen gebruiken. U kunt ook Stappen opslaan als flow in Tableau Prep Builder gebruiken om de geselecteerde stappen op te slaan in een lokaal bestand of op uw server, zodat u ze opnieuw kunt gebruiken in andere flows. Zie [Stappen, acties en velden kopiëren](https://help.tableau.com/current/prep/nl-nl/prep_copy_reuse_steps.htm) voor meer informatie over het kopiëren, plakken of hergebruiken van stappen.

1. Selecteer in het deelvenster Flow de invoerstap die u wilt configureren voor incrementele vernieuwing.
2. Ga naar het deelvenster Invoer op het tabblad Instellingen en stel de volgende opties in onder Incrementeel vernieuwen (sectie Incrementeel vernieuwen instellen in eerdere versies):
    
    - Selecteer Incrementeel vernieuwen inschakelen (Inschakelen in eerdere versies).
    - Invoerveld (Nieuwe rijen identificeren met gebruik van veld in eerdere versies): selecteer het veld dat u wilt vernieuwen in uw invoerdata. Aan dit veld moet het datatype Getal (geheel), Datum of Datum en tijd worden toegewezen. Momenteel kunt u slechts één veld selecteren.
        
        **Opmerking**: u kunt dit veld later in de flow verwijderen of hernoemen, zolang het veld dat u in het Uitvoerveld (Veldnaam in uitvoer in eerdere versies) opgeeft, kan worden gebruikt om dit veld te vergelijken met de meest recente uitvoer om nieuwe rijen te vinden.
    - Uitvoer: selecteer de uitvoer die gerelateerd is aan uw invoer en die het veld bevat dat gebruikt zal worden om rijen te vergelijken.
    - Uitvoerveld (Veldnaam in uitvoer in eerdere versies): selecteer het veld dat u wilt gebruiken om de laatst verwerkte waarden in de uitvoer van de flow te vergelijken met de waarden in de invoer om nieuwe rijen te vinden. Dit veld moet hetzelfde datatype en dezelfde naam hebben als het veld dat u hebt opgegeven bij Invoerveld (Nieuwe rijen identificeren met gebruik van veld in eerdere versies).
        
        ![Instellingen voor invoerstappen met het gedeelte Incrementeel vernieuwen gemarkeerd. ](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_input.png)
    
    ### Incrementeel vernieuwen met Toevoegen
    
    Bij incrementele vernieuwing wordt eerst gezocht naar de bestaande maximumwaarde van het incrementele veld in de uitvoer. Vervolgens worden de rijen uit de invoer gefilterd en worden alleen rijen met een grotere waarde in het incrementele veld toegevoegd. Bijvoorbeeld:
    
    Bestaande tabel:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 5</td><td>Rij 5</td></tr></tbody></table>
    
    Nieuwe rijen toevoegen aan de tabel op basis van col1:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 1</td><td>NewRow1</td></tr><tr><td>ID 6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 wordt niet toegevoegd.
    - NewRow6 wordt toegevoegd.

## Schrijfopties configureren

Om het configureren van incrementeel vernieuwen te voltooien, stelt u uw Schrijfopties voor uitvoer in om aan te geven hoe de nieuwe rijen naar uw tabellen worden geschreven. Voor alle uitvoer die gerelateerd is aan de geconfigureerde invoerstap is een standaardschrijfoptie geselecteerd, maar u kunt deze wijzigen in een ondersteunde optie.

U kunt uw rijen uitvoeren naar een bestand (alleen in Tableau Prep Builder), een gepubliceerde databron of een database. Voor sommige databases gelden beperkingen of vereisten voor de data. Zie [Flowuitvoerdata opslaan in externe databases](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm#save-flow-output-data--to-external-databases) voor meer informatie over de beperkingen en vereisten voor databases.

Standaard is uitvoer naar lokale of gepubliceerde .hyper-extracten ingesteld op Toevoegen aan tabel. Uitvoer naar .csv-bestandstypen is ingesteld op Tabel maken.

1. Selecteer in het deelvenster Flow de uitvoerstap die u wilt configureren voor incrementele vernieuwing.
2. Controleer de standaardschrijfoptie in de sectie Schrijfopties van het deelvenster Uitvoer en breng indien nodig wijzigingen aan.
    
    - Tabel maken: met deze optie wordt een nieuwe tabel gemaakt of wordt de bestaande tabel vervangen door de nieuwe uitvoer.
    - Toevoegen aan tabel: met deze optie worden de nieuwe data aan uw bestaande tabel toegevoegd. Als de tabel nog niet bestaat, wordt een nieuwe tabel gemaakt wanneer de flow voor het eerst wordt uitgevoerd. Bij volgende uitvoeringen worden er nieuwe rijen aan deze tabel toegevoegd. Niet beschikbaar voor .csv-uitvoertypen. Zie [Opties voor flowvernieuwing](#refresh-options) voor meer informatie over ondersteunde vernieuwingscombinaties.
    - Data vervangen (Tableau Prep Builder versie 2020.3.1 en later en op internet): deze optie is beschikbaar wanneer u uw uitvoer terug wilt schrijven naar een bestaande tabel in een database. De data in de databasetabel worden hierdoor vervangen door de flowdata, maar de structuur van het tabelschema blijft behouden.
    
    ![Het menu Uitvoer opslaan in, met de optie Toevoegen aan tabel geselecteerd. ](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_output4.png)

## Uw flow uitvoeren

U kunt afzonderlijke flows uitvoeren met incrementele vernieuwing in Tableau Prep Builder, op het web of via de opdrachtregel. Zie [De flow uitvoeren met incrementeel vernieuwen ingeschakeld](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm#incremental-refresh) voor informatie over het uitvoeren van uw flow via de opdrachtregel.

Bij gebruik van Databeheer met Tableau Prep Conductor ingeschakeld kunt u uw flow uitvoeren met incrementele vernieuwing aan de hand van een planning op Tableau Server of Tableau Cloud.

**Opmerking**: in eerdere versies zijn schrijfopties ingesteld in Tableau Prep Builder. Deze opties kunnen niet worden gewijzigd wanneer u uw flow uitvoert in Tableau Server of Tableau Cloud. Met ingang van Tableau Server en Tableau Cloud versie 2020.4 kunt u de flow rechtstreeks op het web bewerken. Zie [Tableau Prep op het web](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) (in het Engels) in de Help van Tableau Server voor meer informatie over het gebruik van Tableau Prep op het web.

Voordat u uw flow kunt uitvoeren met gebruik van incrementeel vernieuwen, moet u eerst een volledige vernieuwing uitvoeren om de databron voor uitvoer op uw uitvoerlocatie te maken. Bij daaropvolgende flowuitvoeringen kan dan het incrementele vernieuwingsproces worden gebruikt en worden alleen de nieuwe rijen opgehaald en verwerkt, tenzij configuratiedata voor incrementele vernieuwing ontbreken of de bestaande uitvoer is verwijderd.

Als u een volledige vernieuwing wilt uitvoeren, selecteert u Volledig vernieuwen via de vervolgkeuzeknop in het bovenste menu of het deelvenster Uitvoer of klikt u op de knop Flow uitvoeren op de flow.

- Om de flow in Tableau Prep uit te voeren met incrementele vernieuwing, selecteert u Incrementeel vernieuwen op een van de volgende locaties:
    - Klik in het menu bovenaan op de vervolgkeuzelijst Uitvoeren.
        
        ![Een venster waarin u kunt kiezen tussen een volledige of incrementele vernieuwing, waarbij incrementele vernieuwing is gemarkeerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_run_menu.png)
    - Klik in het deelvenster Uitvoer op de vervolgkeuzelijst Flow uitvoeren.
        
        ![Een dialoogvenster met de opties Volledige vernieuwing en Incrementele vernieuwing voor het uitvoeren van een dataflow.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_run_button.png)
    - Klik in het deelvenster Flow op de vervolgkeuzelijst Uitvoeren naast de Uitvoer-stap.
        
        ![Een dialoogvenster met opties om een tabel te maken met behulp van volledige vernieuwing of incrementele vernieuwing.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_run_menu_flow.png)
    
    Als één invoergegeven waarvoor incrementele vernieuwing is ingeschakeld, aan meerdere uitvoergegevens is gekoppeld, moeten die uitvoergegevens samen worden uitgevoerd en hetzelfde vernieuwingstype gebruiken. Wanneer u uw vernieuwing uitvoert in Tableau Prep, verschijnt een dialoogvenster met de melding dat u beide uitvoergegevens samen moet uitvoeren.
    
    ![Het dialoogvenster Flow uitvoeren (incrementele vernieuwing) met een tabel met de uitvoer en het vernieuwingstype en de knop Flow uitvoeren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incremental_warning1.png)