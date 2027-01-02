---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af0efcb52cca571f361cf2c993fdda9442eefadbc500e0527a0a349a427c5959
title: Connettere Tableau Prep ai dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceb947991bf95be70d35cb39100ebee8e5ff356bd7ade327c579aec9daa3fad5
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Passa al contenuto principale](#main-content)

# Connettersi ai dati

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Tableau Prep ti aiuta a pulire e modellare i dati per l’analisi.La prima fase di questo processo è identificare i dati da utilizzare.

Le informazioni in questo argomento si applicano a tutte le piattaforme, a meno che non venga indicato in modo specifico.Per maggiori informazioni sull’authoring di flussi sul Web, consulta [Tableau Prep sul Web](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) nella Guida di Tableau Server.

Puoi connetterti ai dati utilizzando uno dei metodi seguenti:

- [Connettori integrati per i tipi di dati più diffusi](#AboutConnectors)
- [Connettori personalizzati per altri tipi di dati](#custom-connectors)
- [Origini dati pubblicate](#published_datasource)
- [Estrazioni dati Tableau](#data_extract)
- [Tableau Catalog](#catalog)

## Connettersi tramite connettori integrati per i tipi di dati più diffusi

Il modo più comune per connettersi ai dati è utilizzare i connettori integrati in Tableau Prep Builder.Sono disponibili per i tipi di dati più diffusi e nuovi connettori vengono aggiunti di frequente con le nuove versioni di Tableau Prep Builder.Per un elenco dei connettori disponibili, apri Tableau Prep Builder o avvia un flusso sul Web e fai clic sul pulsante ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png)Aggiungi connessione per visualizzare i connettori disponibili elencati in Connetti nel riquadro di sinistra.

I connettori integrati per la maggior parte funzionano allo stesso modo su tutte le nostre piattaforme e sono descritti nell’argomento [Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) nella Guida di Tableau Desktop.

**Nota**: durante la connessione a un’origine dati, non utilizzare il nome riservato “Numero di record” per un nome di campo o un campo calcolato.L’utilizzo di questo nome riservato causerà un errore correlato alle autorizzazioni.

### Considerazioni sull’utilizzo dei connettori integrati

- I tipi di dati VARBINARY e BINARY non sono supportati.Se ti connetti a un’origine dati che utilizza questo tipo di dati, i campi corrispondenti non saranno inclusi nell’elenco dei campi nella fase di input.Per maggiori informazioni, consulta [Tableau Prep Builder: colonne VARBINARY e BINARY escluse automaticamente durante l’inserimento dei dati](https://help.salesforce.com/s/articleView?id=005390299&type=1) (in inglese) nella Knowledge Base.
- Se si apre un flusso in una versione in cui il connettore non è supportato, il flusso potrebbe aprirsi ma presentare errori o non funzionare a meno che le connessioni dati non vengano rimosse.
- Quando si utilizza un connettore basato su MySQL, il comportamento predefinito è che la connessione è sicura quando SSL è abilitato.Tuttavia, Tableau Prep Builder non supporta connessioni SSL basate su certificati personalizzati per i connettori basati su MySQL.
- A partire dalla versione 2025.1, puoi connetterti a origini dati locali, pubblicare il flusso in Tableau Cloud ed eseguirlo secondo una pianificazione.A partire dalla versione 2026.3.1, include anche Snowflake, raggiunto tramite una rete privata.Ciò richiede un client Tableau Bridge configurato in un pool di client Bridge, con il tuo dominio server o di database aggiunto a Elenco consentiti rete privata.Quando ti connetti in Tableau Prep Builder o sul Web, assicurati che l’URL del server corrisponda al dominio configurato nel pool di client Bridge.Per maggiori informazioni, consulta la sezione [Database](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#cloud_databases) nell’argomento “Pubblicare un flusso in Tableau Server o Tableau Cloud”.
- L’esecuzione di Tableau Prep Conductor per aggiornare flussi di Tableau Prep che si connettono a file flat tramite Bridge non è supportata.Per consentire la corretta riuscita degli aggiornamenti di flussi di Prep Conductor, sposta il file flat in una posizione accessibile direttamente da Tableau Cloud (Google Drive, Box, Dropbox e così via).
- Alcuni connettori, descritti in dettaglio nelle sezioni seguenti, hanno requisiti diversi quando vengono utilizzati con Tableau Prep Builder.
- A partire dalla versione 2025.3, quando ti connetti a Tableau Server o Tableau Cloud da Tableau Prep Builder, puoi scegliere se eseguire l'autenticazione utilizzando il browser incorporato incluso in Tableau Prep o utilizzare il browser predefinito per il computer.Per maggiori informazioni, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#before-you-publish).
- A partire dalla versione 2026.3, se hai attivato le impostazioni di ottimizzazione del flusso per Attiva tutte le funzionalità di ottimizzazione o Consenti la federazione di tabelle nella stessa connessione al database, Tableau Prep delega quanto più lavoro di elaborazione possibile direttamente al motore di database di origine anziché eseguirlo sul computer locale o su Tableau Server utilizzando Hyper.Per maggiori informazioni, consulta [Ottimizzare le prestazioni del flusso](https://help.tableau.com/current/prep/it-it/prep_optimize_performance.htm).
    
    - **Mantieni abilitate queste opzioni quando**: stai lavorando con tabelle di database indicizzate di grandi dimensioni e desideri che Tableau Prep sfrutti l’indicizzazione nativa del database e la potenza di calcolo per ridurre al minimo l’utilizzo della memoria locale e il trasferimento di rete.
    - **Passa a Personalizza o disattiva quando**:
        
        - Riscontri timeout delle query sul database o errori di sovraccarico del server.
        - Visualizzi risultati di join imprevisti o errori relativi alle regole di confronto nei campi stringa.
        - Il tuo driver di database gestisce con difficoltà le subquery SQL complesse generate.

Connettersi a origini dati cloud tramite Tableau Server o Tableau Cloud

Puoi connetterti a origini dati cloud di Tableau Prep proprio come in Tableau Desktop, ma se prevedi di pubblicare flussi che si connettono a origini dati cloud e di eseguirli in base a una pianificazione nel server, dovrai configurare le credenziali in Tableau Server o Tableau Cloud.

Puoi impostare le credenziali nella scheda Impostazioni della pagina Impostazioni account e connetterti all’input del connettore cloud tramite le stesse credenziali.

#### Tableau Prep Builder

Durante la pubblicazione del flusso, nella finestra di dialogo Pubblica, fai clic su Modifica per modificare la connessione, quindi nel menu a discesa Autenticazione seleziona Incorpora <credenziali>.

Puoi anche aggiungere credenziali direttamente dalla finestra di dialogo di pubblicazione (Tableau Prep Builder versione 2020.1.1 e successive) durante la pubblicazione del flusso e quindi incorporarle automaticamente nel flusso al momento della pubblicazione.Per maggiori informazioni, consulta [Pubblicare un flusso da Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#Publish).

Se non hai salvato le credenziali impostate e selezioni Avvisa utente nel menu a discesa Autenticazione, dopo aver pubblicato il flusso devi modificare la connessione e inserire le credenziali nella scheda Connessioni in Tableau Server. In caso contrario, verranno generati errori di Tableau Cloud o del flusso durante l’esecuzione.

#### Tableau Prep sul Web

In Web authoring puoi incorporare le credenziali dal menu superiore in File >Credenziali connessione.Per maggiori informazioni, consulta [Pubblicazione dei flussi](https://help.tableau.com/current/server/it-it/prep_web_auth.htm#publishing-flows) nella Guida di Tableau Server.

![Menu File con il sottomenu Credenziali per la connessione, Incorpora nel flusso pubblicato per incorporare le credenziali per la connessione dati in un flusso quando viene pubblicato.](/tableau/current/it-it/prep/it-it/Img/prep_embed_credentials.png)

In Tableau Prep Builder versione 2019.4.1 sono stati aggiunti i seguenti connettori cloud, che sono disponibili anche durante la creazione o la modifica di flussi sul Web:

- Box
- DropBox
- Google Drive
- OneDrive

Per maggiori informazioni su come connetterti ai dati tramite questi connettori, consulta l’argomento relativo allo [specifico connettore](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) nella Guida di Tableau Desktop.

Connettersi a dati di Salesforce

_Supportato in Tableau Prep Builder versione 2020.2.1 e successive e durante l’authoring di flussi sul Web a partire da Tableau Server e Tableau Cloud versione 2020.4._

Tableau Prep Builder supporta la connessione ai dati tramite il connettore Salesforce, proprio come Tableau Desktop, ma con alcune differenze.

- Tableau Prep Builder supporta qualsiasi tipo di join che desideri eseguire.
- Il codice SQL personalizzato può essere creato in Tableau Prep Builder 2022.1.1 o versioni successive.È possibile eseguire flussi che utilizzano SQL personalizzato e modificare le fasi esistenti nella versione 2020.2.1 o successive.
- L’utilizzo di una connessione standard per creare una connessione personalizzata attualmente non è supportato.
- Non puoi modificare il nome dell’origine dati predefinita in modo da renderlo univoco o personalizzato.
- Se prevedi di pubblicare flussi in Tableau Server e desideri utilizzare le credenziali salvate, l’amministratore del server deve configurare Tableau Server con un ID client OAuth e un segreto nel connettore.Per maggiori informazioni, consulta [Modificare Salesforce.com OAuth per l’utilizzo di credenziali salvate](https://help.tableau.com/current/server/it-it/config_oauth_sfdc.htm) nella Guida di Tableau Server.
- Per eseguire l’aggiornamento incrementale sugli input di flusso che utilizzano il connettore Salesforce, devi utilizzare Tableau Prep Builder versione 2021.1.2 o successiva.Per maggiori informazioni sull’aggiornamento incrementale, consulta [Aggiornare i dati del flusso tramite l’aggiornamento incrementale](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm).

Tableau Prep importa i dati creando un’estrazione.Solo le estrazioni sono attualmente supportate per Salesforce.Il caricamento dell’estrazione iniziale può richiedere un certo tempo, a seconda della quantità di dati inclusi.Durante il caricamento dei dati, verrà visualizzato un timer nel passaggio di input.

Per informazioni generali sull’utilizzo del connettore Salesforce, consulta [Salesforce](https://help.tableau.com/current/pro/desktop/it-it/examples_salesforce.htm) nella Guida di Tableau Desktop e Web authoring.

Eseguire la connessione a Salesforce Data Cloud

Puoi connetterti ai dati che utilizzano Salesforce Data Cloud tramite il connettore Salesforce Data Cloud (rilasciato in Tableau Cloud a ottobre 2023).Per altre informazioni, consulta [Connettere il Web authoring di Tableau Cloud a Salesforce Data Cloud](https://help.tableau.com/current/online/it-it/config_oauth_sfdc_cdp_online.htm).

Per connettersi ai dati di Salesforce Data Cloud, utilizzare il connettore Salesforce Data Cloud.Il connettore Salesforce Data Cloud riconosce gli spazi dati, presenta etichette degli oggetti più chiare ed è basato su query accelerate.

1. Nel riquadro Connessioni seleziona Salesforce Data Cloud dall’elenco dei connettori.
2. Nella finestra di dialogo Salesforce Data Cloud fai clic su Accedi.
3. Accedi a Salesforce con il tuo nome utente e la password.
4. Seleziona Consenti.
5. Chiudi il riquadro del browser.
6. In Tableau Prep seleziona uno spazio dati per visualizzare le tabelle.
7. Seleziona una tabella.

Connettersi a dati di Google BigQuery

Tableau Prep Builder supporta la connessione ai dati utilizzando Google BigQuery, proprio come Tableau Desktop.

È necessario configurare le credenziali per far sì che Tableau Prep possa comunicare con Google BigQuery.Se prevedi di pubblicare i flussi su Tableau Server o Tableau Cloud, le connessioni OAuth devono essere configurate anche per queste applicazioni.

**Nota**: Tableau Prep attualmente non supporta l’utilizzo degli attributi di personalizzazione di Google BigQuery.

- [Configurare OAuth per Google](https://help.tableau.com/current/server/it-it/config_oauth_google.htm) - Configurazione delle connessioni OAuth per Tableau Server.
- [Connessioni OAuth](https://help.tableau.com/current/online/it-it/protected_auth.htm) - Configurare le connessioni OAuth per Tableau Cloud.

#### Configurare SSL per la connessione a Google BigQuery (solo MacOS)

Se utilizzi Tableau Prep Builder su Mac e usi un proxy per connetterti a BigQuery, potrebbe essere necessario modificare la configurazione SSL per connetterti a Google BigQuery

**Nota**: non sono richiesti passaggi aggiuntivi per gli utenti Windows.

Per configurare SSL per le connessioni OAuth a Google BigQuery, completa i seguenti passaggi:

1. Esporta il certificato SSL per il proxy in un file, ad esempio proxy.cer.Puoi trovare il certificato in `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Determina la versione di Java che stai utilizzando per eseguire Tableau Prep Builder.Ad esempio: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Apri il prompt dei comandi del terminale ed esegui il seguente comando per la tua versione di Tableau Prep Builder:
    
    **Nota**: il comando keytool deve essere eseguito dalla directory che contiene la versione di Java che stai utilizzando per eseguire Tableau Prep Builder.Potrebbe essere necessario cambiare directory prima di eseguire questo comando.Ad esempio, `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Esegui quindi il comando keytool.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Esempio**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Se viene generata un’eccezione FileNotFoundException (Accesso negato) durante l’esecuzione del comando keytool, prova a eseguire il comando con autorizzazioni elevate.Ad esempio: `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Impostare e gestire le credenziali di Google BigQuery

Le credenziali che usi per connetterti a Google BigQuery nella fase di input devono corrispondere alle credenziali impostate nella scheda Impostazioni della pagina Impostazioni del mio account per Google BigQuery in Tableau Server o Tableau Cloud.

Se selezioni delle credenziali diverse o non selezioni alcuna credenziale nelle impostazioni di autenticazione durante la pubblicazione del flusso, quest’ultimo non verrà eseguito correttamente e causerà un problema di autenticazione fino a quando non modificherai la connessione per il flusso in Tableau Server o Tableau Cloud.

Per modificare le credenziali, procedi come segue:

1. In Tableau Server o Tableau Cloud, dalla scheda Connessioni, sulla connessione di Google BigQuery fai clic su Altre azioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png).
2. Seleziona Modifica connessione.
3. Seleziona le credenziali salvate e impostate nella scheda Impostazioni della pagina Impostazioni del mio account.

#### Accedere tramite account servizio (file JSON)

_Supportato in Tableau Prep Builder versione 2021.3.1 e successive.L’accesso tramite account servizio non è disponibile durante l’authoring dei flussi sul Web_.

1. Aggiungi un account servizio come credenziale salvata.Per maggiori informazioni, consulta [Modificare Google OAuth per l’utilizzo di credenziali salvate](https://help.tableau.com/current/server/it-it/config_oauth_google.htm).
2. Accedi a Google BigQuery utilizzando il tuo indirizzo e-mail o numero di telefono, quindi seleziona Avanti.
3. In Autenticazione seleziona Accedi tramite account servizio (file JSON).
4. Immetti il percorso del file o utilizza il pulsante Sfoglia per cercarlo.
5. Fai clic su Accedi.
6. Inserisci la tua password per continuare.
7. Seleziona Accetta per consentire a Tableau di accedere ai dati di Google BigQuery.Verrà richiesto di chiudere il browser.

#### Accedere tramite OAuth

_Supportato in Tableau Prep Builder versione 2020.2.1 e successive e durante l’authoring di flussi sul Web a partire da Tableau Server e Tableau Cloud versione 2020.4._

1. Accedi a Google BigQuery utilizzando il tuo indirizzo e-mail o numero di telefono, quindi seleziona Avanti.
2. In Autenticazione seleziona Accesso con OAuth.
3. Fai clic su Accedi.
4. Inserisci la tua password per continuare.
5. Seleziona Accetta per consentire a Tableau di accedere ai dati di Google BigQuery.Verrà richiesto di chiudere il browser.

Per maggiori informazioni sull’impostazione e la gestione delle credenziali, vedi i seguenti argomenti:

[Gestire le impostazioni dell’account](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm) nella Guida di Tableau Desktop e Web authoring.

[Pubblicare un flusso da Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#Publish) per informazioni sull’impostazione delle opzioni di autenticazione durante la pubblicazione di un flusso.

[Visualizzare e risolvere gli errori](https://help.tableau.com/current/server/it-it/prep_conductor_monitor_flow.htm#view-and-resolve-errors) per informazioni sulla risoluzione degli errori di connessione in Tableau Server o Tableau Cloud.

Connettersi a Snowflake

_Supportato in Tableau Prep Builder e Tableau Cloud a partire dalla versione 2026.3.1._

Tableau Prep supporta la connessione a istanze di Snowflake in reti private o che utilizzano Private Link.Quando esegui flussi di Prep in Tableau Cloud, le query vengono instradate in modo sicuro attraverso il tuo pool di client Tableau Bridge anziché tramite Internet.

#### Prerequisiti

1. In Impostazioni > Bridge, assicurati che il client Tableau Bridge sia configurato per l’utilizzo di un pool di client Bridge (non il pool predefinito) in Tableau Cloud.
2. Aggiungi l’indirizzo del tuo server Snowflake (ad esempio privatelink.snowflakecomputing.com) a Elenco consentiti rete privata per il tuo pool di client Tableau Bridge denominato.

Per maggiori informazioni, consulta [Configurare i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).

#### Connettersi e pubblicare

1. In Tableau Prep Builder, accedi a Tableau Cloud (Server > Accedi).
2. Nel riquadro Connessioni, seleziona Snowflake.Immetti quindi le credenziali del server e seleziona il database e lo schema.
3. Crea il flusso, quindi nella fase di output seleziona Origine dati pubblicata per Salva output in.
4. Dal menu in alto seleziona Server > Pubblica flusso.
5. Nella finestra di dialogo Pubblica flusso, nella sezione Connessioni, seleziona Modifica.
6. Seleziona la casella di controllo Connessione diretta, incorpora le credenziali e pubblica il flusso.
7. Apri il flusso in Tableau Cloud, quindi eseguilo.

Connettersi a dati di SAP HANA

_Supportato in Tableau Prep Builder versione 2019.2.1 e successive e durante l’authoring di flussi sul Web a partire da Tableau Server e Tableau Cloud versione 2020.4._

Tableau Prep Builder, Tableau Server e Tableau Cloud supportano la connessione ai dati tramite SAP HANA proprio come Tableau Desktop, ma con alcune differenze.

Connettiti al database utilizzando la stessa procedura che utilizzeresti in Tableau Desktop.Per maggiori informazioni, consulta [SAP HANA](https://help.tableau.com/current/pro/desktop/it-it/examples_saphana.htm).Dopo aver eseguito la connessione e la ricerca della tabella, trascina la tabella nel canvas per iniziare a creare il flusso.

**Nota**: questo connettore richiede Tableau Server versione 2019.2 e successive per eseguire il flusso in base a una pianificazione.Se stai utilizzando una versione del server precedente, puoi aggiornare i dati del flusso utilizzando l’interfaccia della riga di comando.Per maggiori informazioni su come eseguire i flussi dalla riga di comando, consulta [Aggiornare i file di output del flusso dalla riga di comando](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm).Per maggiori informazioni sulla compatibilità tra le versioni, consulta [Compatibilità delle versioni con Tableau Prep](https://help.tableau.com/current/prep/it-it/prep_conductor_compatibility.htm).

- Se il database SAP HANA include variabili e parametri, per impostare questi valori, dovrai immettere tali dati nella sezione Variabili e parametri della scheda Impostazioni nella fase di input.Per le versioni meno recenti di Tableau Prep (2026.1 e precedenti), passa alla scheda Variabili e parametri nella fase di input.
- La connessione a origini dati SAP HANA che utilizzano valori di variabili e parametri è supportata solo per le origini dati live.Questa opzione non è supportata per le origini dati pubblicate SAP HANA.
- A partire da Tableau Cloud versione 2026.2, puoi connetterti alle origini dati SAP HANA locali che includono variabili e parametri tramite Tableau Bridge.
- A partire da Tableau Prep Builder versione 2019.2.2 e sul Web a partire dalla versione 2020.4.1, puoi utilizzare SQL iniziale per eseguire query sulla connessione.Se sono presenti più valori per una variabile, puoi selezionare il valore di cui hai bisogno da un elenco a discesa.

**Immettere variabili e parametri**

1. Connettiti all’origine dati di SAP HANA.
2. Nel riquadro Input della scheda Impostazioni, seleziona le variabili e gli operandi che desideri utilizzare.
    
    ![Input SAP HANA per parametri e variabili](/tableau/current/it-it/prep/it-it/Img/prep_SAPHANA_262.png)
    
    Nelle versioni precedenti (2026.1 e precedenti), seleziona la scheda Variabili e parametri, quindi seleziona le variabili e gli operandi che desideri utilizzare.
    
    ![Se sono presenti più valori per una variabile, puoi selezionare il valore di cui hai bisogno da un elenco a discesa.](/tableau/current/it-it/prep/it-it/Img/prep_SAPHANA.png)
3. Effettua la selezione da un elenco di valori predefiniti o immetti valori personalizzati per eseguire query sul database e restituire i valori che ti servono o aggiungere altre variabili.Per aggiungere variabili, fai clic sul pulsante più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) nella sezione Variabili e seleziona una variabile e un operando, quindi immetti un valore personalizzato.
    
    ![Aggiungi ulteriori valori facendo clic sul segno più nella sezione Variabili e selezionando una variabile e un operando, quindi immettendo un valore personalizzato.](/tableau/current/it-it/prep/it-it/Img/prep_SAPHANA2.png)

Connettersi a file e database spaziali

_Supportato in Tableau Prep Builder versione 2020.4.1 e successive e durante l’authoring di flussi sul Web a partire da Tableau Server e Tableau Cloud versione 2020.4._

Puoi connetterti a file spaziali e origini dati spaziali in Tableau Prep Builder oppure durante la creazione o la modifica di flussi sul Web.

**Nota**: i tipi di file .shp non sono attualmente supportati sul Web.Se hai bisogno di connetterti a questo tipo di file, connetti ad esso in Tableau Prep Builder, quindi pubblica il flusso sul server.

Tableau Prep supporta i seguenti tipi di connessione:

- Formati di file spaziali
    - Tableau Prep Builder: file di forma Esri, geodatabase file Esri, KML, TopoJSON, GeoJSON, estrazioni, MapInfo MID/MIF, file TAB e file di forma compressi.
    - Tableau Server e Tableau Cloud: file di forma compressi, KML, TopoJSON, GeoJSON, geodatabase file Esri ed estrazioni.
- Database spaziali (Amazon Redshift, Microsoft SQL Server, Oracle e PostgreSQL).

A partire dalla versione 2026.1, puoi creare campi calcolati utilizzando funzioni spaziali e creare join di dati spaziali nel passaggio di join tramite l'operatore Intersezioni .Per maggiori informazioni, consulta [Creare calcoli spaziali e join](https://help.tableau.com/current/prep/it-it/prep_spatial_calculations_and_joins.htm).

Puoi anche combinare tabelle spaziali con tabelle non spaziali utilizzando un join standard e generare dati spaziali in un file di estrazione (.hyper).La visualizzazione dei dati spaziali in una vista mappa in Tableau Prep non è attualmente supportata.

#### Operazioni di pulizia supportate

Quando si lavora con i dati di file spaziali, alcune operazioni di pulizia non sono supportate.Solo le seguenti operazioni di pulizia sono disponibili in Tableau Prep durante l’utilizzo di dati di file di forma.

- Filtri: solo per rimuovere valori Null o sconosciuti
- Rinomina campo
- Duplica campo
- Mantieni solo il campo
- Rimuovi campo
- Crea campo calcolato

#### Prima di connetterti

Prima di connetterti a file spaziali, assicurati che i file seguenti si trovino nella stessa directory:

- **File di forma Esri**: la cartella deve contenere i file .shp, .shx, .dbf, e .prj, oltre agli archivi .zip del file di forma Esri.
- **Geodatabase file Esri**: la cartella deve contenere il file .gdb del geodatabase di file o l’archivio .zip del file .gdb del geodatabase file.
- **File KML**: la cartella deve contenere il file .kml.Non sono necessari altri file.
- **File GeoJSON**: la cartella deve contenere il file .geojson. Non sono richiesti altri file.
- **File TopoJSON**: la cartella deve contenere il file .json o .topojson.Non sono necessari altri file.

#### Connettersi a file spaziali

1. Esegui una di queste operazioni:
    
    - Apri Tableau Prep Builder e fai clic sul pulsante Aggiungi connessione![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png).
    - Apri Tableau Server o Tableau Cloud.Dal menu Esplora scegli Nuovo > Flusso.
2. Dall’elenco dei connettori seleziona File spaziale.
    
    Ai campi spaziali viene assegnato un tipo di dati spaziali, che non può essere modificato.Se i campi provengono da un file spaziale, al campo viene assegnato il nome di campo predefinito "Geometria".Se i campi provengono da un database spaziale, vengono visualizzati i nomi dei campi del database.Se Tableau non è in grado di determinare il tipo di dati, il campo viene visualizzato come "Null".
    
    ![Tableau Prep con dati spaziali.](/tableau/current/it-it/prep/it-it/Img/prep_spatial.png)

Connettersi tramite ODBC

_Supportato in Tableau Prep Builder versione 2019.2.2 e successive.Questo tipo di connettore non è ancora supportato durante l’authoring di flussi sul Web._

Se è necessario connettersi a origini dati che non sono elencate nel riquadro Connessioni, puoi connetterti a qualsiasi origine dati utilizzando il connettore Altri database (ODBC) che supporta lo standard SQL e implementa l’API ODBC.La connessione ai dati utilizzando il connettore Altri database (ODBC) funziona in modo simile a come lo potresti usare in Tableau Desktop, ma ci sono alcune differenze:

- Puoi connetterti solo utilizzando l’opzione DSN (nome dell’origine dati).
- Per pubblicare ed eseguire il flusso in Tableau Server, il server deve essere configurato utilizzando un DSN corrispondente.
    
    **Nota**: l’esecuzione dalla riga di comando di flussi che includono il connettore Altri database (ODBC) non è attualmente supportata.
- Esiste un’unica esperienza di connessione sia per Windows sia per macOS.La richiesta di attributi di connessione per i driver ODBC (Windows) non è supportata.
- Solo i driver a 64 bit sono supportati da Tableau Prep Builder.

#### Prima di connetterti

Per connettersi ai dati utilizzando il connettore Altri database (ODBC), devi installare il driver del database e impostare e configurare il DSN (nome dell’origine dati).Per pubblicare ed eseguire i flussi su Tableau Server, il server deve essere anche configurato con un DSN corrispondente.

> [!IMPORTANT]
> 
> **Importante**: Tableau Prep Builder supporta solo driver a 64 bit.Se disponi di un driver a 32 bit già impostato e configurato, potrebbe essere necessario disinstallarlo e quindi installare la versione a 64 bit se il driver non consente di installare entrambe le versioni contemporaneamente.

1. Creare un DSN utilizzando Amministrazione origine dati ODBC (64 bit) per Windows o l’utility ODBC Manager per macOS.
    
    Se sul tuo Mac non è presente l’utility installata, puoi scaricarne una da [(www.odbcmanager.net](http://www.odbcmanager.net/) ad esempio) oppure puoi modificare manualmente il file odbc.ini.
2. In amministrazione origine dati ODBC (64 bit) per Windows o nell’utility ODBC Manager per macOS, aggiungi una nuova origine dati, seleziona il driver per l’origine dati e fai clic su Fine.
    
    ![Elenco dei driver per la configurazione di una nuova origine dati in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_odbc_driver_setup.png)
3. Nella finestra di dialogo Installazione driver ODBC, immetti le informazioni di configurazione come il nome del server, la porta, il nome utente e la password.Fai clic su Verifica (se la finestra di dialogo dispone di tale opzione) per verificare che la connessione sia impostata correttamente, quindi salva la configurazione.
    
    **Nota**: Tableau Prep Builder non supporta la richiesta di attributi di connessione, quindi è necessario impostare queste informazioni durante la configurazione del DNS.
    
    Questo esempio mostra la finestra di dialogo di configurazione di MySQL Connector.
    
    ![Finestra di configurazione dell’origine dati di MySQL Connector.](/tableau/current/it-it/prep/it-it/Img/prep_odbc_driver_setup2.png)

#### Connessione utilizzando Altri database (ODBC)

1. Apri Tableau Prep Builder e fai clic sul pulsante Aggiungi connessione![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png).
2. Dall’elenco dei connettori, seleziona Altri database (ODBC).
3. Nella finestra di dialogo Altri database (ODBC), seleziona un DSN dall’elenco a discesa e inserisci il nome utente e la password.Quindi, fai clic su Accedi.
    
    ![Finestra di accesso ad altri database.](/tableau/current/it-it/prep/it-it/Img/prep_ODBC_signin.png)
4. Dal riquadro Connessioni, seleziona il database dall’elenco a discesa.
    
    ![Elenco delle connessioni ad altri database di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_ODBC_connection.png)

Connettersi ai dati di Microsoft Excel ed eseguire la pulizia con Interprete dei dati

_Supportato solo per le connessioni dirette a Microsoft Excel.Interprete dei Dati non è attualmente disponibile per file di Excel archiviati nelle unità cloud._

**Nota**: l’esecuzione di Tableau Prep Conductor per aggiornare flussi di Tableau Prep che si connettono a file flat tramite Bridge non è supportata.Per consentire la corretta riuscita degli aggiornamenti di flussi di Prep Conductor, sposta il file flat in una posizione accessibile direttamente da Tableau Cloud (Google Drive, Box, Dropbox e così via).

Lavorando con i file Microsoft Excel, puoi utilizzare Interprete dati per rilevare le sotto-tabelle nei dati e rimuovere le informazioni estranee, preparando così i dati per l’analisi.Quando Interprete dati viene attivato, rileva queste sotto-tabelle e le elenca come nuove tabelle nella sezione Tabelle del riquadro Connessioni.A questo punto puoi trascinarle nel riquadro Flusso.

Se disattivi lo strumento di interpretazione dei dati, queste tabelle vengono rimosse dal riquadro Connessioni.Se queste tabelle sono già utilizzate nel flusso, si verificheranno errori di flusso dovuti ai dati mancanti.

**Nota**: attualmente, Interprete dati rileva solo le sotto-tabelle nei fogli di calcolo Excel e non supporta la riga iniziale per i file di testo e i fogli di calcolo.Inoltre, le tabelle rilevate da Interprete dei dati non sono incluse nei risultati della ricerca di Unificazione con caratteri jolly.

L’esempio seguente mostra i risultati dell’utilizzo dello strumento Interprete dei dati su un foglio di calcolo Excel nel riquadro Connessioni.Interprete dati ha rilevato due ulteriori sotto-tabelle.

<table><tbody><tr><th>Prima di Interprete dati</th><th>Dopo Interprete dati</th></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_DIbefore.png" alt="Casella di controllo Usa Interprete dei Dati nel riquadro Connessioni in Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_DIafter.png" alt="I risultati di Interprete dei Dati vengono visualizzati nella sezione Tabelle del riquadro Connessioni in Tableau Prep, in un elenco delle sottotabelle trovate."></td></tr></tbody></table>

Per utilizzare Interprete dati, completa i seguenti passaggi:

1. Seleziona Connetti ai dati, quindi seleziona Microsoft Excel.
2. Seleziona il file e fai clic su Apri.
3. Seleziona la casella di controllo Utilizza Interprete dati.
4. Trascina la nuova tabella nel riquadro **Flusso** per includerla nel tuo flusso.Per rimuovere la vecchia tabella, fai clic con il tasto destro del mouse sulla sua fase di Input e seleziona Rimuovi.

## Connettersi tramite connettori personalizzati

Quando Tableau Prep non fornisce un connettore integrato per i dati basati su ODBC e JDBC, puoi utilizzare un connettore personalizzato.Puoi:

- Utilizzare un connettore creato dai partner.Per ulteriori informazioni sui connettori in Exchange, consulta [Utilizzare connettori creati dai partner](#partner_connect).
- Utilizzare un connettore personalizzato creato con Tableau Connector SDK.Connector SDK fornisce strumenti per creare un connettore personalizzato per i dati basati su ODBC o JDBC.Per maggiori informazioni, consulta [Connettori creati con Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/it-it/examples_connector_sdk.htm) nella Guida di Tableau Desktop.

I connettori personalizzati per i dati basati su ODBC e JDBC sono supportati in Tableau Prep Builder versione 2020.4.1 e successive.

Gli sviluppatori di connettori possono consultare [Run Your Connector](https://tableau.github.io/connector-plugin-sdk/docs/run-taco) per maggiori informazioni.

Alcuni connettori personalizzati richiedono l’installazione di un driver aggiuntivo.Se richiesto durante il processo di connessione, segui le istruzioni per scaricare e installare il driver necessario.I connettori personalizzati attualmente non possono essere utilizzati con Tableau Cloud.

#### Utilizzare connettori creati dai partner

I connettori creati dai partner o altri connettori personalizzati sono disponibili nel riquadro Connetti.Questi connettori sono elencati in Connessioni aggiuntive e sono disponibili anche nella pagina [Connettori di Tableau Exchange](https://extensiongallery.tableau.com/it-it/connectors).

1. Fai clic su Connessioni nel riquadro a sinistra.
2. Dalla sezione Connettori aggiuntivi della pagina Connetti fai clic sul connettore che desideri utilizzare.
3. Fai clic su Installa e riavvia Tableau.
    
    Dopo che il connettore è stato installato, viene visualizzato nella sezione **A un server** del riquadro Connetti.

**Nota**: se ricevi un avviso che indica che non è possibile caricare i connettori, installa il file .taco di cui hai bisogno dalla pagina [Connettori di Tableau Exchange](https://extensiongallery.tableau.com/it-it/connectors).Se ti viene richiesto di installare i driver, passa a [Tableau Exchange](https://extensiongallery.tableau.com/it-it/connectors) per i percorsi e le istruzioni per il download dei driver.

## Connettersi alle origini dati pubblicate

Le origini dati pubblicate sono quelle che puoi condividere con altri utenti.Quando vuoi rendere disponibile un’origine dati per altri utenti, puoi pubblicarla da Tableau Prep Builder (versione 2019.3.1 e successive) in Tableau Server o Tableau Cloud oppure come output dal flusso.

Puoi utilizzare un’origine dati pubblicata come origine dati di input per il tuo flusso, indipendentemente dal fatto che tu stia lavorando in Tableau Prep Builder o sul Web.

**Nota**: quando pubblichi un flusso che include un’origine dati pubblicata come input, il Publisher viene assegnato come proprietario predefinito del flusso.Quando il flusso è in esecuzione, utilizza il proprietario del flusso per l’account Esegui come.Per ulteriori informazioni sull’account Esegui come, consulta [Account di servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm).Solo l’amministratore del sito o del server può modificare il proprietario del flusso in Tableau Server o Tableau Cloud e solo impostando se stesso.

Tableau Prep Builder supporta:

- Origini dati pubblicate con filtri o funzioni utente a partire da Tableau Prep Builder versione 2021.1.3.
- Connessioni a un singolo server e sito.L’accesso a un server diverso o allo stesso server e a un sito diverso non è supportato.È necessario utilizzare la stessa connessione al server o al sito per eseguire le seguenti operazioni:
    
    - Connettersi all’origine dati pubblicata.
    - Pubblicare l’output del flusso su Tableau Server o Tableau Cloud.
    - Pianificare il flusso da eseguire su Tableau Server o Tableau Cloud.
    
    Se il tuo flusso utilizza origini dati pubblicate e ti disconnetti dal server, questo interrompe la connessione del flusso.Il flusso sarà in uno stato di errore e non potrai visualizzare i dati dell’origine dati pubblicata nel riquadro del profilo o nella griglia dati.

**Nota:** Tableau Prep Builder non supporta origini dati pubblicate che includono dati multidimensionali (cubo), connessioni a più server o origini dati pubblicate con tabelle correlate.

Tableau Server e Tableau Cloud supportano:

- Origini dati pubblicate con filtri o funzioni utente a partire da Tableau Server e Tableau Cloud versione 2021.2.
- Creazione o modifica di un flusso sul Web utilizzando un’origine dati pubblicata (Tableau Server o Tableau Cloud versione 2020.4 e successive).
- Connessioni a origini dati pubblicate (Tableau Server e Tableau Cloud versione 2019.3 e successive).
    
    **Nota:** le versioni precedenti di Tableau Server potrebbero non supportare tutte le funzionalità dell’origine dati pubblicata.

#### Informazioni su credenziali e autorizzazioni:

- Per eseguire la connessione alle origini dati pubblicate, devi avere il ruolo di Explorer o superiore nel sito del server a cui hai effettuato l’accesso.Solo gli utenti Creator possono creare o modificare flussi sul Web.Per ulteriori informazioni sui ruoli del sito, consulta [Impostare i ruoli del sito dell’utente](https://help.tableau.com/current/server/it-it/users_site_roles.htm) nella Guida di Tableau Server.
- In Tableau Prep Builder, l’accesso all’origine dati è autorizzato in base all’identità dell’utente connesso al server.Verranno visualizzati solo i dati a cui hai accesso.
- Nel Web authoring in Prep (Tableau Server e Tableau Cloud) anche l’accesso all’origine dati è autorizzato in base all’identità dell’utente connesso al server.Verranno visualizzati solo i dati a cui hai accesso.
    
    Tuttavia, quando si esegue il flusso manualmente o utilizzando una pianificazione, l’accesso all’origine dati è autorizzato in base all’identità del proprietario del flusso.L’ultimo utente a pubblicare un flusso diventa il nuovo proprietario del flusso.
- Gli amministratori del sito e del server possono modificare il proprietario del flusso, ma solo per se stessi.
- Le credenziali devono essere incorporate per connettersi all’origine dati pubblicata.
    
    **Suggerimento:** se le credenziali non sono incorporate per l’origine dati, aggiorna l’origine dati in modo da includere le credenziali incorporate.

### Utilizzare le origini dati pubblicate nel flusso

Per connetterti a un’origine dati pubblicata e utilizzarla nel flusso, segui le istruzioni per la versione di Tableau Prep in uso:

Tableau Prep Builder versione 2020.2.2 e successive e sul Web

Puoi connetterti alle origini dati pubblicate e ad altre risorse archiviate in Tableau Server o Tableau Cloud dal riquadro Connetti.Se [Data Management](https://www.tableau.com/it-it/products/add-ons/data-management) con Tableau Catalog è abilitato, puoi anche cercare e connetterti a database e tabelle e visualizzare o filtrare i metadati relativi alle origini dati, ad esempio descrizioni, avvisi sulla qualità dei dati e certificazioni.

Per maggiori informazioni su Tableau Catalog, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

1. Apri Tableau Prep Builder e fai clic sul pulsante Aggiungi connessione![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png).
    
    In Web authoring, nella pagina Home fai clic su Crea > Flusso oppure nella pagina Esplora fai clic su Nuovo > Flusso.Fai clic su Connetti ai dati.
2. Nel riquadro Connetti, in Ricerca dati, seleziona Tableau Server.
    
    ![Connessione di Tableau Prep a Tableau Server.](/tableau/current/it-it/prep/it-it/Img/prep_SearchDataCatalog.png)
3. Accedi per connetterti al tuo server o sito.
    
    In Web authoring viene visualizzata la finestra di dialogo Cerca dati per il server a cui hai effettuato l’accesso.A partire dalla versione 2025.3, puoi anche selezionare il metodo di autenticazione del server (browser incorporato o browser predefinito).Per maggiori informazioni, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#before-you-publish).
4. Nella finestra di dialogo Ricerca dati esegui una ricerca da un elenco di origini dati pubblicate disponibili.Utilizza l’opzione di filtro per applicare filtri in base al tipo di connessione e alle origini dati certificate.
5. Seleziona l’origine dati da utilizzare, quindi fai clic su Connetti.
    
    Se non disponi dell’autorizzazione per connetterti a un’origine dati, la riga e il pulsante Connetti sono disattivati.
    
    **Nota**: l’elenco a discesa Tipo di contenuto non viene visualizzato se Data Management con Tableau Catalog non è abilitato.Nell’elenco vengono visualizzate solo le origini dati pubblicate.
    
    ![Riquadro Ricerca dati con il tipo di contenuto Origini dati selezionato.](/tableau/current/it-it/prep/it-it/Img/prep_SearchDataCatalog2.png)
6. L’origine dati viene aggiunta al riquadro di flusso.Nel riquadro Connessioni puoi selezionare origini dati aggiuntive o utilizzare l’opzione di ricerca per trovare un’origine dati, quindi trascinarla nel riquadro di flusso per avviare il flusso.La scheda Tableau Server nel riquadro Input mostra i dettagli sull’origine dati pubblicata.
    
    ![Flusso di Tableau Prep che mostra un elenco di origini dati ricercabili nel riquadro Connessioni.](/tableau/current/it-it/prep/it-it/Img/prep_dai_metadata.png)
7. (Facoltativo) Se Data Management con Tableau Catalog è abilitato, utilizza l’elenco a discesa Tipo di contenuto per cercare database e tabelle.
    
    ![Riquadro Ricerca dati con il tipo di contenuto Origini dati selezionato.](/tableau/current/it-it/prep/it-it/Img/prep_SearchDataCatalog3.png)
    
    Puoi utilizzare l’opzione di filtro nell’angolo superiore destro per filtrare i risultati in base al tipo di connessione, agli avvisi sulla qualità dei dati e alle certificazioni.
    
    ![Barra di ricerca con filtri per tipo di connessione, avvisi sulla qualità dei dati e certificazione.](/tableau/current/it-it/prep/it-it/Img/prep_connectto_filter.png)

Tableau Prep Builder versione 2020.2.1 e precedenti

1. Apri Tableau Prep Builder e fai clic sul pulsante Aggiungi connessione![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png).
2. Dall’elenco dei connettori, seleziona Tableau Server.
    
    ![Riquadro Connetti di Tableau Prep con la connessione a Tableau Server evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_connect_dai.png)
3. Accedi per connetterti al tuo server o sito.
4. Seleziona l’origine dati o utilizza l’opzione di ricerca per trovarla, quindi trascinala nel riquadro di flusso per avviare il flusso.La scheda Tableau Server nel riquadro Input mostra i dettagli sull’origine dati pubblicata.
    
    ![Flusso di Tableau Prep che mostra un elenco di origini dati ricercabili nel riquadro Connessioni.](/tableau/current/it-it/prep/it-it/Img/prep_dai_metadata.png)

## Connettersi a connessioni virtuali

_Supportato in Tableau Prep Builder versione 2021.4.1 e successive e in Tableau Server e Tableau Cloud versione 2021.4 e successive.Data Management è necessario per utilizzare questa funzione._

Puoi connetterti ai dati utilizzando connessioni virtuali per i tuoi flussi.Le connessioni virtuali sono una risorsa che può essere condivisa e che fornisce un punto di accesso centrale ai dati.

#### Considerazioni sulla connessione a connessioni virtuali:

- Le credenziali del database sono incorporate nella connessione virtuale.Devi solo eseguire l’accesso al server per accedere alle tabelle nella connessione virtuale.
- Nella connessione virtuale possono essere inclusi criteri dati che applicano la sicurezza a livello di riga.Durante l’utilizzo e l’esecuzione dei flussi, vengono visualizzati solo le tabelle, i campi e i valori a cui hai accesso.
- La sicurezza a livello di riga nelle connessioni virtuali non si applica all’output del flusso.Tutti gli utenti che hanno accesso all’output del flusso visualizzano gli stessi dati.
- SQL personalizzato e SQL iniziale non sono supportati.
- I parametri non sono supportati.Per maggiori informazioni sull’utilizzo dei parametri nel flusso, consulta [Creare e utilizzare parametri nei flussi](https://help.tableau.com/current/prep/it-it/prep_parameters.htm).

Per maggiori informazioni su connessioni virtuali e criteri dati, consulta la Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm).

1. Apri Tableau Prep Builder e fai clic sul pulsante Aggiungi connessione![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png).
    
    In Web authoring, nella pagina Home fai clic su Crea > Flusso oppure nella pagina Esplora fai clic su Nuovo > Flusso.Fai clic su Connetti ai dati.
2. Nel riquadro Connetti, in Ricerca dati, seleziona Tableau Server.
    
    ![Connessione di Tableau Prep a Tableau Server.](/tableau/current/it-it/prep/it-it/Img/prep_SearchDataCatalog.png)
3. Accedi per connetterti al tuo server o sito.
    
    In Web authoring viene visualizzata la finestra di dialogo Cerca dati per il server a cui hai effettuato l’accesso.
4. Fai clic su Tipo Tutti.
    
    ![](/tableau/current/it-it/prep/it-it/Img/prep_search_vconn.png)
5. Seleziona Connessioni virtuali.
    
    ![](/tableau/current/it-it/prep/it-it/Img/prep_select_vconn.png)
6. Seleziona l’origine dati da utilizzare, quindi fai clic su Connetti.
7. L’origine dati viene aggiunta al riquadro di flusso.Nel riquadro Connessioni puoi selezionare gli elementi desiderati dall’elenco delle tabelle incluse nella connessione virtuale e trascinarli nel riquadro del flusso per iniziare il flusso.
    
    ![Tabelle di Tableau Prep e anteprima dei dati.](/tableau/current/it-it/prep/it-it/Img/prep_virtual_connections3.png)

**Nota**: se vengono visualizzate operazioni Rinomina nel riquadro Modifiche durante la connessione a una connessione virtuale, non rimuoverle.Tableau Prep genera automaticamente queste operazioni per mappare e visualizzare il nome descrittivo del campo.

## Connettersi alle estrazioni dei dati di Tableau

Puoi connetterti a un’estrazione dati come input per il flusso di dati.Le estrazioni sono sottoinsiemi salvati di dati che è possibile creare utilizzando filtri e configurando altri limiti.Le estrazioni vengono salvate come file .hyper.

Per maggiori informazioni sull’utilizzo delle estrazioni con Tableau Prep Builder, consulta [Salvare e condividere il lavoro](https://help.tableau.com/current/prep/it-it/prep_save_share.htm).

## Connettersi ai dati tramite Tableau Catalog

Se hai attivato [Data Management](https://www.tableau.com/it-it/products/add-ons/data-management) con Tableau Catalog, puoi anche cercare e connetterti ai database, ai file e alle tabelle archiviati in Tableau Server o Tableau Cloud.

Per maggiori informazioni su Tableau Catalog, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

## Altre opzioni di connessione

Quando ti connetti, potresti anche vedere le seguenti opzioni, a seconda della connessione che scegli.

### Utilizzare SQL personalizzato per connettersi ai dati

Se conosci esattamente le informazioni che ti occorrono da un database e sai come scrivere query SQL, puoi utilizzare query SQL personalizzate per connetterti ai dati proprio come in Tableau Desktop.Puoi utilizzare SQL personalizzato per unificare i dati tra tabelle, eseguire nuovamente il cast dei campi per creare join tra database, ristrutturare o ridurre le dimensioni dei dati per l’analisi e così via.

1. Connettiti all’origine dati e seleziona un database nel campo Database del riquadro Connessioni.
2. Fai clic sul collegamento SQL personalizzato per aprire la scheda SQL personalizzato.
    
    ![Scheda SQL personalizzato in una fase di input di un flusso di Tableau Prep in cui è possibile immettere una query SQL per connettersi ai dati.](/tableau/current/it-it/prep/it-it/Img/prep_custom_sql.png)
3. Digita o incolla la query nella casella di testo e quindi fai clic su Esegui per eseguire la query.
    
    ![Scheda SQL personalizzato in una fase di input di un flusso di Tableau Prep con una query SQL di esempio.](/tableau/current/it-it/prep/it-it/Img/prep_custom_SQL2.png)
4. Aggiungi una fase di pulizia nel riquadro del flusso per verificare che al flusso vengano aggiunti solo i campi rilevanti della query SQL personalizzata.

### Utilizzare SQL iniziale per eseguire query sulle connessioni

_Supportato in Tableau Prep Builder versione 2019.2.2 e successive e durante l’authoring di flussi sul Web a partire dalla versione 2020.4.1_

Puoi specificare un comando SQL iniziale che verrà eseguito quando viene effettuata una connessione a un database che lo supporta.Ad esempio, quando ti connetti ad Amazon Redshift, puoi inserire un’istruzione SQL per applicare un filtro quando ci si connette al database, proprio come aggiungere filtri nella fase di input.Il comando SQL verrà applicato prima che i dati vengano campionati e caricati in Tableau Prep.

A partire da Tableau Prep Builder (versione 2020.1.3) e sul Web, puoi anche includere parametri per passare i dati relativi al nome dell’applicazione, alla versione e al nome del flusso, in modo da includere dati di monitoraggio quando esegui query sull’origine dati.

### Eseguire le istruzioni SQL iniziali

Per aggiornare i dati ed eseguire il comando SQL iniziale, effettua una delle seguenti operazioni:

- Modifica il comando SQL iniziale e aggiorna la fase di input ristabilendo la connessione.
- Esegui il flusso.Il comando SQL iniziale viene eseguito prima di elaborare tutti i dati.
- Esegui il flusso su Tableau Server o Tableau Cloud.Il comando SQL iniziale viene eseguito ogni volta che viene eseguito il flusso, come parte dell’esperienza di caricamento dei dati

**Nota**: [Data Management](https://www.tableau.com/it-it/products/add-ons/data-management) è necessario per eseguire il flusso in base a una pianificazione su Tableau Server o Tableau Cloud.Per maggiori informazioni su Data Management consulta [Informazioni su Data Management](https://help.tableau.com/current/server/it-it/dm_overview.htm).

![Modulo per connettersi ad Amazon Redshift.](/tableau/current/it-it/prep/it-it/Img/prep_initialSQL.png)

1. Nel riquadro Connessioni, seleziona un connettore nell’elenco che supporta il comando SQL iniziale.
2. Fai clic sul collegamento Mostra SQL iniziale per espandere la finestra di dialogo e inserire le istruzioni SQL.

### Includere parametri nell’istruzione SQL iniziale

_Supportato in Tableau Prep Builder versione 2020.1.3 e successive e durante l’authoring di flussi sul Web a partire dalla versione 2020.4.1._

Puoi passare i seguenti parametri all’origine dati per aggiungere ulteriori dettagli sull’applicazione Tableau Prep, la versione e il nome del flusso.I parametri TableauServerUser e TableauServerUserFull non sono attualmente supportati.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parametro</th><th>Descrizione</th><th>Valore restituito</th></tr><tr><td>TableauApp</td><td>L’applicazione utilizzata per accedere all’origine dati.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>Il numero di versione dell’applicazione.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: restituisce la versione esatta.Ad esempio, 2020.4.1</p><p>Tableau Prep Conductor: restituisce la versione principale del server in cui è abilitato Tableau Prep Conductor.Ad esempio, 2020.4</p></td></tr><tr><td>FlowName</td><td>Il nome del file .tfl in <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Ad esempio, Dati intrattenimento_Puliti</td></tr></tbody></table>

## Altri articoli in questa sezione