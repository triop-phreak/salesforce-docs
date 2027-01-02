---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d8f50ddb0bca72332a8328d85a22f04cdfd7dc3edb34a01eef72620a36f9656
title: Risoluzione dei problemi dei processi del server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/service_status_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/it-it/service_status_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 265961be36b641d8da95604f594120a6e658ff32d08421df3ae1b6d2bcebb0a2
description: Troubleshoot Tableau Server process status issues.
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi dei processi del server

**Nota:** le informazioni contenute in questo articolo si riferiscono alla pagina di stato di Tableau Server. Per informazioni sulla pagina di stato di Tableau Server e sulla pagina di stato di TSM, vedere [Visualizzazione dello stato del processo del server](https://help.tableau.com/current/server/it-it/service_viewstatus.htm).

Quando Tableau Server funziona correttamente, i processi verranno visualizzati come Attivi, Occupati o Passivi (Repository passivo). Se sono presenti informazioni aggiuntive, viene visualizzato un messaggio sotto l’icona di stato:

![Il file è pronto per la rimozione.](/tableau/current/it-it/server/it-it/Img/status_filestore_ready.png)

Gli indicatori di stato possibili sono:

![Sei diversi indicatori di stato: Attivo, Occupato, Passivo, Senza licenza, Inattivo e Stato non disponibile.](/tableau/current/it-it/server/it-it/Img/status2.png)

Se vengono visualizzati più messaggi ![Icona di stato Giù.](/tableau/current/it-it/server/it-it/Img/icon_status_down.png)**Stato: Giù**, verifica che la password dell’account servizio Esegui come non sia scaduta. Se la password è scaduta, devi aggiornarla in Tableau Server. Consulta [Aggiornamento della password dell’account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas_acct.htm#Updating). Le modifiche alle autorizzazioni correlate all’account servizio Esegui come possono inoltre causare più errori del servizio. Consulta [Verificare le autorizzazioni delle cartelle](https://help.tableau.com/current/server/it-it/runas_confirm_read_ex.htm).

**Nota:** Tableau Server è progettato per la correzione automatica. Se un servizio o un processo smette di rispondere o si interrompe, Tableau Server tenta di riavviarlo. Per questa operazione possono essere necessari da 15 a 30 minuti. Per tale motivo, reagire immediatamente agli avvisi relativi a un servizio o un processo può essere controproducente, soprattutto in un’installazione con servizi ridondanti, in grado di gestire le richieste durante il riavvio di un’istanza del servizio o del processo.

Nelle sezioni seguenti vengono forniti dei suggerimenti per la risoluzione dei problemi relativi ai messaggi di stato che puoi visualizzare.

## Controllore di cluster

Questo messaggio verrà visualizzato solo se sono presenti più di due nodi.

![Icona di stato Giù.](/tableau/current/it-it/server/it-it/Img/icon_status_down.png) **Stato: Fuori uso;** **Messaggio: "Nodo danneggiato"**

Almeno una delle seguenti condizioni è vera:

- Il repository nel nodo è interrotto.
- Il nodo non può rispondere al failover in un altro punto del cluster.
- Se è configurato Tableau Server per una maggiore disponibilità e si tratta di un repository attivo, si verificherà il failover del secondo repository.
- Nessun stato è disponibile per il repository o per l’archivio file in questo nodo.

Non devi eseguire alcuna azione a meno che il controller di cluster sia regolarmente fuori uso o sia fuori uso per un lungo periodo di tempo.

In tal caso, intraprendi le seguenti azioni, nell’ordine, fino alla risoluzione del problema:

1. Controlla lo spazio su disco. Se lo spazio su disco è limitato, salva i file di log (utilizza [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) nel caso in cui siano necessari per l’assistenza, quindi rimuovi i file non necessari.
2. Riavvia Tableau Server.
3. Se il Controller di cluster continua a essere visualizzato come fuori uso, salva i file di log ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) e contatta l’assistenza.

## Archivio file

Lo stato dell’archivio file rispecchia solo lo stato dell’archivio file al momento del caricamento della pagina.

Uno stato attivo (![Icona Operazione riuscita attiva.](/tableau/current/it-it/server/it-it/Img/icon_status_active.png)) privo di messaggi indica che le estrazioni non sono state sincronizzate durante il caricamento della pagina. È possibile che il processo "catch-all" ricorrente sia in esecuzione e che venga eseguita la sincronizzazione delle estrazioni.

![Icona di stato occupato.](/tableau/current/it-it/server/it-it/Img/icon_status_busy.png) **Stato: Occupato**; **Messaggio: “Sincronizzazione in corso”**

“Sincronizzazione in corso” in genere indica che è stata eseguita la sincronizzazione delle estrazioni tra i nodi dell’archivio file al momento del caricamento della pagina.

Tuttavia, il messaggio "Sincronizzazione in corso" viene restituito anche al termine dell’installazione (che si tratti di installazioni a singolo nodo o multinodo). Dopo l’inizializzazione di Tableau, lo stato dovrebbe scomparire entro 15 o 20 minuti.

![Icona di stato Giù.](/tableau/current/it-it/server/it-it/Img/icon_status_down.png) **Stato: Fuori uso;** **"Estrazioni dati non disponibili"**

In un’installazione a singolo nodo: "Estrazioni dati non disponibili" indica che le estrazioni esistenti sono disponibili, sebbene la loro pubblicazione o aggiornamento non andrà a buon fine. Nelle installazioni multinodo, questo messaggio indica che la sincronizzazione delle estrazioni non andrà a buon fine per questo nodo.

Non è necessario eseguire alcuna azione a meno che l’archivio file sia regolarmente fuori uso o rimanga fuori uso per un lungo periodo di tempo.

In tal caso, intraprendi le seguenti azioni, nell’ordine, fino alla risoluzione del problema:

1. Controlla lo spazio su disco. Se lo spazio su disco è limitato, salva i file di log (utilizza [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) nel caso in cui siano necessari per l’assistenza, quindi rimuovi i file non necessari.
2. Riavvia Tableau Server.
3. Se l’archivio file continua a essere visualizzato come fuori uso, salva i file di log ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) e contatta l’assistenza.

![Icona di stato occupato.](/tableau/current/it-it/server/it-it/Img/icon_status_busy.png) **Stato: Occupato**; **"Disattivazione in corso"**

Questo messaggio indica che l’archivio file è in modalità di sola lettura e che tutti i file univoci presenti in questo nodo vengono replicati in altri nodi dell’archivio file.

Per rimuovere questo nodo, attendi fino a quando il messaggio di stato viene modificato in "Pronto per la rimozione".

![Icona Operazione riuscita attiva.](/tableau/current/it-it/server/it-it/Img/icon_status_active.png) **Stato: Attivo**; **"Pronto per la rimozione"**

Questo messaggio indica che l’archivio file è in modalità di sola lettura.

Puoi interrompere in modo sicuro ([`tsm stop`](https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm#stop)) il cluster e rimuovere i processi dell’archivio file oppure rimuovere l’intero nodo.

![Icona Operazione riuscita attiva.](/tableau/current/it-it/server/it-it/Img/icon_status_active.png) **Stato: Attivo;** **"Disattivazione non riuscita"**

Questo messaggio indica che l’archivio file è in modalità di sola lettura e che almeno un file univoco non è stato replicato in un altro nodo dell’archivio file.

Per risolvere una disattivazione non riuscita:

1. Esegui nuovamente il comando [`tsm topology filestore decommission`](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMDecommission).
2. Controlla lo spazio su disco in altri nodi dell’archivio file. La disattivazione non riuscirà se un altro nodo dell’archivio file non dispone di spazio sufficiente per archiviare tutte le estrazioni.
3. Controlla che non ci siano errori nel file `tsm.log` presente nel nodo iniziale e nei nodi aggiuntivi.
4. Sospendi Tableau Server ([`tsm stop`](https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm#stop)) e riprova a eseguire il comando[`tsm topology filestore decommission`](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMDecommission).
5. Inserisci il nodo dell’archivio file in modalità di lettura/scrittura ([`tsm topology filestore recommission`](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#topology-recommission)), raccogli i log e, successivamente, contatta l’assistenza.
6. Con l’assistenza: copia e unisci la directory `extracts` da questo nodo dell’archivio file nella stessa directory in un altro nodo dell’archivio file.

## Server di indicizzazione e ricerca

![Icona di stato passivo.](/tableau/current/it-it/server/it-it/Img/icon_status_passive.png)**Stato: Passivo**; **Messaggio: N.D.**

Negli ambienti a più nodi uno stato passivo indica che il nodo funziona come previsto, ma non può accedere al cluster e ricevere traffico.

Per impostare lo stato attivo per il processo Server di indicizzazione e ricerca:

1. Utilizza il comando [tsm topology set-process](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMSetProcess) per rimuovere i processi passivi di Server di indicizzazione e ricerca dai nodi.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 0
2. Applica le modifiche ([tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply)).
3. Riavvia Tableau Server ([tsm restart](https://help.tableau.com/current/server/it-it/cli_restart_tsm.htm#restart)).
4. Utilizza il comando [tsm topology set-process](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMSetProcess) per aggiungere il processo di Server di indicizzazione e ricerca ai nodi uno alla volta.
    
    tsm topology set-process -n <Node> -pr indexandsearchserver -c 1
5. Applica le modifiche ([tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply) --ignore-warnings).
6. Riavvia Tableau Server ([tsm restart](https://help.tableau.com/current/server/it-it/cli_restart_tsm.htm#restart)).
7. Utilizza il comando [tsm status](https://help.tableau.com/current/server/it-it/cli_status_tsm.htm) per controllare lo stato di `indexandsearchserver` sui nodi interessati.

## Repository

![Icona di stato occupato.](/tableau/current/it-it/server/it-it/Img/icon_status_busy.png)**Stato: Occupato**; **Messaggio: "Configurazione in corso"**

Il messaggio "Configurazione in corso" indica almeno uno degli stati seguenti:

- Il repository passivo viene sincronizzato con il repository attivo.
- Il repository non è pronto a gestire i failover.
- Il repository potrebbe essere in ritardo di oltre due minuti rispetto al repository attivo e viene configurato nuovamente (in quanto è più veloce rispetto al tempo di attesa della sincronizzazione).
- Il failover è stato eseguito e il repository attivo precedente è stato collegato nuovamente al cluster.

Attendi fino al momento in cui il messaggio di stato del repository viene modificato in "Passivo".

Se questo messaggio non viene visualizzato o se è trascorso parecchio tempo:

1. Controlla lo spazio su disco e, se possibile, libera spazio.
2. Verifica la presenza di errori nei log dei controller di cluster.
3. Riavvia il nodo.

![Icona di stato occupato.](/tableau/current/it-it/server/it-it/Img/icon_status_busy.png)**Stato: Occupato**; **Messaggio: “Sincronizzazione in corso”**

Il repository viene sincronizzato, ad esempio, in seguito a un failover.

![Icona di stato Giù.](/tableau/current/it-it/server/it-it/Img/icon_status_down.png)**Stato: Fuori uso**; **Messaggio: N.D.**

Quando il repository mostra lo stato Fuori uso e non è presente alcun messaggio, il repository si trova in uno degli stati seguenti:

- Se l’installazione è configurata per l’alta disponibilità, si verifica il failover del repository.
- I processi vengono riavviati con configurazioni di connessione al database aggiornate dopo il failover.
- Se non è disponibile un altro repository attivo, Tableau Server è fuori uso.

Esegui queste azioni nell’ordine seguente fino a quando non sarà risolto il problema:

1. Attendi alcuni minuti per un tentativo di riavvio del controller di cluster.
2. Riavvia Tableau Server ([`tsm restart`](https://help.tableau.com/current/server/it-it/cli_restart_tsm.htm#restart)).
3. Controlla lo spazio su disco. Se lo spazio su disco è limitato, salva i file di log (utilizza [`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) nel caso in cui siano necessari per l’assistenza, quindi rimuovi i file non necessari.
4. Riavvia Tableau Server.
5. Se il repository continua a essere visualizzato come fuori uso, salva i file di log ([`tsm maintenance ziplogs`](https://help.tableau.com/current/server/it-it/cli_maintenance_tsm.htm#tsm4ziplogs)) e contatta l’assistenza.

![Icona di stato passivo.](/tableau/current/it-it/server/it-it/Img/icon_status_passive.png)**Stato: Passivo**; **Messaggio: N.D.**

Uno stato passivo privo di messaggi indica che il nodo funziona come previsto e che è pronto per il failover, se necessario.

## VizQL Server

![Icona di stato Senza licenza.](/tableau/current/it-it/server/it-it/Img/icon_status_unlicensed.png)**Stato: Senza licenza**; **Messaggio: N.D.**

Per informazioni sullo stato senza licenza per un processo di server VizQL, consulta la pagina [Gestire un processo server senza licenza](https://help.tableau.com/current/server/it-it/trouble_svc_unlicensed.htm).