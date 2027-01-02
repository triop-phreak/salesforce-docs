---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3acca6325d5a349ab55c0d501b09e52e5de4ad7525e11d0fdd66fbd81cc66915
title: Backup e ripristino
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/v0.0/blueprint/it-it/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4aca35f8e6b1aa65ca16ab6f37a009fac30ea0a3aa37dff44febbdb877ad4394
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Passa al contenuto principale](#main-content)

# Backup e ripristino

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questo argomento si riferisce solo a Tableau Server.

Un amministratore di Tableau Server deve eseguire ogni giorno il backup di Tableau Server e dei suoi dati. Queste operazioni possono contribuire a minimizzare le perdite nell’uso di Tableau Server. Utilizzerai lo strumento Tableau Services Manager (TSM), a riga di comando, per eseguire il backup e il ripristino dei dati di Tableau, compreso il database PostgreSQL di Tableau Server in cui sono archiviate i metadati delle cartelle di lavoro e degli utenti, i file dell’estrazione dati, i dati di configurazione del server e i file di log ([Windows](https://help.tableau.com/current/server/it-it/db.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/db.htm)). A partire dalla 2018.2, le versioni di Tableau Server per Windows e per Linux utilizzano TSM.