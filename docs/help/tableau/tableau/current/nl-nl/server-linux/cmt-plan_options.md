---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23a352bf806c579f3e3a613d67d71f80572c2f55e95840286821564d2e8ac5e9
title: "Migratieplannen: Planopties"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3b4b08467a6ab0eee8e2265d605a4fa16c88cd60c8eab4ab544b131b88b18ac
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migratieplannen: Planopties

De laatste stap voor het maken van een migratieplan in de Content Migration Tool van Tableau is het configureren van de planopties.

## Stap 1: Opties configureren

![Instellingen voor planopties, waaronder vernieuwingsextracten, foutbehandeling en automatische aanmaak van schema's](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-options02.png)

De Plan Name is de naam van het plan zoals het zal worden weergegeven in Content Migration Tool. We raden aan om een gebruiksvriendelijke naam te gebruiken voor het plan.

De onderstaande opties zijn beschikbaar:

- Refresh Extracts After Migration: Indien geselecteerd, worden dataextracten onmiddellijk na de migratie vernieuwd als Content Migration Tool detecteert dat ze tijdens de migratie zijn gewijzigd. Klik op de Filter \-link om specifieke extracten uit te sluiten. Zie [Extractvernieuwingen uitsluiten](#exclude-extract-refreshes) hieronder voor meer informatie.
- Automatically create Extract Refresh Schedules that do not Exist: Maakt automatisch bestemmingsextractieplanningen die niet bestaan. Indien niet aangevinkt, worden bronplanningen die niet bestaan op de server van de bestemming niet gekopieerd.
- Continue Migration if Workbook or Data Source Fails: Indien aangevinkt, zullen fouten bij het migreren van een werkmap of databron er niet voor zorgen dat de migratie wordt gestopt. De fouten worden gelogd en de migratie gaat door. Fouten tijdens het versiebeheer zullen de migratie altijd stopzetten.
- Ga door met de migratie als het in kaart brengen van machtigingen of eigendom mislukt: Indien aangevinkt, zullen fouten bij het kopiëren van machtigingen of eigendom er niet voor zorgen dat de migratie wordt gestopt. De fouten worden gelogd en de migratie gaat door.

### Extractvernieuwingen uitsluiten

Door op het Filter naast Extracten vernieuwen na migratie te klikken, kunt u de werkmappen of gepubliceerde databronnen kiezen die niet automatisch worden vernieuwd. Gebruik de pijlknoppen om de items te selecteren die u wilt uitsluiten en klik opOK.

![Versiebeheer voor het archiveren van werkmappen en gepubliceerde databronnen, en de locatie waar deze moeten worden gearchiveerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-options-exclude-extract-refresh.png)

## Stap 2: Versiebeheer

Met deze opties kunt u voorkomen dat de bestaande werkmappen op de bestemmingssite verloren gaan, omdat deze mogelijk worden vervangen door de gemigreerde werkmappen.

![Versiebeheer voor het archiveren van werkmappen en gepubliceerde databronnen, en de locatie waar deze moeten worden gearchiveerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-options-version-control.png)

Selecteer Enable om vorige versies van uw inhoud op te slaan. U kunt ervoor kiezen om werkmappen en/of gepubliceerde databronnen te archiveren. Zodra versiebeheer is ingeschakeld, moet u een project selecteren uit het menu Archive To, waarin alle projecten in uw bestemmingssite. We raden u aan een afzonderlijk archiefproject te maken om uw versiebeheerinhoud op te slaan. Klik op de knop Vernieuwen om alle projecten weer te geven die op de site zijn toegevoegd of gewijzigd.

## Stap 3: Plan opslaan

Nadat u de planopties hebt geselecteerd, klikt u op Save Plan om het plan op te slaan voor later gebruik. Het plan wordt opgeslagen in de map `Documents\Tableau Content Migration Tool Plans` op uw lokale computer.

## Stap 4: Doorgaan met de volgende stap

Als u klaar bent, klikt u op Verify & Run om de planningsfase te beëindigen en de uitvoering van het plan voor te bereiden.

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.