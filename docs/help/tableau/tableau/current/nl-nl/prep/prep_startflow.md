---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5bf8bf493b67107d71b1c4de5ceff1cf769f3a51cd402722adaaee87638f713
title: Tableau Prep verbinden met uw data
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dc74aa1aba3ba8f76e8993bedc4e5d9462ee90424d43ff8ef62dcb99f39cb3d
description: Start a new flow or open an existing flow in Tableau Prep.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een dataflow starten of openen

Om te beginnen met het voorbereiden van uw data met Tableau Prep Builder kunt u het volgende doen:

- [Een nieuwe flow starten](#NewFlow)
- [Een bestaande flow openen](#Open)

**Opmerking**: vanaf versie 2020.4.1 kunt u ook flows maken en bewerken in Tableau Server en Tableau Cloud. De informatie in dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

U kunt meerdere Tableau Prep Builder\-werkruimten openen om tegelijkertijd aan meerdere flows te werken. Als u in Tableau Prep Builder versie 2019.3.1 of eerder Bestand > Openen selecteert, vervangt Tableau Prep Builder uw huidige open flow door de nieuwe flow die u selecteert.

## Een nieuwe flow starten

Start een nieuwe flow door verbinding te maken met uw data, net als in Tableau Desktop.

**Opmerkingen**: als u een flow opent in een versie waarin de connector niet wordt ondersteund, kan het gebeuren dat de flow wordt geopend maar dat er fouten optreden of dat de flow niet wordt uitgevoerd tenzij de dataverbindingen worden verwijderd.  
Voor sommige connectors moet u mogelijk een stuurprogramma downloaden en installeren voordat u verbinding kunt maken met uw data. Zie de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers) (in het Engels) op de website van Tableau voor links voor het downloaden van stuurprogramma's, en installatie-instructies.

1. Open Tableau Prep Builder en klik op de knop Verbinding toevoegen ![Een knop om een dataverbinding toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_addconnection.png).
    
    Ga in webauthoring naar de Startpagina en klik op Maken > Flow, of ga naar de pagina Verkennen en klik op Nieuw > Flow. Klik vervolgens op Verbinding maken met data.
    
    Met ingang van versie 2021.4 kunt u, als u Databeheer hebt met Catalog ingeschakeld, ook klikken op Nieuw > Flow op de pagina Externe assets op het web om een flow te maken met een door Catalog ondersteunde verbinding. Zie **Tableau Catalog** (in het Engels) in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie.
2. Selecteer in de lijst met connectors het bestandstype of de server waarop uw data worden gehost. Voer indien gevraagd de gegevens in die nodig zijn om u aan te melden en toegang te krijgen tot uw data.
    
    **Opmerking**: in webauthoring kan de lijst met bestandsconnectors afwijken.
    
    ![In het deelvenster Tableau Prep Connect staat een lijst met beschikbare databronnen, van bestanden tot servers.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_connect_2020.2.2.png)
3. Voer in het deelvenster Verbindingen een van de volgende handelingen uit:
    
    - Als u verbinding hebt gemaakt met een bestand, dubbelklikt u op een tabel of sleept u een tabel naar het deelvenster Flow om uw flow te starten. Voor afzonderlijke tabellen maakt Tableau Prep automatisch een invoerstap in het deelvenster Flow wanneer u data aan uw flow toevoegt.
        
        **Opmerking**: in webauthoring kunt u voor bestandsverbindingen slechts één bestand tegelijk downloaden. Directe verbindingen met een bestandsnetwerk-share worden momenteel niet ondersteund.
    - Als u verbinding hebt gemaakt met een database, selecteert u een database of schema en dubbelklikt u vervolgens op een tabel of sleept u een tabel naar het deelvenster Flow om uw flow te starten.
        
        ![De vervolgkeuzelijst Database in een flow met een lijst met databases die u kunt selecteren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_connect3.png)
        
        **Opmerking**: in Tableau Prep Builder kunt u meerdere bestanden of databasetabellen uit één databron verenigen in de invoerstap met behulp van een zoekopdracht met jokertekens. In webauthoring kunt u geen invoerverenigingen maken of bewerken, maar ze worden wel ondersteund in flows die zijn gepubliceerd vanuit Tableau Prep Builder. Zie [Verenigingsbestanden en databasetabellen in de invoerstap](https://help.tableau.com/current/prep/nl-nl/prep_add_input_data.htm#Union) voor meer informatie.

## Een bestaande flow openen

In Tableau Prep Builder kunt u uw meest recente flows direct op de startpagina bekijken en openen, zodat u uw werk in uitvoering gemakkelijk kunt vinden. Wanneer u met flows op het web werkt, worden al uw flows overzichtelijk weergegeven op de pagina Ontdekken in het menu Alle flows.

### Een flow openen in Tableau Prep Builder

Voer op de Startpagina een van de volgende handelingen uit:

- Selecteer een flow onder Recente flows.
- Klik op Een flow openen om naar uw flowbestand te navigeren en het te openen.

Nadat u verbinding hebt gemaakt met uw data, gebruikt u de verschillende opties in de invoerstap om de data te identificeren waarmee u in uw flow wilt werken. Vervolgens kunt u een opschoningsstap of een ander type stap toevoegen om uw data te onderzoeken, op te schonen en vorm te geven.

Wanneer uw flows meerdere databronconnectors bevatten, kunt u met Tableau Prep eenvoudig zien welke connectors en tabellen aan uw invoerstappen zijn gekoppeld. Wanneer u op de invoerstap klikt, worden de bijbehorende connector en datatabel geaccentueerd in het deelvenster Verbindingen. Deze optie is toegevoegd in Tableau Prep Builder versie 2020.1.1 en wordt ook ondersteund bij het bewerken van flows op het web.

![Een Tableau Prep-flow met een databaseverbinding aan de linkerkant en stappen voor datatransformatie aan de rechterkant.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_highlight_connection.png)

### Een flow in Tableau Prep op het web openen

1. Om een bestaande flow te openen en te bewerken, selecteert u op de pagina Ontdekken de optie Alle flows in de bovenste vervolgkeuzelijst en selecteert u de flow in de lijst.
    
    ![Een vervolgkeuzemenu met de mogelijkheid om alle flows te bekijken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pwa_open_flow.png)
2. Klik op de pagina Flowoverzicht op Bewerken om uw flow te bewerken.
    
    ![De overzichtspagina van de flow op het web met de knop Flow bewerken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_pwa_edit_flow.png)

Uw flow wordt geopend op een nieuw tabblad. Zodra u wijzigingen begint aan te brengen, worden uw wijzigingen automatisch elke paar seconden opgeslagen en wordt uw aangepaste flow opgeslagen als concept. Concepten zijn alleen zichtbaar voor u en uw beheerder.

Wanneer u klaar bent, kunt u uw flow sluiten en later verdergaan met het aanbrengen van wijzigingen. U kunt uw flow ook publiceren om uw wijzigingen toe te passen en zo een nieuwe versie van de flow te maken.

Net als andere tools maakt flowpublicatie gebruik van een first-in-methode. Als andere gebruikers de flow vóór u wijzigen en opnieuw publiceren, worden hun wijzigingen het eerst doorgevoerd. Maar u kunt een eerdere versie opzoeken en terugzetten met behulp van de pagina Revisiegeschiedenis. Zie [Werken met inhoudsrevisies](https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm) (in het Engels) in de Help bij Tableau Desktop voor meer informatie.