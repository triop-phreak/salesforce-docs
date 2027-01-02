---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8870ffd8bfccfc69fc56fc1632fbeaf2afe1dad30761a2f7b024f4e6e8a72395
title: Connettività con Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/it-it/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef253c580496f184066f439ba343046d05285d2322ff95a3b50a220920f8ac56
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Connettività con Bridge

Quando le origini dati o le connessioni virtuali si connettono a dati in una rete privata che Tableau Cloud non è in grado di raggiungere direttamente, viene usato Tableau Bridge per facilitare la connettività.

## Tipi di connessione

Tableau Bridge supporta dati locali o dati in un cloud virtuale protetto dal firewall. I dati possono essere file CSV nella tua rete privata o dati archiviati in un data warehouse.

Per i dati cloud che Tableau Cloud può raggiungere direttamente, impostare le pianificazioni di aggiornamento con Tableau Cloud è quasi sempre la scelta migliore. Ad esempio, potresti essere in grado di connetterti a un database MySQL ospitato in una piattaforma cloud. In uno scenario di questo tipo, puoi impostare una pianificazione di aggiornamento per le estrazioni che si connettono a questo tipo di dati direttamente con Tableau Cloud.

**Aggiornamenti delle estrazioni**

Quando le origini dati o le connessioni virtuali utilizzano estrazioni per connettersi a dati in una rete privata, Bridge può essere usato per eseguire aggiornamenti pianificati di tali estrazioni. Gli aggiornamenti possono essere pianificati, nella maggior parte dei casi, dal proprietario dei contenuti come parte del processo di pubblicazione. Per i requisiti di aggiornamento delle estrazioni, consulta [Requisiti aggiuntivi per le connessioni di estrazione](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#conn_extract).

**Connessioni live**

Bridge supporta origini dati o connessioni virtuali con connessioni live a dati in una rete privata utilizzando una funzionalità denominata query live. Se il proprietario dei contenuti pubblica un’origine dati o una connessione virtuale che utilizza una connessione live a dati che Tableau Cloud rileva come impossibili da raggiungere direttamente, vengono utilizzate automaticamente le query live. Per i requisiti delle query live, consulta [Requisiti aggiuntivi per le connessioni live](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#conn_live).

- Bridge non supporta le connessioni live per alcune origini dati cloud. Queste includono Google Cloud SQL, OData e Progress OpenEdge. Utilizza le connessioni di estrazione per mantenere aggiornati i dati.
- Bridge non supporta le connessioni live per alcune origini dati basate su cloud privato. Queste includono Google Drive, Box, OneDrive, Dropbox e Azure Data Lake Storage Gen2. Utilizza le connessioni di estrazione per mantenere aggiornati i dati.
- Le connessioni live a dati basati su file come CSV, testo, Excel e statistici (.sas7bdat) non sono supportate.

**Connessioni virtuali**

Bridge supporta le connessioni virtuali, che forniscono un punto di accesso centrale condivisibile ai dati.

- Snowflake non è supportato se utilizzato con le connessioni virtuali.
- OAuth per le connessioni virtuali non è supportato se utilizzato con Tableau Bridge.

**Dati di file**

La versione più recente del client Windows e Bridge per Linux per contenitori supporta l’estrazione dei dati di file, inclusi CSV, file di Excel, di testo e statistici (.sas7bdat), PDF e spaziali.

- Gli aggiornamenti delle estrazioni per file di origini dati pubblicate sono supportati. È consigliabile utilizzare il formato UNC per la connettività dei dati dei file. Se ti connetti a un percorso del file locale, devi utilizzare il pool predefinito.
- Gli aggiornamenti delle estrazioni per file di origini dati incorporate sono supportati. Devi utilizzare un pool configurato per le origini dati incorporate e il percorso del file deve utilizzare il formato UNC.
- Gli aggiornamenti dell'estrazione e le query live dei file Hyper su una condivisione file non sono supportati.
- Gli aggiornamenti delle estrazioni non sono possibili per le origini dati che si connettono a file flat quando la cartella di lavoro viene caricata direttamente da un browser.
- Le connessioni live a dati basati su file non sono supportate.
- L'aggiornamento dei dati dei file flat tramite Bridge non è supportato per i flussi di Prep Conductor. Per consentire la corretta riuscita degli aggiornamenti di flussi di Prep Conductor, sposta il file flat in una posizione accessibile direttamente da Tableau Cloud (Google Drive, Box, Dropbox e così via).

**Connessioni a dati basati su cubi**

I dati basati su cubi non sono supportati.

**Origini dati incorporate**

Tableau Bridge supporta origini dati incorporate nelle cartelle di lavoro.

- Le connessioni live per i dati di file come CSV, testo, Excel, statistici (.sas7bdat) non sono supportati.
- Il pool predefinito non supporta le origini dati incorporate. Devi utilizzare un pool che è stato configurato. Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).

**Origini dati pubblicate**

Le estrazioni pianificate delle origini dati pubblicate non supportano più pool.

**Tableau Prep Builder**

A partire dalla versione 2025.1, le connessioni di rete private per Tableau Prep tramite Tableau Bridge non sono supportate. Il client Tableau Bridge deve essere configurato in modo da utilizzare un pool di client Bridge (non il pool predefinito). Per maggiori informazioni, consulta [Configurare il pool di client Bridge](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).

Puoi utilizzare un client Tableau Bridge per connetterti e aggiornare i dati in Tableau Cloud. Per maggiori informazioni, consulta “Database” nella sezione Tableau Cloud di [Pubblicare un flusso da Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

A partire dalla versione 2026.2, durante l’authoring di flussi di Tableau Prep in Tableau Cloud, puoi connetterti a origini dati SAP HANA locali che includono variabili e parametri tramite Tableau Bridge. Per maggiori informazioni, consulta “Connettersi a dati di SAP HANA” in [Connettersi ai dati](https://help.tableau.com/current/prep/it-it/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge non supporta quanto segue:

- L’esecuzione di Tableau Prep Conductor per aggiornare flussi di Tableau Prep che si connettono a file flat.
    
    Per consentire la corretta riuscita degli aggiornamenti di flussi di Prep Conductor, sposta il file flat in una posizione accessibile direttamente da Tableau Cloud (Google Drive, Box, Dropbox e così via).
- La [scrittura dei dati di output in database esterni](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#write_to_DB) tramite Bridge per i flussi di Prep Conductor.

**Funzioni degli attributi utente**

Le [funzioni degli attributi utente](https://help.tableau.com/current/api/embedding_api/en-us/docs/embedding_api_user_attributes.html) non sono supportate nei flussi di lavoro di Tableau Bridge.

## Connettori e tipi di dati

Bridge supporta una combinazione di connettori supportati da [Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) e da [Tableau Cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm#connectors). Di seguito sono elencati i connettori non supportati e le limitazioni per connettori e tipi di dati.

**Includi file esterni**

Includi file esterni non è supportato. Consulta [Connessione a file flat ed estrazioni basate su file](#remote-share) di seguito.

**Dati in cloud privato**

Nella maggior parte dei casi, Tableau Cloud rileverà automaticamente il client Bridge. In alcuni casi, potrebbe essere necessario configurare manualmente la connessione per garantire che venga utilizzato Bridge. Per maggiori informazioni, consulta [Connettersi ai dati in cloud privato](https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm).

**Connettori non supportati**

- I connettori prodotti da terze parti che non sono presenti in Tableau Exchange non sono supportati.
- Alcuni connettori Exchange non sono supportati. Consulta la sezione riportata di seguito.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Connettori Exchange**

Tableau Bridge può essere utilizzato per eseguire query sui dati mediante i connettori selezionati disponibili nella [pagina dei connettori Tableau Exchange](https://exchange.tableau.com/it-IT/connectors). I connettori Exchange supportati sono i seguenti:

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- Connettore API REST
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- Elenchi di SharePoint (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow e SingleStoreDB JDBC.

Per utilizzare i connettori Exchange con Tableau Bridge, segui questa procedura per ciascun connettore Exchange e ciascun client Bridge nel pool che accederà all'origine dati di destinazione.

1. Scarica il file .taco disponibile nella [pagina dei connettori Tableau Exchange](https://exchange.tableau.com/it-IT/connectors).
2. Aggiungi il file .taco alla directory dei connettori nel repository di Tableau:
    
    - Su Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - Su Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Per l’agente Data Connect, esegui il seguente comando per creare la directory Connector nell’immagine di base: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Per scaricare il driver richiesto, segui le istruzioni per Tableau Exchange per il connettore in uso.
4. Installa il driver sul client Bridge.
5. Riavvia il client Bridge.

**Connettori che non supportano le connessioni live**

- Google Cloud SQL
- OData
- Progress OpenEdge
- File flat

**SAP HANA**

È supportata la configurazione standard.

**Snowflake**

Snowflake non è supportato se utilizzato con le connessioni virtuali.

**Dati utilizzati in un’origine dati multi-connessione**

Tableau Bridge può essere utilizzato per aggiornare origini dati con join tra database. Le connessioni al database definite nella cartella di lavoro o nell’origine dati determinano la modalità di pubblicazione e mantenimento dei dati aggiornati in Tableau Cloud. Purché tutte le singole connessioni dati siano di un tipo aggiornabile da Tableau Bridge, è possibile aggiornare l’origine dati con join tra database.

**Altri database**

- Tableau fornisce un supporto limitato per le connessioni che utilizzano JDBC. Vedi [Assistenza Tableau per connessioni Altri database (JDBC)](https://help.tableau.com/current/pro/desktop/it-it/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau fornisce un supporto limitato per le connessioni che utilizzano ODBC. Vedi [Assistenza Tableau per connessioni Altri database (ODBC)](https://help.tableau.com/current/pro/desktop/it-it/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Connettori dati Web**

- Bridge non è in grado di eseguire la connessione ai dati di Connettore dati Web 3.0. Per maggiori informazioni, consulta [Connettori creati con l’SDK connettore dati Web 3.0](https://help.tableau.com/current/pro/desktop/it-it/examples_wdc_connector_sdk.htm).
- Connettore dati Web 2.0 è stato deprecato a partire dalla versione 2023.1. Vedi [Connettore dati Web 2.0](https://help.tableau.com/current/pro/desktop/it-it/examples_web_data_connector.htm).
- Tableau non fornisce supporto per i connettori o per altri programmi scritti nell’interfaccia con l’API WDC.

## Web authoring con Tableau Bridge

Quando crei viste dati o lavori direttamente sul Web all’interno di Tableau Cloud, Tableau Bridge fornisce il supporto completo delle query per una vasta gamma di database e ambienti dati cloud:

- **Connettori integrati**: puoi stabilire connessioni dati nuove di zecca direttamente durante le sessioni di Web authoring per qualsiasi connettore integrato supportato esposto nel riquadro di connessione di Tableau Cloud.
- **Connettori non integrati/generici**: il Web authoring è completamente compatibile con alcuni connettori di database non integrati quando si modifica contenuto che già punta a un’architettura funzionale preesistente supportata da Bridge. Questa compatibilità prevede:
    
    - L’opzione Modifica origine dati potrebbe non essere disponibile per tutti i connettori non nativi.
    - La modifica di un’origine dati incorporata all’interno di una cartella di lavoro cloud funzionante esistente.

In tutti gli scenari Tableau non supporta la modifica delle origini dati pubblicate tramite Web authoring. Le limitazioni sono le seguenti:

- L’opzione **Modifica origine dati** potrebbe non essere disponibile per le origini dati pubblicate che utilizzano connettori non nativi (generici). Il pulsante appare disabilitato.
- La modifica di un’origine dati pubblicata live contenente più connessioni a origini dati Bridge non è attualmente supportata e genera un errore.

### Requisiti dell’agente Bridge

Per il corretto funzionamento delle sessioni di Web authoring, un client Bridge attivo deve essere connesso e assegnato a un pool. Se non è disponibile un agente, Tableau Cloud può tentare una connessione diretta al database.

Questo comportamento di fallback può:

- Attivare errori di connessione generici che oscurano la vera causa (un agente Bridge mancante o offline).
- Causare errori imprevisti per le organizzazioni che richiedono che tutto il traffico venga instradato attraverso Bridge per la sicurezza della rete privata.

Per evitare errori imprevisti, verifica che almeno un client Bridge sia online e in pool prima di avviare una sessione di Web authoring.

### Prerequisiti operativi

Per garantire una funzionalità di modifica Web fluida, gli amministratori del sito devono verificare i seguenti prerequisiti di base:

- Allineamento delle regole di routing: in tutti gli scenari, il dominio del database o l’indirizzo dell’host di destinazione deve essere registrato attivamente all’interno di un pool denominato Bridge definito in modo esplicito.
- Disponibilità dei driver: per gli scenari di modifica di database, i driver di database corrispondenti richiesti dall’infrastruttura di destinazione devono essere installati manualmente direttamente nel computer host fisico che esegue il client Bridge attivo.
- Regole proxy e di rete: nelle configurazioni cloud privato specializzate o con restrizioni, potresti aver bisogno di pubblicare le origini dati. Per maggiori informazioni, consulta [Connettersi ai dati in cloud privato](https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm).
- Limiti di timeout della sessione: tutte le interazioni di Web authoring, le sessioni di query sui dati e le modifiche analitiche impegnative sul Web rimangono soggette ai limiti di azione operativi standard di Tableau Cloud, incluso un timeout di elaborazione di 2 ore.

### Errori durante il Web authoring con Bridge

I messaggi di errore visualizzati in caso di errori di Web authoring potrebbero non indicare chiaramente un problema correlato a Bridge. Gli scenari comuni sono i seguenti:

- Un errore di timeout di accesso o di rete (ad esempio, “A network-related or instance-specific error has occurred” (Si è verificato un errore di rete o specifico dell’istanza) o “Login timeout expired” (Timeout di accesso)) può indicare che Tableau Cloud è passato a un tentativo di connessione diretta anziché eseguire il routing tramite Bridge. Verifica che il client Bridge sia connesso e assegnato al pool corretto.
- Un errore di tipo **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POO**L indica che nessun agente Bridge è assegnato al pool denominato configurato per il sito. Assegna un client Bridge attivo per risolvere il problema.
- Se il pulsante **Modifica origine dati** è disabilitato, l’origine dati utilizza un connettore non nativo per il quale la modifica tramite Web authoring non è attualmente supportata.

## Bridge per Linux

Tableau Bridge supporta un sistema operativo basato su Linux progettato per i carichi di lavoro con contenitori. Le limitazioni e le differenze includono:

- Bridge per Linux non supporta le pianificazioni legacy.
- Bridge per Linux viene eseguito in background, modalità che equivale alla modalità di servizio in Tableau Bridge in Windows.
- Per salvare i file di log, è necessario copiare i file o le cartelle tra il contenitore Docker e il file system locale.
- Attualmente, Bridge per Linux viene installato eseguendo i comandi in un contenitore in esecuzione che utilizza file eseguibili Docker.
- Bridge per Linux non supporta l’autenticazione integrata di Windows.
- Bridge per Linux supporta solo i connettori Exchange che dispongono di un driver Linux.

### Connessione a file flat ed estrazioni basate su file

A partire dalla versione di febbraio 2025, è possibile configurare Bridge per Linux per la connessione a condivisioni remote.

A differenza delle cartelle di lavoro, che a volte possono includere file esterni sotto forma di caricamento statico, le origini dati pubblicate connesse ai file flat richiedono Tableau Bridge per tutte le attività di aggiornamento:

- Tableau Cloud non supporta l’incorporamento di file flat fisici all’interno di un’origine dati pubblicata autonoma.
- Durante la pubblicazione, verifica che l’origine dati punti a un percorso UNC completo (ad esempio, \\\\ServerInterno\\Dati\\file.xlsx). Se durante la pubblicazione di un’origine autonoma è selezionata l’opzione “Includi file esterni”, Bridge potrebbe cercare il file in una directory cloud temporanea che non esiste, causando errori di aggiornamento.

Lascia sempre deselezionata “Includi file esterni” quando pubblichi origini dati autonome destinate all’aggiornamento di Bridge.

![](/tableau/current/it-it/online/it-it/Img/to_bridge_liinux_map_drive_557x470.png "a")

#### Configurare la condivisione remota

1. Crea e imposta le autorizzazioni di accesso sulla condivisione remota. Ad esempio, `SharedWB_1`. Il percorso UNC risultante per questo computer, host1, sarebbe `//host1/SharedWB_1`.
2. Sul computer host su cui è in esecuzione il client Bridge, monta la condivisione remota sul file system locale. Ad esempio, `/mnt/remotes/H1_WB`.
3. In un file di testo crea una mappa UNC utilizzando il formato: `//<remote UNC>:/<local mount>`. Ad esempio, `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configura la condivisione remota per il Docker includendo il seguente contenuto nel file Docker. L'esempio di configurazione della condivisione remota riportato di seguito corrisponde allo schema riportato sopra.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Il client Bridge legge periodicamente il file di mappa UNC per verificare la presenza di modifiche. Per evitare che Bridge si riavvii dopo le modifiche, mantieni le directory montate e la posizione del file di mappa UNC nella stessa directory.
5. Esegui quanto segue per completare la configurazione:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Autenticazione

L’opzione Client connessi deve essere abilitata per consentire l’esecuzione automatica dei client Bridge nel sito e, se abilitata, supportare l’autenticazione a più fattori con l’autenticazione Tableau. Se i client connessi sono disabilitati per il sito, Bridge può supportare solo l’autenticazione con nome utente e password di Tableau.

**OAuth**

- Tableau Bridge per Windows e Bridge per Linux non supportano OAuth per Azure SQL, Azure Synapse e Dremio.
- OAuth con origini dati incorporate e origini dati pubblicate per Google Drive e OneDrive è supportato.
- Quando utilizzi il tuo provider di identità (IdP) con il connettore Amazon Athena, devi impostare il file di configurazione del client OAuth. Vedi [Utilizzare il tuo provider di identità con Amazon Athena](https://help.tableau.com/current/pro/desktop/it-it/amazon_athena_idp.htm).

**Autenticazione di Windows**

L’account utente di Windows deve essere un membro del gruppo di amministratori locale per eseguire il client in modalità servizio. Se l’utente non è un amministratore locale, può eseguire il client Bridge in modalità Applicazione, ma deve mantenere l’accesso al computer Windows.

**Kerberos**

Bridge su Windows supporta l’autenticazione integrata di Windows tramite l’account “run-as”, sia per i file che per alcuni database.

**Nota:** Tableau Bridge non supporta la rappresentazione SQL tramite SQL iniziale.

## Altri articoli in questa sezione