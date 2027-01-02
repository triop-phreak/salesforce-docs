---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 786d38de8c4584df31a366f06077e693023013845145a446a959757d9082e990
title: Tableau Server - Pre-flightcontrole
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a63dc4dedea697c9fafec05ea3b44188c3a88da4b588ec7514dc22a41269737c
description: Run the Tableau Server pre-flight check before upgrades.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Pre-flightcontrole

De pre-flightcontrole (PFC) werd geïntroduceerd in versie 2020.3.0 van Tableau Server op Windows en voert basiscontroles uit van belangrijke systeemconfiguraties om veelvoorkomende installatie- en upgradeproblemen te voorkomen.

- Installeren: tijdens de installatie van Tableau Server op Windows worden de machtigingen voor de installatiedirectory en de datadirectory gecontroleerd. Als uit deze controle blijkt dat de machtigingen niet toereikend zijn om Tableau Server succesvol uit te voeren, mislukt de installatie niet, maar worden eventuele fouten wel vastgelegd in het Beheercontroller-logboek.
- Upgraden: tijdens de upgrade van Tableau Server op Windows, wanneer u het `upgrade-tsm.cmd`\-script uitvoert, worden de machtigingen voor de installatie- en datadirectory's gecontroleerd en wordt geverifieerd of de poorten die nodig zijn voor specifieke services beschikbaar zijn. Eventuele machtigingsproblemen worden vastgelegd in het `app-upgrade.log`\-logboek maar blokkeren de upgrade niet. Poortconflicten stoppen het upgradeproces voordat de initialisatie begint, zodat u het probleem kunt oplossen. Omdat dit gebeurt _voor_ de initialisatie van de nieuwe versie, kunt u uw bestaande versie blijven gebruiken terwijl u het probleem onderzoekt en vervolgens het `upgrade-tsm`\-script opnieuw uitvoeren.

## tsm pre-flight check-opdrachten

Met twee tsm-opdrachten kunt u machtigingen en poorten controleren voordat u een upgrade uitvoert, en eventuele problemen oplossen:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/nl-nl/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`