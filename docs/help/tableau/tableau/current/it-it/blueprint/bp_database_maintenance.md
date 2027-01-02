---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 256ebd483b657da07c26973c15d088fa94e87219d091d4f1eef70ec06fcd79cc
title: Manutenzione del database
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd87fb6e2ca11683e6dc03a725b5c571fda8aa89e248ceb5f0a5f466fb3af39b
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Passa al contenuto principale](#main-content)

# Manutenzione del database

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questo argomento si riferisce solo a Tableau Server.

La manutenzione del database consente di liberare spazio nella distribuzione di Tableau Server eliminando i vecchi file, compresi i file di log, i file temporanei e le righe dalla tabella http\_requests. Se Tableau Server è in esecuzione in modalità distribuita, esegui il comando [tsm maintenance cleanup command](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) sul nodo in cui viene eseguito il processo del controller TSM. Per impostazione predefinita, il controller si trova sul nodo iniziale del cluster ([Windows](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm)).

Nota: se sono necessari dati storici in http\_requests per l’analisi di controllo, esegui un processo ETL dei dati dalla tabella http\_requests su un altro database prima di eseguire i comandi di pulizia. Se i comandi di pulizia fanno parte dello script di backup, i dati nella tabella http\_requests vengono troncati.