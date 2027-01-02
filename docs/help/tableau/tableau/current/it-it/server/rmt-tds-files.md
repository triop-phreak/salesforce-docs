---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a57940db83d07a1c81eb35a3ace7ff581cd73a800863017a23ed57ad4ec189fe
title: Esplorare i dati di monitoraggio tramite i file delle origini dati di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-tds-files.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-tds-files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 395aacb9112674a2827db4d430f486f6ae177a2c6945a7a9126b71632d56059f
description: Explore Resource Monitoring Tool monitoring data using Tableau data source files.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Esplorare i dati di monitoraggio tramite i file delle origini dati di Tableau

Tableau Resource Monitoring Tool include grafici predefiniti che puoi utilizzare per monitorare e analizzare l’integrità e le prestazioni di Tableau Server.I dati sfruttati da Tableau Resource Monitoring Tool possono essere scaricati come file di origine dati di Tableau (.tds) per l’esplorazione all’interno di Tableau Desktop.Puoi scaricare i file .tds dal menu **Admin** utilizzando l’interfaccia Web di Resource Monitoring Tool.Questo metodo funziona sia configurazioni di repository locale ed esterno.

![Menu a discesa di amministrazione in Tableau Server.](/tableau/current/it-it/server/it-it/Img/rmt-tds-menu.png)

Di seguito è riportato un elenco dei file di origine dati di Tableau (.tds) che puoi scaricare:

- **Attività in background**: include informazioni sulle attività pianificate di gestione componenti in background come aggiornamenti delle estrazioni, sottoscrizioni e flussi.
- **Query sui dati**: informazioni su tutte le query eseguite da Tableau Server.
- **Richieste gateway**: richieste HTTP gestite da Tableau Server, inclusi i dettagli delle sessioni di VizQL Server.
- **Eventi imprevisti**: eventi imprevisti registrati da Resource Monitoring Tool.
- **Prestazioni del server**: informazioni su processi e hardware di Tableau Server raccolte da Resource Monitoring Tool.
- **Entità di Tableau**: informazioni su siti, progetti, cartelle di lavoro e viste di Tableau Server raccolte da Resource Monitoring Tool.

## Requisiti

- La crittografia utilizzata è SCRAM-SHA-256, supportata da Tableau Desktop 2020.4 e versioni successive.

## Consentire l’accesso al database PostgreSQL di Resource Monitoring Tool

Il file dell’origine dati di Tableau (.tds) contiene una connessione al database PostgreSQL di Resource Monitoring Tool.Prima di connetterti a un file .tds scaricato, devi abilitare l’utente `readonly` per l’accesso al database PostgreSQL di Resource Monitoring Tool.Dopo aver consentito l’accesso all’utente `readonly`, è quindi possibile utilizzare il nome utente e la password di `readonly` per connettersi al database PostgresSQL di Resource Monitoring Tool dal file .tds in Tableau Desktop.

### Resource Monitoring Tool versione 2022.3 e successive:

#### Resource Monitoring Tool con repository locale:

1. Nel computer del server RMT abilita l’accesso al database PosgreSQL di Resource Monitoring Toolper l’utente `readonly`:
    
    `rmtadmin data-access ReadOnly`
2. Riavvia il database PostgreSQL di Resource Monitoring Tool per rendere effettive le modifiche alla configurazione:
    
    `rmtadmin restart --db`
3. Recupera la password per l’utente `readonly`:
    
    `rmtadmin get db.readOnlyPassword`

#### Resource Monitoring Tool con repository esterno:

Per consentire l’accesso da Tableau Desktop, devi configurare l’istanza RDS.Recupera il nome utente e la password per il database PostgreSQL di Resource Monitoring Tool e utilizzali per scaricare i file .tds.Per maggiori informazioni consulta la [documentazione sul sito di AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ConnectToPostgreSQLInstance.html).

### Resource Monitoring Tool versione 2022.2 e precedenti:

1. Apri il file `postgresql.conf` in un editor di testo.Per impostazione predefinita, il file si trova in: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`.
2. Aggiorna `Listen_addresses = 'localhost'` in `Listen_addresses = '*'`.
    
    **Nota:** devi rimuovere il simbolo di cancelletto ('`#`') da questa riga.
3. Apri il file `pg_hba.conf` in un editor di testo.Questo file si trova anche nella stessa directory del file `postresql.conf`.Per impostazione predefinita il file si trova in: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\data\postgresql<version>`.
4. Aggiungi i seguenti elementi alla fine del file `pg_hba.conf` e quindi salva il file:
    
    `host all all 0.0.0.0/0 scram-sha-256`
    
    `host all all ::/0 scram-sha-256`
5. Riavvia il database PostgreSQL di Resource Monitoring Tool per rendere effettive le modifiche alla configurazione:
    
    `rmtadmin restart --db`
6. Recupera la password per l’utente `readonly`:
    
    `rmtadmin get db.readOnlyPassword`

## Connettersi ai file .tds di RMT da Tableau Desktop

Dopo aver abilitato l’accesso al database PostgreSQL di Resource Monitoring Tool per l’utente `readonly`, puoi connetterti ai file .tds scaricati da Tableau Desktop.

1. In Tableau Desktop vai a **File > Apri** e seleziona il file .tds scaricato dall’interfaccia Web di Resource Monitoring Tool.
    
    **Nota:** potrebbe essere necessario installare i driver del database PostgreSQL.Scarica i driver da [www.tableau.com/it-it/support/drivers](http://www.tableau.com/it-it/support/drivers).
    
    Se Tableau Desktop non si connette automaticamente al database Postgres di Resource Monitoring Tool dopo aver aperto il file .tds, potrebbe essere necessario inserire manualmente nome utente e password dell’utente `readonly` nella finestra di modifica della connessione in Tableau Desktop.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo del server **Scarica file TDS**.