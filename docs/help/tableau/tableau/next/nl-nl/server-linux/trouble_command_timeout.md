---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef3fcd42408d6228ee8c593b919b17503ee0bf58ab1d08817f2b9db2b243da4c
title: Time-out van Tableau Services Manager (TSM)-opdracht
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f4a8ea1a1c6e32da34bd7fa6e141e1a78921c95d8720182e6f05671aac2ac5c
description: Understand TSM command timeouts caused by repository failover.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Time-out van Tableau Services Manager (TSM)-opdracht

Wanneer Tableau Server is geconfigureerd met twee instanties van de opslagplaats en er een failover naar de back-upopslagplaats plaatsvindt, probeert TSM de oorspronkelijke opslagplaats opnieuw te starten, zodat deze beschikbaar is als back-up. Als dit om welke reden dan ook niet mogelijk is, kunnen daaropvolgende TSM-opdrachten mislukken vanwege time-outs tijdens het wachten totdat de oorspronkelijke opslagplaats is hersteld.

Dit kan de volgende opdrachten treffen:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Als een van deze opdrachten mislukt en u een opslagplaats hebt die niet wordt hersteld, verwijdert u de opslagplaats uit de servertopologie, past u de in behandeling zijnde wijzigingen toe en voegt u de opslagplaats opnieuw toe.