---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8198b27616040387be9fc253b6f8d988468215b343d67d99ad883ed8dc79a5d
title: Timeout del comando Tableau Services Manager (TSM)
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/trouble_command_timeout.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4178c0e31455be633877a8fcb4185ce95764ab178e33458c0fb8dbcd559b3259
description: Understand TSM command timeouts caused by repository failover.
---
[Passa al contenuto principale](#main-content)

# Timeout del comando Tableau Services Manager (TSM)

Quando Tableau Server è configurato con due istanze del repository e si verifica un failover nel repository di backup, TSM tenta di riavviare il repository originale in modo che sia disponibile come backup. Se non è possibile eseguire questa operazione per qualsiasi motivo, i successivi comandi TSM possono non riuscire a causa di timeout durante il ripristino del repository originale.

I comandi che possono essere interessati includono:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Se uno di questi comandi ha esito negativo e disponi di un repository che non viene ripristinato, rimuovi il repository dalla topologia del server, applica le modifiche in sospeso e riaggiungilo.