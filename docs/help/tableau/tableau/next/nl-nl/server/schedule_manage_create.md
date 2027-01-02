---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 609665b7eff7f02d378aed36ca833be6df0d127246cef4735dd5cceb43e25c36
title: Een planning maken of wijzigen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/schedule_manage_create.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9403edee936a3762f20a1c6bb9181b57468f436f0f6e1a90921156e4b614f14
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een planning maken of wijzigen

De pagina Planningen is alleen toegankelijk voor Tableau Server-beheerders. Op deze pagina ziet u een lijst met planningen, waaronder de naam ervan, het type, waarvoor deze bedoeld zijn (het bereik), het aantal taken, het gedrag (gelijktijdige verwerking of achter elkaar) en wanneer deze gepland zijn om te worden uitgevoerd.

**Opmerking**: als u aangepaste planningen voor abonnementen op een of meer sites inschakelt, kunnen gebruikers de planningen voor hun abonnementen op die sites beheren. Zie [Aangepaste planningen voor abonnementen inschakelen](https://help.tableau.com/v0.0/server/nl-nl/schedule_enable_custom.htm) voor meer informatie.

## Een nieuw schema maken

1. Klik op een site op Planningen.
2. Klik op **Nieuwe planning**.

![Een dialoogvenster voor het maken van een schema met de sitestatus, analyse en instellingen. Een lijst met opties voor de sitestatus bevat een achtergronddashboard, statistieken over ongebruikte inhoud en op login gebaseerd licentiegebruik.](/tableau/next/nl-nl/server/nl-nl/Img/new-schedule-create.png)

4. Geef een beschrijvende Naam op voor de planning.
5. Selecteer een **Taaktype** dat de planning moet verwerken: extracten vernieuwen, flows uitvoeren of abonnementen leveren.
6. U kunt een standaardprioriteit opgeven van 1 tot 100, waarbij 1 de hoogste prioriteit is. Dit is de prioriteit die standaard aan de taken wordt toegewezen. Als er twee taken in de wachtrij staan, beoordeelt de backgrounder de taakprioriteit voor extractvernieuwingen en flows, en de planningsprioriteit voor abonnementen om te bepalen welke taak het eerst wordt uitgevoerd. Zie [Hoe prioriteiten worden toegekend aan geplande servertaken](https://help.tableau.com/v0.0/server/nl-nl/task_prioritization.htm) voor meer informatie.
7. Uitvoering: kies of de taken van een schema tegelijk of achter elkaar moeten worden uitgevoerd. Schema's die parallel worden uitgevoerd, worden in alle beschikbare Backgrounder-processsen uitgevoerd, zodat ze sneller kunnen worden voltooid.
    
    **Opmerking:** planningen voor dezelfde werkmap worden altijd in serie (achter elkaar) uitgevoerd, zelfs als u deze optie op parallel instelt.
8. Maak de planning af. U kunt kiezen uit per uur, dagelijks, wekelijks of maandelijks. De **Frequentie** wordt automatisch ingevuld op basis van de keuzes die u maakt.
    
    ![Een navigatiemenu met sitestatus, analyses en instellingen. Een lijst met opties voor de sitestatus bevat een achtergronddashboard, statistieken over ongebruikte inhoud en op login gebaseerd licentiegebruik.](/tableau/next/nl-nl/server/nl-nl/Img/new-schedule-monthly.png)
9. Klik op Create (Maken).

## Een bestaande planningen wijzigen

1. Navigeer naar de pagina Planningen.
2. Selecteer een bestaande planning, klik op de vervolgkeuzepijl Acties en selecteer vervolgens **Instellingen bewerken**.
    
    ![Een lijst met geplande vernieuwingen van extracties met de mogelijkheid om instellingen te bewerken, nu uit te voeren, de naam te wijzigen of te verwijderen.](/tableau/next/nl-nl/server/nl-nl/Img/sched8.png)
3. Voltooi het bewerken van de planning en klik op Opslaan.

## Regels voor het maken of wijzigen van planningen

Hieronder staan de regels die u moet volgen bij het maken van nieuwe planningen of het wijzigen van bestaande planningen.

**Opmerking:** als u bestaande planningen heeft die niet aan deze regels voldoen, moet u deze dienovereenkomstig aanpassen. Als u dit niet doet, kan dit leiden tot onverwacht gedrag en worden de taken mogelijk niet op het geplande tijdstip uitgevoerd.

- Planningen die elke 15 of 30 minuten worden uitgevoerd, moeten een begin- en eindtijd op het hele uur hebben. Voorbeelden van op het hele uur: 05:00 tot 06:00 uur.

- Dagelijkse planningen moeten bij elke herhaling dezelfde begin- en eindminuut hebben. Bijvoorbeeld van 10:35 uur tot 16:35 uur. Het uur kan wel verschillen. Als de dagplanning echter zodanig is ingesteld dat deze maar één keer per dag wordt uitgevoerd, is er alleen een begintijd nodig en geen eindtijd.

## Zie ook

[Taken beheren](https://help.tableau.com/v0.0/server/nl-nl/task.htm)

[Extractvernieuwingsschema's](https://help.tableau.com/v0.0/server/nl-nl/publish.htm)

[Flowtaken plannen](https://help.tableau.com/v0.0/server/nl-nl/prep_conductor_schedule_flow_task.htm)