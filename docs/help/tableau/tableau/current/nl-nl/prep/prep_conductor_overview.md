---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ed630a6832a220cf31204c0a565ba4f068636fcdd757d7db231837b1941304a
title: Flowdata actueel houden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_conductor_overview.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_conductor_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0cf714df96ddd7ef2587d1c5a2b5d083104675f803e44e4e2c107f348326173
description: Overview of keeping flow data fresh by running flows on a schedule.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Flowdata actueel houden

**Opmerking**: de inhoud van dit onderwerp is gericht op het uitvoeren van flows volgens een planning, waarvoor de Databeheer met Tableau Prep Conductor moet zijn ingeschakeld. Vanaf versie 2020.4.1 is de Databeheer niet meer vereist om flows te maken en te bewerken in Tableau Server en Tableau Cloud en om uw flows handmatig uit te voeren.

U hebt uw flow gemaakt en uw data opgeschoond, maar nu wilt u uw dataset met anderen delen en wilt u die data actueel houden. U kunt uw flows handmatig uitvoeren in Tableau Prep Builder en op het web, en een extract publiceren naar Tableau Server, maar er is nu een betere manier.

Maak kennis met Tableau Prep Conductor, onderdeel van Databeheer, en beschikbaar in Tableau Server vanaf versie 2019.1 en in Tableau Cloud. Als u deze optie aan uw installatie van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_publishserver_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm) toevoegt, kunt u Tableau Prep Conductor gebruiken om uw flows volgens een planning uit te voeren, zodat uw flowdata actueel blijven.

Zie Tableau Prep Conductor-inhoud in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_publishserver_overview.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm) voor informatie over het configureren van Tableau Prep Conductor.

En vanaf versie 2021.3 kunt u met behulp van de nieuwe optie Gekoppelde taken maximaal 20 flows volgens een planning uitvoeren, de één na de ander. Voor meer informatie over het uitvoeren van flows met behulp van gekoppelde taken, zie **Gekoppelde taken plannen** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks).

![De pagina met het overzicht van Tableau Prep Conductor op internet.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_overview.png)

**Opmerking**: als Tableau Catalog is geïnstalleerd, kunt u ook waarschuwingen over de datakwaliteit zien met betrekking tot uw flowinvoerdata en de upstream- en downstream impact van velden in uw flow. U ziet deze informatie op het nieuw tabblad Herkomst. Zie [Over Tableau Catalog](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) in de Help van Tableau Server voor meer informatie over Tableau Catalog.

Met Tableau Prep Conductor kunt u het volgende doen:

- Uw server of site configureren om Tableau Prep Conductor te gebruiken
    
    - Tableau Prep Conductor voor afzonderlijke sites in- of uitschakelen
    - E-mailmeldingen instellen voor mislukte flows, voor flows die op aanvraag of volgens een planning worden uitgevoerd
    - De instellingen voor de time-out van de flow configureren
- Een flow van Tableau Prep Builder naar Tableau Server of Tableau Cloud publiceren. Vanaf versie 2020.4.1 is de Databeheer is niet meer vereist om flows naar het web te publiceren.
    
    **Opmerking**: vanaf Tableau Cloud versie 2026.2.4 kunnen Creators flows ook rechtstreeks naar uw site uploaden. Zie [Een flow beheren](https://help.tableau.com/current/online/nl-nl/prep_conductor_manage_flow.htm) voor meer informatie.
    
    - Databestanden uploaden of rechtstreeks verbinding maken met uw bestanden (alleen Tableau Prep Builder) of databases. Als u verbinding maakt met databases, kunt u de databasereferenties insluiten of een gebruikersprompt vereisen.
        
        **Opmerking**: als u via een directe verbinding verbinding maakt met databestanden of uw flowuitvoer naar een bestandsshare publiceert, moeten de bestanden zich op een locatie bevinden die toegankelijk is voor Tableau Server. Deze optie is niet beschikbaar voor flows op het web. Zie [Stap 4: Acceptatielijst invoer- en uitvoerlocaties](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_network_shares.htm) in de Help van Tableau Server voor meer informatie.
    - Maak een selectie in een projecthiërarchie bij het publiceren van uw flows
    - Voer tags en een beschrijving in zodat anderen uw flow kunnen vinden
- De flow beheren
    
    - Machtigingen instellen
    - De flow naar een ander project verplaatsen
    - De floweigenaar wijzigen
    - Tags toevoegen of bewerken
    - De versiegeschiedenis bekijken en een selectie maken in de lijst om de flow te herstellen naar een eerdere versie
    - Een flow markeren als favoriet en deze toevoegen aan uw favorietenlijst
    - Een invoerverbinding bewerken en referenties bijwerken
    - Databronnen bekijken die zijn gemaakt van een flow en een koppeling naar de flow maken die deze heeft gemaakt
- Planningen maken om uw flows uit te voeren of uw planningen op aanvraag uitvoeren
    
    - Geplande taken toevoegen om de flow uit te voeren en selecteren welke flowuitvoer moet worden bijgewerkt
    - Geplande gekoppelde taken toevoegen om meerdere flows achter elkaar uit te voeren
- De flow op aanvraag zonder planning uitvoeren
- De flow monitoren
    
    - E-mailwaarschuwingen instellen
    - Fouten bekijken
    - Flows die zijn opgeschort monitoren en opnieuw starten
    - Uitvoeringsgeschiedenis bekijken
    - Beheerweergaven gebruiken

## Andere artikelen in deze sectie