---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a55243b5023208d6346cf297c6f67bebae0c5c2f447346e19679925e2a774ad5
title: "Stap 3: schema's voor flowtaken maken"
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0bfc5eb7c9445c3b09efaf4a90be09383b667f99cff97ae79d549eb83e72792
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 3: schema's voor flowtaken maken

## Een nieuw schema maken:

1. Klik op het tabblad **Schema's** en klik op **Nieuw schema**.
    
    ![Het tabblad Schema's in Tableau Server of Tableau Cloud met de knop Nieuwe schema's.](/tableau/next/nl-nl/server-linux/nl-nl/Img/prep_conductor_schedules.png)
2. Voer de volgende informatie in het dialoogvenster **Nieuw schema** in en klik op **Maken**.
    
    - **Naam:** voer een beschrijvende naam in voor het schema. Meestal omvat dit een beschrijving van de schemafrequentie.
    - **Type:** selecteer Flow als taaktype.
    - **Prioriteit:** u kunt een standaardprioriteit definiëren van 1 tot 100, waarbij 1 de hoogste prioriteit is. Deze waarde wordt standaard aan de taken toegewezen. Als er twee taken in de wachtrij staan, wordt de taak met de hoogste prioriteit als eerste uitgevoerd. Als er geen taakprioriteit is toegewezen, is de standaardwaarde 0. Dit is de hoogste prioriteit. Alleen beheerders kunnen de taakprioriteit wijzigen. Zie [Hoe prioriteiten worden toegekend aan geplande servertaken](https://help.tableau.com/current/server/nl-nl/task_prioritization.htm) voor meer informatie.
    - **Uitvoering:** kies of een schema parallel of opeenvolgend wordt uitgevoerd. Schema's die parallel worden uitgevoerd, worden in alle beschikbare Backgrounder-processsen uitgevoerd, zodat ze sneller kunnen worden voltooid.
    - Gekoppelde taken (versie 2021.3 en hoger): schakel het selectievakje in als het schema kan worden gebruikt om flows zo te plannen dat ze opeenvolgend worden uitgevoerd. Voor gekoppelde taken is de uitvoeringsmethode Parallel vereist.
        
        Vanaf versie 2022.1 is deze optie standaard ingeschakeld. In eerdere versies moet de serverbeheerder eerst gekoppelde taken voor de server inschakelen voordat u schema's zo kunt configureren dat gekoppelde taken worden ondersteund. Zie [Stap 2: flowinstellingen configureren voor Tableau Server](https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_configure_server_site_settings.htm) voor meer informatie.
    - **Frequentie:** u kunt kiezen voor een uurlijks, dagelijks, wekelijks of maandelijks schema.
        
        ![Het dialoogvenster Schema maken in Tableau Server.](/tableau/next/nl-nl/server-linux/nl-nl/Img/prep_conductor_new_schedule.png)

## Volgende stap

[Stap 4: invoer- en uitvoerlocaties in een acceptatielijst opnemen](https://help.tableau.com/v0.0/server-linux/nl-nl/prep_conductor_configure_network_shares.htm)

### Wie kan dit doen?

Tableau Server-beheerders kunnen schema's maken en wijzigen. Schema's worden op serverniveau gemaakt en zijn van toepassing op alle sites op een server.