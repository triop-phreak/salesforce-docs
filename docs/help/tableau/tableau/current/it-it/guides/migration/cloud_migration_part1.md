---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 372e2ed62575a6661fa4610bed0f92142eaaf6e064bd4ea602d68e1409dd9dc9
title: Pianificare la migrazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e75cad34efbd4aa5930ec0151baf1c729247ce6a435845e3a5b49a8e0ce166
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Pianificare la migrazione

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

In questo argomento sono illustrati due importanti attività di pianificazione da completare prima della migrazione: la pianificazione della strategia per la connessione dati e la definizione del meccanismo di autenticazione. Per un elenco riepilogativo delle differenze tra le funzioni, consulta l’argomento _Considerazioni tecniche per la migrazione da Tableau Server a Tableau Cloud_ nella guida di Tableau Server ([Windows](https://help.tableau.com/current/server/it-it/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/migrate_server_to_cloud_overview.htm)). Esegui [Tableau Cloud Migration Technical Readiness Assessment](https://exchange.tableau.com/it-it/products/921) (Valutazione dell’idoneità tecnica alla migrazione a Tableau Cloud) per verificare se sono presenti casi di utilizzo da dover adattare prima della migrazione a Tableau Cloud.

## Informazioni su Tableau Cloud

Se non conosci Tableau Cloud, ti consigliamo di registrarti a un [corso autogestito](https://www.tableau.com/it-it/learn/training/elearning) online per approfondire la conoscenza della piattaforma. Questi corsi possono rappresentare un’introduzione a Tableau Cloud e fornirti contesto durante la pianificazione della migrazione.

Se conosci già le procedure di amministrazione di Tableau Server, noterai che molte attività sono sostanzialmente identiche in Tableau Cloud. Con il passaggio a Tableau Cloud, tuttavia, le attività correlate alla distribuzione e alla gestione del software saranno eseguite da Tableau come servizio gestito. Saremo noi a gestire gli upgrade. Per ulteriori dettagli, consulta il post di blog [Should I Move My Analytics to Tableau Cloud?](https://www.tableau.com/it-it/blog/should-i-move-my-analytics-cloud). Con Tableau Cloud potrai concentrare maggiormente le tue energie per garantire una connettività dei dati fluida, fornire agli utenti procedure consigliate e sviluppare una community di analisi. Per maggiori dettagli su cosa comporta la gestione di un sito di Tableau Cloud, oltre a una serie di risorse per iniziare come amministratore, visita la pagina [Amministratore di Tableau Cloud](https://www.tableau.com/it-it/learn/get-started/online-admin).

## Pianificazione della strategia relativa ai dati per Tableau Cloud

Tableau Cloud può connettersi a decine di origini dati, ma è essenziale sviluppare un piano di connettività dei dati prima di iniziare una migrazione. In questa sezione verrà illustrato il modo migliore per farlo e saranno descritte le due modalità con cui Tableau Cloud si connette ai dati.

L’obiettivo a questo punto è verificare che sia possibile supportare i requisiti dei dati attuali dopo la migrazione a Tableau Cloud.

### Pulizia: i tuoi contenuti ti soddisfano?

Prima di iniziare a valutare i vari tipi di dati e come eseguire la migrazione di tutte le origini dati, le cartelle di lavoro e i progetti in Tableau Cloud, è consigliabile approfittare della migrazione per fare un po’ di pulizia. La maggior parte delle organizzazioni che eseguono Tableau Server per più di un anno o due mantiene una certa quantità di contenuti inutilizzati: cartelle di lavoro, origini dati, progetti e flussi. È consigliabile eseguire queste operazioni prima di effettuare la migrazione:

- Puoi utilizzare la vista amministrativa _Contenuto inutilizzato_ ([Windows](https://help.tableau.com/current/server/it-it/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/adminview-stale-content.htm)) in Tableau Server per identificare i contenuti che non sono più in uso. In genere non ha senso spostare contenuti obsoleti e archiviati in Tableau Cloud. Ti consigliamo quindi di rimuoverli.
- Come accade nella maggior parte delle organizzazioni che eseguono Tableau Server da qualche tempo, probabilmente la gerarchia dei contenuti e la struttura delle autorizzazioni si sono "evolute" in modo organico e forse un po' disordinato. Mentre pianifichi la migrazione, sviluppa una strategia per ottimizzare le strutture di progetti, gruppi e autorizzazioni nel nuovo sito Tableau Cloud.
- Se sei un cliente di Tableau Data Management, utilizza gli strumenti per gestire la pulizia, la combinazione e l’elaborazione dei dati per lo spostamento.

### Ottimizzare le prestazioni delle dashboard

Quando si tratta di prestazioni, di norma se le dashboard sono lente in Tableau Server, probabilmente lo saranno anche in Tableau Cloud. Prima di effettuare la migrazione, risolvi eventuali problemi di prestazioni delle dashboard utilizzando la procedura in [Ottimizzare le prestazioni delle cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/performance_tips.htm). Apportando modifiche prima della migrazione, potrai usufruire degli stessi miglioramenti alle prestazioni in Tableau Cloud.

### Creare un elenco e definire una strategia per le origini dati

Dopo aver eseguito la pulizia dei contenuti esistenti, è il momento di fare l’inventario delle origini dati. L’obiettivo di questo esercizio è determinare in che modo supporterai gli utenti dell’organizzazione con le origini dati che utilizzano attualmente.

Per ogni origine dati:

- Effettua un controllo incrociato con la tabella dei connettori di Tableau Cloud nella sezione seguente. Se è supportata, esiste un percorso diretto. Se non è presente nella tabella...
- Effettua un controllo incrociato con la pagina [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm) per determinare se il tipo di dati è supportato da Tableau Bridge.
- Se l’origine dati è un file statico, Tableau Cloud supporta il caricamento di origini dati Excel o basate su testo (.xlsx, .csv, .tsv) direttamente dal browser o da Tableau Desktop. Puoi caricare file di dimensioni non superiori a 1 GB. È più probabile che gli utenti si connettano a questi tipi di file in una directory comune condivisa. In tal caso, puoi caricare questi file in uno spazio cloud pubblico come ad esempio Google Drive, Dropbox o OneDrive. In alternativa, puoi utilizzare Bridge. Sarà quindi possibile (per te o i tuoi utenti) configurare Tableau Cloud per la connessione a questi spazi per una connessione dati live.
- Esegui [Tableau Cloud Migration Technical Readiness Assessment](https://exchange.tableau.com/it-it/products/921) (Valutazione dell’idoneità tecnica alla migrazione a Tableau Cloud) per verificare se sono presenti casi di utilizzo da dover adattare prima della migrazione a Tableau Cloud.

#### Connettori di Tableau Cloud supportati

In Tableau Cloud sono supportati i seguenti connettori:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB per MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora per MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatibile con SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama di Salesforce‡</p><p>Denodo‡</p><p>Dremio di Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connettore Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibile con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Database SQL di Microsoft Azure‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Connettore&nbsp;MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Database Pivotal Greenplum‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo per le connessioni virtuali)‡</p><p>Elenchi di SharePoint‡</p><p>SingleStore (in precedenza MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Per maggiori informazioni sull’utilizzo dello standard OAuth 2.0 per le connessioni Google BigQuery, OneDrive e Dropbox in Tableau Cloud, consulta [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm).

\*\*Il Web authoring di Teradata attualmente non supporta la funzionalità di query banding. Per informazioni dettagliate, consulta [Teradata](https://help.tableau.com/current/pro/desktop/it-it/examples_teradata.htm).

‡Supporta le connessioni virtuali, se si dispone di Data Management . Per informazioni dettagliate, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm) nella Guida di Tableau Cloud.

§Tableau Cloud non supporta SSL utilizzando Google Cloud SQL.

## Account utente e autenticazione

Il secondo passaggio fondamentale della pianificazione consiste nell’identificare il meccanismo di autenticazione da utilizzare per gli utenti di Tableau Cloud.

L’account utente predefinito in Tableau Cloud è denominato TableauID. TableauID richiede l’autenticazione a più fattori (MFA) per garantire un accesso sicuro a Tableau Cloud. Consulta [Informazioni sull’autenticazione a più fattori e Tableau Cloud](https://help.tableau.com/current/online/it-it/security_auth.htm#mfa_requirement) nella documentazione di Tableau Cloud.

Se la tua organizzazione utilizza un provider di identità (IdP) per abilitare l’autenticazione, probabilmente puoi utilizzarlo per Tableau Cloud. L’autenticazione Salesforce e Google OpenID sono supportati in modo nativo. Puoi anche configurare SAML per Azure, Okta, OneLogin, AD FS, PingOne o qualsiasi IdP che supporti l’autenticazione SAML 2.0 standard.

Prima di procedere, esamina le opzioni di [autenticazione](https://help.tableau.com/current/online/it-it/security_auth.htm) di Tableau Cloud per sviluppare un piano.

Se la tua organizzazione gestisce le identità con Azure AD, Okta o OneLogin, puoi anche eseguire automaticamente il provisioning di utenti e gruppi in Tableau Cloud. Consulta [Automatizzare il provisioning degli utenti e la sincronizzazione dei gruppi tramite un provider di identità esterno](https://help.tableau.com/current/online/it-it/scim_config_online.htm).

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. **Ti trovi qui**: Pianificare la migrazione
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm)
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm)
7. [Aggiungere gli utenti rimanenti a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm)
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm)