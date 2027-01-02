---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d884fbad8d6db74f75eaf3844658c172d6a55b627a8730beb6966a0bf4151ac8
title: Flowstatus en -prestaties monitoren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/online/nl-nl/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6859e0d545b08dbab680619144cb9ca9f25ab84ffddde8faf049e384b4c2de5f
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Flowstatus en -prestaties monitoren

Nadat u Tableau Prep-flows hebt gepubliceerd en gepland om regelmatig te worden uitgevoerd, wilt u zeker weten dat ze naar behoren worden uitgevoerd en wilt u eventuele problemen oplossen wanneer deze zich voordoen. U wilt ook de prestaties van de flows monitoren en begrijpen en problemen oplossen.

Hebt u hulp nodig bij het oplossen van problemen met uw flow? Zie [Problemen in Tableau Prep Builder oplossen](https://help.tableau.com/current/prep/nl-nl/prep_troubleshoot.htm).

In dit onderwerp worden de verschillende methoden beschreven waarmee u in Tableau Cloud de Tableau Prep flows-kunt monitoren en problemen kunt oplossen.

## Problemen detecteren wanneer deze zich voordoen en ze oplossen

In Tableau Cloud worden automatisch e-mailmeldingen verzonden wanneer flows mislukken. U kunt ook fouten op de server vinden en bekijken via het menu Meldingen of door de flowpagina's te bekijken voor de flows waarin u geïnteresseerd bent. Met dit type controle kunt u problemen detecteren zodra ze zich voordoen.

### Meldingen ontvangen wanneer een flow mislukt:

E-mailmeldingen zijn standaard ingeschakeld voor uw site in Tableau Cloud. U kunt dit controleren door naar **Instellingen** > de pagina **Algemeen** te gaan.

### Fouten bekijken en oplossen

**Opmerking**: vanaf versie 2020.4.1 kunt u rechtstreeks in Tableau Server en Tableau Cloud flows maken en bewerken. De inhoud van dit gedeelte is van toepassing op alle platforms, tenzij dit met name anders wordt vermeld. Zie [Tableau Prep op het web](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over authoringflows op het web.

De volgende fouten kunnen optreden bij het uitvoeren van een flow:

- **Verbindingsfouten:** verbindingsfouten treden over het algemeen op wanneer Tableau Cloud geen verbinding kan maken met een of meer data-invoerbewerkingen of geen verbinding kan maken in een of meer uitvoerstappen.
    
    - Voor invoerverbindingsfouten gebruikt u de optie Verbindingen bewerken op het tabblad Verbindingen om wijzigingen aan te brengen in de verbindingsgegevens. Vervolgens voert u de flow opnieuw uit.
    - Voor uitvoerverbindingsfouten controleert u de uitvoerlocatie voor de uitvoerstappen van de flow. Als de flowuitvoer naar een netwerkshare gaat, zorg er dan voor dat de uitvoerstappen naar een locatie verwijzen die is opgenomen in de acceptatielijst. Nadat u wijzigingen hebt aangebracht, publiceert u de flow opnieuw en probeert u deze nogmaals uit te voeren.
        
        **Opmerking**: als u uitvoerverbindingsfouten wilt oplossen voor flows die uitvoer naar een bestand of netwerkshare sturen, downloadt u de flow naar Tableau Prep Builder en publiceert u de flow vervolgens opnieuw naar de server. Flows die uitvoer naar een gepubliceerde databron of database sturen, kunnen rechtstreeks op het web worden bewerkt.
- **Fouten in de flow:** als er fouten in een of meer stappen in de flow voorkomen, wordt er een foutmelding weergegeven. U kunt de flow rechtstreeks op het web bewerken en opnieuw publiceren. U kunt de flow ook downloaden naar Tableau Prep Builder, de fouten oplossen, de flow opnieuw naar de server publiceren en de flow vervolgens opnieuw uitvoeren.
- **Opgeschorte flowtaken:** wanneer een geplande flowtaak niet kan worden uitgevoerd na een geconfigureerd aantal pogingen, wordt de flowtaak opgeschort. Standaard wordt een flowtaak opgeschort na vijf opeenvolgende mislukte flowtaken.
    
    Aan een flow kunnen meerdere geplande taken worden toegewezen, maar alleen de mislukte taken worden opgeschort. Alle andere flowtaken worden nog steeds uitgevoerd, tenzij hierin fouten optreden. Als u een opgeschorte taak wilt oplossen, controleert u de fouten en lost u deze op. U voert vervolgens de flow op aanvraag uit of laat de flow automatisch uitvoeren op basis van het toegewezen schema.

U kunt op de volgende pagina's fouten bekijken:

#### De pagina Flowoverzicht

Op deze pagina kunt u de status van de meest recente flowuitvoering en eventuele fouten bekijken. Beweeg de cursor over de foutmelding om de foutgegevens te bekijken. Als een geplande taak is opgeschort, wordt er een waarschuwingspictogram naast het schema weergegeven. Beweeg de cursor over het pictogram om de status te bekijken.

Nadat u de fout hebt opgelost die ervoor zorgde dat de flow mislukte of de taak werd opgeschort, kunt u de flow handmatig uitvoeren of de flow laten uitvoeren op basis van het toegewezen schema. Voor opgeschorte flowtaken klikt u op de link Ga naar Geplande taken in de tooltip voor de opgeschorte taak om naar de pagina Geplande taken te navigeren en klik op de knop Geplande taken hervatten om de opgeschorte taken te hervatten.

![Een procesflow voor een dataset met de naam 'Tableau Prep Crane' geeft de foutmelding 'Incrementele vernieuwing van stap 'Uitvoer' mislukt'.](/tableau/current/nl-nl/online/nl-nl/Img/prep_server_overview_error.png)

#### De pagina Verbindingen

Op de pagina **Verbindingen** worden de meest recente status en eventuele gerelateerde verbindingsfouten weergegeven. Als u invoerfouten wilt corrigeren, klikt u op het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/online/nl-nl/Img/prep_server_rmoremenu.png) voor een invoerverbinding om de verbinding te bewerken en de servernaam, poort, gebruikersnaam en wachtwoord te wijzigen.

Als u uitvoerverbindingsfouten wilt oplossen, bewerkt u de flow rechtstreeks of downloadt u de flow in Tableau Prep Builder, corrigeert u het bestandspad en publiceert u de flow vervolgens opnieuw, zodat deze weer kan worden uitgevoerd.

![Verbindingsdata met de foutmelding 'Gebruikersnaam of wachtwoord onjuist'.](/tableau/current/nl-nl/online/nl-nl/Img/prep_server_connections_error.png)

#### De pagina Geplande taken

**Opmerking**: Databeheer moet dit tabblad kunnen zien.

Bekijk de geplande taken die aan een flow zijn toegewezen. Als een geplande taak is opgeschort, kunt u hier de status van die taak bekijken en kunt u de flowtaken handmatig hervatten op deze pagina. Voordat u een opgeschorte taak hervat, moet u eventuele fouten in de flow oplossen.

Foutgegevens worden niet op deze pagina weergegeven, maar u kunt deze bekijken op de pagina's Overzicht of Geschiedenis uitvoeren. U kunt ook op de links in de kolom Schematype klikken om de details van de geplande taken te bekijken en de taken te bewerken.

Een opgeschorte geplande taak wordt automatisch hervat wanneer de flow opnieuw wordt gepubliceerd, als u een verbinding voor de flow bewerkt of de flowtaken handmatig uitvoert. Als u een opgeschorte taak handmatig wilt hervatten, klikt u op de pagina Geplande taken op Geplande taken hervatten. Hiermee worden alle opgeschorte taken voor de flow hervat.

Als u afzonderlijke taken wilt hervatten, klikt u op het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/online/nl-nl/Img/prep_server_rmoremenu.png) voor een geplande taak en selecteert u Hervatten. U kunt ook op Nu uitvoeren klikken om alle taken voor de flow onmiddellijk uit te voeren.

![Een lijst met geplande taken voor een dataflow en de status ervan.](/tableau/current/nl-nl/online/nl-nl/Img/prep_linked_tasks_schedule_error.png)

#### De pagina Uitvoeringsgeschiedenis

**Opmerking**: Databeheer moet dit tabblad kunnen zien.

Op de pagina Uitvoeringsgeschiedenis worden de details weergegeven van alle flowuitvoeringen die zijn voltooid of worden uitgevoerd voor elke uitvoer. Bekijk eventuele foutgegevens door met de cursor over de fouten in de kolom **Fouten** te bewegen. In de kolom Duur wordt de uitvoeringstijd van de flow weergegeven.

**Opmerking**: vanaf versie 2020.2.1 toont het veld Uitvoeringstype het vernieuwingstype voor de uitvoer weer. In eerdere versies werd in dit veld aangegeven of de uitvoer volgens een schema of op aanvraag werd uitgevoerd. Zie [Flowgegevens vernieuwen met behulp van incrementele vernieuwing](https://help.tableau.com/current/prep/nl-nl/prep_incremental_refresh.htm) voor meer informatie over het instellen van uitvoervernieuwingstypen.

![Geschiedenis van Tableau Prep Run.](/tableau/current/nl-nl/online/nl-nl/Img/prep_server_runhistory.png)

#### Meldingen

Wanneer een flow mislukt, worden in het waarschuwingenmenu de foutgegevens weergegeven. U hebt dan de mogelijkheid om de flow opnieuw uit te voeren of de flow te downloaden om het probleem op te lossen.

**Opmerking**:Floweigenaren en sitebeheerders kunnen dit menu zien.

![In het dialoogvenster meldingen staan details over de fout en de opties in het menu Meldingen waarmee u de flow opnieuw kunt uitvoeren of de flow kunt downloaden om problemen op te lossen.](/tableau/current/nl-nl/online/nl-nl/Img/prep_conductor_server_alerts.png)

### Wie kan dit doen?

- **Tableau Site-beheerders**:
    - E-mailmeldingen op het siteniveau instellen
    - Fouten bekijken
    - Opgeschorte taken hervatten
    - Meldingen bekijken
- **Floweigenaren, projectleiders en alle gebruikers die gemachtigd zijn om de flow te bekijken**:
    - Fouten bekijken
    - Opgeschorte taken hervatten
    - Meldingen bekijken (floweigenaren)

## Andere artikelen in deze sectie