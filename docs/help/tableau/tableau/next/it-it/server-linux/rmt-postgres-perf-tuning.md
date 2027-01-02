---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 869a48875de0b33d1defaf66c4aea8480cc76c99d3f70ed94a9a9c4990c36d28
title: "Modifiche hardware al server RMT: ottimizzazione del database PostgreSQL"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e02e62246211b635fa3c4add4265814fee7c6ee6dc02c66316577cefe61b284f
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Modifiche hardware al server RMT: ottimizzazione del database PostgreSQL

Talvolta potrebbe essere necessario eseguire l’upgrade o modificare l’hardware del computer in cui è installato il server RMT. Ogni volta che si apportano modifiche hardware, in particolare alla memoria e alla CPU, sarebbe utile ottimizzare il database PostgreSQL sottostante installato con il server RMT.

Quando si installa il server RMT, il programma di installazione configura il database PostgreSQL per ottimizzare l’utilizzo dell’hardware disponibile nel computer. Le ottimizzazioni di esempio includono la gestione del buffer e la dimensione della cache. Quando si modifica l’hardware del computer, questo potrebbe influire sulle prestazioni.

Utilizza la procedura seguente per verificare che la configurazione sia aggiornata in modo da riflettere la modifica dell’hardware:

1. Connettiti al server RMT come utente con accesso sudo completo.
2. Passa alla directory "master" ed esegui questo comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Verrà visualizzato un messaggio che indica che il file di configurazione è stato aggiornato. Verrà inoltre indicato che è necessario riavviare il servizio PostgreSQL per rendere effettive le modifiche. Gli aggiornamenti del file di configurazione non comportano tempi di inattività del server.
3. Riavvia il database PostgreSQL. Puoi eseguire questa operazione durante l’orario non lavorativo, quando lo Resource Monitoring Tool non è in uso.