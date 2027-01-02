---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3722323e9e6a7d8472823fd81d196d9ab94a59a3031363f1275b45b073992e4c
title: Gestire i pool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba913fc7a16ac91602a2157cf0549aa176a7f7b2df9630efdda1bde9f633e543
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Gestire i pool

Esistono alcuni modi per gestire i client Bridge in pool.

## Monitorare le attività di aggiornamento dei dati

Puoi monitorare l’attività dei client utilizzando una combinazione della pagina Processi e delle viste amministratore predefinite.

### Query live

Per monitorare l’attività delle query live, puoi utilizzare la vista amministratore [Traffico verso le origini dati connesse a Bridge](https://help.tableau.com/current/online/it-it/adminview_bridge_datasources.htm).

### Processi di aggiornamento

Per monitorare i processi di aggiornamento, puoi utilizzare le risorse seguenti:

- Pagina **Processi**: la pagina Processi può mostrare i processi di aggiornamento di Bridge completati, in corso, in sospeso, annullati e sospesi che utilizzano le pianificazioni di aggiornamento di Bridge.Per maggiori informazioni, consulta [Informazioni sui processi di aggiornamento di Bridge](https://help.tableau.com/current/online/it-it/server_backgrounder_job_management.htm#bridge).
- Vista amministratore **Attività in background per non estrazioni**: dopo aver filtrato tramite l’opzione Aggiorna estrazioni tramite Bridge, questa vista amministratore mostra i processi di aggiornamento Bridge che utilizzano le pianificazioni di aggiornamento.Per maggiori informazioni, consulta [Attività in background per non estrazioni](https://help.tableau.com/current/online/it-it/adminview_backgrnd_nonextract.htm).
- Vista amministratore **Estrazioni Bridge**: questa vista amministratore mostra i processi di aggiornamento di Bridge che utilizzano sia pianificazioni di aggiornamento di Bridge che pianificazioni legacy di Bridge.Per maggiori informazioni su questa vista, vedi [Estrazioni Bridge](https://help.tableau.com/current/online/it-it/adminview_bridge_extract.htm).
- **Creare un’origine dati o una vista utilizzando i log del client:** utilizzando i file di log JSON generati da un client, crea le tue origini dati e viste per monitorare i processi di aggiornamento.Per maggiori informazioni, vedi la sezione [Processi di aggiornamento tramite client](#json) di seguito.

### Scenari con più connessioni

Per le connessioni di aggiornamento delle estrazioni Bridge che contengono origini dati incorporate, puoi connetterti a più di un client Bridge, consentendo quindi di accedere e combinare i dati provenienti da più origini come se fossero un’unica origine.Questo comportamento è diverso da quello delle origini dati pubblicate.

È necessario assegnare più connessioni a origini dati pubblicate a un client Bridge.I mapping dei pool con connessioni in conflitto non sono supportati.

**Scenario 1**

Origine dati 1: origine dati incorporata per Snowflake con una connessione diretta a un’origine dati tramite Tableau Cloud.

Origine dati 2: origine dati pubblicata per Snowflake con una connessione per l’unificazione di database locali.

**Mapping del pool**

- Per le origini dati incorporate, non aggiungere Snowflake all’elenco consentiti della rete privata.Modifica il tipo di connessione nella scheda Connessioni e imposta il tipo di rete come Tableau Cloud.

**Nota**: non è necessario utilizzare Bridge se l’origine dati può accedere direttamente a Tableau Cloud.

- Per le origini dati pubblicate Snowflake con connessioni di unificazione a database locali, aggiungi la connessione all’elenco consentiti della rete privata, modifica il tipo di connessione nella scheda Connessioni e imposta il tipo di rete come Rete privata.

**Scenario 2: _non supportato_**

- Origine dati pubblicata con due connessioni, in cui la prima connessione è assegnata a pool1 e la seconda connessione è assegnata a pool2.

Un’origine dati pubblicata condivisa viene instradata esclusivamente in base al proprio progetto.Pertanto, cartelle di lavoro diverse all’interno di progetti diversi che si connettono a essa non possono essere instradate a pool diversi.Per ottenere un routing separato attraverso pool distinti, pubblica una copia dell’origine dati direttamente nel progetto di ciascuna cartella di lavoro.Per maggiori dettagli, consulta la sezione “Impatto sulle origini dati condivise” in [Gestire le regole di routing](https://help.tableau.com/current/online/it-it/routing_rules.htm).

### Processi di aggiornamento tramite client

In alternativa al monitoraggio dei processi di aggiornamento utilizzando le viste di amministrazione elencate in precedenza, prendi in considerazione la creazione di origini dati e viste personalizzate per monitorare gli aggiornamenti eseguiti da un client Bridge.Puoi eseguire tale operazione utilizzando Tableau Desktop per connetterti ai file di log JSON di un client sul computer in cui è in esecuzione il client.

**Nota:** i file di log JSON di un client non acquisiscono gli aggiornamenti per le connessioni virtuali.

I file di log JSON sono costituiti da oggetti "k" e "v".Gli oggetti "k" acquisiscono i processi di aggiornamento e gli oggetti "v" acquisiscono i dettagli dell’aggiornamento.Gli aggiornamenti e i relativi dettagli includono:

- Tipo di pianificazione: pianificazione di aggiornamento di Bridge o pianificazione legacy di Bridge
- Tipo e nome dell’origine dati
- Ora di inizio e di fine dell’aggiornamento, durata, tempo di caricamento e pubblicazione
- Errori

#### LiveQueryMetrics

I client Bridge registrano le attività delle query live all’interno di file di log `LiveQueryMetrics` separati:

- Ogni voce del log corrisponde a una singola richiesta di query live e di aggiornamenti delle estrazioni dell’origine dati incorporata (EDS, Embedded Data Source).
- Gli aggiornamenti delle estrazioni dell’origine dati pubblicata (PDS, Published Data Source) non vengono visualizzati qui, ma sono registrati esclusivamente in `ExtractRefreshMetrics`. I campi di questi due tipi di log non presentano una corrispondenza uno-a-uno.
- La durata include il tempo durante il quale la richiesta è rimasta in attesa nella coda locale del client Bridge.
- `ProcessingTime` misura solo il tempo di esecuzione attiva dopo che la richiesta è uscita dalla coda.
- Il campo `Timed-out` non viene mai impostato su true.
- Gli identificatori di utente e sito vengono omessi da questi log.

#### Fase 1. Prima di iniziare

Se desideri creare una vista dai dati di un solo file di log, puoi procedere alla **fase 2**.

Se i dati di un client si trovano in più file di log, dovrai unificare i file.Puoi creare uno script per unificare i file di log localmente o utilizzare Tableau Desktop per eseguire l’unificazione come descritto nella procedura seguente.

**Note:**

- La procedura descritta di seguito presuppone che Tableau Desktop sia in esecuzione sullo stesso computer del client.
- Se lavori con più file di log da diversi client in un pool, oltre a unificare più file di log per un client, puoi eseguire il join dei file di log da più client per monitorare gli aggiornamenti in un pool.
- La connessione ai file JSON direttamente dal Web authoring di Tableau Cloud non è attualmente supportata.Per maggiori informazioni, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_connect.htm#open-the-connect-to-data-page).

#### Fase 2. Connettersi ai log di JSON

Per creare un’origine dati e una vista, connettiti ai file di log di un client utilizzando Tableau Desktop.

1. Avvia Tableau Desktop e, in Connetti, seleziona File JSON.Esegui queste operazioni:
    
    1. Nella finestra di dialogo Seleziona livelli schema seleziona lo schema di primo livello per includere i dettagli degli oggetti "k" e, facoltativamente, seleziona lo schema di livello "v" per includere i dettagli degli oggetti "v", quindi fai clic su OK.
    2. Passa al file di log a cui desideri connetterti (ad esempio, C:\\Users\\jsmith\\Documents\\Repository personale di Tableau Bridge\\Logs), selezionalo e fai clic su Apri.
2. (Facoltativo) Nella pagina dell’origine dati fai clic con il pulsante destro del mouse sui file di log, quindi scegli Converti in unificazione per configurare un’unificazione.Esegui queste operazioni:
    
    1. Seleziona la scheda Carattere jolly (automatico).
    2. Accanto a Cerca in verifica che il percorso mostri la cartella dei log del client.
    3. In Modello corrispondente inserisci ExtractRefreshMetrics\_\* e fai clic su OK.
3. Seleziona la scheda foglio per avviare l’analisi e creare la vista.
4. Al termine, pubblica l’origine dati e la vista su Tableau Cloud separatamente.Per assicurarti che l’origine dati venga mantenuta aggiornata, puoi impostare una pianificazione Bridge (legacy) per l’origine dati dopo la pubblicazione.

Tieni presente che le origini dati e le viste che crei possono cambiare senza preavviso, poiché possono essere generati nuovi file di log ed eliminati i vecchi file di log dopo il raggiungimento di determinati limiti specifici del log.Per maggiori informazioni su questi limiti e su come regolarli, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm).

## Gestire pool e client

Nella sezione Pooling puoi visualizzare fino a cinque tabelle di pooling e le informazioni relative ai client nella distribuzione Bridge.

**Informazioni sui pool**

La prima tabella è costituita dai clienti registrati nel sito, organizzati in base ai pool a cui sono assegnati.

![Finestra di dialogo Pooling con l’opzione per aggiungere un nuovo pool e una tabella con nome del pool, client nel pool, client attivi e stato del pool.](/tableau/current/it-it/online/it-it/Img/bridge_pools_extended.png)

La seconda tabella, Client non assegnati, mostra i client non assegnati a un pool.Nella maggior parte dei casi, questi client devono essere assegnati a un pool prima di poter bilanciare il carico delle query live e dei processi di aggiornamento delle estrazioni.In altri casi, i client in questa tabella potrebbero essere dedicati all’aggiornamento delle origini dati tramite pianificazioni Bridge (legacy).

![Una tabella mostra i client non assegnati, con nome del computer, proprietario, versione, stato della connessione e data dell’ultima connessione.](/tableau/current/it-it/online/it-it/Img/bridge_pools_unassigned.png)

La terza tabella, Pool predefinito, mostra i client nel pool predefinito.I client configurati per l’utilizzo del pooling prima di Bridge 2021.4 sono inclusi in questo pool per impostazione predefinita.Poiché il dominio del pool predefinito non può essere configurato per l’accesso a una rete privata specifica, è consigliabile ridurne l’ambito di accesso creando nuovi pool e mappandoli a domini specifici.

![Tabella Pool predefinito che visualizza i nomi dei computer, i proprietari, le versioni, lo stato della connessione e l’ora dell’ultima connessione.](/tableau/current/it-it/online/it-it/Img/bridge_pools_default.png)

I client visualizzati nelle prime tre tabelle possono indicare le seguenti informazioni:

- Nome del client (o nome del computer), ovvero il nome del computer in cui è installato e in esecuzione il client.
- Nome del proprietario, che nella maggior parte dei casi è un amministratore del sito.Si tratta dell’utente che è autenticato (ha eseguito l’accesso) in Tableau Cloud dal client.
- Lo stato del pool (applicabile solo alla prima tabella) può indicare se 1) ci sono client assegnati nel pool, 2) i client sono connessi e disponibili per gestire le attività di aggiornamento dei dati o 3) il pool è offline perché tutti i client nel pool sono disconnessi.
- Versione del client:
    
    - In questa colonna viene visualizzata un’icona di avviso (![Quadrato giallo con un punto esclamativo.](/tableau/current/it-it/online/it-it/Img/bridge_settings_version_warning.png)) quando il client non esegue la versione più recente di Bridge.Anche se non è obbligatorio, è consigliabile eseguire l’upgrade per sfruttare gli aggiornamenti più recenti per la sicurezza e le funzionalità.Per scaricare la versione più recente di Bridge, visita la pagina [Download](https://www.tableau.com/it-it/support/releases/bridge) del sito Web di Tableau.
        
        **Nota:** l’icona di avviso viene visualizzata solo quando è disponibile un client più recente per il download.L’icona di avviso non indica che si sono verificati problemi con il client o le origini dati o connessioni virtuali Bridge correlate.
- Stato connessione: per maggiori informazioni, consulta [Stato di connessione del client](#status) di seguito.
- Ultima connessione: mostra il giorno e l’ora in cui Tableau Cloud è riuscito a raggiungere il client l’ultima volta.

#### Informazioni sulle regole di routing

Le regole di routing determinano quale pool deve servire le query live e gli aggiornamenti delle estrazioni per un dominio e, facoltativamente, per uno o più progetti.Le regole di routing sostituiscono l’elenco consentiti della rete privata.Le voci esistenti dell’elenco consentiti sono state convertite in regole Consenti che fanno riferimento agli stessi pool.Puoi gestirle in **Impostazioni** > **Regole di routing** per il sito.

#### Gestione delle regole di routing con i pool

**Tipi di regole:**

- Una regola Consenti invia il traffico corrispondente al pool scelto.
- Una regola Blocca impedisce del tutto a Bridge di instradare il traffico corrispondente.Una regola Blocca non prevede l’assegnazione di pool e viene applicata a tutto il sito. Non puoi bloccare un dominio solo per progetti specifici.

**Definizione e univocità delle regole:**

- Ogni regola è costituita da un dominio (o da un indirizzo IP) e da un insieme facoltativo di progetti, compresi i sottoprogetti nidificati.Se il campo dei progetti rimane vuoto, la regola interessa tutti i progetti del sito.
- Ogni combinazione di dominio e progetto deve essere univoca.Questa univocità consente a pool diversi di servire lo stesso dominio per progetti differenti.
- Non è possibile salvare una regola duplicata. Nell’interfaccia viene visualizzata un’icona di avviso finché la combinazione non viene resa univoca.

**Prerequisiti dei pool:**

- Prima di aggiungere una regola Consenti, assicurati che sia presente almeno un pool denominato.Il pool predefinito rimane disponibile per garantire la compatibilità con le versioni precedenti, ma è consigliabile utilizzare pool denominati.

**Visualizzazione e organizzazione:**

- Utilizza l’elenco a discesa **Visualizza in base a** per raggruppare le regole in base a Regole di routing, Domini, Pool o Tipo di regola.
- Un avviso nella colonna **Stato** segnala i problemi di configurazione, ad esempio l’eliminazione di un progetto a cui si fa riferimento.Modifica la regola per risolvere il problema.

**Ambito di valutazione:**

- Il routing basato su progetti valuta il progetto che contiene l’origine dati pubblicata o la connessione virtuale interessata dalla query, non il progetto della cartella di lavoro né il flusso che vi accede.
- I contenuti di Web authoring vengono associati solo in base al dominio.

Per le fasi e i dettagli, consulta [Gestire le regole di routing](https://help.tableau.com/current/online/it-it/routing_rules.htm).

## Stato di connessione del client

Nell’elenco dei client i quadrati colorati e le etichette di stato indicano la _disponibilità_ del client per supportare le attività di aggiornamento dei dati.

- Verde o "Connesso": uno stato verde o Connesso indica che il client è connesso e _disponibile_ per supportare query live e aggiornamenti delle estrazioni.
- Rosso o "Disconnesso": uno stato rosso o Disconnesso può indicare una di alcune condizioni che hanno messo temporaneamente il client in uno stato disconnesso.Lo scenario più comune è se il client non è in esecuzione o non è stato in grado di stabilire la comunicazione con Tableau Cloud dopo l’avvio.Puoi passare il mouse sullo stato per visualizzare un riquadro di informazioni che descriva la condizione.
    
    **Note:** quando il client si trova in uno stato disconnesso, è possibile che le query live vengano interrotte.In casi come questo, le viste che dipendono da origini dati o connessioni virtuali con query live potrebbero essere visualizzate correttamente finché il problema non viene risolto.

Gli stati descritti sopra riflettono e corrispondono allo stato visualizzato nel client.

![Una finestra di Tableau Bridge visualizza lo stato connessione “Connesso”, con le opzioni “Batters (TestV1)” e “Mariners Only (Batters—TestV1)”.](/tableau/current/it-it/online/it-it/Img/bridge_client_status.png)

### Controlli dell’integrità e reporting sullo stato

- **Report sullo stato**: i client Bridge più recenti inviano ogni 5 secondi un aggiornamento sullo stato, che Tableau Cloud memorizza nella cache per 5 secondi.
- **Timeout del controllo dello stato**: se la cache scade senza alcun nuovo aggiornamento, Tableau Cloud attiva un controllo con un timeout di 4 secondi.Se il client non risponde in tempo, Tableau Cloud lo contrassegna come Disconnesso.Nessuno dei due valori è configurabile.
- **Keep-alive WebSocket**: il ping WebSocket di 20 secondi serve solo a mantenere aperta la connessione.Non funge da controllo dell’integrità.

#### Comportamento dei client disconnessi

- **Appartenenza al pool**: i client disconnessi rimangono nel pool a cui sono assegnati ma non ricevono nuove richieste.
- **Ripristino automatico**: i client tornano automaticamente attivi quando si riconnettono, inviano il report sullo stato o rispondono a un controllo dello stato.
- **Ritardi nel trasferimento di risultati di grandi dimensioni**: le risposte sullo stato possono subire ritardi quando un client invia risultati di grandi dimensioni (con una trasmissione in streaming attraverso un’unica connessione di blocchi da 8 MB sotto forma di richieste separate), attivando temporaneamente lo stato Disconnesso.

#### Rinnovo della connessione

- **Rinnovo periodico**: Bridge rinnova periodicamente la connessione WebSocket.
- **Transizione normale**: la connessione precedente (ma non il client) viene contrassegnata come disconnessa.La connessione precedente continua a elaborare le richieste in corso per un massimo di 2 ore. Allo stesso tempo, la nuova connessione inizia immediatamente ad accettare nuove richieste.