---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abf3cf4184503be0546571dda195558ef07f5d5741f4f0ea30eb80722e3dd145
title: "Fase 1 (Installazione esistente): Attivare Tableau Prep Conductor"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/prep_conductor_add_to_existing_install.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/prep_conductor_add_to_existing_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c64ac9779087cb7cf43d6c75a99dd4dc96345e3f907fececadd77b96a7b2cf8f
description: Enable Tableau Prep Conductor on an existing Tableau Server installation.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passa al contenuto principale](#main-content)

# Fase 1 (Installazione esistente): Attivare Tableau Prep Conductor

Questo argomento descrive come attivare Tableau Prep Conductor sull’installazione esistente di Tableau Server.

Tableau Prep Conductor è supportato solo per Tableau Server versione 2019.1 o successive. Se utilizzi Tableau Server 2018.3 o versioni precedenti, dovrai innanzitutto aggiornare Tableau Server alla versione 2019.1 prima di abilitare Tableau Prep Conductor sull’installazione di Tableau Server.

Tableau Prep Conductor è concesso in licenza tramite Data Management, secondo la distribuzione, che è basata sugli utenti o basata sui core. Una distribuzione include un’installazione di Tableau Server di produzione con licenza e le installazioni di Tableau Server non di produzione con licenza che supportano l’installazione di produzione. Per ulteriori informazioni sulla distribuzione, consulta la [Guida all’implementazione di Tableau](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_welcome.htm).

Questo argomento descrive come attivare Tableau Prep Conductor sull’installazione esistente di Tableau Server.

## Prima di effettuare l’upgrade

### Preparare l’upgrade:

- [Da sapere prima dell’aggiornamento](https://help.tableau.com/current/server/it-it/upgrade_know_before.htm)
- [Gestione licenze di Tableau Prep Conductor](https://help.tableau.com/current/prep/it-it/prep_conductor_licensing.htm)
- [Requisiti hardware e consigli di Tableau Server](https://help.tableau.com/current/server/it-it/server_hardware_min.htm)

### Configurare le impostazioni del gateway pubblico

Se Tableau Server è configurato con uno dei seguenti elementi:

- Load balancer per distribuire le richieste tra i gateway.
- Proxy inverso per l’autenticazione delle richieste client esterne (Internet) e l’offloading della crittografia basata su SSL.

Devi configurare le impostazioni del gateway pubblico seguenti:

`tsm configuration set -k gateway.public.host -v <name>` (Deve essere l’URL utilizzato dagli utenti per accedere a Tableau Server)

`tsm configuration set -k gateway.public.port -v 443`

Per maggiori informazioni sulla configurazione delle impostazioni del gateway, consulta [Configurare i proxy per Tableau Server](https://help.tableau.com/current/server/it-it/proxy.htm#configure-tableau-server-to-work-with-a-reverse-proxy-server).

## Installazioni di Tableau Server utilizzando le licenze basate sull’utente

La topologia consigliata per un’installazione di Tableau Server di produzione è un nodo dedicato per l’esecuzione di flussi. Per maggiori informazioni, consulta [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server/it-it/server_hardware_min.htm).

### Installazioni a singolo nodo di Tableau Server

Se al momento disponi di un’installazione di Tableau Server a nodo singolo, ti consigliamo di aggiungere un secondo nodo e dedicarlo ai flussi in esecuzione.

1. Esegui l’aggiornamento sull’installazione attuale di Tableau Server utilizzando le informazioni contenute nei seguenti argomenti:
    
    - [Windows](https://help.tableau.com/current/server/it-it/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/it-it/upgrade.htm)
        
        Quando raggiungi il passaggio **Attiva**, utilizza i codici prodotto di Tableau Server per attivare Tableau Server.
        
        Tutti i codici prodotto sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
2. Dopo aver completato l’installazione, aggiungi il codice prodotto di Data Management per abilitare Tableau Prep Conductor sul nodo. Il codice prodotto di Data Management, come gli altri codici del server, sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic su **Gestione licenze** nella scheda **Configurazione**, quindi fai clic su **Attiva licenza**.
    - Immetti o incolla il nuovo codice prodotto e fai clic su **Attiva**.
    - Nella pagina **Registrazione** inserisci i tuoi dati nei campi e fai clic su **Registrati**.
3. Verrà richiesto di riavviare il server. Riavvia il server e verifica che Tableau Prep Conductor sia abilitato e in esecuzione.
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic sulla scheda **Stato** per visualizzare lo stato. Se Tableau Prep Conductor è abilitato e in esecuzione, dovrebbe essere contenuto nell’elenco dei processi e avere lo stato **Attivo**. Se Tableau Prep Conductor non è abilitato, verrà mostrato nell’elenco dei processi ma senza alcuna informazione sullo stato.
        
        **Tableau Prep Conductor non abilitato:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor non è abilitato.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor abilitato e in esecuzione:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor è abilitato e in esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Aggiungi un secondo nodo all’installazione di Tableau Server. Il programma di installazione abiliterà determinati processi necessari come Cluster Controller. Abilita il processo di Gestione componenti in background, in quanto è necessario per eseguire le attività di flusso pianificate. Quando abiliti il processo Gestione componenti in background, il programma di installazione abilita automaticamente una singola istanza di Motore dati e Tableau Prep Conductor sul nodo. Non aggiungere altri processi in questo nodo.
5. Esegui i seguenti comandi per dedicare questo nodo solo per le attività di flusso. Per ulteriori informazioni sui ruoli dei nodi, vedi [Ruoli dei nodi in Tableau Server](https://help.tableau.com/current/server/it-it/server_node_roles.htm).
    
    - Ottieni l’ID nodo per il nodo dedicato per visualizzare l’elenco dei servizi su ciascun nodo:
        
        `tsm topology list-nodes -v`.
    - Imposta il ruolo del nodo per il nodo dedicato utilizzando l’ID nodo ottenuto dall’esecuzione del comando descritto in precedenza:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Applica le modifiche e riavvia il server:
        
        `tsm pending-changes apply`.
    - Esamina lo stato per verificare che tutti i processi siano attivi e funzionino correttamente:
        
        `tsm status -v`.

L’installazione di Tableau Prep Conductor è stata aggiunta con successo all’installazione di Tableau Server.

### Installazioni multinodo di Tableau Server

1. Esegui l’aggiornamento sull’installazione attuale di Tableau Server utilizzando le informazioni contenute nei seguenti argomenti:
    
    - [Windows](https://help.tableau.com/current/server/it-it/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/it-it/upgrade.htm)
        
        Quando raggiungi il passaggio **Attiva**, utilizza i codici prodotto di Tableau Server per attivare Tableau Server.
        
        Tutti i codici prodotto sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
2. Dopo aver completato l’installazione, aggiungi il codice prodotto di Data Management per attivare Tableau Prep Conductor. Tableau Prep Conductor viene attivato automaticamente sui nodi in cui è già attivato il processo di Gestione componenti in background. Il codice prodotto di Data Management, come gli altri codici del server, sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic su **Gestione licenze** nella scheda **Configurazione**, quindi fai clic su **Attiva licenza**.
    - Immetti o incolla il nuovo codice prodotto e fai clic su **Attiva**.
    - Nella pagina **Registrazione** inserisci i tuoi dati nei campi e fai clic su **Registrati**.
3. Verrà richiesto di riavviare il server. Riavvia il server e verifica che Tableau Prep Conductor sia abilitato e in esecuzione.
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic sulla scheda **Stato** per visualizzare lo stato di tutti i processi. Se Tableau Prep Conductor è abilitato e in esecuzione, dovrebbe essere contenuto nell’elenco dei processi e avere lo stato **Attivo**. Se Tableau Prep Conductor non è abilitato, verrà mostrato nell’elenco dei processi ma senza alcuna informazione sullo stato.
        
        **Tableau Prep Conductor non abilitato:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor non è abilitato.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor abilitato e in esecuzione:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor è abilitato e in esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_enabled_multinode.png)
4. Aggiungi un nuovo nodo all’installazione di Tableau Server. Il programma di installazione abiliterà determinati processi necessari come Cluster Controller. Abilita il processo di Gestione componenti in background, in quanto è necessario per eseguire le attività di flusso pianificate. Quando abiliti il processo Gestione componenti in background, il programma di installazione abilita automaticamente una singola istanza di Motore dati e Tableau Prep Conductor sul nodo. Non aggiungere altri processi in questo nodo.
    
    **Nota:** il nodo dedicato rientra nel conteggio totale dell’insieme del Servizio di coordinamento. Potresti aver bisogno di distribuire un Servizio di coordinamento sul nuovo nodo in base al numero totale di nodi presenti nel cluster, incluso il nuovo nodo dedicato. Per ulteriori informazioni, vedi [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server/it-it/distrib_ha_zk.htm).
5. Esegui il comando seguente per dedicare questo nodo solo per le operazioni correlate al flusso. Per ulteriori informazioni sui ruoli dei nodi, vedi [Ruoli dei nodi in Tableau Server](https://help.tableau.com/current/server/it-it/server_node_roles.htm).
    
    - Ottieni l’ID nodo per il nodo dedicato per visualizzare l’elenco dei servizi su ciascun nodo:
    - `tsm topology list-nodes -v`.
    - Imposta il ruolo del nodo per il nodo dedicato utilizzando l’ID nodo ottenuto dall’esecuzione del comando descritto in precedenza:
    - `tsm topology set-node-role -n <nodeID> -r flows`.
    - Applica le modifiche e riavvia il server:
    - `tsm pending-changes apply`.
    - Esamina lo stato per verificare che tutti i processi siano attivi e funzionino correttamente:
    - `tsm status -v`.
6. A questo punto, è possibile che Tableau Prep Conductor sia abilitato su altri nodi. Per impostazione predefinita, il processo Gestione componenti in background su un nodo esegue tutte le attività di tutti i tipi, incluse le attività di flusso. Per isolare le attività di flusso e Tableau Prep Conductor solo per determinati nodi, puoi configurare i processi Gestione componenti in background per eseguire una delle seguenti operazioni:

- Per eseguire solo le attività di flusso: `tsm topology set-node-role -n <nodeID> -r flows`.
- Per eseguire tutte le altre attività, ad eccezione dei flussi: `tsm topology set-node-role -n <nodeID> -r no-flows`.

L’installazione di Tableau Prep Conductor è stata aggiunta con successo all’installazione di Tableau Server.

## Installazioni di Tableau Server che utilizzano licenze basate su core

La topologia consigliata per un’installazione di Tableau Server di produzione è un nodo dedicato per l’esecuzione di flussi. Per maggiori informazioni, consulta [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server/it-it/server_hardware_min.htm).

Data Management per le licenze basate su core include i codici prodotto che attivano Tableau Prep Conductor per Tableau Server e i core Tableau Prep Conductor, che vengono forniti in unità di quattro. I core Tableau Prep Conductor devono essere applicati al nodo dedicato all’esecuzione dei flussi. Questi codici prodotto, come gli altri codici del server, sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).

Per maggiori informazioni sulla licenza di Tableau Prep Conductor, consulta [Licenza di Tableau Server Conductor per Tableau Server](https://help.tableau.com/current/prep/it-it/prep_conductor_licensing.htm).

### Installazioni a singolo nodo di Tableau Server

Se al momento disponi di un’installazione di Tableau Server a nodo singolo, ti consigliamo di aggiungere un secondo nodo e dedicarlo ai flussi in esecuzione.

1. Esegui l’aggiornamento sull’installazione attuale di Tableau Server utilizzando le informazioni contenute nei seguenti argomenti:
    
    - [Windows](https://help.tableau.com/current/server/it-it/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/it-it/upgrade.htm)
2. Attiva i codici prodotto. Questo abiliterà Tableau Prep Conductor sui nodi in cui è già attivato il processo di Gestione componenti in background. Quando si utilizzano licenze basate su core, è necessario applicare sia il codice prodotto di Data Management sia il codice prodotto Resource Core alla distribuzione di Tableau. Il primo codice consente l’esecuzione dei flussi su Tableau Server attraverso Tableau Prep Conductor e il secondo codice aggiunge i core aggiuntivi per i nodi Tableau Prep Conductor. Tutti i codici prodotto sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic su **Gestione licenze** nella scheda **Configurazione**, quindi fai clic su **Attiva licenza**.
    - Immetti o incolla il nuovo codice prodotto e fai clic su **Attiva**.
    - Nella pagina **Registrazione** inserisci i tuoi dati nei campi e fai clic su **Registrati**.
3. Verrà richiesto di riavviare il server. Riavvia il server e verifica che Tableau Prep Conductor sia abilitato e in esecuzione.
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic sulla scheda **Stato** per visualizzare lo stato. Se Tableau Prep Conductor è abilitato e in esecuzione, dovrebbe essere contenuto nell’elenco dei processi e avere lo stato **Attivo**. Se Tableau Prep Conductor non è abilitato, verrà mostrato nell’elenco dei processi ma senza alcuna informazione sullo stato.
        
        **Tableau Prep Conductor non abilitato:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor non è abilitato.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_disabled_singlenode.png)
        
        **Tableau Prep Conductor abilitato e in esecuzione:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor è abilitato e in esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_enabled_singlenode.png)
4. Aggiungi un secondo nodo all’installazione di Tableau Server. Il programma di installazione abiliterà determinati processi necessari come Cluster Controller. Abilita il processo di Gestione componenti in background, in quanto è necessario per eseguire le attività di flusso pianificate. Quando abiliti il processo Gestione componenti in background, il programma di installazione abilita automaticamente una singola istanza di Motore dati e Tableau Prep Conductor sul nodo. Non aggiungere altri processi in questo nodo.
    
    > [!IMPORTANT]
    > 
    > **Importante:** il numero di core fisici su questa macchina deve essere uguale o inferiore ai core Tableau Prep Conductor acquistati. Ad esempio, se hai acquistato quattro core Tableau Prep Conductor, il nodo può avere solo fino a quattro core fisici. Per informazioni sul funzionamento della licenza di Tableau Prep Conductor, consultare [Licenza di Tableau Prep Conductor per Tableau Server](https://help.tableau.com/current/prep/it-it/prep_conductor_licensing.htm).
5. Esegui i seguenti comandi per dedicare questo nodo a svolgere solo attività di flusso. Per ulteriori informazioni sui ruoli dei nodi, vedi [Ruoli dei nodi in Tableau Server](https://help.tableau.com/current/server/it-it/server_node_roles.htm).
    
    - Ottieni l’ID nodo per il nodo dedicato per visualizzare l’elenco dei servizi su ciascun nodo:
        
        `tsm topology list-nodes -v`.
    - Imposta il ruolo del nodo per il nodo dedicato utilizzando l’ID nodo ottenuto dall’esecuzione del comando descritto in precedenza:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Applica le modifiche e riavvia il server: `tsm pending-changes apply`.
    - Esamina lo stato per verificare che tutti i processi siano attivi e funzionino correttamente:
        
        `tsm status -v`.

L’installazione di Tableau Prep Conductor è stata aggiunta con successo all’installazione di Tableau Server.

### Installazioni multinodo di Tableau Server

1. Esegui l’aggiornamento sull’installazione attuale di Tableau Server utilizzando le informazioni contenute nei seguenti argomenti:
    
    - [Windows](https://help.tableau.com/current/server/it-it/upgrade.htm)
    - [Linux](https://help.tableau.com/current/server-linux/it-it/upgrade.htm)
2. Attiva i codici prodotto. Questo abiliterà Tableau Prep Conductor sui nodi in cui è già attivato il processo di Gestione componenti in background. Quando si utilizzano licenze basate su core, è necessario applicare sia il codice prodotto di Data Management sia il codice prodotto Resource Core alla distribuzione di Tableau. Il primo codice consente l’esecuzione dei flussi su Tableau Server attraverso Tableau Prep Conductor e il secondo codice aggiunge i core aggiuntivi per i nodi Tableau Prep Conductor. Tutti i codici prodotto sono disponibili tramite il [Portale clienti](http://customer.tableau.com/).
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic su **Gestione licenze** nella scheda **Configurazione**, quindi fai clic su **Attiva licenza**.
    - Immetti o incolla il nuovo codice prodotto e fai clic su **Attiva**.
    - Nella pagina **Registrazione** inserisci i tuoi dati nei campi e fai clic su **Registrati**.
3. Verrà richiesto di riavviare il server. Riavvia il server e verifica che Tableau Prep Conductor sia abilitato e in esecuzione.
    
    - Nell’interfaccia Web di Tableau Services Manager, fai clic sulla scheda **Stato** per visualizzare lo stato. Se Tableau Prep Conductor è abilitato e in esecuzione, dovrebbe essere contenuto nell’elenco dei processi e avere lo stato **Attivo**. Se Tableau Prep Conductor non è abilitato, verrà mostrato nell’elenco dei processi ma senza alcuna informazione sullo stato.
        
        **Tableau Prep Conductor non abilitato:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor non è abilitato.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_disabled_multinode.png)
        
        **Tableau Prep Conductor abilitato e in esecuzione:**
        
        ![Scheda Stato dell’interfaccia Web di Tableau Services Manager che mostra che Tableau Prep Conductor è abilitato e in esecuzione.](/tableau/current/it-it/server-linux/it-it/Img/prep_conductor_TPC_enabled_multinode.png)
4. Aggiungi un nuovo nodo all’installazione di Tableau Server. È consigliabile eseguire un nodo dedicato per eseguire operazioni correlate al flusso per le installazioni di Server di produzione. Il programma di installazione abiliterà determinati processi necessari come Cluster Controller. Abilita il processo di Gestione componenti in background, in quanto è necessario per eseguire le attività di flusso pianificate. Quando abiliti il processo Gestione componenti in background, il programma di installazione abilita automaticamente una singola istanza di Motore dati sul nodo. Non aggiungere altri processi in questo nodo.
    
    **Nota:** il nodo dedicato rientra nel conteggio totale dell’insieme del Servizio di coordinamento. Potresti aver bisogno di distribuire un Servizio di coordinamento sul nuovo nodo in base al numero totale di nodi presenti nel cluster, incluso il nuovo nodo dedicato. Per ulteriori informazioni, vedi [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server/it-it/distrib_ha_zk.htm).
    
    > [!IMPORTANT]
    > 
    > **Importante:**  
    > il numero di core fisici su questa macchina deve essere uguale o inferiore ai core Tableau Prep Conductor acquistati. Ad esempio, se hai acquistato quattro core Tableau Prep Conductor, il nodo può avere solo fino a quattro core fisici. Per informazioni sul funzionamento della licenza di Tableau Prep Conductor, consultare [Licenza di Tableau Prep Conductor per Tableau Server](https://help.tableau.com/current/prep/it-it/prep_conductor_licensing.htm).
5. Esegui i seguenti comandi per dedicare questo nodo a svolgere solo attività di flusso. Questo abiliterà Tableau Prep Conductor sul nuovo nodo. Per maggiori informazioni, consulta [Ruoli dei nodi in Tableau Server](https://help.tableau.com/current/server/it-it/server_node_roles.htm).
    
    - Ottieni l’ID nodo per il nodo dedicato per visualizzare l’elenco dei servizi su ciascun nodo:
        
        `tsm topology list-nodes -v`.
    - Imposta il ruolo del nodo per il nodo dedicato utilizzando l’ID nodo ottenuto dall’esecuzione del comando descritto in precedenza:
        
        `tsm topology set-node-role -n nodeID -r flows`.
    - Applica le modifiche e riavvia il server:
        
        `tsm pending-changes apply`.
    - Esamina lo stato per verificare che tutti i processi siano attivi e funzionino correttamente:
        
        `tsm status -v`.
6. In questa fase è possibile che Tableau Prep Conductor sia abilitato su altri nodi con il processo di Gestione componenti in background. Per impostazione predefinita, il processo Gestione componenti in background su un nodo esegue tutte le attività di tutti i tipi, incluse le attività di flusso. Per isolare le operazioni di flusso e Tableau Prep Conductor solo per determinati nodi, puoi configurare le istanze di Gestione componenti in background per eseguire una delle seguenti operazioni:
    
    - Per eseguire solo le attività di flusso:
        
        `tsm topology set-node-role -n <nodeID> -r flows`.
    - Per eseguire tutte le altre attività, ad eccezione dei flussi:
        
        `tsm topology set-node-role -n <nodeID> -r no-flows`.

## Fase successiva

[Fase 2. Configurare le impostazioni di flusso per Tableau Server](https://help.tableau.com/current/server-linux/it-it/prep_conductor_configure_server_site_settings.htm).

### Chi può farlo

Gli amministratori di Tableau Server possono installare o aggiornare Tableau Server e abilitare Tableau Prep Conductor su Tableau Server.