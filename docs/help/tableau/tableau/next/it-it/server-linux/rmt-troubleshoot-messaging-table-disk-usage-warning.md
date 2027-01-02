---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21c3558191e7759cff3af76e1ee5458594efa20070d060247e5f6febedb0d507
title: Risolvere i problemi relativi agli avvisi sull’utilizzo dello spazio su disco nelle tabelle di messaggistica
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 368f7cefd8599552a187f1ed7aad99ef308c89af9afddfbea0646576175cf1d6
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi relativi agli avvisi sull’utilizzo dello spazio su disco nelle tabelle di messaggistica

In alcune rare situazioni potrebbe essere visualizzato un avviso relativo all’utilizzo dello spazio su disco nella riga di comando dopo aver eseguito il comando `rmtadmin status`:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Viene visualizzato un messaggio quando lo spazio su disco raggiunge o supera la soglia di avviso di 4 GB.

Il database solitamente pulisce automaticamente le tabelle non necessarie, ma se viene visualizzato questo avviso, procedi come segue per pulire manualmente le tabelle:

1. Arresta il server RMT:
    
    rmtadmin stop
2. Avvia il servizio database:
    
    rmtadmin start --db
3. Pulisci le tabelle non necessarie:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Avvia il server RMT:
    
    rmtadmin start

## Chi può farlo

Per eseguire i comandi necessari, devi essere un amministratore Resource Monitoring Tool.