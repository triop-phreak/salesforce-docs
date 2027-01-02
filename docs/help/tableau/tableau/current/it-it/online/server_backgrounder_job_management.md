---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e127661c907ca8bcef13b77e569aff7051309fce26085f1305869f2abe9e9390
title: Gestire i processi in background in Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/server_backgrounder_job_management.md
canonical_url: https://help.tableau.com/current/online/it-it/server_backgrounder_job_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17c9447b9d902d1249db7ed83afe39f0c5a232fe60f6f0d5f2dd71a04cb56c25
description: Manage background jobs, tasks, and statuses in Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Gestire i processi in background in Tableau Cloud

In Tableau Cloud gli utenti possono pianificare l’esecuzione periodica di aggiornamenti delle estrazioni, sottoscrizioni o flussi.Queste operazioni pianificate sono denominate **Attività**.Il processo di selezione background avvia istanze univoche di queste attività per eseguirle all’orario pianificato.Le istanze univoche delle attività che vengono avviate come risultato sono denominate **Processi**.I processi vengono creati anche per le esecuzioni avviate manualmente, selezionando **Esegui ora** nell’interfaccia Web, a livello di programmazione tramite l’API REST o con i comandi tabcmd.

Ad esempio, viene creata un’attività di aggiornamento dell’estrazione da eseguire ogni giorno alle 9 del mattino.Si tratta di un’attività di aggiornamento dell’estrazione: ogni giorno alle 9 del mattino verrà creato un processo che la selezione background eseguirà.

L’esecuzione di tutti questi processi comporta l’utilizzo di molte risorse in diversi momenti della giornata da parte della selezione background.Utilizzando la funzionalità Gestione processi, gli amministratori del e del sito possono ottenere ulteriori dettagli sui processi che avvengono nel loro sito e intraprendere azioni per gestire in modo migliore l’utilizzo delle risorse del .

Le impostazioni di **Esegui ora** nella pagina delle impostazioni **Generale** permettono inoltre di gestire le risorse consentendo o impedendo agli utenti di eseguire i processi manualmente.Per impostazione predefinita, questa opzione è selezionata per consentire agli utenti di eseguire i processi manualmente.Deseleziona la casella di controllo per impedire agli utenti di eseguire i processi manualmente.

È possibile accedere alla pagina Processi, contenente le relative informazioni, dal menu **Attività esistenti** del menu di navigazione a sinistra.

**Nota:** le informazioni sui processi possono essere visualizzate solo dagli amministratori del del sito.

## Panoramica

In questa sezione viene descritto come visualizzare e comprendere le informazioni presenti nella pagina Processi.

Il tuo sito Tableau Cloud include la capacità necessaria per supportare tutte le esigenze di analisi degli utenti.La capacità di un sito include la capacità per l’archiviazione e le attività che devono essere eseguite nel sito per estrazioni, metriche, sottoscrizioni e flussi.(La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).) La pagina Processi ti consente di monitorare le attività per il tuo sito Tableau Cloud.Per maggiori informazioni sulla capacità del sito, consulta [Capacità di Tableau Cloud](https://help.tableau.com/current/online/it-it/to_site_capacity.htm).

Nella parte superiore della pagina sono presenti statistiche generali per il numero di processi **non riusciti**, **completati** e **annullati** nelle ultime 24 ore.L’applicazione dei filtri non modifica i valori.

![Tabella della pagina Processi che mostra ID, stati, tipi di attività e tempi di esecuzione dei processi.](/tableau/current/it-it/online/it-it/Img/jobs_page.png)

Per ogni processo generato sono indicati ID, stato, priorità, tipo di attività da cui il processo è stato generato, contenuto associato al processo, tempo di esecuzione corrente (se il processo è in corso), tempo di coda corrente (se il processo è in coda), oltre a tempo medio di esecuzione e tempo medio di coda.

Seleziona un nome nella colonna **Contenuti** per passare alla pagina di contenuti corrispondente.Se i contenuti sono stati eliminati, nella colonna **Contenuti** non è indicato alcun nome o collegamento.

**Nota:** la priorità delle attività e delle pianificazioni non può essere modificata in Tableau Cloud.

Per calcolare i tempi medi di esecuzione e i tempi medi di coda, Tableau registra lo storico dei tempi di esecuzione e di coda.Sia i tempi di esecuzione medi sia i tempi di coda medi vengono calcolati come medie ponderate utilizzando la seguente formula: ((tempo di esecuzione corrente o tempo di coda medio x 4) + tempo di esecuzione o tempo di coda più recente) / 5.

Per maggiori informazioni su un processo e sulla relativa attività, seleziona l’ID processo per aprire la pagina Dettagli attività.Puoi anche utilizzare l’ID processo per trovare il processo nelle viste amministrative.

### Dettagli attività

A partire da ottobre 2026, la pagina **Dettagli attività** mostra informazioni sull’attività e sulla cronologia di esecuzione di un processo degli ultimi 30 giorni.Utilizzala per verificare che un’attività venga eseguita come previsto.In caso di errore, puoi scoprire perché un processo non è stato completato e chi è il proprietario dei contenuti oppure individuare schemi come errori ripetuti o tempi di coda più lunghi.

Puoi aprire la pagina **Dettagli attività** dalla pagina Processi nei due modi seguenti:

- Seleziona un ID processo.
- Seleziona i puntini di sospensione accanto all’ID processo, quindi seleziona **Visualizza dettagli**.

**Nota:** se i contenuti associati a un processo sono stati eliminati, selezionando l’ID processo viene aperta una finestra di dialogo anziché la pagina Dettagli attività.

![Pagina Dettagli attività che mostra le impostazioni dell’attività e una tabella della cronologia di esecuzione processi.](/tableau/current/it-it/online/it-it/Img/task_details.png)

Nella parte superiore della pagina, puoi visualizzare le informazioni sull’attività:

- **Contenuti**: contenuti associati all’attività.Seleziona il nome per passare alla pagina dei contenuti.
- **Proprietario del contenuto**: utente proprietario dei contenuti.
- **Progetto**: progetto che include i contenuti.
- **Sito**: sito che include i contenuti.
- **Ultima esecuzione completata**: data e ora dell’ultima esecuzione completata dell’attività.
- **Data e ora dell’esecuzione successiva**: data e ora in cui è pianificata la prossima esecuzione dell’attività.
- **Tempo medio di esecuzione**: tempo medio impiegato per l’esecuzione dei processi dell’attività, calcolato come media ponderata dei processi recenti dell’attività.
- **Tempo medio di coda**: tempo medio di attesa dei processi dell’attività in coda prima di iniziare, calcolato in modo analogo al tempo di esecuzione medio.
- **Tipo attività**: tipo di attività, ad esempio un aggiornamento dell’estrazione, una sottoscrizione o un flusso.
- **Pianificazione**: frequenza di esecuzione dell’attività, inclusi l’ora e il fuso orario.
- **Priorità**: priorità dell’attività.Valori più bassi indicano una priorità più elevata.
- **Creator attività**: utente che ha creato l’attività.

La sezione **Cronologia di esecuzione processi** elenca ogni processo generato dall’attività negli ultimi 30 giorni, a partire da quello più recente.Scorri verso il basso per caricare i processi meno recenti.Per ogni processo, puoi visualizzare:

- **ID processo**: numero ID del processo.Utilizzalo per trovare il processo nelle viste amministratore.
- **LUID processo**: identificatore univoco del processo.Utilizzalo per fare riferimento al processo nell’API REST.
- **Stato**: stato del processo, ad esempio Completato, Non riuscito o Annullato.
- **Dettagli**: messaggi relativi al processo.Ad esempio, un processo di sottoscrizione mostra quante viste sono state inviate correttamente.Altri messaggi includono il motivo di un errore, un messaggio di ritardo o il motivo per cui il processo è stato annullato.
- **Bridge**: per i processi di aggiornamento di Bridge, il pool Bridge e il client su cui è stato eseguito il processo.
- **Pianificato alle**: data e ora in cui era pianificata l’esecuzione del processo.
- **Iniziato alle**: data e ora di avvio dell’esecuzione del processo.
- **Completato alle**: data e ora di completamento del processo.
- **Tempo di coda**: tempo di attesa del processo nella coda prima dell’avvio.
- **Tempo di esecuzione**: tempo impiegato per l’esecuzione del processo.

### Tipi di attività

Esistono diversi tipi di attività:

- Estrazioni: include la creazione delle estrazioni, gli aggiornamenti delle estrazioni incrementali e quelli completi.Le estrazioni possono essere eseguite in base a una pianificazione o manualmente con **Esegui ora**.
    
    - Aggiornamento di Bridge: include gli aggiornamenti delle estrazioni completi e incrementali che utilizzano le pianificazioni Cloud.Per maggiori informazioni, consulta [Informazioni sui processi di aggiornamento di Bridge](#bridge).
- Sottoscrizioni: include le sottoscrizioni per cartelle di lavoro e viste.Le sottoscrizioni possono essere eseguite in base a una pianificazione o durante l’aggiornamento dei dati.Per maggiori informazioni, consulta [Creare una sottoscrizione a una vista o cartella di lavoro](https://help.tableau.com/current/online/it-it/subscribe_user.htm).
- Flusso: include flussi pianificati ed esecuzioni manuali dei flussi.Consulta [Capacità di runtime dei processi](https://help.tableau.com/current/online/it-it/to_site_capacity.htm) per informazioni sul tempo di esecuzione massimo per i flussi e [Capacità dei processi simultanei](https://help.tableau.com/current/online/it-it/to_site_capacity.htm) per i limiti di capacità durante l’esecuzione di processi di flusso simultanei.La pianificazione di più flussi rispetto al numero di blocchi di risorse di cui disponi può causare un errore.Per maggiori informazioni, consulta l’articolo della Knowledge Base sul [processo di flusso in sospeso](https://kb.tableau.com/articles/Issue/flow-job-pending-with-cannot-run-because-your-site-has-reached-its-concurrency-limit-for-extract-refreshes?lang=it-it).
- Crittografia: include quanto segue:
    
    - Crittografia e decrittografia dell’estrazione
    - Crittografia e decrittografia del flusso
    - Assegnazione di una nuova chiave a flussi ed estrazioni

### Filtri

Puoi applicare filtri per visualizzare solo determinati processi.I filtri disponibili sono Stato processo, Tipo attività e Intervallo di tempo.Per il filtro Intervallo di tempo puoi scegliere da una a 24 ore dopo, con incrementi di quattro ore.

## Annullamento dei processi

Processi di aggiornamento delle estrazioni, sottoscrizioni ed esecuzione dei flussi possono essere annullati.È possibile annullare un solo processo alla volta. La selezione di più processi alla volta per l’annullamento non è supportata.

Quando annulli un processo, ai destinatari selezionati nella finestra di dialogo **Annulla processo** viene inviata una e-mail contenente l’orario di annullamento del processo, i contenuti coinvolti e l’orario in cui il processo era in esecuzione prima di essere annullato.Puoi aggiungere anche delle note personalizzate da includere nell’e-mail.

Se non selezioni alcun destinatario, il processo verrà annullato senza invio di messaggi e-mail.

Per annullare un processo, seleziona i punti di sospensione accanto all’ID processo e utilizza la finestra di dialogo per procedere all’annullamento:

![Pulsante Annulla.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_cancel.png)

## Stato

Esistono sette tipi di stato in cui possono trovarsi i processi. Passando con il puntatore del mouse su ogni stato verranno visualizzate informazioni più pertinenti.

- **Completato:** questo processo viene visualizzato come **Completato correttamente** ed è possibile visualizzare l’orario di completamento delle informazioni mostrate al passaggio del puntatore del mouse sullo stato.
    
    ![Accanto alla parola “Completato” appare un segno di spunta verde.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_completed.png)
    
    ![Un messaggio indica che un processo è stato completato correttamente il 13 giugno 2019 alle 10:23.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_completed_tootip.png)
- **In corso:** questo processo viene visualizzato come **In corso**.Puoi ottenere informazioni sulla durata corrente di esecuzione del processo delle informazioni, visualizzata al passaggio del puntatore del mouse sullo stato.
    
    ![Icona In corso.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_inprogress.png)
    
    ![Informazioni che mostrano il tempo di esecuzione del processo in corso.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_inprogress_tooltip.png)
- **In corso:** questo processo è **in corso**, ma è **in ritardo**.Tableau tiene traccia dei tempi medi di esecuzione per lo stesso processo: se il tempo di esecuzione corrente è più lungo del tempo di esecuzione medio, il processo viene considerato in ritardo.La quantità di ritardo rispetto al tempo medio di esecuzione del processo e il dato medio sul tempo vengono visualizzati nelle informazioni, visualizzate al passaggio del puntatore del mouse sullo stato.
    
    ![Icona In corso che indica un tempo di esecuzione del processo più lungo rispetto alle esecuzioni precedenti.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_late.png)
    
    ![Informazioni che mostrano il tempo di esecuzione del processo in corso che supera i tempi di esecuzione precedenti.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_late_tooltip.png)
- **In sospeso:** questo processo è attualmente **in sospeso**, ossia in attesa di essere eseguito non appena sarà disponibile una capacità sufficiente per la selezione background.È possibile visualizzare da quanto tempo il processo è in coda nelle informazioni, visualizzate al passaggio del puntatore del mouse sullo stato.
    
    ![Icona Processo in coda.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_queued.png)
    
    ![Informazioni che mostrano il tempo di coda in corso.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_queued_tooltip.png)
- **In sospeso:** non è possibile eseguire il flusso perché il numero di blocchi di risorse è inferiore al numero di flussi pianificati e il sito ha raggiunto il limite di concorrenza.
    
    ![Icona Processo in coda.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_queued.png)
    
    ![Notifica che indica che non è possibile eseguire un processo in coda perché il sito ha raggiunto il limite di concorrenza per gli aggiornamenti delle estrazioni.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_pending_flow.png)
- **In sospeso**: questo processo è attualmente **in sospeso**, ma è **in ritardo**.Tableau tiene traccia dei tempi medi di coda per lo stesso processo: se il tempo di coda corrente è più lungo del tempo di coda medio, il processo viene considerato in ritardo.La quantità di ritardo rispetto al tempo medio di coda del processo viene visualizzata nelle informazioni, mostrate al passaggio del puntatore del mouse sullo stato.
    
    ![Icona Processo in coda che indica un tempo di coda più lungo rispetto alle esecuzioni precedenti.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_queued_late.png)
    
    ![Informazioni che mostrano il tempo di coda in corso che supera i tempi di attesa precedenti.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_queued_late_toolip.png)
- **Annullato:** questo processo è stato **annullato** da un amministratore del del sito.L’orario di annullamento del processo e la quantità di tempo in cui è stato in esecuzione prima di essere annullato viene visualizzato nella descrizione comandi, mostrata al passaggio del puntatore del mouse sullo stato.
    
    ![Un punto esclamativo giallo e la parola “Annullato”.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_canceled.png)
    
    ![Un messaggio indica che un processo è stato annullato l'11 giugno 2019 alle 21:55 dopo essere stato eseguito per 29,5 minuti.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_canceled_tooltip.png)
- **Non riuscito:** questo processo viene visualizzato come **Non riuscito**.L’orario in cui il processo non è riuscito, la quantità di tempo in cui è stato in esecuzione prima di non riuscire e la causa del mancato completamento vengono indicate nelle informazioni, visualizzate al passaggio del puntatore del mouse sullo stato.
    
    ![Un punto esclamativo rosso accanto alla parola “Non riuscito”.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_failed.png)
    
    ![Il messaggio indica che un processo non è riuscito l'11 giugno 2019 alle 4:23 dopo essere stato eseguito per 51,6 minuti a causa di credenziali non valide.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_failed_tooltip.png)
- **Sospeso:** questo processo viene visualizzato come **Non riuscito** con un’icona di pausa.Se il processo ha esito negativo per 5 volte consecutive, il processo viene sospeso.Le attività sospese sono ancora disponibili, ma il processo di selezione background non creerà processi per tali attività finché non vengono riprese dall’utente.
    
    ![Icona Processo sospeso.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_suspended.png)
    
    ![Informazioni che spiegano che i processi non possono essere eseguiti per le attività sospese.](/tableau/current/it-it/online/it-it/Img/backgrounder_job_suspended_details.png)

### Informazioni sui processi di aggiornamento di Bridge

Sebbene possano generare gli stessi stati di altri tipi di processo, i processi di aggiornamento di Bridge presentano le seguenti differenze:

- **Annullamento dei processi:** i processi di aggiornamento di Bridge non possono essere annullati dalla pagina Processi.Assicurati invece che i client Bridge siano configurati con il limite di timeout appropriato per evitare qualsiasi uso improprio degli aggiornamenti.Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#timeout).
- **Stato del processo "Inviato a Bridge"**: il processo di aggiornamento è stato inviato correttamente a un client Bridge nel pool.
- **Stato del processo "Completato"**: l'aggiornamento è stato completato con successo.
- **Stato del processo "Non riuscito"**: se per qualsiasi motivo un aggiornamento non riesce, lo stato cambia in "Non riuscito". Il Publisher (proprietario dell’origine dati) riceve una notifica tramite un avviso nell’account e un avviso e-mail di errore.Questi avvisi forniscono al Publisher la procedura per la risoluzione del problema.
- **Processi di sottoscrizione e processi di aggiornamento di Bridge**:°i processi di sottoscrizione non possono essere avviati da processi di aggiornamento di Bridge completati.Questo perché un processo di aggiornamento di Bridge completato indica solo se il processo di aggiornamento è stato inviato correttamente a un client Bridge nel pool e non se il processo di aggiornamento è stato completato correttamente.

**Note:**

- I processi di aggiornamento originati dalle pianificazioni Bridge (legacy) non vengono acquisiti nella pagina Processi.Per monitorare i processi di aggiornamento per le pianificazioni Bridge (legacy), puoi fare riferimento alla vista amministratore Estrazioni Bridge.Per maggiori informazioni, consulta [Estrazioni Bridge](https://help.tableau.com/current/online/it-it/adminview_bridge_extract.htm).
- Per la risoluzione degli errori di Bridge visualizzati nella pagina Processi, consulta [Risolvere i problemi relativi al pooling](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#errors).

### Soluzioni di monitoraggio per Data Connect e Tableau Bridge

In Tableau Cloud sono disponibili diverse soluzioni di monitoraggio per aiutarti a gestire diversi scenari per Data Connect e Tableau Bridge.Tutte queste soluzioni sono disponibili per impostazione predefinita agli amministratori.Se lo desiderano, gli Admin Insights possono essere resi disponibili anche ad altri individui.

- Pagina Processi: monitora lo stato dei processi di estrazione in tempo reale per i processi eseguiti nelle ultime 24 ore, come descritto in precedenza in questo argomento.
- Viste amministrative: monitora lo stato e le prestazioni dei processi di estrazione in tempo reale.Include la cronologia dei processi recenti per un’analisi a lungo termine.Consulta [Cerca viste amministratore](https://help.tableau.com/current/online/it-it/adminview.htm).
- Admin Insights: monitora lo stato e le prestazioni dei processi utilizzando le origini dati di Tableau Cloud pubblicate nel tuo ambiente.Questi dati vengono aggiornati quotidianamente e mostrano dati storici per analisi a lungo termine.Se lo si desidera, è possibile condividerli con utenti non amministratori.Consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

Per ulteriori informazioni su come utilizzare questi strumenti e altre best practice per l'implementazione di Data Connect e Bridge, scarica il whitepaper, [Accesso ai dati della tua rete privata con Tableau Cloud - Best practice per Data Connect e Tableau Bridge](https://www.tableau.com/it-it/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide).