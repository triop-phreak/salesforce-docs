---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7bbb6f38ffd78275215f488555888247b765cf2925024fad5862b4ea565970d8
title: Risoluzione dei problemi di Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65ae33c7372d76e0345a3c6452fd64d4289471150c0c59b6b5719dfb94a9c8c2
description: Troubleshoot common Tableau Bridge issues.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi di rete privata

Le diverse parti del flusso di lavoro Tableau Bridge richiedono la coordinazione con Tableau Desktop e Tableau Cloud.A seconda dell’attività che si sta tentando di completare, dei dati sottostanti che si utilizzano e della connessione dell’origine dati (live o estrazione), nonché dei sintomi osservati, alcuni passaggi di risoluzione dei problemi potrebbero richiedere l’uso di uno o più dei relativi prodotti oltre al client stesso.

I problemi e la procedura per risolverli possono essere applicabili ai proprietari delle origini dati o agli amministratori del sito.

## Comprendere i problemi comuni dopo l’upgrade

Dopo l’upgrade a Bridge, potresti notare alcune modifiche ai flussi di lavoro specifici di Bridge.

**Impossibile configurare aggiornamenti ogni 15 minuti o 30 minuti**

Gli aggiornamenti pianificati di Bridge vengono eseguiti solo ogni 60 minuti.Tuttavia, è possibile avere più pianificazioni di aggiornamento sulla stessa origine dati.Per consentire un aggiornamento più frequente, imposta quattro pianificazioni di aggiornamento sulla stessa origine dati.Quindi fai in modo che tutti e quattro le pianificazioni inizino con incrementi di 15 minuti e si ripetano ogni ora.Ciò si tradurrà in aggiornamenti che inizieranno ogni 15 minuti.

**Nota:** quando si utilizzano le pianificazioni Bridge legacy, il proprietario dell’origine dati deve essere lo stesso utente connesso al client designato per l’aggiornamento dell’origine dati.A seconda della modalità di amministrazione della gestione dei client nell’organizzazione, per l’amministratore del sito potrebbe essere necessario assumere la proprietà dell’origine dati.

**Impossibile trovare il pulsante "Aggiorna questa estrazione in" o "Seleziona dove eseguire gli aggiornamenti"**

A partire da Bridge 2020.2, le pianificazioni Bridge sono meglio integrate con le pianificazioni di Tableau Cloud ed è possibile accedervi e configurarle direttamente nella stessa posizione delle pianificazioni di Tableau Cloud.Per maggiori informazioni sulle pianificazioni Bridge, consulta [Impostare una pianificazione di aggiornamento di una rete privata](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm).

**Impossibile trovare l’opzione Esegui ora**

L’opzione **Esegui ora** in Tableau Cloud non è disponibile nelle singole pagine dell’origine dati per le origini dati che utilizzano pianificazioni Bridge legacy.Nella maggior parte dei casi, un aggiornamento manuale di un’origine dati che utilizza una pianificazione Bridge legacy può essere eseguito solo dal client a cui è collegata l’origine dati.

**Impossibile aggiornare origini dati che utilizzano le relazioni**

Bridge 2019.4 (o versione precedente) non supporta le origini dati create con [relazioni](https://help.tableau.com/current/pro/desktop/it-it/whatsnew_desktop.htm#https://help.tableau.com/current/pro/desktop/it-it/whatsnew_desktop.htm#relate_data) in Tableau 2020.2 (o versioni successive).Per mantenere aggiornati i dati di una rete privata, assicurati di eseguire la versione più recente del client.Per ottenere il client più recente, visita la pagina [Download](https://www.tableau.com/it-it/support/releases/bridge).

**Alcune origini dati non sono elencate o risultano mancanti nel client**

Le origini dati che utilizzano pianificazioni si aggiornamento Bridge o le cui pianificazioni sono state migrate per l’utilizzo delle pianificazioni di aggiornamento Bridge non sono visibili dal client.L'amministratore del sito può monitorare le origini dati con pianificazioni di aggiornamento Bridge utilizzando la pagina Processi.Per maggiori informazioni, consulta [Informazioni sui processi di aggiornamento di Bridge](https://help.tableau.com/current/online/it-it/server_backgrounder_job_management.htm#bridge).

Le origini dati che utilizzano query live e pianificazioni Bridge legacy, incluse le pianificazioni create con Bridge 2020.1 e versioni precedenti, continuano a essere visualizzate nel client.

## Localizzare Bridge

Se non riesci a trovare il client Bridge o l’opzione per utilizzare Bridge, prova a eseguire una o più delle seguenti operazioni.

**Impossibile trovare il programma di installazione di Bridge**

Per scaricare il client, vai alla pagina [Download](https://www.tableau.com/it-it/support/releases/bridge) sul sito Web di Tableau e fai clic sul pulsante di download.Per maggiori informazioni sul programma di installazione di Bridge e sul processo di installazione, consulta l’argomento [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm) nella Guida di Tableau Cloud.

**Impossibile trovare Bridge nel computer**

Dopo l’installazione del client nel computer, è possibile eseguire una delle operazioni seguenti per aprire il client:

- Fai doppio clic sul collegamento Bridge (![Logo blu e bianco con il simbolo di una croce stilizzata, che rappresenta l’icona di collegamento di Tableau Bridge.](/tableau/current/it-it/online/it-it/Img/bridge_shortcut.png)) sul desktop.
- Dal desktop, nella barra delle applicazioni di Windows, fai clic sull’icona Bridge (![Segno più bianco con sfondo nero.](/tableau/current/it-it/online/it-it/Img/bridge_tray.png)).
- Utilizzando File Explorer di Windows, cerca **Tableau Bridge** per individuare il client.
- Se Tableau Desktop è stato installato sullo stesso computer del client, apri Tableau Desktop e seleziona Server > Avvia il client Tableau Bridge.
    
    **Nota:** questa attività consente di aprire il client corretto se si utilizza Tableau Desktop 2018.2 e versioni successive.Se si utilizza Tableau Desktop 2018.1 e versioni precedenti, l’opzione Avvia il client Tableau Bridge provocherà l’apertura di una versione precedente del client.

**Impossibile trovare l’opzione Bridge nella finestra di dialogo della pubblicazione**

Il motivo per cui non è possibile visualizzare l’opzione Bridge nella finestra di dialogo della pubblicazione dipende da ciò che si sta pubblicando in Tableau Cloud: un’origine dati o una cartella di lavoro.

Se si sta pubblicando un’origine dati: 

- L’origine dati è basata su file.Pertanto, l’opzione per l’utilizzo di Bridge viene visualizzata _dopo_ aver pubblicato l’origine dati in Tableau Cloud.
    
    Dopo aver pubblicato correttamente l’origine dati, è possibile visualizzare la finestra di dialogo Pubblicazione completata, che consente di pianificare gli aggiornamenti per l’origine dati basata su file utilizzando Bridge in Tableau Cloud.Per maggiori informazioni sulla pianificazione degli aggiornamenti tramite Bridge in Tableau Cloud, consulta [Impostare una pianificazione di aggiornamento di una rete privata](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm).
- L’origine dati si collega ai dati che Tableau Cloud può raggiungere direttamente.
    
    Se Tableau Cloud è in grado di raggiungere direttamente i dati, non è necessario utilizzare Bridge per mantenere aggiornati i dati.Per un elenco di connettori che Tableau può utilizzare per raggiungere i dati direttamente, consulta [Consentire connessioni live ai dati in hosting in una piattaforma cloud](https://help.tableau.com/current/online/it-it/to_connect_live_sql.htm#connectors).
- L’origine dati si collega a dati non supportati da Bridge.
    
    Per un elenco di connettori che Bridge può supportare, consulta [Tipi di connessione](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#connectors).

## Risolvere i problemi di installazione

**Uso di macOS o Linux**

Bridge non è supportato su macOS (sistema operativo).Per usare Bridge, è necessario utilizzare un computer Windows o Linux.Per maggiori informazioni sui requisiti di sistema, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#reqs).

**Amministratore locale nel computer**

L’account utente di Windows a cui si è connessi deve essere un membro del gruppo Administrators locale.Per maggiori informazioni sui requisiti minimi di installazione, consulta [Prima di installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm#before).Per maggiori informazioni sui requisiti di sistema, consulta [Informazioni sul client Bridge](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#client-requirements).

## Risolvere i problemi di accesso

**Utilizzando più siti Tableau Cloud o Bridge, viene effettuato l’accesso al sito errato**

Assicurati di immettere il nome utente e la password corretti per il sito Tableau Cloud a cui è associato il client.Se sospetti che un nome utente e una password non corretti siano stati salvati per un sito o che il client abbia effettuato l’accesso al sito errato, utilizza l’opzione Scollega nel client per rimuovere l’associazione con il sito e cancellare la password.

## Identificare le cause per problemi di aggiornamento pianificati

Esistono diversi sintomi che possono indicare che gli aggiornamenti pianificati non vengono eseguiti come previsto.I sintomi possono includere, ad esempio, i seguenti:

- Come amministratore del sito o proprietario dell’origine dati, consulta un avviso in Tableau Cloud che un aggiornamento pianificato non è stato completato.
- In qualità di amministratore del sito o proprietario dell’origine dati, ricevi una notifica e-mail da Tableau in cui è indicato che un aggiornamento di Bridge non è stato completato.
- In qualità di proprietario di un’origine dati, riceverai una notifica via e-mail in cui è indicato che un aggiornamento di Bridge non può essere avviato nei tempi previsti poiché il client Bridge non è in esecuzione.
- Vedi un avviso nel client accanto all’origine dati di cui non è stato completato l’aggiornamento.
- Dati obsoleti nella vista.

Se i sintomi sopra indicati si applicano alla tua situazione, segui la procedura seguente.Se la procedura non consente di risolvere il problema, prova a eseguire una o più delle attività descritte nella procedura per identificare la causa del problema di aggiornamento.

1. Apri il client, fai clic sull’origine dati e quindi fai clic sul pulsante Dettagli per esaminare il messaggio di errore.
2. Se il messaggio di errore non fornisce informazioni sufficienti per risolvere il problema di aggiornamento, vai alla [Knowledge Base di Tableau](https://www.tableau.com/it-it/support/knowledgebase) e cerca il problema di aggiornamento.

**Importante:** se visualizzi il messaggio di errore "Si è verificato un problema, il motore dati non è stato avviato correttamente" e stai eseguendo il client in versione 2018.2 o 2018.3, è consigliabile passare alla versione 2019.1 o successiva.Per ulteriori informazioni, consulta l’articolo [Errore "There was problem and the data engine could not start properly"](https://kb.tableau.com/articles/Issue/error-there-was-problem-and-the-data-engine-could-not-start-properly-when-refreshing-data-in-tableau-bridge?lang=it-it) nella Knowledge Base di Tableau.

Se la Knowledge Base di Tableau non consente di risolvere il problema specifico, prova a eseguire una o più delle attività seguenti:

- **Convalida le informazioni di autenticazione nel client:** se un’origine dati richiede l’autenticazione, verifica che le credenziali del database corrette vengano fornite come riferimento dal client, anche se le credenziali del database sono già fornite come riferimento in Tableau Cloud.Per informazioni sull’incorporamento delle credenziali del database nel client, consulta [Incorporare o aggiornare le credenziali del database](https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm#embed-credentials).
- **Esegui l’upgrade del client:** esegui l’upgrade alla versione più recente del client.Puoi ottenere l’ultima versione del client dalla pagina [Download](https://www.tableau.com/it-it/support/releases/bridge) del sito Web di Tableau.Per maggiori informazioni sull’installazione, consulta [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm).  
    **Nota:** a causa di un problema che impedisce a Bridge versione 2018.2 o 2018.3 di eseguire aggiornamenti delle estrazioni, è consigliabile effettuare l’upgrade a Bridge versione 2019.1 o successiva.
- **Assicurati che il client sia in esecuzione:** accedi al computer sul quale è installato il client e verifica che il client sia in esecuzione.Dopo aver verificato che il client è in esecuzione, puoi eseguire un aggiornamento manuale dell’origine dati o attendere il successivo aggiornamento programmato.

- **Verifica che l’origine dati basata su file utilizzi il percorso UNC:** se utilizzi un’origine dati basata su file con pianificazioni Bridge legacy, verifica che il client faccia riferimento al percorso UNC.Per maggiori informazioni, consulta [Modificare il percorso del file per un’origine dati](https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm#file-path).
- **Verifica se i requisiti della modalità Applicazione o Servizio sono soddisfatti:** se il client è configurato per l’esecuzione in modalità Applicazione, devi accedere al computer in cui è in esecuzione il client per completare gli aggiornamenti pianificati.Se il client è configurato per l’esecuzione in modalità Servizio, non è necessario accedere al computer in cui è in esecuzione il client.Tuttavia, il computer deve essere acceso.
- **Verifica che tutte le connessioni nell’origine dati siano supportate da Bridge:**
    
    Se stai eseguendo l’aggiornamento di un’origine dati multi-connessione (ovvero un’origine dati che utilizza un join tra database), verifica che tutte le connessioni nell’origine dati siano supportate da Bridge.Se una o più connessioni non sono supportate, Bridge non è in grado di aggiornare l’origine dati finché non viene rimossa la connessione non supportata.Per un elenco dei connettori supportati, consulta [Tipi di connessione](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#connectors).Per rimuovere una connessione da un’origine dati, devi modificare l’origine dati in Tableau Desktop.Per maggiori informazioni, consulta [Modifica di un’origine dati pubblicata](https://kb.tableau.com/articles/HowTo/edit-a-published-data-source?lang=it-it) nella Knowledge base di Tableau.
- **Aggiorna manualmente l’origine dati:** l’aggiornamento manuale dell’origine dati può aiutare a determinare se il problema è causato dal client o da un’altra parte del flusso di lavoro di Bridge, ad esempio la pubblicazione da Tableau Desktop o l’origine dati stessa.
    
    - **Dal client** - Per determinare se il problema è isolato all’aggiornamento pianificato specifico o riguarda tutti gli aggiornamenti pianificati gestiti dal client, eseguire un aggiornamento manuale dell’origine dati pubblicata dal client.
        
        1. Apri il client.
        2. Passa il puntatore del mouse sull’origine dati di cui non funziona l’aggiornamento pianificato e fai clic sull’icona Esegui ora (![Icona Esegui ora.](/tableau/current/it-it/online/it-it/Img/bridge_runnow.png)) per avviare manualmente un aggiornamento.
        
        Se l’aggiornamento manuale ha esito positivo, hai trovato una soluzione temporanea per il problema di aggiornamento.Se l’aggiornamento non riesce, verifica l’errore nel client per risolvere il problema.
    - **Da Tableau Desktop** - Per determinare se il problema è un problema del client o un problema con l’origine dati pubblicata, esegui un aggiornamento manuale dell’origine dati da Tableau Desktop.
        
        1. Apri Tableau Desktop.
        2. Nel riquadro Connetti, fai clic su Tableau Server e collegati all’origine dati pubblicata che non si aggiorna.
        3. Dal menu Dati, seleziona l’origine dati, quindi Tableau Data Server > Aggiorna da origine.
        
        Se l’aggiornamento da origine ha esito positivo, hai trovato una soluzione temporanea per il problema di aggiornamento.Se l’aggiornamento non riesce con lo stesso errore visualizzato nel client, contatta l’[Assistenza tecnica di Tableau](https://www.tableau.com/it-it/support/case) nel sito Web di Tableau.
    - **Da Tableau Desktop, creare una copia locale dell’origine dati** - Per capire se il problema è correlato al processo di pubblicazione o a Tableau Cloud in generale, crea per prima cosa una copia locale e quindi aggiornare manualmente l’origine dati pubblicata.
        
        1. Apri Tableau Desktop.
        2. Nel riquadro Connetti, fai clic su Tableau Server e collegati all’origine dati pubblicata che non si aggiorna.
        3. Dal menu Dati, seleziona l’origine dati, quindi seleziona Crea copia locale.
        4. Dal menu Dati, seleziona la copia locale dell’origine dati e quindi Aggiorna.
        
        Se l’aggiornamento da una copia locale dell’origine dati ha esito positivo, hai trovato una soluzione temporanea per il problema di aggiornamento.Il problema è probabilmente correlato al processo di pubblicazione.
- **Aggiorna l’origine dati utilizzando l’Utilità della riga di comando di Estrazione dati Tableau:** l’aggiornamento dell’origine dati tramite l’Utilità della riga di comando di Estrazione dati Tableau è un altro metodo che consente di capire se il problema è correlato al client, all’origine dati o a un’altra parte del flusso di lavoro Bridge.Questo metodo può inoltre offrire un modo automatizzato o temporaneo per eseguire l’aggiornamento dell’estrazione.Per maggiori informazioni sull’impostazione e l’utilizzo dell’Utilità della riga di comando di Estrazione dati Tableau, consulta [Automatizzare le attività di aggiornamento delle estrazioni dalla riga di comando](https://help.tableau.com/current/online/it-it/to_refresh_extract_commandline.htm).
    
    Se l’aggiornamento viene eseguito tramite l’utilità della riga di comando, hai trovato una soluzione temporanea per il problema di aggiornamento.Se l’aggiornamento non riesce, contatta l’[Assistenza tecnica Tableau](https://www.tableau.com/it-it/support/case) nel sito Web di Tableau.
- **Sembra che gli aggiornamenti pianificati siano in esecuzione al di fuori della pianificazione:**
    
    Dopo l’aggiornamento di Tableau Cloud alla versione 2019.2, il proprietario di un’origine dati potrebbe ricevere più notifiche via e-mail quando un aggiornamento pianificato imminente non può essere avviato poiché il client non è in esecuzione.Poiché il proprietario di un’origine dati può ricevere fino a cinque notifiche e-mail consecutive al giorno per un massimo di dieci origini dati di sua proprietà, potrebbe sembrare che gli aggiornamenti pianificati siano in esecuzione al di fuori degli orari programmati.In qualità di proprietario di un’origine a dati, potresti ricevere le notifiche per i seguenti motivi:
    
    - **Il computer in cui è installato il client non è acceso.**Per interrompere le notifiche in questo scenario, assicurati che il computer in cui è installato il client sia acceso e che il client stesso sia in esecuzione prima del successivo aggiornamento pianificato.In alternativa, se non è necessario aggiornare regolarmente l’origine dati dell’estrazione, puoi rimuovere la pianificazione e aggiornarla manualmente dal client quando necessario.Per maggiori informazioni sulla rimozione di una pianificazione, consulta [Interrompere l’aggiornamento dei dati tramite Bridge](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm#remove-schedule).
    - **Le origini dati dell’estrazione continuano a essere associate a un client non più in uso.**Per arrestare le notifiche in questo scenario, come amministratore del sito puoi eliminare il client dal sito.Per ulteriori informazioni, consulta [Interrompere l’aggiornamento dei dati tramite Bridge](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm#remove-client).  
        Se non sei un amministratore del sito, considera quanto segue:
        - Se non è necessario aggiornare l’origine dati dell’estrazione, puoi rimuovere l’origine dati dal client.Per ulteriori informazioni, consulta [Interrompere l’aggiornamento dei dati tramite Bridge](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm#remove-ds).
        - Se l’origine dati dell’estrazione deve essere aggiornata, anche se di rado, puoi modificare il client associato a tale origine dati dell’estrazione (e la sua pianificazione).Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#change-computer).

**Gli aggiornamenti smettono di rispondere per le origini dati che utilizzano connessioni basate su JDBC**

**Nota:** Bridge fornisce un supporto limitato per le origini dati che utilizzano i driver JDBC per la connessione a database non supportati.Per maggiori informazioni, consulta [Connettività con Bridge](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#limited).

Gli aggiornamenti per le origini dati di estrazione le cui connessioni utilizzano driver basati su JDBC possono avere esito negativo con errori di timeout oppure gli aggiornamenti stessi smettono di rispondere o si bloccano a causa di picchi di utilizzo della CPU o della RAM.Nella maggior parte dei casi, questi problemi di aggiornamento possono verificarsi quando sono presenti diversi aggiornamenti simultanei di origini dati che utilizzano connessioni basate su JDBC gestite da un client su un computer che non dispone di hardware sufficiente per supportare le connessioni basate su JDBC con un utilizzo intensivo di risorse.Per risolvere questo tipo di problema, consulta i seguenti suggerimenti:

- **Se sei un amministratore del sito e gestisci i client nella tua organizzazione**, controlla i file di log _jprotocolserver\_<id\_processo>_ e _stdout\_jprotocolserver\_<id\_processo>_, nella cartella Logs in Repository personale di Tableau Bridge.Valuta quindi se effettuare una delle seguenti operazioni:
    
    - Riduci il numero di aggiornamenti simultanei consentiti dal client.Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#poolcapacity).
    - Valuta se aumentare i core della CPU e la RAM sul computer che esegue il client Bridge per gestire meglio le connessioni basate su JDBC con un utilizzo intensivo di risorse.
- **Se sei il proprietario dell’origine dati**, aggiorna le origini dati per l’utilizzo di un connettore integrato di Tableau.Per maggiori informazioni, consulta [Connettori supportati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) nella Guida per l’utente di Tableau.

**Problemi di aggiornamento dopo la modifica del tipo di rete in Rete privata**

Dopo aver aggiornato il tipo di rete associato a un’origine dati, da Tableau Cloud in Rete privata o da Rete privata in Tableau Cloud, è necessario ricreare le pianificazioni esistenti associate all’origine dati.Per maggiori informazioni, consulta [Informazioni sulla modifica del tipo di rete](https://help.tableau.com/current/online/it-it/to_bridge_vpc.htm#vpc_type_change).

**Problemi di aggiornamento quando per un’origine dati pubblicata esistono più connessioni dati**

Dopo aver pubblicato un’origine dati online basata su file in Tableau Cloud, l’aggiornamento dell’estrazione può non riuscire se per l’origine dati pubblicata esistono più connessioni dati.Per impostazione predefinita, Tableau Cloud utilizza Bridge quando per un’origine dati pubblicata esistono più connessioni dati.Puoi modificare il tipo di connessione degli aggiornamenti delle estrazioni per le pianificazioni di aggiornamento Bridge in modo da utilizzare Tableau Cloud invece di Bridge.Per ulteriori informazioni, consulta [Modificare il tipo di connessione di un aggiornamento per utilizzare Tableau Cloud](https://help.tableau.com/current/online/it-it/to_sync_signout_unlink.htm#use_cloud).

**Problemi di aggiornamento nei dati basati su file pubblicati da Tableau Desktop su un Mac**

Quando 1) si utilizza Tableau Desktop su un Mac, 2) si pubblica un’origine dati basata su file da una condivisione file di rete Windows, quindi 3) si configura una pianificazione di aggiornamento Bridge, gli aggiornamenti non riusciranno. Se l’origine dati basata su file è una risorsa aziendale critica per la tua organizzazione, prendi in considerazione la configurazione di una pianificazione Bridge legacy. Per maggiori informazioni, consulta [Impostare una pianificazione Bridge legacy](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#Set).

## Identificare le cause per problemi relativi alle query live

I problemi relativi alle query live sono in genere dovuti all’opzione non abilitata o al fatto che Bridge non supporta il tipo di origine dati.

**Query live con durata prolungata o timeout**

Se le query live richiedono un tempo inaspettatamente lungo o raggiungono il limite di timeout di 15 minuti, confronta la metrica `Duration` con la metrica `ProcessingTime` nei file di log `LiveQueryMetrics`.Il limite di timeout di 15 minuti applicato da Tableau Cloud a ciascuna richiesta include il tempo di attesa eventualmente trascorso dalla richiesta nella coda del client Bridge prima dell’inizio dell’elaborazione.Un valore di `Duration` significativamente superiore al valore di `ProcessingTime` indica che le query trascorrono una notevole quantità di tempo nella coda del client a causa dei limiti di concorrenza.

**L’esecuzione della query continua sul database dopo il timeout**

Se una query live raggiunge il limite di 15 minuti, l’utente visualizza un errore di timeout.Tableau Cloud interrompe l’attesa dei risultati, ma non annulla la query sul database privato.L’esecuzione della query continua fino al completamento utilizzando capacità di Bridge, ma la risposta tardiva verrà scartata da Tableau Cloud.

**Durante i trasferimenti di risultati di grandi dimensioni il client appare disconnesso in modo intermittente**

Un client Bridge può mostrare lo stato **Disconnesso** in Tableau Cloud in modo intermittente durante il trasferimento al cloud di insiemi di risultati di query eccezionalmente grandi.Quando un client esegue il trasferimento di payload impegnativi, la saturazione della larghezza di banda della rete o dei socket può ritardare temporaneamente l’invio del ping periodico di heartbeat del client a Tableau Cloud, che di conseguenza mostra il client come **Disconnesso**.Una volta completato il trasferimento, viene nuovamente visualizzato lo stato **Connesso**.Se questo inconveniente si verifica spesso, valuta la possibilità di ottimizzare le query in modo che restituiscano un numero di righe inferiore o prendi in considerazione di aggiungere altri client al pool per distribuire il carico delle query.Per maggiori informazioni sulla configurazione dei pool, consulta [Gestire i pool](https://help.tableau.com/current/online/it-it/to_bridge_manage.htm).

**Nessuna origine dati "Live" elencata nel client**

Per visualizzare le origini dati "Live" nel client, è necessario eseguire alcune operazioni.Innanzitutto, l’amministratore del sito deve abilitare il pooling per il sito.In secondo luogo, l’amministratore del sito deve aggiungere almeno un client al pool.Infine, l’origine dati deve essere pubblicata con una connessione live.Per consentire la visualizzazione di origini dati "Live" nel client, è necessario che siano rispettati tutti e tre i fattori.

**L’opzione di pubblicazione con una connessione live o l’opzione "Mantieni connessione a un’origine dati live" durante la pubblicazione non è disponibile**

L’opzione per utilizzare Bridge per il supporto delle query live per un’origine dati in una rete privata deve essere attivata dall’amministratore del sito Tableau Cloud tramite il pooling.Se l’opzione non è disponibile durante la pubblicazione, contatta l’amministratore del sito per abilitare l’opzione.Se sei un amministratore del sito, consulta [Configurare i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm).

Richiesta credenziali del database

Se l’origine dati richiede l’autenticazione dal database, le credenziali devono essere incorporate nell’origine dati al momento della pubblicazione.Se le credenziali non sono incorporate nell’origine dati al momento della pubblicazione, è possibile aggiungere le credenziali all’origine dati pubblicata in Tableau Cloud.

1. Accedi a Tableau Cloud e passa all’origine dati.
2. Nella pagina dell’origine dati, nella scheda Connessioni, seleziona la casella di controllo accanto alla connessione.
3. Dal menu Azioni, fai clic su Modifica connessione.
4. Seleziona la Password incorporata in connessione e immetto le credenziali del database necessarie.
    
    ![Finestra che consente all’utente di modificare una connessione dati.](/tableau/current/it-it/online/it-it/Img/to_datasource_live_embedcredentials.png)

**Stai lavorando con un’origine dati basata su file o basata su file statistici**

Bridge non supporta le origini dati con connessioni live a origini dati basate su file e basate su file statistici.Per mantenere i dati aggiornati per questi tipi di origini dati, puoi pubblicare le estrazioni e impostare una pianificazione dell’aggiornamento per ogni origine dati.Per un elenco di connettori supportati da Bridge, consulta [Tipi di connessione](https://help.tableau.com/current/online/it-it/to_sync_local_data.htm#connectors).Per maggiori informazioni sull’impostazione di una pianificazione di aggiornamento, consulta [Impostare una pianificazione di aggiornamento di una rete privata](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm).

**L’origine dati non viene visualizzata come "Live" nel client:**

Se l’origine dati non viene visualizzata come "Live" nel client, è stata probabilmente pubblicata come estrazione.Per verificare che l’origine dati sia stata pubblicata come estrazione, esegui le operazioni seguenti.

1. Accedi a Tableau Cloud e passa all’origine dati.
2. Nella pagina Origine dati, controlla se per l’origine dati è presente una scheda “Aggiornamenti estrazioni” o un’icona di estrazione (![Icona Estrai.](/tableau/current/it-it/online/it-it/Img/to_ds_extract.png)).Se nell’origine dati è presenta la scheda, allora è stata pubblicata come estrazione.
    
    ![Pagina Inventario per un’estrazione dati con la relativa pianificazione aggiornamento.](/tableau/current/it-it/online/it-it/Img/to_datasource_extract.png)

Per risolvere il problema, ripubblica l’origine dati da Tableau Desktop, verificando di selezionare l’opzione Mantieni connessione con un’origine dati live.Questa opzione indica a Bridge di mantenere una connessione live ai dati.

![Finestra di dialogo per la pubblicazione di un’origine dati in Tableau Online con le opzioni di connessione live o di creazione di un’estrazione.](/tableau/current/it-it/online/it-it/Img/to_publish_bridge_live.png)

**Client in esecuzione in modalità Applicazione**

Se stai utilizzando Bridge 2018.2 e versioni successive, dopo che l’amministratore del sito ha attivato il pooling, le query live sono supportate nelle modalità Applicazione e Servizio.Se tuttavia il client è in esecuzione in modalità Applicazione, devi effettuare l’accesso per mantenere i dati aggiornati.

Se stai utilizzando Bridge 2018.1 e versioni precedenti, anche se le query live sono abilitate dall’amministratore del sito, Bridge non può supportare le query live in modalità Applicazione.Il client deve essere in esecuzione in modalità Servizio per supportare le query live.

Per maggiori informazioni sull’esecuzione del client in modalità Applicazione o in modalità Servizio, consulta [Modalità Applicazione o Servizio](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#mode).

## Comprendere altri problemi comuni

**Ritardo prima che l’elenco di origini dati sia compilato nel client**

Si verifica un breve ritardo, in genere di alcuni secondi, durante la compilazione dell’elenco delle origini dati nel client.Questo comportamento è previsto.Il client sta contattando Tableau Cloud per ottenere l’elenco delle origini dati prima che queste vengano visualizzate.

**"Nessun dato collegato trovato" nel client**

Se il client mostra un indicatore verde e lo stato "Connesso", ma visualizza anche il messaggio "Nessun dato collegato trovato", esamina i suggerimenti seguenti in base al tipo di origine dati che prevedi di visualizzare.

Se nel client dovrebbe essere elencata un’origine dati di estrazione che utilizza una pianificazione Bridge legacy, prova quanto segue:

- Verifica che la pianificazione dell’aggiornamento dell’estrazione sia assegnata al client corretto.Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#add-computer).

Se dovrebbe essere visualizzata un’origine dati con una connessione live o un’origine dati di estrazione che utilizza pianificazioni di aggiornamento Bridge, prova a eseguire una o più di queste operazioni:

- Verifica che l’origine dati sia stata pubblicata con una connessione live.
    
    1. Accedi a Tableau Cloud e passa all’origine dati.
    2. Nella pagina Origine dati, controlla se per l’origine dati è presente una scheda “Aggiornamenti estrazioni” o un’icona di estrazione (![Icona Estrai.](/tableau/current/it-it/online/it-it/Img/to_ds_extract.png)).Se nell’origine dati è presenta la scheda, allora è stata pubblicata come estrazione.
        
        ![Pagina Inventario per un’estrazione dati con la relativa pianificazione aggiornamento.](/tableau/current/it-it/online/it-it/Img/to_datasource_extract.png)
- Assicurati che almeno un client faccia parte del pool per facilitare le origini dati con connessioni live.A tale scopo, contatta l’amministratore del sito.Se sei l’amministratore del sito, verifica di avere abilitato il pooling per il sito e il client.Per maggiori informazioni, consulta [Configurare i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#set-up-bridge-client).

**Indicatore rosso e stato "Disconnesso" nel client**

Se il client mostra un indicatore rosso e lo stato "Disconnesso", prova a eseguire le attività seguenti nell’ordine indicato:

1. Nel menu del client fai clic su Ripara.
2. Se il passaggio 1 non risolve il problema, dal menu a discesa Modalità seleziona Applicazione e attendi alcuni secondi.Torna a servizio e attendi alcuni secondi.
3. Se il passaggio 2 non consente di risolvere il problema, riavvia il computer.Verifica che non siano presenti aggiornamenti pianificati in corso.

In alcuni casi, il client mostra un indicatore rosso e lo stato "Disconnesso" se il client è in esecuzione su un computer che è "bloccato".Ciò significa che il client è costretto a connettersi a un insieme minimo di domini.Per un elenco dell’insieme minimo di domini a cui il client deve connettersi per funzionare, consulta [Filtri proxy di inoltro](https://help.tableau.com/current/online/it-it/to_bridge_security.htm#domain_filtering).

**E-mail di sottoscrizione mancanti**

Le [sottoscrizioni](https://help.tableau.com/current/online/it-it/subscribe_user.htm) avviate dall’aggiornamento dei dati non sono supportate per le viste e le cartelle di lavoro che si basano su Bridge per mantenere aggiornati i dati.Ciò significa che le e-mail di sottoscrizione non vengono ricevute quando sono vere le seguenti condizioni: 1) le sottoscrizioni sono configurate per All’aggiornamento dei dati e 2) le viste o le cartelle di lavoro a cui si sta effettuando la sottoscrizione si basano su origini dati di estrazione che eseguono l’aggiornamento tramite Bridge.Per utilizzare le sottoscrizioni in questo scenario, valuta la possibilità di configurare le sottoscrizioni per l’utilizzo dell’opzione Per pianificazione selezionata.Per maggiori informazioni, consulta [Risoluzione dei problemi delle sottoscrizioni](https://help.tableau.com/current/online/it-it/subscribe_trouble.htm#cant-set-subscription-frequency-to-when-data-refreshes).

**Il pulsante “Verifica connessione” non supporta le connessioni di Bridge**

Verifica connessione supporta solo origini dati che si connettono a Tableau Cloud.In alternativa alla verifica della connessione con questo pulsante, valuta se eseguire un aggiornamento manuale per testare la connessione.Per altre informazioni sull’esecuzione di un aggiornamento manuale, consulta [Avviare manualmente un’attività di aggiornamento](https://help.tableau.com/current/online/it-it/to_refresh_extract_manual.htm).

**Lo stesso computer viene visualizzato più volte in un pool (il nome del computer termina con \_1)**

Più client Bridge sono in esecuzione sullo stesso computer con account utente di Windows diversi.È supportato un solo client per computer.Mantieni un client in esecuzione in **modalità Servizio**.Negli altri profili utente di Windows, disconnettiti da Bridge ed esci dal client.Per il requisito relativo a un singolo client, consulta [Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm).

## Comprendere gli errori comuni

Durante l’utilizzo di Bridge, potrebbe essere visualizzato uno dei seguenti errori.

_"Si è verificato un errore durante la comunicazione con Tableau Server: Tableau Bridge non dispone di un client configurato per il sito che consenta di gestire le connessioni live."_ oppure _"Impossibile connettersi al database"_

Si tratta di un errore che potrebbe essere visualizzato durante la connessione a un’origine dati pubblicata il cui aggiornamento dei dati è facilitato tramite Bridge.Per risolvere questi errori, esegui le attività seguenti nell’ordine indicato.

- Assicurati che il client sia stato aggiunto al pool.A tale scopo, contatta l’amministratore del sito.Se sei un amministratore del sito, verifica di avere abilitato il pooling per il sito e almeno un client.Per maggiori informazioni, consulta [Configurare i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#set-up-bridge-client).
- Verifica che il client mostri un indicatore verde e il messaggio "Stato connesso".Se viene visualizzato uno stato rosso o il messaggio "Disconnesso", consulta [Indicatore rosso e stato "Disconnesso" nel client](#disconnected).

_"L’origine dati richiede un percorso di file corretto"_ o _"Impossibile aggiornare l’origine dati a causa di un’operazione non supportata"_

Se si utilizza un’origine dati basata su file o basata su file statistici che utilizza pianificazioni Bridge legacy potrebbe venire visualizzato questo errore perché il percorso indicato dal client è il percorso dell’unità mappata anziché il percorso UNC.Per risolvere il problema, devi aggiornare il percorso del file nel client.Per maggiori informazioni, consulta [Modificare il percorso del file per un’origine dati](https://help.tableau.com/current/online/it-it/to_sync_client_settings.htm#file-path).

Durante l’aggiornamento in Tableau Cloud, potrebbe essere visualizzato il seguente errore:

**"Errore: impossibile accodare _n_ operazioni"**

Questo errore può verificarsi se è stata selezionata l’opzione Esegui ora in più origini dati e una o più origini dati si connettono a dati di file.L'opzione Esegui ora può essere utilizzata solo per le origini dati che utilizzano pianificazioni di aggiornamento Bridge.

### Connessioni virtuali

Mentre tenti di creare una connessione virtuale, potrebbe essere visualizzato uno dei seguenti errori: 

- **INVALID\_ARGUMENT**:
    
    "_INVALID\_ARGUMENT: la vista non può essere visualizzata a causa di impostazioni del sito di Tableau Cloud che influenzano l’origine dati utilizzata da questa vista.Contatta l’amministratore del sito per collegare almeno un client Tableau Bridge al sito._"
    
    Questo errore può verificarsi quando non sono presenti client Bridge 2021.4 in un pool per l’esecuzione delle attività di aggiornamento dei dati per le connessioni virtuali che si connettono ai dati di una rete privata.Per risolvere questo errore, contatta l’amministratore del sito per assicurarti che i client della versione 2021.4 siano in esecuzione e in uno stato connesso e che il pool sia mappato al dominio in cui si trovano i dati sottostanti.
- **SCONOSCIUTO**:
    
    "_SCONOSCIUTO: si è verificato un errore di connessione sconosciuto al database.Il seguente messaggio di errore contiene informazioni aggiuntive, ma potrebbe essere necessario chiedere all’amministratore del database di rivedere i log del database._"
    
    Questo errore può verificarsi quando il dominio in cui si trovano i dati sottostanti della connessione virtuale non è mappato a un pool Bridge specifico.Per risolvere questo errore, contatta l’amministratore del sito per assicurarti che il dominio in cui si trovano i dati sottostanti sia mappato a un pool Bridge e che sia in esecuzione almeno un client Bridge 2021.4, in uno stato connesso e assegnato a un pool.

## Preparare e inviare file di log all’assistenza tecnica di Tableau

Se i passaggi di risoluzione dei problemi illustrati in questo articolo non consentono l’isolamento o la risoluzione del problema con Bridge, puoi contattare Tableau per ricevere assistenza.Prima di contattare Tableau per ricevere assistenza, segui i passaggi riportati di seguito per raccogliere e inviare i file di log del client Bridge, di cui Tableau avrà bisogno per eseguire la diagnosi e aiutarti a risolvere il problema.

### Preparare file di registro puliti

**In un client Windows:**

1. Sul computer, chiudi il client:
    
    - Se il client è eseguito in modalità Applicazione, seleziona Escidal menu del client.
    - Se il client è eseguito in modalità Servizio, porta il client in modalità Applicazione, quindi seleziona Esci dal menu del client.
2. Apri la cartella **Repository personale di Tableau Bridge**
    
    La posizione predefinita della cartella My Tableau Bridge Repository è C:\\Users\\rbianchi\\Documents\\Repository personale di Tableau Bridge\\Configuration.
3. Nella cartella Repository personale di Tableau, rinomina la cartella **Log** .Ad esempio, Logs\_archive.Modificando il nome di questa cartella, il client creerà una nuova cartella "Logs".
4. Apri il prompt dei comandi come amministratore.
5. Passa alla cartella di collocazione di Tableau Bridge.Ad esempio: C:\\Program Files\\Tableau\\Tableau Bridge\\bin.
6. Esegui questo comando: `TabBridgeClient.exe -DLogLevel=Debug`
    
    **Nota:** il comando precedente fa distinzione tra maiuscole e minuscole.Se il comando non viene digitato esattamente come scritto, i file di log non acquisiscono il problema al livello di dettaglio necessario per diagnosticare il problema.
    
    Dopo questo passaggio, il client verrà aperto automaticamente.

**Nei client Linux (contenitori):**

1. Apri una sessione del terminale della shell come utente amministrativo root e imposta la variabile di ambiente di log:  
    `export TAB_ENV_LOGLEVEL=debug`
    
    Per questo comando viene applicata la distinzione tra maiuscole e minuscole.
2. Avvia il servizio applicazioni Bridge.

  
export TAB\_ENV\_LOGLEVEL=debug  

### Riprodurre il problema

Dopo aver preparato il client per creare nuovi file di log, prova a riprodurre il problema di Bridge.Riproducendo il problema, i nuovi file di log possono acquisire dettagli specifici sul problema.Questi dettagli sono essenziali per permettere a Tableau di isolare, diagnosticare e risolvere il problema.

### Inviare file di log

1. Dopo che il problema è stato riprodotto, fai clic con il pulsante destro del mouse sull’icona di Bridge nella barra delle applicazioni di Windows e seleziona Esci per arrestare Bridge.Questo passaggio garantisce che tutti gli errori vengono registrati nel file di log.
2. Utilizzando Esplora file di Windows, apri la cartella **Repository personale di Tableau Bridge**.
3. Fai clic con il pulsante destro del mouse sulla cartella **Logs** e seleziona **Invia a** > **Cartella compressa (zip)**.
4. Contatta l’[Assistenza tecnica Tableau](https://www.tableau.com/it-it/support/case) nel sito Web di Tableau.
    
    **Nota:** se il file con estensione zip creato al passaggio 2 ha una dimensione superiore a 5 MB, consulta [Invio di file di grandi dimensioni](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=it-it) nella Knowledge Base.
5. Individua e avvia Bridge.Se il client in precedenza era in esecuzione in modalità Servizio, verifica che l’opzione Servizio sia selezionata nel client.

## Risolvere i problemi di svuotamento

### Lo svuotamento non viene eseguito

- **Controlla la configurazione**: verifica che `enableDraining` sia attivo nel file di configurazione utilizzato dal processo in esecuzione.
- **Verifica il metodo di arresto**: assicurati che il contenitore sia stato arrestato in modo normale (`docker stop`, `podman stop` ed eliminazione del pod) anziché forzatamente (`docker kill`, `kill -9` o periodo di tolleranza pari a zero).
- **Controlla il periodo di tolleranza**: verifica che il periodo di tolleranza dell’orchestratore sia lungo abbastanza da consentire l’avvio dello svuotamento.

### Durante l’arresto del contenitore gli aggiornamenti hanno esito negativo

- **Estendi il timeout dell’orchestratore**: assicurati che il periodo di tolleranza del runtime del contenitore (`--time` o `terminationGracePeriodSeconds`) sia impostato su un valore superiore a `drainingTimeOutInSeconds`.
- **Esamina i log per individuare eventuali limiti di timeout**: esamina i log per verificare che la durata effettiva del timeout corrisponda al valore configurato.
- **Esamina gli errori specifici dei processi**: controlla i log di esecuzione dei processi su Tableau Cloud per determinare se l’errore è stato causato da un comando `SIGKILL` prematuro o da un errore di aggiornamento esterno.