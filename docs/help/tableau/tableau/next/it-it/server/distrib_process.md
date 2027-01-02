---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73d07182e227bde88aad20c0e1d0077ba402fd778cea66a6b1a6a1b57fcceb6d
title: Limiti processo del server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6db31f8e004359e1260ffe801aeeecce4c9ccd658e121c81e0b0689d560c6a60
description: Change server process instance limits using the service.max_procs configuration option.
---
[Passa al contenuto principale](#main-content)

# Limiti processo del server

Quando riconfiguri i processi per Tableau Server, esiste un limite per l’aumento del numero di istanze di processo. Per impostazione predefinita, tale limite è impostato su otto. Se il computer dispone di RAM e core CPU a sufficienza e vuoi superare questo limite, puoi modificarlo utilizzando l’opzione di configurazione `service.max_procs`. Per ogni istanza di processo, è consigliabile che il computer che esegue il processo disponga di almeno 1 GB di RAM e di 1 core di CPU logica.

Per modificare il numero massimo di processi consentiti:

1. Digita il comando seguente, in cui `number` è il numero massimo di istanze di processo che desideri consentire:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Ad esempio:
    
    `tsm configuration set -k service.max_procs -v 10`
2. Tipo successivo:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/v0.0/server/it-it/cli_pending-changes.htm#pending-changes-apply).