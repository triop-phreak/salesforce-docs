---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96541253e588a38af9689396e411d3b7eb2c23ffee5fd0d9e1818dddcf35253d
title: Vernieuwingsschema's opnieuw maken voor Tableau Cloud
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42366a2a6a9e7a6a0711637d9ddb57e25d84ca2ae377f600f7c34e1c86747dfc
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Vernieuwingsschema's opnieuw maken voor Tableau Cloud

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

## Nieuwe vernieuwingsschema's tot stand brengen voor extractdatabronnen

- Voor extractdatabronnen navigeert u naar de gepubliceerde of ingesloten databron in Tableau Cloud. Selecteer Extractvernieuwingen > Nieuwe extractvernieuwing > Selecteer een extractschema.
    
    Voor databronnen die Tableau Bridge vereisen, moet u ervoor zorgen dat Bridge is geconfigureerd voor de verbinding voordat extractvernieuwingen tot stand worden gebracht. Zie [Bridge gebruiken voor privé-Cloud-data](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm).

## Nieuwe vernieuwingsschema's tot stand brengen voor Tableau Prep-flows

Planningflows zijn alleen beschikbaar voor klanten van databeheer.

- Om nieuwe vernieuwingsschema's voor de Tableau Prep-flow tot stand te brengen, navigeert u naar de flow in Tableau Cloud. Selecteer Geplande taken > Nieuwe taak > Selecteer en configureer het schema. Doe hetzelfde voor alle gekoppelde taken. Zie [Flowtaken plannen](https://help.tableau.com/current/online/nl-nl/prep_conductor_schedule_flow_task.htm) voor meer informatie.

Aangepaste schema's voor flows worden niet ondersteund in Tableau Cloud.

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. **U bent hier**: Vernieuwingsschema's opnieuw maken voor Tableau Cloud
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm)