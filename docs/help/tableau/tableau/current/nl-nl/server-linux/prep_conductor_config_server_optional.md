---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73b7551d27ab00b5994fb2d926fb775e6201135edf372462d38e10b017ee18c3
title: "Stap 5: optionele serverconfiguratie"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_conductor_config_server_optional.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_config_server_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4eac7cafb840fc41586b9546db49a198c2ead597cf7267206e11cd493af2bfb3
description: Configure optional Tableau Server settings for flow timeouts and suspended tasks.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 5: optionele serverconfiguratie

De opties die in dit onderwerp worden beschreven, zijn niet vereist om het publiceren en plannen van flows in Tableau Server in te schakelen. U kunt ze gebruiken om uw omgeving aan uw wensen aan te passen.

## De time-outperiode voor flows instellen

U kunt tijdslimieten instellen voor de tijdsduur voor het uitvoeren van een flow. Zo voorkomt u dat volgende taken worden opgehouden vanwege vastgelopen taken. Met de volgende twee _tsm_\-opdrachten kunt u bepalen hoe lang een flowtaak kan worden uitgevoerd voordat de flowtaak op de achtergrond wordt geannuleerd. Deze twee opdrachten bepalen samen de totale time-outwaarde voor flowtaken.

De opdracht `backgrounder.default_timeout.run_flow` stelt het aantal seconden in voordat een taak voor flowuitvoering wordt geannuleerd.

Bijvoorbeeld:

`tsm configuration set -k backgrounder.default_timeout.run_flow -v <new value>`

`tsm pending-changes apply`

(Standaardwaarde: 14400 seconden of 4 uur)

Met de opdracht `backgrounder.extra_timeout_in_seconds` wordt het aantal seconden ingesteld boven de instelling in `backgrounder.querylimit` voordat een achtergrondtaak wordt geannuleerd. Deze instelling zorgt dat een vastgelopen job geen volgende jobs ophoudt. De instelling is van toepassing op de processen die worden vermeld in `backgrounder.timeout_tasks`.

Bijvoorbeeld:

`tsm configuration set -k backgrounder.extra_timeout_in_seconds -v <value>`

(Standaardwaarde: 1800 seconden of 30 minuten)

Controleer de beschikbare resources op de server waarop de flows worden uitgevoerd. Het is raadzaam dat u over een speciaal knooppunt voor Tableau Prep Conductor beschikt.

## De drempelwaarde instellen voor opgeschorte flowtaken

Standaard wordt een flowtaak opgeschort na vijf opeenvolgende mislukte flowtaken. Als u de drempelwaarde wilt wijzigen voor het aantal mislukte flowtaken dat mag plaatsvinden voordat deze worden opgeschort, gebruikt u de volgende tsm configuration set-opdracht:

`tsm configuration set -k backgrounder.flow_failure_threshold_for_run_prevention -v <number>`

Hiermee wordt de drempelwaarde ingesteld voor het aantal opeenvolgende mislukte flowtaken dat nodig is voordat de taken worden opgeschort. Dit is een serverbrede instelling.

### Wie kan dit doen?

Tableau Server-beheerders kunnen wijzigingen aanbrengen in serverconfiguraties.