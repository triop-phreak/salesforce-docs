---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 052450fa464263fe8fdbba072776656c5e6be5913d02954648b35a988c062963
title: Informazioni sull’area di lavoro del flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41896f593b5da4593a80395018ecbd9d9e29831947d2de25c5dfd90354fc90c2
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Informazioni sull’area di lavoro del flusso

Dopo aver pubblicato il flusso, puoi pianificare attività o attività collegate (versione 2021.3 e successive) in Tableau Server per eseguire automaticamente i flussi su base regolare per mantenere aggiornati i dati di output. Puoi anche eseguire i tuoi flussi manualmente in qualsiasi momento (Data Management non è necessario).

Tableau Prep Conductor sfrutta le stesse funzionalità per la gestione dei flussi che potrebbero essere visualizzate durante la gestione delle cartelle di lavoro o delle origini dati da Tableau Desktop su Tableau Server. Ad esempio, proprio come gli aggiornamenti di estrazione, le attività di flusso pianificate e le esecuzioni del flusso su richiesta vengono accodate come attività in background. Tuttavia, quando si lavora con i flussi, esistono alcune differenze.

## Pagina Panoramica del flusso

La pagina Panoramica del flusso è la pagina di destinazione principale in cui è possibile visualizzare i dati relativi al flusso e alla pianificazione, nonché monitorare ed eseguire la manutenzione del flusso. Se non disponi di Data Management, avrai diverse opzioni.

Apri la pagina Panoramica del flusso facendo clic su un flusso nell’elenco. Puoi accedervi da Contenuto > Esplora > Tutti i flussi oppure aprendo il progetto che contiene i flussi.

![Pagina Panoramica del flusso di Tableau Prep.](/tableau/current/it-it/server-linux/it-it/Img/prep_parameters_flow_overview.png)

1. L’intestazione elenca il nome del flusso, il proprietario del flusso e la data dell’ultima modifica del flusso. A partire dalla versione 2020.4, fai clic su Modifica per modificare i flussi esistenti.
    
    Aggiungi un flusso ai preferiti oppure dal menu Altre azioni ![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_rmoremenu.png) puoi modificare, eseguire e scaricare il flusso, impostare le autorizzazioni, modificare il proprietario del flusso, ripristinare le versioni precedenti del flusso e altro ancora.
2. Visualizza e modifica la descrizione del flusso e imposta i tag per consentire ad altri utenti di trovare i flussi cercati.
3. Visualizza le fasi di output per un flusso insieme a eventuali parametri applicati al flusso (versione 2021.4 e successive), lo stato dell’ultimo aggiornamento, qualsiasi pianificazione alla quale è assegnato l’output e qualsiasi errore dall’ultima esecuzione del flusso. Inoltre, puoi fare clic sul pulsante Esegui ![Il pulsante Esegui flusso è rappresentato da una freccia rivolta verso destra inserita in un cerchio.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_run_button.png) per eseguire tutte le fasi di output o singole fasi di output su richiesta.
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Parametri</span></td><td><p>Se il flusso include parametri, viene mostrata l’ultima esecuzione del valore del parametro e puoi visualizzare tutti gli output generati nella colonna <span class="uicontrol">Output</span>. Quando il flusso viene eseguito, ti verrà richiesto di immettere i valori dei parametri.</p><p>I parametri di sistema (versione 2023.2 e successive) vengono generati automaticamente al momento dell’esecuzione del flusso e il tipo di parametro di sistema viene visualizzato nella colonna <span class="uicontrol">Parametri</span>. Per visualizzare l’ultimo valore del parametro di sistema applicato al flusso, modifica il flusso.</p><p>Per maggiori informazioni sull’utilizzo dei parametri nei flussi, consulta <a href="https://help.tableau.com/current/prep/it-it/prep_parameters.htm" target="_blank">Creare e utilizzare parametri nei flussi</a> nella Guida di Tableau Prep.</p></td></tr><tr><td><span class="uicontrol">Stato</span></td><td>Dopo l’esecuzione di un flusso, gli output che sono origini di dati diventano collegamenti sui quali è possibile fare clic per aprire la pagina <span class="uicontrol">Origine di dati</span> per visualizzare ulteriori informazioni sull’origine di dati o modificare la connessione di input del flusso.</td></tr><tr><td><span class="uicontrol">Pianificazione</span></td><td><p>Nel campo <span class="uicontrol">Pianificazione</span>, visualizzare le attività pianificate a cui è assegnato il passaggio di output. Un output di flusso può essere assegnato a una o più attività.</p><p>Se non hai ancora assegnato alcuna pianificazione, fai clic su <span class="uicontrol">Crea nuova attività</span> per aggiungere il passaggio di output a una pianificazione. Per eseguire immediatamente il flusso per aggiornare una specifica fase di output, fai clic sul pulsante <span class="uicontrol">Esegui</span> <img src="https://help.tableau.com/current/server-linux/it-it/Img/prep_server_run_button.png" alt="Il pulsante Esegui flusso è rappresentato da una freccia rivolta verso destra inserita in un cerchio."> sul lato sinistro della riga.</p></td></tr><tr><td><span class="uicontrol">Errori</span></td><td><p>Se il flusso presenta errori, l’esecuzione del flusso avrà esito negativo. Gli errori di connettività possono essere risolti direttamente passando alla scheda <span class="uicontrol">Connessioni</span> per il flusso e modificando le connessioni di input.</p><p>Per risolvere altri errori del flusso, modifica il flusso, quindi pubblicalo nuovamente e prova a eseguirlo di nuovo. Se stai utilizzando una versione precedente di Tableau Prep Builder, dal menu <span class="uicontrol">Altre azioni</span> <img src="https://help.tableau.com/current/server-linux/it-it/Img/prep_server_rmoremenu.png" alt="Opzione di menu Altre opzioni, rappresentata da tre punti."> puoi anche scaricare e aprire il flusso in Tableau Prep Builder, quindi ripubblicarlo e provare a eseguirlo di nuovo.</p></td></tr></tbody></table>
4. Visualizza un’immagine del flusso.

### Pagina Panoramica del flusso senza Data Management

Se non hai installato Data Management sul tuo server, puoi comunque pubblicare flussi su Tableau Server, ma visualizzerai meno opzioni per gestire il flusso.

![Connessioni di Tableau Prep.](/tableau/current/it-it/server-linux/it-it/Img/prep_webauth_no_dm_addon.png)

## Pagina delle connessioni del flusso

Visualizza le posizioni di input e output per un flusso, i tipi di connessione, le impostazioni di autenticazione, i passaggi di input e output ed eventuali errori di connettività. Puoi configurare le impostazioni di autenticazione durante la pubblicazione di un flusso. Per maggiori informazioni, consulta [Pubblicare un flusso](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm).

Per i tipi di input del database, fai clic sul menu Altre azioni ![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_rmoremenu.png) per una connessione di input per modificare la connessione, il nome, la porta, il nome utente e la password del server.

![Tabella dei tipi di connessione e delle relative origini in Tableau Prep.](/tableau/current/it-it/server-linux/it-it/Img/prep_serverconnections.png)

## Pagina delle attività pianificate del flusso (Data Management richiesto)

Visualizza tutte le pianificazioni a cui è assegnato il flusso, gli output inclusi in tali pianificazioni ed eventuali parametri applicati al flusso (versione 2021.4 e successive). Come amministratore, puoi fare clic sul collegamento di pianificazione per aprire la pagina Pianificazioni e vedere un elenco di flussi assegnati a tale pianificazione. Per maggiori informazioni sull’assegnazione di flussi a una pianificazione, consulta Pianificare attività di flusso nella Guida di [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_conductor_online_schedule_flow_task.htm) o [Tableau Server](https://help.tableau.com/current/server/it-it/prep_conductor_schedule_flow_task.htm).

Per visualizzare gli output per una pianificazione o le attività assegnate a un’attività collegata (versione 2021.3 e successive), fai clic sui collegamenti nella colonna Tipo di pianificazione.

Inoltre, puoi aggiungere nuove attività o gestire quelle esistenti da questa pagina. Per intraprendere azioni su un’attività esistente, seleziona la casella di controllo relativa a una scheda delle attività, quindi fai clic sul menu a discesa Azioni per eseguire, modificare o eliminare l’attività.

Se il flusso non viene eseguito dopo un numero configurato di tentativi consecutivi, il flusso viene automaticamente sospeso.

Puoi vedere lo stato della scheda Panoramica e di questa scheda. Puoi riprendere le attività sospese da questo menu.

Per informazioni su come impostare la soglia per le attività di flusso sospese, vedi [Fase 5. Configurazioni facoltative del server](https://help.tableau.com/current/server/it-it/prep_conductor_config_server_optional.htm). Per ulteriori informazioni sulle attività di flusso sospese, vedi [Visualizzare e risolvere gli errori](https://help.tableau.com/current/server-linux/it-it/prep_conductor_monitor_flow.htm#View_Errors).

**Nota**: la pagina Attività pianificate per i flussi è stata riprogettata nella versione 2021.3. La pagina visualizzata potrebbe essere diversa a seconda della versione del server.

![La pagina Flusso con la scheda Attività pianificate selezionata](/tableau/current/it-it/server-linux/it-it/Img/prep_parameters_scheduled_tasks.png)

## Pagina delle pianificazioni

Nella pagina Pianificazioni è possibile visualizzare i flussi assegnati a una pianificazione e i dettagli sulle esecuzioni del flusso. Se la pianificazione include attività collegate (versione 2021.3 e successive), viene mostrato il numero di flussi inclusi nelle attività collegate.

Puoi eseguire su richiesta la pianificazione ed eseguire tutti i flussi ad essa assegnati. Inoltre, puoi selezionare uno o più flussi, quindi utilizzare il menu Esegui per modificare la pianificazione o la priorità del flusso, eliminare i flussi dalla pianificazione o ripristinare i flussi sospesi.

Per informazioni su come configurare una pianificazione, vedi [Fase 3. Creare pianificazioni per le attività di flusso](https://help.tableau.com/current/server/it-it/prep_conductor_create_schedule_definitions.htm).

![Una tabella che mostra i dettagli del flusso, tra cui priorità, stato, ultima esecuzione, prossima esecuzione programmata ed errori.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_schedules_page.png)

## Storico delle esecuzioni del flusso (Data Management richiesto)

Visualizza, cerca e ordina un elenco di esecuzioni storiche per un flusso. Questa pagina include anche dettagli sull’esecuzione del flusso come il tipo di esecuzione, valori dei parametri applicati ai flussi inclusi in ogni esecuzione del flusso (versione 2021.4 e successive), la durata e il numero di righe che sono state generate.

Se l’output del flusso presenta un errore, porta il cursore del mouse sull’errore per visualizzare i messaggi. Se applicabile, fai clic sul collegamento Vai a connessioni nel messaggio di errore per passare alla pagina Connessioni per risolvere gli errori di connettività. Puoi anche modificare direttamente il flusso per correggere eventuali errori o fare clic sul collegamento Scarica il flusso per scaricare il flusso e correggere gli errori in Tableau Prep Builder, quindi pubblicare nuovamente il flusso per continuare a gestirlo tramite Tableau Prep Conductor.

**Nota**: la cronologia di esecuzione per un flusso verrà mantenuta a meno che il flusso non venga eliminato.

![La scheda Cronologia esecuzioni è selezionata e nella colonna Errori viene visualizzato un messaggio relativo agli errori.](/tableau/current/it-it/server-linux/it-it/Img/prep_parameters_run_history.png)

## Storico delle revisioni del flusso

Se necessiti ripristinare un flusso alla versione precedente, dal menu del flusso Altre azioni![Opzione di menu Altre opzioni, rappresentata da tre punti.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_rmoremenu.png) seleziona Cronologia delle revisioni. Nella finestra di dialogo Cronologia delle revisioni, seleziona la versione del flusso dall’elenco desideri ripristinare.

![Tabella della cronologia delle revisioni con l'opzione per ripristinare una revisione.](/tableau/current/it-it/server-linux/it-it/Img/prep_server_revisionhistory.png)

## Chi può farlo

Gli amministratori del server possono attivare i codici di licenza di Data Management.

Gli amministratori del server possono abilitare Tableau Prep Conductor.

Gli utenti Creator possono creare, modificare ed eseguire i flussi manualmente. Se Data Management è installato, gli utenti Creator possono eseguire i flussi in base a una pianificazione.