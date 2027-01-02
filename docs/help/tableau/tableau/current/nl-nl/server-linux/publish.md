---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2f13538c53f3d5bdf96bf62c965fb1dc7d8e6f37577d898c37e631de123061a
title: Extractvernieuwingsschema's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb7732b704d5c337fda7f3dd60539b27581141a3abb7c3636107720ccf62d7a3
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Extractvernieuwingsschema's

Auteurs en data-stewards van Tableau Desktop kunnen _extracten_ maken en publiceren.Extracten zijn kopieën of subsets zijn van de originele data.Omdat extracten in de data-engine worden geïmporteerd, werken werkmappen die verbinding maken met extracten doorgaans sneller dan werkmappen die verbinding maken met livedata.Extracten kunnen ook de functionaliteit vergroten.

## Vóór het vernieuwen van extracten

Wanneer een extractvernieuwing wordt uitgevoerd op extracten die zijn gemaakt in Tableau 10.4 en lager (dat wil zeggen, een .tde-extract), wordt het extract automatisch geüpgraded naar een .hyper-extract.Hoewel er veel voordelen zitten aan het upgraden naar een .hyper-extract, kunt u het extract niet openen met eerdere versies van Tableau Desktop.Tableau 2024.2 is de laatste versie waarin .tde-gebaseerde inhoud kan worden geopend.Zie [Extracten upgraden naar .hyper-indeling](https://help.tableau.com/current/server-linux/nl-nl/extracting_upgrade.htm) voor meer informatie.

## Vernieuwingsschema's instellen

Als serverbeheerder kunt u planning voor extractievernieuwingstaken inschakelen en vervolgens schema's maken, wijzigen en opnieuw toewijzen.Algemene planningopties die u op de server wijzigt, zijn beschikbaar als onderdeel van het publicatieproces wanneer een Tableau Desktop\-gebruiker een extract publiceert.

De schema's die u maakt, hebben de volgende opties:

Prioriteit

De prioriteit bepaalt de volgorde waarin vernieuwingstaken worden uitgevoerd, waarbij 0 de hoogste prioriteit is en 100 de laagste prioriteit.De prioriteit is standaard ingesteld op 50.

Uitvoeringsmodus

De uitvoeringsmodus geeft aan de backgrounderprocessen van Tableau Server door of vernieuwingen parallel of serieel moeten worden uitgevoerd.Planningen die parallel worden uitgevoerd, gebruiken alle beschikbare backgrounderprocessen en seriële planningen worden op slechts één backgrounderproces uitgevoerd.Een planning kan echter één of meer vernieuwingstaken bevatten en elke taak gebruikt slechts één backgrounderproces, ongeacht of dit in parallelle of seriële modus is.Dit betekent dat een planning in parallelle uitvoeringsmodus alle **beschikbare** backgrounderprocessen gebruikt om de taken eronder parallel uit te voeren, maar elke taak gebruikt slechts één backgrounderproces.Bij een seriële planning wordt er slechts één backgrounderproces gebruikt om één taak tegelijk uit te voeren.

Standaard is de uitvoeringsmodus ingesteld op parallel, zodat vernieuwingstaken zo snel mogelijk worden voltooid.U kunt de uitvoeringsmodus instellen op serieel (en een lagere prioriteit instellen) als u een zeer grote planning hebt waardoor andere planningen niet kunnen worden uitgevoerd.

Frequentie

U kunt de frequentie instellen op elk uur, elke dag, elke week of elke maand.

Zie [Een planning maken of wijzigen](https://help.tableau.com/current/server-linux/nl-nl/schedule_manage_create.htm) voor meer informatie.

## Extracten handmatig vernieuwen

In de Tableau Server-webomgeving kunnen zowel server- als sitebeheerders on-demand extractvernieuwingen uitvoeren op de pagina Planningen:

- Selecteer de planning en klik op Acties > Nu uitvoeren.

U kunt ook extracten vernieuwen vanaf de opdrachtregel met behulp van de tabcmd-opdracht `refreshextracts`.Zie [tabcmd-opdrachten](https://help.tableau.com/current/server-linux/nl-nl/tabcmd_cmd.htm) voor meer informatie.

## Extracten vernieuwen vanuit Tableau Desktop

Tableau Desktop\-gebruikers kunnen extracten vernieuwen die ze publiceren en waarvan ze de eigenaar zijn.Ze kunnen dit op de volgende manieren doen:

- Op het moment van publicatie: wanneer een auteur een werkmap of databron publiceert die een extract gebruikt, kan die auteur deze toevoegen aan het vernieuwingsschema van de server.De vernieuwing kan volledig of incrementeel zijn.
    
    Incrementele vernieuwingen verwijzen naar een kolom in het extract met het datatype datum, datum/tijd of geheel getal, zoals een tijdstempel.Tableau gebruikt deze kolom om nieuwe rijen te identificeren die aan het extract moeten worden toegevoegd.Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#extracting_refresh.htm) en [Extractvernieuwingen plannen terwijl u een werkmap publiceert](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#publish_workbooks_schedules.htm) in de Tableau Help voor meer informatie.
- **Gebruikersinterface:** in Tableau Desktop kunt u de opdrachten Vernieuwen vanuit bron, Data uit bestand toevoegen en Data uit databron toevoegen gebruiken om een aanvulling te uploaden of een extract op Tableau Server te vernieuwen.Een gebruiker kan dit doen als Tableau Server niet over voldoende referenties beschikt om toegang te krijgen tot de volledige data.Zie [Extracten bijwerken op Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#extracting_push.htm) in de Tableau Help voor meer informatie.
- **Opdrachtregelprogramma Data-extract:** het opdrachtregelprogramma Data-extract wordt geïnstalleerd met Tableau Desktop.U kunt het gebruiken om een gepubliceerd extract aan te vullen of te vernieuwen.Zie [Tableau-opdrachtregelprogramma voor data-extractie](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#extracting_TDE.htm) in de Tableau Help voor meer informatie.

## Andere artikelen in deze sectie