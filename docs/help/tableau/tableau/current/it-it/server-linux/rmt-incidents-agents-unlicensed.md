---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fa1bd4c24f31ea37b5abc834a5367aaa0e588e7f4ef7ebae1bcff89d32642fe
title: Eventi imprevisti relativi agli agenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-incidents-agents-unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-incidents-agents-unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95d49a06ea694a420b9a31e00a187ae3dabf2a4b3943591965e06ea7434d7874
description: Understand and resolve RMT agent incidents such as unlicensed agents.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti relativi agli agenti

[Agenti senza licenza](#Agents) (critico)

[Versione incompatibile dell’agente](#Incompat) (critico)

[Errore di rotazione delle credenziali della coda di messaggi dell’agente](#MQCredFail) (critico)

[Agente inattivo](#Agent) (avviso)

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

## Agenti senza licenza

Gli eventi imprevisti _Agenti senza licenza_ saranno registrati come critici se si rileva che Tableau Server non è stato correttamente concesso in licenza per l’utilizzo di Tableau Resource Monitoring Tool.

Per monitorare un server Tableau utilizzando Resource Monitoring Tool, Tableau Server deve essere concesso in licenza con Tableau Advanced Management.

Gli agenti non raccoglieranno più i dati nello stato senza licenza, né li invieranno al server RMT. Tuttavia, puoi continuare a visualizzare i dati raccolti in precedenza quando l’ambiente disponeva delle licenze corrette.

Per risolvere il problema, ottieni la licenza per Tableau Server con Advanced Management. Per maggiori informazioni, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server-linux/it-it/itm_intro.htm).

**Nota:** potrebbe essere necessaria fino a un’ora dopo l’aggiunta di una licenza valida a Tableau Server, affinché l’evento imprevisto venga cancellato.

Ci sono altre possibili cause che possono causare un incidente **Agents Unlicensed**:

- Le credenziali API di Tableau Server potrebbero non essere corrette. Nella pagina di configurazione dell’ambiente, verifica che il nome utente e la password siano corretti e che l’account utilizzato abbia il ruolo di Amministratore server in Tableau Server.
- È impossibile connettersi all’API REST di Tableau Server. Verifica che l’API REST sia abilitata in Tableau Server e che Tableau Server sia in esecuzione.
    
    Per risolvere il problema di connettività dell’API REST, dal menu **Admin** seleziona **Environments**, fai clic su **Edit Environment** nell’ambiente che desideri modificare e, nella scheda **Environment Details**, fai clic sul pulsante **Test Connection** nella sezione **Tableau Server REST API** sul lato destro della pagina.
- Il server RMT non è riuscito a connettersi a Tableau Server, probabilmente a causa di un problema di connettività di rete o di tipo simile.

## Versione incompatibile dell’agente

Gli eventi imprevisti relativi agli agenti incompatibili verranno registrati come critici quando uno o più agenti nell’ambiente utilizzano una versione non compatibile con la versione del server RMT.

Per risolvere il problema, è necessario verificare che la versione dell’agente sia compatibile con la versione corrente del server RMT.

Per risolvere il problema, utilizza una delle procedure seguenti:

- È consigliabile utilizzare la stessa versione per il server RMT e tutti gli agenti.

- Se la versione dell’agente è precedente alla versione minima compatibile, è necessario eseguire l’upgrade dell’agente almeno alla versione minima compatibile elencata nel report sull’evento imprevisto.
- Se la versione dell’agente è successiva alla versione del server RMT, è consigliabile eseguire l’upgrade del server RMT alla stessa versione successiva. Potrebbe essere necessario eseguire l’upgrade di altri agenti, a seconda della versione corrente.

### Upgrade degli agenti:

Per eseguire l’upgrade dell’agente, procedi come segue:

- 1. Copia il pacchetto dell’agente nei computer in cui sono installati gli agenti. Gli agenti vengono installati nei nodi Tableau Server che stai monitorando. L’agente deve essere della stessa versione del server RMT o utilizzare una versione compatibile con la versione del server RMT. Nei dettagli dell’evento imprevisto è riportata la versione minima compatibile.
    2. Arresta il servizio agente Resource Monitoring Tool in tutti i nodi Tableau Server utilizzando questo comando:
        
        `rmtadmin stop --agent`
    3. Esegui l’upgrade di tutti gli agenti eseguendo questo comando:
        
        **Per le distribuzioni di tipo RHEL, tra cui CentOS:**
        
        `sudo yum install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-x86_64.rpm>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        **Per le distribuzioni Ubuntu e Debian:**
        
        Se stai eseguendo l’upgrade dalla versione 2020.4 alla 2020.4.1 o successiva:
        
        `touch /tmp/tabrmt-agent-upgrading.txt && sudo apt install <tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
        
        > [!IMPORTANT]
        > 
        > **Nota:** il comando touch è necessario solo durante l’upgrade dalla versione 2020.4. Se non esegui il comando touch prima di installare il pacchetto, la versione esistente di Resource Monitoring Toolverrà disinstallata prima di eseguire l’upgrade.
        
        Se stai eseguendo l’upgrade dalla versione 2020.4.1 alla 2020.4.2 o successiva:
        
        `sudo apt install <pathtoagentinstaller>/<tabrmt-agent-setup-<version>-amd_64.deb>`
        
        `sudo /opt/tableau/tabrmt/agent/install-scripts/upgrade-rmt-agent --accepteula`
    4. Verifica che l’agente sia in esecuzione e che sia stato eseguito l’upgrade. Puoi visualizzare lo stato di registrazione dell’agente passando ad **Admin** -> **Environments** -> **Edit the Environment** -> **Servers** per visualizzare un elenco completo dei nodi di Tableau Server e lo stato dell’agente.

### Upgrade del server RMT

Esegui l’upgrade del server RMT se uno o più agenti sono di una versione successiva.

Per eseguire l’upgrade del server RMT, procedi come segue:

1. Copia la nuova versione del pacchetto del server RMT nel computer in cui è installato il server RMT.
2. Arresta Resource Monitoring Tool nel server RMT utilizzando questo comando:
    
    `rmtadmin stop --master`
3. Arresta gli agenti Resource Monitoring Tool in tutti i nodi Tableau Server utilizzando questo comando:
    
    `rmtadmin stop --agent`
4. Una volta che i servizi sono stati arrestati, è consigliabile controllare se dopo l’arresto dei servizi sono in esecuzione processi di Resource Monitoring Tool: qualsiasi servizio con tabrmt-agent o tabrmt-master. Non sono inclusi PostgreSQL o RabbitMQ. Puoi controllare lo stato utilizzando questo comando:
    
    `rmtadmin status`
5. Esegui i comandi di upgrade sul server RMT. In questo modo, verrà eseguito l’upgrade della versione esistente alla nuova versione:
    
    Per le distribuzioni di tipo RHEL, tra cui CentOS:
    
    `sudo yum install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-x86_64.rpm>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    Per le distribuzioni Ubuntu e Debian:
    
    Se stai eseguendo l’upgrade dalla versione 2020.4 alla 2020.4.1 o successiva:
    
    `touch /tmp/tabrmt-master-upgrading.txt && sudo apt install <tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
    
    > [!IMPORTANT]
    > 
    > **Nota:** il comando touch è necessario solo durante l’upgrade dalla versione 2020.4. Se non esegui il comando touch prima di installare il pacchetto, la versione esistente di Resource Monitoring Toolverrà disinstallata prima di eseguire l’upgrade.
    
    Se stai eseguendo l’upgrade dalla versione 2020.4.1 alla 2020.4.2 o successiva:
    
    `sudo apt install <pathtomasterserverinstaller>/<tabrmt-master-setup-<version>-amd_64.deb>`
    
    `sudo /opt/tableau/tabrmt/master/install-scripts/upgrade-rmt-master --accepteula`
6. Verifica che l’agente e il server RMT siano in esecuzione. Avvia l’agente e il server RMT se non vengono riavviati automaticamente al termine dell’upgrade.

## Errore di rotazione delle credenziali della coda di messaggi dell’agente

A partire dalla versione 2021.3, come procedura consigliata di sicurezza, le credenziali per le connessioni tra l’agente e Rabbit MQ devono essere univoche per tale agente. Le credenziali univoche vengono create durante una nuova installazione o aggiornate durante l’upgrade alla versione 2021.3.

Durante l’upgrade, in caso di problemi di rete, il processo di aggiornamento delle credenziali può avere esito negativo, generando una segnalazione di un evento imprevisto critico. Ciò, tuttavia, non interrompe il processo di upgrade, che proseguirà. Al termine del upgrade, Resource Monitoring Tool riproverà quotidianamente a creare le credenziali univoche. Viene creata una segnalazione di un evento imprevisto critico per l’errore iniziale e per ogni tentativo non riuscito successivo. Durante questo periodo, l’agente continuerà a funzionare utilizzando le credenziali precedenti finché non saranno state create le nuove credenziali.

Il problema potrebbe risolversi automaticamente, ma se persiste, procedi come segue:

- Verifica che gli agenti possano connettersi al server RMT.
- Verifica la presenza di problemi del firewall tra l’agente e il server RMT.

## Agente inattivo

Gli eventi imprevisti Agente inattivo saranno registrati come avviso quando lo Tableau Resource Monitoring Tool non è in grado di comunicare con gli agenti su Tableau Server.

Per risolvere questo problema, procedi come segue:

1. Verifica che l’hardware che ospita gli agenti sia in esecuzione e disponibile per comunicare con il server RMT.
2. Verifica che il servizio agente sia registrato correttamente e sia in esecuzione. Puoi visualizzare lo stato di registrazione dell’agente passando ad **Admin** -> **Environments** -> **Edit the Environment** -> **Servers** per visualizzare un elenco completo dei nodi di Tableau Server e lo stato dell’agente.

### Tempi di polling dell’agente e creazione di eventi imprevisti

- L’agente invia un _messaggio heartbeat_ al server Resource Monitoring Tool ogni 5 minuti.
- Il server Resource Monitoring Tool controlla se il _messaggio heartbeat_ più recente dell’agente è stato inviato meno di 15 minuti prima.
    
    - Se l’ultimo _messaggio heartbeat_ ricevuto dall’agente è stato inviato meno di 15 minuti prima, l’agente viene considerato online e non viene creato alcun evento imprevisto. Tutti gli eventuali eventi imprevisti **Agente inattivo** vengono cancellati.
    - Se l’ultimo _messaggio heartbeat_ ricevuto dall’agente è precedente a 15 minuti, il primo tentativo viene considerato non riuscito. Ogni minuto successivo, viene effettuato un controllo, per altre due volte. Se dopo tre tentativi (il primo tentativo e i due tentativi successivi) non è ancora presente alcun messaggio heartbeat recente, viene creato un evento imprevisto **Agente inattivo**.
    
    **Nota:** in base all’intervallo di polling descritto in precedenza, occorrono circa 17 (15+1+1) minuti per la creazione di un evento imprevisto **Agente inattivo** dopo che l’agente è offline.

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**