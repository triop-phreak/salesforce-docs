---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f524bb2f50df658eda4c226c3cc46695b545de103c41f46eaa45ebdf83b64042
title: "Stap 3: schema's voor flowtaken maken"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c53ffb0660b02831c2e88c5057137460f03ed1ddb12f37e2adbd3ca9d8c4fca
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 3: schema's voor flowtaken maken

## Een nieuw schema maken:

1. Klik op het tabblad **Schema's** en klik op **Nieuw schema**.
    
    ![Het tabblad Schema's in Tableau Server of Tableau Cloud met de knop Nieuwe schema's.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_schedules.png)
2. Voer de volgende informatie in het dialoogvenster **Nieuw schema** in en klik op **Maken**.
    
    - **Naam:** voer een beschrijvende naam in voor het schema. Meestal omvat dit een beschrijving van de schemafrequentie.
    - **Type:** selecteer Flow als taaktype.
    - **Prioriteit:** u kunt een standaardprioriteit definiëren van 1 tot 100, waarbij 1 de hoogste prioriteit is. Deze waarde wordt standaard aan de taken toegewezen. Als er twee taken in de wachtrij staan, wordt de taak met de hoogste prioriteit als eerste uitgevoerd. Als er geen taakprioriteit is toegewezen, is de standaardwaarde 0. Dit is de hoogste prioriteit. Alleen beheerders kunnen de taakprioriteit wijzigen. Zie [Hoe prioriteiten worden toegekend aan geplande servertaken](https://help.tableau.com/current/server/nl-nl/task_prioritization.htm) voor meer informatie.
    - **Uitvoering:** kies of een schema parallel of opeenvolgend wordt uitgevoerd. Schema's die parallel worden uitgevoerd, worden in alle beschikbare Backgrounder-processsen uitgevoerd, zodat ze sneller kunnen worden voltooid.
    - Gekoppelde taken (versie 2021.3 en hoger): schakel het selectievakje in als het schema kan worden gebruikt om flows zo te plannen dat ze opeenvolgend worden uitgevoerd. Voor gekoppelde taken is de uitvoeringsmethode Parallel vereist.
        
        Vanaf versie 2022.1 is deze optie standaard ingeschakeld. In eerdere versies moet de serverbeheerder eerst gekoppelde taken voor de server inschakelen voordat u schema's zo kunt configureren dat gekoppelde taken worden ondersteund. Zie [Stap 2: flowinstellingen configureren voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_server_site_settings.htm) voor meer informatie.
    - **Frequentie:** u kunt kiezen voor een uurlijks, dagelijks, wekelijks of maandelijks schema.
        
        ![Het dialoogvenster Schema maken in Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/prep_conductor_new_schedule.png)

## Volgende stap

[Stap 4: invoer- en uitvoerlocaties in een acceptatielijst opnemen](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_configure_network_shares.htm)

### Wie kan dit doen?

Tableau Server-beheerders kunnen schema's maken en wijzigen. Schema's worden op serverniveau gemaakt en zijn van toepassing op alle sites op een server.