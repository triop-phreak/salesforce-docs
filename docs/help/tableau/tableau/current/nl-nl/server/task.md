---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2dee784ec7b9db7c3c120a49704a01c2fd0ca777f3931a14bfb46847c0d7271
title: Taken beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/task.md
canonical_url: https://help.tableau.com/current/server/nl-nl/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba64f0823818aaefb94791bcb2efca776961a36dcf5e9fca07ac103d6a770617
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Taken beheren

Beheerders kunnen de prioriteit van geplande extractvernieuwingen ten opzichte van andere servertaken wijzigen, extracten handmatig vernieuwen of hun planningen verwijderen. Ze kunnen ook de prioriteit van flowplanningen wijzigen.

## Vernieuwingstaken beheren

1. Meld u aan bij de site met de planningen die u wilt beheren en klik vervolgens op Taken.
2. Selecteer een of meer geplande extractvernieuwingen.
3. Voer vanuit het menu Acties een van de volgende handelingen uit:
    
    - Selecteer Planning wijzigen en kies een nieuwe planning uit de lijst.
    - Selecteer Nu uitvoeren om handmatig te vernieuwen.
        
        **Opmerking:** als een extract geen geplande vernieuwing heeft, kunt u de op aanvraag vernieuwen via de pagina Dataverbindingen.
    - Selecteer Prioriteit wijzigen en voer een getal imn tussen 1 en 100 om het extract hoger of lager in de prioriteitenlijst te plaatsen.
        
        ![Een dialoogvenster voor het wijzigen van de prioriteit van een geselecteerde extractvernieuwing.](/tableau/current/nl-nl/server/nl-nl/Img/sched5.png)
    - Selecteer Verwijderen om de planning voor de geselecteerde databronnen volledig te verwijderen.

## Flowtaken beheren

Beheerders kunnen de frequentie voor een flowplanning wijzigen, de prioriteit wijzigen, een planning voor een flow bewerken of de flow handmatig uitvoeren, allemaal op de pagina Taken.

1. Meld u aan bij de site met de planningen die u wilt beheren en klik vervolgens op Taken.
2. Selecteer op het tabblad Flow een of meerdere flows die u wilt beheren.
3. Voer vanuit het menu Acties een van de volgende handelingen uit:
    
    - Klik op Nu uitvoeren om de flows handmatig uit te voeren.
    - Selecteer Taak bewerken om de flowtaak te bewerken.
    - Selecteer Planning wijzigen, kies een nieuwe planning uit de lijst en selecteer vervolgens Frequentie wijzigen.
    - Selecteer Prioriteit wijzigen en voer een getal in tussen 1 en 100 om de flowuitvoering hoger of lager in de prioriteitenlijst te plaatsen.
        
        ![Dialoogvenster Prioriteit wijzigen.](/tableau/current/nl-nl/server/nl-nl/Img/prep_schedule_tasks_change_priority.png)
    - Selecteer Verwijderen om de planning voor de geselecteerde flows volledig te verwijderen.

## Zie ook

[Planning van extractvernieuwing en foutmeldingen inschakelen](https://help.tableau.com/current/server/nl-nl/schedule_enable.htm)