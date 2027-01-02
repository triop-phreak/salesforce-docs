---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 209a5ea70b95eec323cb9f1d08836d97c96ca319585aa1ee2b933b029b3a7f1c
title: Considerazioni tecniche per la migrazione da Tableau Server a Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e86131a74909e3034082a79953467c91ff5477f7371279137dbc4b976ec5332
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Considerazioni tecniche per la migrazione da Tableau Server a Tableau Cloud

Questo argomento illustra la maggior parte delle considerazioni tecniche che è necessario tenere presente durante una migrazione da Tableau Server a Tableau Cloud. È destinato agli amministratori che attualmente gestiscono Tableau Server e stanno valutando una migrazione a Tableau Cloud. È consigliabile consultare questo argomento come fase principale del piano di migrazione. Inoltre, collabora con il team del tuo account per stabilire se può essere utile eseguire una migrazione per la tua organizzazione.

L’argomento riflette le funzionalità del prodotto in Tableau Server 2023.3.

Per maggiori informazioni e per avviare una migrazione a Tableau Cloud, visita il sito [Migrazione a Tableau Cloud](https://www.tableau.com/it-it/solutions/tableau-migration) su Tableau.com.

## Schema riassuntivo

Questo argomento è organizzato in quattro aree principali, familiari agli amministratori di Tableau. Le tabelle seguenti mostrano un confronto riepilogativo delle funzionalità tra Tableau Cloud e Tableau Server all’interno di ciascuna area principale. Per maggiori informazioni su una determinata funzionalità, consulta la sezione corrispondente più avanti in questo argomento.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Sicurezza, amministrazione e governance</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Conformità</td><td>Visita il portale <a href="https://compliance.salesforce.com/en" target="_blank">Salesforce Compliance</a>. L’accesso a questo sito potrebbe richiedere l’autorizzazione del tuo account manager.</td><td>Gestito dal cliente</td></tr><tr><td>Hosting e upgrade</td><td>Gestito da Tableau</td><td>Gestito dal cliente</td></tr><tr><td>Amministrazione a livello di sito</td><td>Impostazione predefinita sito singolo</td><td>Gestito dal cliente</td></tr><tr><td>Dati di telemetria</td><td>Limitato</td><td>Gestito dal cliente</td></tr><tr><td>Dati di osservabilità</td><td><a href="https://help.tableau.com/current/online/it-it/adminview_insights.htm" target="_blank">Admin Insights</a> con <a href="https://help.tableau.com/current/online/it-it/activity_log_overview.htm" target="_blank">log attività</a></td><td>Gestito dal cliente con accesso al repository e <a href="https://help.tableau.com/current/server/it-it/activity_log_overview.htm" target="_blank">log attività</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Connettività dati</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>File</td><td>Supportato</td><td>Supportato</td></tr><tr><td>Applicazioni e database</td><td>Supportato, con limitazioni specifiche per i database</td><td>Supportato</td></tr><tr><td>Connettività personalizzata</td><td>Supporto limitato</td><td>Supportato</td></tr><tr><td>Origini dati cubo</td><td>Non supportato</td><td>Supportato</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Gestione di utenti e licenze</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Gestione licenze</td><td><p>Interno: basato sui ruoli</p><p>Esterno: basato sui ruoli e sull’utilizzo</p></td><td><p>Interno: basato sui ruoli e sui core</p><p>Esterno: basato sui ruoli e sui core</p></td></tr><tr><td>SSO</td><td>Supportato</td><td>Supportato</td></tr><tr><td>Active Directory, Kerberos, directory LDAP</td><td>Non supportato</td><td>Supportato</td></tr><tr><td>Gestione automatizzata di utenti e gruppi</td><td>Okta, OneLogin, Azure AD e <a href="https://github.com/tableau/TabProvision" target="_blank">strumenti personalizzati</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Estendibilità e integrazioni esterne</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Strumenti automatizzati tramite API</td><td>Supportato</td><td>Supportato</td></tr><tr><td>Integrazione tra R e Python</td><td>Supportato</td><td>Supportato</td></tr><tr><td>Incorporamento</td><td>Supportato</td><td>Supportato</td></tr><tr><td>Personalizzazione</td><td>Supporto limitato</td><td>Supportato</td></tr></tbody></table>

## Sicurezza, amministrazione e governance

### Sicurezza e conformità

Assicurati che le certificazioni di sicurezza di Tableau Cloud soddisfino i requisiti della tua organizzazione. Tableau Cloud è conforme agli standard ISO 27001/27017/27018 e SOC 2/3 e soddisfa i requisiti relativi alla privacy dei dati come quelli specificati nel GDPR. Per consultare l’elenco completo ed aggiornato delle certificazioni, visita il portale [Salesforce Compliance](https://compliance.salesforce.com/en). L’accesso a questo sito potrebbe richiedere l’autorizzazione del tuo account manager.

Inoltre, Tableau Cloud e Salesforce aderiscono agli standard più rigorosi per la sicurezza e la privacy dei dati a livello regionale. I dati dei clienti non lasciano mai la regione in cui sono ospitati. Salesforce adotta un modello di responsabilità condivisa. In questo modello, collaboriamo con te per garantire che tutti i controlli adeguati di sicurezza e di conformità siano abilitati da Salesforce e dalla tua organizzazione.

### Hosting e upgrade

Tableau ospita e gestisce Tableau Cloud per i clienti. Tableau Cloud esegue sempre la versione più recente di Tableau. Gli upgrade principali vengono completati senza tempi di inattività. La manutenzione di routine (attività come upgrade, backup, ottimizzazione delle prestazioni e così via) viene eseguita per ridurre al minimo i tempi di inattività. Qualora siano richiesti tempi di inattività, la manutenzione avviene durante i periodi di tempo comunicati anticipatamente. Per maggiori informazioni sulla pianificazione di manutenzione di Tableau e su come iscriversi alle notifiche relative alla manutenzione di Tableau Trust, consulta [Manutenzione del sistema Tableau Cloud](https://help.tableau.com/current/online/it-it/to_maintenance_schedule.htm).

Tableau Cloud viene eseguito in Amazon Web Services. Puoi scegliere di distribuire il tuo sito in una qualsiasi delle regioni AWS elencate [qui](https://help.tableau.com/current/pro/desktop/it-it/publish_tableau_online_ip_authorization.htm).

Tableau esegue backup giornalieri dell’ambiente per il ripristino di emergenza. Tuttavia, questi backup hanno lo scopo di ripristinare il sistema nel suo insieme. I clienti sono responsabili della conservazione dei backup di tutti i file che desiderano ripristinare se vengono rimossi o eliminati da Tableau Cloud.

### Amministrazione a livello di sito

Per impostazione predefinita, le distribuzioni di Tableau Cloud forniscono un unico sito per la distribuzione di Tableau agli utenti. Un modello a sito singolo semplifica l’amministrazione dell’ambiente consentendo scenari di governance completi come consigliato in [Blueprint](https://help.tableau.com/current/blueprint/it-it/bp_governance_in_tableau.htm#content-governance-in-tableau).

Per garantire prestazioni coerenti su tutta la piattaforma, Tableau Cloud limita i siti applicando limiti di capacità. Consulta [Capacità del sito Tableau Cloud](https://help.tableau.com/current/online/it-it/to_site_capacity.htm) per un elenco dei tipi di capacità e delle limitazioni associate. Le limitazioni di capacità includono limiti per l’archiviazione complessiva e per le attività che potresti eseguire sul sito. Puoi stabilire se uno dei tuoi casi di utilizzo potrebbe essere influenzato da questi limiti connettendoti al repository di Tableau Server e confrontando l’utilizzo con i limiti di capacità del sito. Per ulteriori informazioni sulla connessione al repository, consulta [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm)

### Dati di osservabilità

In Tableau Cloud non è possibile connettersi direttamente al database del repository di Tableau Server. Gli amministratori del sito hanno invece accesso a un progetto denominato Admin Insights, che contiene dashboard e origini dati di osservabilità preconfigurate. Consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm). Admin Insights è utile per comprendere l’utilizzo, le prestazioni, le licenze, la gestione degli utenti e altro ancora. Puoi anche utilizzare le origini dati fornite per creare report personalizzati o sfruttare gli acceleratori basati su questi dati. Per un esempio, vedi l’[acceleratore per i tempi di caricamento delle dashboard](https://exchange.tableau.com/products/834). Per impostazione predefinita, i dati vengono conservati in Admin Insights per 90 giorni. Con Advanced Management ottieni un periodo di conservazione esteso di 365 giorni e l’accesso al [log attività](https://help.tableau.com/current/online/it-it/activity_log_overview.htm) per dati di osservabilità più dettagliati.

### Prestazioni di caricamento delle viste

Le prestazioni di caricamento delle viste possono variare tra Tableau Cloud e Tableau Server a causa delle differenze tra le configurazioni dell’ambiente server e di disponibilità delle risorse. Queste prestazioni dipendono da una serie di fattori, tra cui:

- **Multi-tenancy:** Tableau Cloud è un ambiente multi-tenant in cui le risorse sono condivise tra tutti i siti del pod.
- **Configurazioni server ottimizzate:** l’infrastruttura e le configurazioni di Tableau Server possono essere regolate in base alle prestazioni dei contenuti, mentre le impostazioni di Tableau Cloud sono in gran parte preimpostate.
- **Capacità delle risorse:** la CPU disponibile, la RAM e le velocità di lettura/scrittura dello spazio di archiviazione influiscono sui tempi di analisi, query e rendering.
- **Traffico verso le viste:** il volume delle richieste influisce direttamente sull’utilizzo delle risorse e sul carico sui processi coinvolti nei caricamenti delle viste.
- **Attività degli utenti peer:** le attività che richiedono un utilizzo intensivo di risorse e che vengono eseguite da altri utenti sullo stesso pod possono influire sulle prestazioni.

## Connettività dati

La posizione in cui risiedono i tuoi dati determina quale delle due opzioni di connettività utilizzi con Tableau Cloud:

- Tableau Cloud può connettersi direttamente alle origini dati cloud elencate di seguito. Per le connessioni dirette, alcuni database richiedono l’autorizzazione di Tableau Cloud per accedere a queste origini dati prima della connessione. Vedi [Autorizzare l’accesso ai dati cloud pubblicati su Tableau Cloud](https://help.tableau.com/current/pro/desktop/it-it/publish_tableau_online_ip_authorization.htm).
    
    Connettori di Tableau Cloud supportati
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB per MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora per MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatibile con SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama di Salesforce‡</p><p>Denodo‡</p><p>Dremio di Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connettore Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatibile con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Database SQL di Microsoft Azure‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Connettore&nbsp;MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Database Pivotal Greenplum‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo per le connessioni virtuali)‡</p><p>Elenchi di SharePoint‡</p><p>SingleStore (in precedenza MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Per maggiori informazioni sull’utilizzo dello standard OAuth 2.0 per le connessioni Google BigQuery, OneDrive e Dropbox in Tableau Cloud, consulta [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm).
    
    \*\*Il Web authoring di Teradata attualmente non supporta la funzionalità di query banding. Per informazioni dettagliate, consulta [Teradata](https://help.tableau.com/current/pro/desktop/it-it/examples_teradata.htm).
    
    ‡Supporta le connessioni virtuali, se si dispone di Data Management . Per informazioni dettagliate, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm) nella Guida di Tableau Cloud.
    
    §Tableau Cloud non supporta SSL utilizzando Google Cloud SQL.
- Per i dati archiviati in locale o in una rete cloud privata, puoi distribuire Tableau Bridge. Per un elenco di tutti i connettori supportati e non supportati da Tableau Bridge, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

Se le cartelle di lavoro contengono estrazioni di origini dati incorporate il cui aggiornamento richiede più di 10 minuti, consigliamo di pubblicare ciascuna origine dati separatamente rispetto alla cartella di lavoro e quindi di aggiornarle singolarmente. Questo approccio evita i timeout delle query a esecuzione prolungata. Per maggiori informazioni, consulta [Ottimizzare le prestazioni di aggiornamento di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_eds_performance.htm) e [Pubblicare un’origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources.htm).

### File

Tableau Cloud supporta vari tipi di file. I file ospitati in piattaforme cloud come Google Drive, Dropbox, Box e S3 possono utilizzare i connettori diretti di Tableau Cloud per supportare sia le connessioni live che quelle di estrazione. Tableau Bridge supporta le connessioni dati basate su file per le estrazioni, ma non supporta la connettività live ai dati basati su file.

### Applicazioni e database

Tableau Cloud supporta la maggior parte degli stessi connettori supportati da Tableau Server, ma esistono alcune differenze. Alcuni database richiedono una configurazione specifica per abilitare la connettività diretta a Tableau Cloud. Vedi [Consentire connessioni dirette ai dati in hosting in una piattaforma cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm).

Tableau Cloud e Tableau Bridge non supportano l’autenticazione in un database utilizzando Kerberos.

### Connettività personalizzata

Tableau Cloud è progettato per utilizzare lo stesso connettore di database per ogni cliente Tableau Cloud, pertanto non supporta soluzioni di connettività specifiche del cliente. Le due principali eccezioni sono l’API Hyper e Tableau Bridge, che possono essere utilizzati per estendere o personalizzare la connettività. L’API Hyper può creare estrazioni che possono essere pubblicate in Tableau Cloud. Tableau Bridge può essere utilizzato per estendere alcune opzioni di connettività, ad esempio ODBC, JDBC e connettori dati Web. Consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm).

Non è possibile personalizzare la connettività con Connector SDK (.taco) in Tableau Cloud o con Tableau Bridge.

Se utilizzi connessioni virtuali come parte dell’offerta Data Management, potrebbero esistere differenze specifiche per il connettore desiderato. Verifica che Tableau Cloud o Tableau Bridge supporti il tuo scenario.

### Origini dati cubo

Tableau Cloud non supporta le origini dati cubo. È invece consigliabile connettersi direttamente al database sottostante su cui è basato il cubo per una maggiore flessibilità nell’analisi.

### Preparazione dei dati

Tableau Bridge non supporta l’esecuzione dei flussi di Tableau Prep con Prep Conductor. Segui invece la procedura descritta nell’articolo della Knowledge Base, [Come eseguire i flussi di Tableau Prep Conductor con dati locali in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=it-it), per automatizzare la preparazione dei dati.

## Gestione di licenze e utenti

### Gestione licenze

Tableau Cloud supporta la gestione delle licenze con piani di abbonamento basati sui ruoli. Scopri di più nella pagina [Prezzi di Tableau](https://www.tableau.com/it-it/pricing/teams-orgs). Per eliminare le attività di gestione dei codici, Tableau Cloud utilizza per impostazione predefinita la gestione delle licenze basata sull’accesso ([LBLM](https://help.tableau.com/current/online/it-it/license_lblm.htm)). Le licenze perpetue legacy e le licenze server basate su core non sono supportate.

Tableau Cloud non offre un utente “Guest”. Tuttavia, le applicazioni connesse possono essere utilizzate per fornire un utilizzo più ampio dei contenuti all’interno dell’organizzazione. Vedi [Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni](https://help.tableau.com/current/online/it-it/connected_apps.htm).

Se devi concedere in licenza Tableau Cloud per utenti esterni alla tua organizzazione, sono disponibili licenze basate sull’utilizzo per tali casi di utilizzo esterni. Vedi [Aumenta le entrate e riduci i costi con la gestione delle licenze basata sull’utilizzo per l’analisi incorporata di Tableau](https://www.tableau.com/it-it/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility).

### Single Sign-On

Tableau Cloud supporta l’accesso Single Sign-On (SSO) tramite SAML e OIDC. Sono supportate integrazioni dirette con Okta, Azure AD, One Login, Salesforce, PingOne e altri.

Tutti gli utenti che accedono a Tableau Cloud devono utilizzare l’autenticazione a più fattori (MFA) per autenticarsi in Tableau Cloud.

Se non utilizzi un provider SSO, puoi usare il tipo di autenticazione integrato di Tableau Cloud, TableauID con MFA. Puoi anche creare soluzioni personalizzate con SAML o utilizzare [applicazioni connesse](https://help.tableau.com/current/online/it-it/connected_apps.htm) per soluzioni integrate.

Per maggiori informazioni, consulta la sezione [Autorizzazioni](https://help.tableau.com/current/online/it-it/security_auth.htm) sulla Guida di Tableau Cloud.

### Active Directory, Kerberos e LDAP

Tableau Cloud non supporta l’integrazione diretta con Active Directory. Puoi comunque [configurare SAML con Azure AD](https://help.tableau.com/current/online/it-it/saml_config_azure_ad.htm) per eseguire l’integrazione con Tableau Cloud.

Inoltre, la maggior parte degli IdP dispone di un’integrazione con Active Directory che è sufficiente per l’autenticazione con Tableau Cloud. Per un esempio, vedi [Integrazione con Active Directory (Okta)](https://help.okta.com/en-us/Content/Topics/Directory/ad-agent-main.htm).

Tableau Cloud non supporta l’autenticazione Kerberos o l’utilizzo di LDAP come archivio identità.

### Gestione automatizzata di utenti e gruppi

Tableau Cloud utilizza SCIM (System for Cross-domain Identity Management) per automatizzare lo scambio di informazioni sull’identità dell’utente. In Tableau Cloud sono disponibili diverse configurazioni specifiche dell’IdP. Consulta [Automatizzare il provisioning degli utenti e la sincronizzazione dei gruppi tramite un provider di identità esterno](https://help.tableau.com/current/online/it-it/scim_config_online.htm).

L’[API REST di Tableau](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api.htm) e [tabcmd 2.0](https://help.tableau.com/current/online/it-it/tabcmd.htm) supportano molte attività di automazione di utenti e gruppi.

Tableau Cloud non supporta l’integrazione diretta con Active Directory per il provisioning di utenti o gruppi.

## Estendibilità e integrazioni esterne

### Strumenti automatizzati

Tableau Cloud supporta API REST, API JavaScript, API dei metadati, API dashboard, webhook e incorporamento in pagine HTML per gli utenti autenticati. Per maggiori informazioni, consulta [Strumenti per sviluppatori di Tableau](https://www.tableau.com/it-it/node/76708).

È consigliabile verificare i casi di utilizzo prima di eseguire una migrazione.

Esistono alcune differenze di cui tenere conto quando pianifichi la tua strategia relativa agli strumenti automatizzati per Tableau Cloud:

- Tableau Server supporta le API REST per l’amministrazione a livello di server. Tableau Cloud supporta l’amministrazione a livello di sito.
- Tableau Server supporta un elenco globale di connettori dati Web. Tableau Cloud richiede l’utilizzo di Bridge per eseguire gli aggiornamenti delle estrazioni per i connettori dati Web.
- I connettori in Tableau Exchange sono supportati solo da Tableau Server.

Le API supportate da Tableau Cloud sono ottimizzate per l’autenticazione con i token di accesso personali (PAT) di Tableau. Pianifica il refactoring degli strumenti per l’utilizzo dell’autenticazione PAT come parte della migrazione a Tableau Cloud. Consulta [Token di accesso personali](https://help.tableau.com/current/online/it-it/security_personal_access_tokens.htm).

### Estendibilità

Tableau Cloud supporta le estensioni di analisi sia con R che con Python. Vedi [Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/online/it-it/config_r_tabpy.htm). Tuttavia, Tableau Bridge non supporta le estensioni di analisi, quindi queste estensioni sono compatibili solo con le origini dati che non richiedono Tableau Bridge.

Tableau Cloud non supporta le [fasi di script R o Python in un flusso di Prep](https://help.tableau.com/current/prep/it-it/prep_scripts.htm) creato o pubblicato in Tableau Cloud.

### Incorporamento

Tableau Cloud supporta l’incorporamento di Tableau in altre applicazioni. Sono supportate l’API di incorporamento, varie opzioni SSO e l’API REST di Tableau per la gestione degli utenti e dei contenuti.

Esistono due differenze principali tra l’incorporamento con Tableau Cloud e Tableau Server:

- Tableau Cloud supporta sia un modello di licenza basato sui ruoli in abbonamento che un modello di licenza basato sull’utilizzo per gli scenari di incorporamento.
- Tableau Cloud utilizza un modello a tenant singolo. Per garantire la separazione dei dati, puoi utilizzare diversi metodi. La strategia di separazione dei dati utilizzata sarà determinata dalle esigenze aziendali e dalla soluzione di incorporamento. I seguenti argomenti della Guida di Tableau Cloud forniscono ulteriori informazioni:
    - [Utilizzare i progetti per gestire l’accesso ai contenuti](https://help.tableau.com/current/online/it-it/projects.htm)
    - [Utilizzare le app connesse di Tableau per l’integrazione delle applicazioni](https://help.tableau.com/current/online/it-it/connected_apps.htm)
    - [Gestire la visibilità degli utenti del sito](https://help.tableau.com/current/online/it-it/user_visibility.htm)
    - [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm)

### Personalizzazioni

Tableau Cloud ti consente di personalizzare alcuni aspetti dell’esperienza utente come lingua, impostazioni locali, logo personalizzati e immagini di progetto personalizzate. Vedi Personalizzare il sito e le impostazioni del contenuto.

Tableau Cloud non supporta URL personalizzati, caratteri personalizzati o banner di benvenuto personalizzati.