---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f4bdd9d370f568c803a105587e256d73a47388dbdb6428bfe7143e574609b32
title: Monitorare l’integrità e le prestazioni del flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/prep_conductor_monitor_flow.md
canonical_url: https://help.tableau.com/current/online/it-it/prep_conductor_monitor_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a80dfe8fa46bb5c83bc468d0681d081176f9e24d36e725d1488df98fba56bd4d
description: Monitor flow health and performance and resolve errors after publishing.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Monitorare l’integrità e le prestazioni del flusso

Dopo aver pubblicato i flussi di Tableau Prep e averli pianificati in modo che vengano eseguiti periodicamente, desideri che siano in esecuzione come previsto e risolvere eventuali problemi. Desideri inoltre monitorare, risolvere i problemi e comprendere le prestazioni dei flussi.

Hai bisogno di aiuto con la risoluzione dei problemi relativi al flusso? Consulta [Risoluzione dei problemi di Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_troubleshoot.htm).

In questo argomento vengono descritti i vari metodi forniti da Tableau Cloud per aiutarti a monitorare e risolvere i problemi relativi ai flussi di Tableau Prep.

## Rileva i problemi quando si verificano e li risolve

In Tableau Cloud vengono inviate automaticamente notifiche tramite e-mail in caso di errori dei flussi. Puoi anche individuare e controllare gli errori sul server utilizzando il menu Avvisi o esaminando le pagine del flusso per i flussi a cui sei interessato. Questo tipo di monitoraggio consente di rilevare i problemi mentre si verificano.

### Ricevere notifiche quando si verifica un errore nel flusso:

Per impostazione predefinita, le notifiche e-mail sono attivate per Tableau Cloud. Per verificare, vai alla pagina **Impostazioni** > pagina **Generali**.

### Visualizzare e risolvere gli errori

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi direttamente in Tableau Server e Tableau Cloud. Il contenuto di questa sezione si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico. Per maggiori informazioni sulla creazione di flussi sul Web, consulta [Tableau Prep sul Web](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Quando si esegue un flusso, possono verificarsi i seguenti errori:

- **Errori di connessione:** in genere gli errori di connessione si verificano quando Tableau Cloud non è in grado di connettersi a uno o più input dati o di stabilire una connessione in una o più fasi di output.
    
    - Per gli errori di connessione di input, utilizza l’opzione Modifica connessioni nella scheda Connessioni per apportare modifiche ai dettagli di connessione e quindi eseguire di nuovo il flusso.
    - Per errori di connessione di output, controlla il percorso di output per le fasi di output del flusso. Se l’output del flusso prevede una condivisione di rete, verifica che i passaggi di output stiano puntando verso una posizione elencata sicura. Dopo aver apportato le modifiche, ripubblica il flusso e riprova a eseguirlo.
        
        **Nota:** per correggere gli errori di connessione di output per i flussi che inviano l’output in un file o in una condivisione di rete, scarica il flusso in Tableau Prep Builder, quindi ripubblica il flusso sul server. I flussi che inviano l’output a un database o un’origine dati pubblicata possono essere modificati direttamente sul Web.
- **Errori nel flusso:** se in una o più fasi del flusso sono presenti errori, verrà visualizzato un messaggio di errore. Puoi modificare il flusso direttamente sul Web e ripubblicarlo. Puoi anche scaricare il flusso in Tableau Prep Builder, risolvere gli errori, ripubblicare il flusso sul server, quindi eseguirlo di nuovo.
- **Attività di flusso sospese:** quando un’attività di flusso pianificata non riesce ad essere eseguita dopo un numero configurato di tentativi, viene sospesa. Per impostazione predefinita, un’attività di flusso è sospesa dopo 5 errori consecutivi.
    
    Un flusso può avere più attività pianificate assegnate, ma solo le attività non riuscite vengono sospese. Tutte le altre attività di flusso continueranno a essere eseguite, a meno che non siano presenti errori. Per risolvere un’attività sospesa, esamina e risolvi gli errori, esegui il flusso su richiesta o lascia che venga eseguito automaticamente in base alla pianificazione assegnata.

Puoi visualizzare gli errori nelle pagine seguenti:

#### Pagina Panoramica del flusso

In questa pagina puoi vedere lo stato dell’esecuzione dell’attività più recente ed eventuali errori. Posizionare il puntatore del mouse sul testo dell’errore per esaminare i dettagli dell’errore. Se un’attività pianificata viene sospesa, accanto alla pianificazione viene visualizzata un’icona di avviso. Posiziona il puntatore del mouse sull’icona per visualizzare lo stato.

Dopo aver risolto l’errore causa dell’esito negativo del flusso o della sospensione dell’attività, puoi eseguire manualmente il flusso oppure lasciare che venga eseguito in base alla pianificazione assegnata. Per le attività di flusso sospese, fai clic sul collegamento Vai a attività pianificate nella descrizione comando per l’attività sospesa per passare alla pagina Attività pianificate e fai clic sul pulsante Riprendi attività pianificate per riprendere le attività sospese,

![Un flusso di processo per un insieme di dati denominato “Strumento di gestione di Tableau Prep” visualizza un messaggio di errore: “Aggiornamento incrementale nel passaggio ‘Output’ non riuscito”.](/tableau/current/it-it/online/it-it/Img/prep_server_overview_error.png)

#### Pagina Connessioni

Nella pagina **Connessioni** vengono visualizzati lo stato più recente e gli eventuali errori di connettività correlati. Per correggere gli errori di input, fai clic sul menu Altre azioni![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/online/it-it/Img/prep_server_rmoremenu.png) di una connessione di input per modificare la connessione, nonché il nome, la porta, il nome utente e la password del server.

Per correggere errori di connessione di output, modifica direttamente il flusso o scarica il flusso in Tableau Prep Builder, correggi il percorso del file, quindi ripubblica il flusso per continuare a eseguirlo.

![Dettagli di connessione con un messaggio di errore che indica “Nome utente o password non validi”.](/tableau/current/it-it/online/it-it/Img/prep_server_connections_error.png)

#### Pagina Attività pianificate

**Nota**: è necessario Data Management per visualizzare questa scheda.

Visualizza le attività pianificate assegnate a un flusso. Se un’attività pianificata è sospesa, puoi visualizzare qui lo stato di tali attività e riprendere manualmente le attività di flusso da questa pagina. Prima di riprendere un’attività sospesa, risolvi gli eventuali errori nel flusso.

I dettagli degli errori non vengono visualizzati in questa pagina, ma puoi esaminarli nelle pagine Panoramica o Cronologia esecuzioni. Puoi anche fare clic sui collegamenti nella colonna Tipo di pianificazione per visualizzare i dettagli della pianificazione e modificare le attività.

Un’attività pianificata riprenderà automaticamente quando il flusso viene ripubblicato, se modifichi una connessione per il flusso o esegui manualmente le attività di flusso. Per riprendere manualmente le attività sospese, nella pagina Attività pianificate fai clic su Riprendi attività pianificate. In questo modo vengono recuperate tutte le attività sospese per il flusso.

Per riprendere le singole attività, fai clic sul menu Altre azioni![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/online/it-it/Img/prep_server_rmoremenu.png) per un’attività pianificata e seleziona Riprendi. Puoi inoltre fare clic su Esegui ora per eseguire immediatamente tutte le attività del flusso.

![Elenco di attività pianificate per un flusso di dati con il relativo stato.](/tableau/current/it-it/online/it-it/Img/prep_linked_tasks_schedule_error.png)

#### Pagina Esegui cronologia

**Nota**: è necessario Data Management per visualizzare questa scheda.

La pagina Esegui cronologia mostra i dettagli di tutte le esecuzioni di flussi completate o in corso per ogni output. Visualizza i dettagli degli errori posizionando il puntatore del mouse sugli errori nella colonna **Errori**. La colonna Durata mostra il tempo di esecuzione del flusso.

**Nota**: a partire dalla versione 2020.2.1, il campo Tipo di esecuzione mostra il tipo di aggiornamento per l’output. Nelle versioni precedenti questo campo indicava se l’output veniva eseguito in base a una pianificazione o su richiesta. Per maggiori informazioni sull’impostazione dei tipi di aggiornamento dell’output, consulta [Aggiornare i dati del flusso tramite l’aggiornamento incrementale](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm).

![Cronologia delle esecuzioni di Tableau Prep.](/tableau/current/it-it/online/it-it/Img/prep_server_runhistory.png)

#### Avvisi

Quando un flusso non riesce, il menu degli avvisi viene popolato con i dettagli dell’errore. Puoi quindi eseguire nuovamente il flusso o di scaricare il flusso per la risoluzione dei problemi.

**Nota**: i proprietari del flusso e gli amministratori del sito possono visualizzare questo menu.

![Finestra di dialogo Avvisi con i dettagli dell’errore e le opzioni del menu Avvisi per rieseguire il flusso o scaricarlo per risolvere i problemi.](/tableau/current/it-it/online/it-it/Img/prep_conductor_server_alerts.png)

### Chi può farlo

- **Amministratori sito Tableau**:
    - Impostazione delle notifiche e-mail a livello di sito
    - Visualizzazione di errori
    - Ripresa delle attività sospese
    - Visualizzazione di avvisi
- **Proprietari di flussi, responsabili di progetto e utenti autorizzati a visualizzare il flusso**:
    - Visualizzazione di errori
    - Ripresa delle attività sospese
    - Visualizzazione degli avvisi (proprietari dei flussi)

## Altri articoli in questa sezione