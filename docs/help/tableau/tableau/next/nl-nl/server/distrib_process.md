---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b03587512e0f540d503dfe7480aadfb4572ad9714f2c8497c1698e5cd11ec33
title: Limieten voor serverprocessen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd18970cb7c87ebb415e20a7f63788e4b4428dbc7b8f3aef93683640c050b85f
description: Change server process instance limits using the service.max_procs configuration option.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Limieten voor serverprocessen

Wanneer u processen voor Tableau Server opnieuw configureert, is er een limiet voor het vergroten van het aantal procesinstanties. De limiet is standaard ingesteld op acht. Als uw machine voldoende RAM- en CPU-kernen heeft en u deze limiet wilt overschrijden, kunt u de limiet wijzigen met behulp van de configuratieoptie `service.max_procs`. Voor elke procesinstantie raadt Tableau aan dat de machine waarop het proces wordt uitgevoerd minimaal 1 GB RAM en 1 logische CPU-kern heeft.

U wijzigt als volgt het maximumaantal toegestane processen:

1. Typ de volgende opdracht, waarbij `number` het maximumaantal procesinstanties is dat u wilt toestaan:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Bijvoorbeeld:
    
    `tsm configuration set -k service.max_procs -v 10`
2. Typ vervolgens:
    
    `tsm pending-changes apply`
    
    Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/v0.0/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.