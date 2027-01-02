---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4e45198c8879ef83f35115e507bbbca79d397c059b303740a3f9a00be6c2950
title: Limiti processo del server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08647f0c06afbe6d22e711269eeb9c29b320cefc8aafb17a94fc7c48174133db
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
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).