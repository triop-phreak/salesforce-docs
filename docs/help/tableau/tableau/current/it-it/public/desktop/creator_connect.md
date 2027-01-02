---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 608f6ea220c7f2b46688a1870b9011cb11f50f8690170d0864912de8f1c5bbd0
title: "Creator: connettersi ai dati sul Web"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 356336177dde0b348652a11fdea2eebab23175321a591174b7eb7472d5794e94
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Creator: connettersi ai dati sul Web

Prima di poter creare una cartella di lavoro e creare una vista sul Web per analizzare i dati su quest’ultimo, devi connetterti ai dati.Tableau supporta la connessione alle origini dati sul Web pubblicate tramite Tableau Desktop o la connessione ai dati direttamente tramite Tableau Cloud, Tableau Server o Tableau Public.

A partire dalla versione 2019.3, Tableau Catalog è disponibile come parte dell’offerta di Data Management per Tableau Server e Tableau Cloud.Quando Tableau Catalog è abilitato nel tuo ambiente, oltre a esplorare e a connetterti alle origini dati da Esplora, puoi esplorare e connetterti a più tipi di dati, come database e tabelle, da Tableau Catalog. Per maggiori informazioni su Tableau Catalog, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).A partire dalla versione 2021.4, Data Management include le connessioni virtuali, un punto di accesso centrale ai dati.Per maggiori informazioni, consulta "Informazioni su connessioni virtuali e criteri dati" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm).

## Aprire la pagina Connetti ai dati

Sul Web, utilizzi la pagina Connetti ai dati per accedere ai dati a cui connetterti.Dopo aver effettuato l’accesso a Tableau Server o Tableau Cloud, puoi aprire questa pagina in due modi:

- Home \> Nuovo > Cartella di lavoro
- Esplora > Nuovo > Cartella di lavoro

Se stai utilizzando Tableau Public, puoi aprire questa pagina dal profilo dell’autore:

- Il mio profilo > Crea una visualizzazione

La finestra di dialogo Connetti ai dati visualizza un elenco scorrevole di contenuti popolari di vario tipo.Se hai una licenza di Data Management, puoi connetterti ai dati con una connessione virtuale e se hai Data Management con Tableau Catalog abilitato, puoi anche connetterti a risorse esterne, come database, file e tabelle.

Il campo di ricerca reattivo mostra un elenco di suggerimenti che viene aggiornato mentre inserisci il testo.Puoi filtrare i risultati per tipo di dati, stato della certificazione o altri filtri che dipendono dal tipo di dati selezionato.Ad esempio, alcuni tipi di dati potrebbero consentire di filtrare in base a tag, tipo di connessione, avvisi sulla qualità dei dati o altri criteri.Le versioni precedenti della finestra di dialogo hanno un aspetto e un funzionamento leggermente diverso, ma la funzionalità generale è simile.

![Connessione ai dati in Tableau Cloud con opzioni per la connessione a origini dati, connessioni virtuali, database e file o tabelle.](/tableau/current/it-it/public/desktop/it-it/Img/connect_to_data.png)

Nella pagina Connetti ai dati, le schede che vedi dipendono dal prodotto di cui disponi.

Su Tableau Server, seleziona una delle seguenti schede per connetterti ai dati: Su questo sito, File e Connettori.

### Connettersi ai dati su questo sito

1. Seleziona Su questo sito per sfogliare o cercare le origini dati pubblicate.
2. Seleziona l’origine dati in Nome e fai clic sul pulsante Connetti.

**Nota:** oltre alla connessione alle origini dati, quando si dispone di Data Management, è possibile utilizzare Su questo sito per connettersi ai dati tramite una connessione virtuale.Quando Tableau Catalog è abilitato, puoi anche connetterti a database, file e tabelle.

### Connetti ai file

Tableau supporta il caricamento di origini dati basate su testo di Excel (.xlsx, .csv, .tsv) e formati di file spaziali che richiedono un solo file (.kml, .geojson, .topojson, .json, shapefile Esri e file geodatabase Esri in pacchetti .zip) direttamente nel browser.Nella scheda File del riquadro Connetti ai dati, connettiti a un file trascinandolo e rilasciandolo nel campo oppure facendo clic su Carica da computer.Puoi caricare file di dimensioni non superiori a 1 GB.

### Uso dei connettori

Dalla scheda Connettori puoi connetterti ai dati ospitati su un database cloud o su un server aziendale.Devi fornire informazioni sulla connessione per ogni connessione dati che effettui.Per la maggior parte delle connessioni dati, ad esempio, devi specificare un nome server e le informazioni di accesso.

[Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) contiene informazioni su come collegare Tableau a ognuno di questi tipi di connettori per configurare l’origine dati.Se il connettore necessario non compare nella scheda Connettori, puoi connetterti ai dati tramite Tableau Desktop e pubblicare l’origine dati in Tableau Cloud Tableau Server per la progettazione sul Web.Per ulteriori informazioni, consulta [Pubblicare un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm) in Tableau Desktop.

Quando Tableau si connette correttamente ai tuoi dati, si apre la pagina Origine Dati in modo che tu possa prepararli per l’analisi e iniziare a creare la vista.Per ulteriori informazioni, consulta [Creator: preparazione dei dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_data_prep.htm).

#### Connettori di Tableau Server

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Alibaba AnalyticDB per MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora per MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama di Salesforce‡</p><p>Denodo‡</p><p>Dremio di Dremio‡</p><p>Dropbox‡</p><p>Connettore Esri‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Database SQL di Microsoft Azure‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>Connettore&nbsp;MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Database Pivotal Greenplum‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA (solo per le connessioni virtuali)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>Elenchi di SharePoint‡</p><p>SingleStore (in precedenza MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Non disponibile su server Linux.

\*\*Google BigQuery richiede OAuth per la creazione di origini dati dal Web.Scopri di più su come gli amministratori del server possono [configurare OAuth per Google.](https://help.tableau.com/current/server/it-it/config_oauth_google.htm)

\*\*\*Il Web authoring di Teradata attualmente non supporta la funzionalità di query banding.Per informazioni dettagliate, consulta [Teradata](https://help.tableau.com/current/pro/desktop/it-it/examples_teradata.htm).

‡Supporta le connessioni virtuali, se si dispone di Data Management.Per informazioni dettagliate, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/server/it-it/dm_vconn_overview.htm) nella Guida di Tableau Server.

#### Connettori supportati da Tableau Catalog

Tableau Catalog supporta la creazione di connessioni con un sottoinsieme di connettori dati supportati da Tableau Server.Se un’origine dati, un database, un file o una tabella sono disattivati, non è possibile connettersi da Tableau Server.Tuttavia, puoi connetterti dal riquadro Connetti di Tableau Desktop, se disponi delle autorizzazioni corrette.

Su Tableau Cloud, seleziona una delle seguenti schede per connetterti ai dati: Su questo sito, File, Connettori e Dashboard Starter.

### Connettersi ai dati su questo sito

1. Seleziona Su questo sito per sfogliare o cercare le origini dati pubblicate.
2. Seleziona l’origine dati in Nome e fai clic sul pulsante Connetti.

**Nota:** oltre alla connessione alle origini dati, quando si dispone di Data Management, è possibile utilizzare Su questo sito per connettersi ai dati tramite una connessione virtuale.Quando Tableau Catalog è abilitato, puoi anche connetterti a database, file e tabelle.

### Connetti ai file

Tableau supporta il caricamento di origini dati basate su Excel o in formato testo (con estensione xlsx, csv, tsv) direttamente nel browser.Nella scheda File del riquadro Connetti ai dati, connettiti a un file di Excel o di testo trascinandolo e rilasciandolo nel campo oppure facendo clic su Carica da computer.Puoi caricare file di dimensioni non superiori a 1 GB.

### Uso dei connettori

Dalla scheda Connettori puoi connetterti ai dati ospitati su un database cloud o su un server aziendale.Devi fornire informazioni sulla connessione per ogni connessione dati che effettui.Per la maggior parte delle connessioni dati, ad esempio, devi specificare un nome server e le informazioni di accesso.

[Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) contiene informazioni su come collegare Tableau ai dati utilizzando un connettore.Se il connettore necessario non compare nella scheda Connettori, puoi connetterti ai dati tramite Tableau Desktop e pubblicare l’origine dati in Tableau Cloud Tableau Server per la progettazione sul Web.Per ulteriori informazioni, consulta [Pubblicare un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm) in Tableau Desktop.

**Nota**: se non puoi collegarti ai dati da Tableau Cloud, verifica se il database è accessibile pubblicamente.Tableau Cloud può collegarsi solo ai dati accessibili da Internet.Se i dati sono protetti da una rete privata, puoi collegarti utilizzando Tableau Bridge.Per saperne di più, consulta [Publisher: usare Tableau Bridge per mantenere aggiornati i dati di Tableau Cloud](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm).

#### Connettori di Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB per MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora per MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatibile con SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama di Salesforce‡</p><p>Denodo‡</p><p>Dremio di Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connettore Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibile con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Database SQL di Microsoft Azure‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Connettore&nbsp;MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Database Pivotal Greenplum‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo per le connessioni virtuali)‡</p><p>Elenchi di SharePoint‡</p><p>SingleStore (in precedenza MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Per maggiori informazioni sull’utilizzo dello standard OAuth 2.0 per le connessioni Google BigQuery, OneDrive e Dropbox in Tableau Cloud, consulta [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm).

\*\*Il Web authoring di Teradata attualmente non supporta la funzionalità di query banding. Per informazioni dettagliate, consulta [Teradata](https://help.tableau.com/current/pro/desktop/it-it/examples_teradata.htm).

‡Supporta le connessioni virtuali, se si dispone di Data Management . Per informazioni dettagliate, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm) nella Guida di Tableau Cloud.

§Tableau Cloud non supporta SSL utilizzando Google Cloud SQL.

#### Connettori supportati da Tableau Catalog

Tableau Catalog supporta la creazione di connessioni con un sottoinsieme di connettori dati supportati da Tableau Cloud.Se un’origine dati, un database, un file o una tabella sono disattivati, non è possibile connettersi da Tableau Cloud.Tuttavia, puoi connetterti dal riquadro Connetti di Tableau Desktop, se disponi delle autorizzazioni corrette.

### Utilizzare i Dashboard Starter

In Tableau Cloud, puoi effettuare rapidamente la progettazione e l’analisi di dati da LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM e QuickBooks Online dalla scheda Dashboard StarterNella scheda Dashboard Starter, dall’elenco dei progetti pre-strutturati, seleziona l’opzione e fai clic su Usa dashboard.Per informazioni dettagliate, consulta [Dashboard Starter per dati basati su cloud](https://help.tableau.com/current/pro/desktop/it-it/starters.htm).

### Web authoring con Tableau Bridge

Quando crei viste dati o lavori direttamente sul Web all’interno di Tableau Cloud, Tableau Bridge fornisce il supporto completo delle query per una vasta gamma di database e ambienti dati cloud:

- **Connettori integrati**: puoi stabilire connessioni dati nuove di zecca direttamente durante le sessioni di Web authoring per qualsiasi connettore integrato supportato esposto nel riquadro di connessione di Tableau Cloud.
- **Connettori non integrati/generici**: il Web authoring è completamente compatibile con alcuni connettori di database non integrati quando si modifica contenuto che già punta a un’architettura funzionale preesistente supportata da Bridge. Questa compatibilità prevede:
    
    - L’opzione Modifica origine dati potrebbe non essere disponibile per tutti i connettori non nativi.
    - La modifica di un’origine dati incorporata all’interno di una cartella di lavoro cloud funzionante esistente.

In tutti gli scenari Tableau non supporta la modifica delle origini dati pubblicate tramite Web authoring. Le limitazioni sono le seguenti:

- L’opzione **Modifica origine dati** potrebbe non essere disponibile per le origini dati pubblicate che utilizzano connettori non nativi (generici). Il pulsante appare disabilitato.
- La modifica di un’origine dati pubblicata live contenente più connessioni a origini dati Bridge non è attualmente supportata e genera un errore.

Per maggiori informazioni, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

Seleziona una delle seguenti schede per connetterti ai dati: Su questo sito, File e Connettori.

### Connettersi ai dati in Tableau Public

1. Seleziona In Tableau Public per sfogliare o cercare le origini dati pubblicate.
2. In un’origine dati, seleziona il pulsante Connetti .

### Connetti ai file

Tableau supporta il caricamento di origini dati basate su Excel o in formato testo (con estensione xlsx, csv, tsv) direttamente nel browser.Nella scheda File del riquadro Connetti ai dati, connettiti a un file di Excel o di testo trascinandolo e rilasciandolo nel campo oppure facendo clic su Carica da computer.Puoi caricare file di dimensioni non superiori a 1 GB.

Se non disponi di un insieme di dati, consulta gli [insiemi di dati di esempio](https://public.tableau.com/it-it/s/resources?qt-overview_resources=1#qt-overview_resources) gratuiti sul sito Web Tableau Public.

### Uso dei connettori

Dalla scheda Connettori puoi connetterti ai dati ospitati su un database cloud.Devi fornire informazioni sulla connessione per ogni connessione dati che effettui.Per la maggior parte delle connessioni dati, ad esempio, devi specificare le informazioni di accesso.

[Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) contiene informazioni su come collegare Tableau ai dati utilizzando un connettore.Se il connettore necessario non compare nella scheda Connettori, puoi connetterti ai dati tramite Tableau Desktop e creare un’estrazione di dati.

**Nota**: se non puoi collegarti ai dati da Tableau Public, verifica se il database è accessibile pubblicamente.Tableau Public può collegarsi solo ai dati accessibili da Internet.

#### Connettori di Tableau Public

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## Dopo aver effettuato la connessione

Quando Tableau si connette ai tuoi dati, si apre la pagina Origine dati in modo che tu possa prepararli per l’analisi e iniziare a creare la vista.Per ulteriori informazioni, consulta [Creator: preparazione dei dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_data_prep.htm).

## Mantenere i dati aggiornati durante la progettazione sul Web

**Aggiorna i file caricati in Tableau Cloud o Tableau Server**: se carichi manualmente un file (Excel o testo) per la progettazione sul Web, Tableau non riesce ad aggiornare il file automaticamente.Per aggiornare i dati, seleziona “Modifica connessione” per caricare una nuova versione del file.

In Tableau Public passa alla visualizzazione e fai clic su Richiedi aggiornamento.È inoltre possibile mantenere automaticamente aggiornati i dati selezionando “Keep this data in sync” (Mantieni sincronizzati questi dati) in Tableau Desktop Public Edition.

**Aggiorna le origini dati pubblicate basate su file in Tableau Cloud**: se disponi di un’origine dati pubblicata in Tableau Cloud (pubblicata tramite Tableau Desktop) che utilizza dati basati su file, puoi continuare ad aggiornarli tramite Tableau Bridge.Per ulteriori informazioni, consulta [Espandi le opzioni di aggiornamento dati usando Tableau Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

La modifica di un’origine dati pubblicata tramite Web authoring non è supportata in tutti gli scenari.Le limitazioni sono le seguenti:

- L’opzione Modifica origine dati non è disponibile per le origini dati pubblicate che utilizzano connettori non denominati (generici).Il pulsante potrebbe risultare disabilitato.
- La modifica di un’origine dati pubblicata live, creata tramite Web authoring o pubblicata da Tableau Desktop, può causare un errore di connessione.Tableau Cloud potrebbe tentare una connessione diretta al database anziché eseguire il routing tramite Bridge, impedendo la corretta esecuzione della richiesta.
- La modifica di un’origine dati pubblicata live contenente più connessioni alle origini dati Bridge non è attualmente supportata e genererà un errore.

Informazioni sugli errori visualizzati durante il Web authoring con Bridge

I messaggi di errore visualizzati in caso di errori del Web authoring potrebbero non indicare chiaramente un problema relativo a Bridge.Scenari comuni e loro significato:

- Un errore di timeout di rete o di accesso, ad esempio “A network-related or instance-specific error has occurred” (Si è verificato un errore relativo alla rete o specifico dell’istanza) o “Login timeout expired” (Timeout di accesso scaduto) può indicare che Tableau Cloud è passato a un tentativo di connessione diretta anziché a Bridge.Verifica che il client Bridge sia connesso e assegnato al pool corretto.
- Un errore di tipo NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL indica che nessun agente Bridge è assegnato al pool denominato configurato per il sito.Assegna un client Bridge attivo per risolvere il problema.
- Se il pulsante Modifica origine dati è disabilitato, l’origine dati utilizza un connettore non nativo per il quale la modifica tramite Web authoring non è attualmente supportata.