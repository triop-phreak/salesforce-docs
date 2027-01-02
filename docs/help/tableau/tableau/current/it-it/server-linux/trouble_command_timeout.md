---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 107be027f648eb1e4de3462996b78f9c8fa2ac4f7ecf2951f55a97c00632ae01
title: Timeout del comando Tableau Services Manager (TSM)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trouble_command_timeout.htm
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