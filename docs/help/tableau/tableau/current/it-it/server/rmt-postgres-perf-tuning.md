---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99a9829aac83f2efd1b9f5f187f6a083015dba65073bea1839f17e668797b209
title: "Modifiche hardware al server RMT: ottimizzazione del database PostgreSQL"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0048fb75b82b1d301ee9d9ad40f90cb9349ae6e8bd9a5824d9df95be40265318
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Modifiche hardware al server RMT: ottimizzazione del database PostgreSQL

Talvolta potrebbe essere necessario eseguire l’upgrade o modificare l’hardware del computer in cui è installato il server RMT. Ogni volta che si apportano modifiche hardware, in particolare alla memoria e alla CPU, sarebbe utile ottimizzare il database PostgreSQL sottostante installato con il server RMT.

Quando si installa il server RMT, il programma di installazione configura il database PostgreSQL per ottimizzare l’utilizzo dell’hardware disponibile nel computer. Le ottimizzazioni di esempio includono la gestione del buffer e la dimensione della cache. Quando si modifica l’hardware del computer, questo potrebbe influire sulle prestazioni.

Utilizza la procedura seguente per verificare che la configurazione sia aggiornata in modo da riflettere la modifica dell’hardware:

1. Apri un prompt dei comandi di PowerShell. Esegui come amministratore.
2. Passa alla directory dei prerequisiti in Tableau Resource Monitoring Tool. Per impostazione predefinita, si trova in: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Esegui questo comando:
    
    `.\tunePostgres.psl`
    
    Verrà visualizzato un messaggio che indica che il file di configurazione è stato aggiornato. Verrà inoltre indicato che è necessario riavviare il servizio PostgreSQL per rendere effettive le modifiche. Gli aggiornamenti del file di configurazione non comportano tempi di inattività del server.
4. Riavvia il database PostgreSQL. Puoi eseguire questa operazione durante l’orario non lavorativo, quando lo Resource Monitoring Tool non è in uso.