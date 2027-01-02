---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8a5121864eec9163426fabfc5ff4aa41661351f56e45ce59a2fec0496d87043
title: Risoluzione dei problemi relativi all’installazione e all’aggiornamento di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trouble_install_upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trouble_install_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae0b0013d05dc81b8604d9deb0057f626a4d7eb2c9ce095f09c82270065d610e
description: Troubleshoot Tableau Server install and upgrade issues.
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi relativi all’installazione e all’aggiornamento di Tableau Server

Segui i suggerimenti in questo argomento per risolvere i problemi comuni di Tableau Server. Per maggiori passaggi di risoluzione dei problemi relativi allo stato del processo visualizzato nella pagina Stato, consulta [Risoluzione dei problemi dei processi del server](https://help.tableau.com/current/server-linux/it-it/service_status_troubleshoot.htm).

**Importante:** a partire dalla versione 2026.3, Tableau Server installa servizi che richiedono l’estensione pgvector nel database PostgreSQL (repository).Questa viene già installata a partire da Tableau Server versione 2026.2, ma se utilizzi un repository esterno, potrebbe essere necessario installare e configurare l’estensione pgvector separatamente.Per dettagli, consulta [Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_repository_pgvector.htm).

## Passaggi per la risoluzione dei problemi generali

Molti problemi relativi a Tableau Server possono essere risolti con alcuni passaggi fondamentali:

1. Verifica che lo spazio su disco in ogni computer su cui è in esecuzione Tableau Server sia sufficiente. Uno spazio su disco limitato può causare problemi di installazione, di aggiornamento o di esecuzione di Tableau Server.
2. Riavvia Tableau Server. I problemi relativi ai processi non completamente avviati possono essere risolti riavviando Tableau Server in modo controllato. Per riavviare Tableau Server, utilizza il comando [`tsm restart`](https://help.tableau.com/current/server-linux/it-it/cli_restart_tsm.htm#restart). Fermerà tutti i processi associati a Tableau Server e quindi li riavvierà.
3. Reindicizza Tableau Server. I problemi relativi all’indicizzazione possono essere risolti reindicizzando Tableau Server. Per reindicizzare Tableau Server, utilizza il comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsmmaintenancereindex). Per ulteriori informazioni, consulta [Reindicizzazione del server di indicizzazione e ricerca Tableau (2023.3 e versioni successive)](#Reindexing) di seguito.
4. Riavviare il computer sul quale è in esecuzione Tableau Server. Alcuni problemi, come quelli relativi alla connettività delle origini dati, possono essere risolti riavviando il computer server.

## Problemi comuni relativi all’installazione di Tableau Server

### Percorso dei registri di installazione

Il registro di installazione, `app-install.log`si trova in `/var/opt/tableau/tableau_server/logs`.

Il registro di aggiornamento, `app-upgrade.log`si trova in `/var/opt/tableau/tableau_server/logs`.

### Tentativi di installazione multipli non riusciti

Se si tenta di installare Tableau Server e l’installazione ha esito negativo, è probabile che i tentativi di installazione successivi non vengano eseguiti correttamente a meno che non si esegua lo script `tableau-server-obliterate` per eliminare Tableau dal computer.

Un tentativo di installazione non riuscito può lasciare il computer in uno stato che causa l’esecuzione di tentativi successivi che a loro volta non riescono con errori che non sembrano direttamente correlati a un tentativo di installazione precedente. Un errore possibile è:

Enabling and starting all services
+ services=(appzookeeper\* tabadmincontroller\* tabsvc\* licenseservice\* fnplicenseservice\* tabadminagent\* clientfileservice\*)
+ systemctl\_user enable appzookeeper\_0.service 'tabadmincontroller\*' 'tabsvc\*' 'licenseservice\*' fnplicenseservice\_0.service 'tabadminagent\*' 'clientfileservice\*'
++ id -ru a\_tabadminpoc
+ local unprivileged\_uid=222954
+ su -l a\_tabadminpoc -c 'XDG\_RUNTIME\_DIR=/run/user/222954 systemctl --user enable appzookeeper\_0.service tabadmincontroller\* tabsvc\* licenseservice\* fnplicenseservice\_0.service tabadminagent\* clientfileservice\*'
Failed to execute operation: No such file or directory

Per risolvere il problema, esegui lo script `tableau-server-obliterate` per pulire gli eventuali residui del tentativo di installazione precedente e riavvia il computer. Per maggiori informazioni, consulta [Eseguire lo script tableau-server-obliterate](https://help.tableau.com/current/server-linux/it-it/remove_tableau.htm#RunObliterate).

**Importante:** se hai creato un backup di Tableau (`<file>.tsbak`) che desideri conservare (ad esempio, per ripristinarlo nella tua nuova installazione), copia tale file in una posizione sicura su un altro computer per garantire che non venga rimosso quando effettui la pulizia sul computer dove esegui Tableau.

### L’installazione non riesce a causa di requisiti hardware

Tableau Server non può essere installato se il computer su cui si sta eseguendo l’installazione non soddisfa i requisiti hardware minimi. I requisiti si applicano a tutti i computer in cui si installa Tableau Server. Per informazioni dettagliate sui requisiti hardware minimi, consulta [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_hardware_min.htm).

### L’installazione o l’upgrade non riesce a causa di requisiti della CPU

Tableau Server richiede CPU che supportano i set di istruzioni SSE4.2 e POPCNT. Non puoi installare o eseguire l’upgrade di Tableau Server in computer con CPU che non supportano questi set di istruzioni.

Questo messaggio di errore può essere visualizzato durante una nuova installazione o nel corso della preparazione dell’upgrade di un’installazione esistente: 

Your computer’s processor doesn’t meet the minimum requirements that Tableau requires to install the software. If you are using a VM, make sure Processor compatibility mode is off.

I set di istruzioni SSE4.2 e POPCNT sono comuni da oltre 10 anni e la maggior parte delle CPU più recenti li supporta. Se tuttavia viene visualizzato un errore relativo ai requisiti minimi del processore quando si tenta di installare o eseguire l’upgrade di Tableau Server in una macchina virtuale (VM), potrebbe essere abilitata la modalità di compatibilità del processore nella macchina virtuale. Per installare o eseguire l’upgrade di Tableau in una macchina virtuale correttamente, verifica che la modalità di compatibilità del processore sia disattivata.

## Problemi comuni relativi all’aggiornamento di Tableau Server

### Percorso dei registri di aggiornamento

- Il registro di aggiornamento, `app-upgrade.log`si trova in `/var/opt/tableau/tableau_server/logs`.

### Le mappe non vengono visualizzate o sono visualizzate in modo incompleto dopo l’upgrade

Verifica che l’ambiente sia configurato per consentire l’accesso sulla porta 443 a `mapsconfig.tableau.com` e `api.mapbox.com`.

Per maggiori informazioni sui requisiti di accesso a Internet, consulta [Comunicare con Internet](https://help.tableau.com/current/server-linux/it-it/plan_network.htm).

### Errore dello script di upgrade: "La convalida del cambio di versione di Tableau Server non è riuscita"

Durante l’upgrade, se esegui lo script `upgrade-tsm` dalla directory `scripts.<version_code>` per la versione meno recente, l’upgrade avrà esito negativo e verrà visualizzato il seguente errore:

Tableau Server Version change validation failed.
Tableau Server <version> is already installed.

Se viene visualizzato questo errore, passa alla directory `scripts.<version_code>` per la versione appena installata ed esegui lo script da tale posizione.

### Aggiornamento multi-nodo, l’inizializzazione del nodo aggiuntivo ha esito negativo con l’errore "Immettere nuovamente le credenziali"

Se si tenta di inizializzare un nodo aggiuntivo durante l’aggiornamento di Tableau Server e viene visualizzato questo errore:

Enter your credentials again. The credentials you enter must provide administrative access to the computer where you generated the configuration file.

si tratta di un’indicazione che il nodo non può connettersi o comunicare con il nodo iniziale. Questo problema può verificarsi per più motivi:

- Le credenziali immesse non sono valide o sono state digitate in maniera errata. Le credenziali devono essere per un utente che dispone di autorizzazioni amministrative nel computer in cui è stato installato Tableau Server. Non è necessario utilizzare le credenziali dell’utente che ha creato il file bootstrap ma ciò assicura ti stare usando credenziali valide.
- Il firewall locale del computer che si sta tentando di aggiungere non consente la comunicazione con il nodo iniziale. Per maggiori informazioni, consulta [Configurazione del firewall locale](https://help.tableau.com/current/server-linux/it-it/requ.htm#firewall).

### Aggiornamento non riuscito a causa di mancanza di spazio su disco

Se non è disponibile spazio su disco sufficiente per l’esecuzione del programma di installazione di Tableau Server, l’installazione avrà esito negativo. La quantità di spazio su disco necessaria dipende dalle dimensioni del database del repository e dal numero e dalle dimensioni delle estrazioni.

Per liberare spazio sul disco:

1. Crea uno snapshot dell’archivio di log usando il comando [`tsm maintenance ziplogs`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm4ziplogs).
    
    Dopo aver creato il file ziplogs, salvalo in un percorso sicuro che non faccia parte dell’installazione di Tableau Server.
2. Elimina i file non necessari usando il comando [`tsm maintenance cleanup`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#cleanup). Per maggiori informazioni, consulta [Rimuovere file non necessari](https://help.tableau.com/current/server-linux/it-it/maintenance_cleanup.htm).

### Upgrade non riuscito durante il processo RebuildSearchIndex

Il passaggio finale di un upgrade consiste nella ricostruzione dell’indice di ricerca. A questo punto è stato eseguito l’upgrade di tutti i servizi, quindi se questo processo ha esito negativo, puoi reimpostare manualmente il server di ricerca. Non è necessario annullare e ricominciare da capo.

L’errore sarà:

An error occurred while rebuilding search index.

Per reimpostare il server di ricerca:

1. Sul nodo iniziale, apri una sessione di terminale.
    
    Deve essere una nuova sessione del terminale perché lo script di upgrade aggiorna l’ambiente di sistema per la nuova versione.
2. Ricostruisci l’indice di ricerca utilizzando il comando [tsm maintenance reindex-search](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsmmaintenancereindex) (2023.3 e versioni successive) o il comando [tsm maintenance reset-searchserver](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr) (2023.1 e versioni precedenti).

### Upgrade non riuscito

Dopo aver aggiornato Tableau Server, il ripristino di un backup di Tableau Server come parte del processo di upgrade può causare il seguente errore:

_"Il backup non può essere ripristinato perché Tableau Server utilizza le nuove tabelle del servizio di identità per impostazione predefinita."_

Questo problema si verifica perché Tableau Server 2022.1 (e versioni successive) utilizza uno schema di identità diverso dallo schema di identità utilizzato dal backup. Per risolvere questo problema, consulta [Risolvere i problemi relativi alla migrazione delle identità](https://help.tableau.com/current/server-linux/it-it/identity_migration_troubleshoot.htm).

### Upgrade non riuscito

La funzionalità di upgrade con punti di controllo consente di riprovare a eseguire un upgrade non riuscito. In generale, questo è particolarmente utile per gli amministratori di server e i professionisti IT esperti che hanno familiarità con i file di log di Tableau Server e sono disposti a eseguire ricerche al loro interno. Tuttavia, la funzionalità può essere utile in tutti gli upgrade non riusciti perché consente di eseguire nuovamente lo script upgrade-tsm e lo script viene eseguito dall’ultimo passaggio completato, consentendo di risparmiare tempo. Per gli utenti esperti, potrebbe essere possibile identificare problemi come quelli di spazio su disco o relativi alle autorizzazioni, risolverli ed eseguire nuovamente l’upgrade.

Se stai eseguendo l’upgrade e questo non riesce, i passaggi seguenti possono consentirti di completarlo:

- Esegui nuovamente lo script `upgrade-tsm`. Gli errori di upgrade talvolta sono il risultato di timeout durante il processo di upgrade e la riesecuzione dello script può consentire all’upgrade di superare i problemi intermittenti o occasionali. È anche un’operazione semplice e sicura da eseguire. La riesecuzione dello script non causerà alcun problema: nella peggiore delle ipotesi, l’upgrade avrà esito negativo nello stesso punto, ma senza dover eseguire i passaggi precedenti.
    
    Lo script è disponibile nella directory `\scripts`:
    
    `opt/tableau/tableau_server/packages/scripts.<version_code>/upgrade-tsm`
    
    Se l’upgrade di Tableau Server non riesce quando esegui nuovamente lo script upgrade-tsm e hai familiarità con i log di Tableau Server, puoi eseguire queste procedure aggiuntive di risoluzione dei problemi:
- Esamina l’output dello script nella finestra di comando.. Messaggi di errore utili possono aiutarti a identificare la causa dell’errore di upgrade e fornirti alcune indicazioni su come correggere il problema.
- Esamina il file `app-upgrade.log`. Eventuali errori visualizzati nella riga di comando appariranno anche nel file `app-upgrade.log`, spesso con maggiori dettagli.
- Esamina il file `tabadmincontroller.log`. I problemi di upgrade che non sono facilmente identificabili nei due casi precedenti sono probabilmente il risultato di un problema in un processo. Il file `tabadmincontroller.log` potrebbe contenere ulteriori informazioni che consentono di diagnosticare il problema.
    
    **Nota:** per informazioni sui percorsi dei file di log, consulta [Log di Tableau Server e percorsi dei file di log](https://help.tableau.com/current/server-linux/it-it/logs_loc.htm).

### L’upgrade non riesce a causa di problemi di autorizzazione con il percorso del file di backup/ripristino

Lo script di upgrade conferma le autorizzazioni del percorso del file per il file di backup/ripristino prima di avviare l’upgrade, in modo che il file possa essere scritto e letto dal percorso durante l’upgrade alla nuova versione di Tableau Server.

Gli errori saranno simili a questi:

The tableau user does not have permission to read the backup file: <backup/restore basefilepath>.

Repository restore failed.
An error occurred during installation.
An error occurred while restoring repository.

La posizione utilizzata da TSM per il backup e il ripristino è definita dalla chiave di configurazione `basefilepath.backuprestore` e ha un’impostazione predefinita che il programma di installazione imposta con le autorizzazioni corrette. Tuttavia, queste potrebbero essere influenzate dalle regole IT dell’organizzazione o se si cambia la posizione in una che hai creato tu stesso. Un nuovo comando disponibile a partire dalla versione 2022.1 consente di controllare le autorizzazioni per il percorso del file di backup/ripristino subito dopo averlo creato, per evitare problemi relativi alle autorizzazioni. Per i dettagli sul comando, consulta [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath).

Per informazioni dettagliate sul percorso del file di backup/ripristino, consulta [Percorsi dei file di tsm](https://help.tableau.com/current/server-linux/it-it/cli_default_filepaths_tsm.htm).

### L'aggiornamento riesce ma non è possibile accedere alle origini dati pubblicate

In scenari limitati e specifici, dopo l'aggiornamento di Tableau Server dalla versione 2021.3 alle versioni iniziali 2023.1 o 2023.3, i tentativi di connessione e aggiornamento delle origini dati pubblicate esistenti hanno esito negativo e restituiscono il seguente errore:

java.io.FileNotFoundException: Unable to fetch data from any other host. This may indicate a lost or invalid folder.

Ciò può accadere se:

1. Aggiorni in qualsiasi momento un'installazione di Tableau Server con versione 2021.3.x (ad esempio la versione 2021.3 oppure puoi aver effettuato l'aggiornamento dalla versione 2021.3 a una versione 2022.x)  
      
    _e_
2. Aggiorni quell'installazione _alle_ versioni iniziali 2023.1 o 2023.3

#### Nessun impatto

Non si verificano problemi nelle seguenti situazioni:

- In tutti gli altri percorsi di aggiornamento _dalla_ versione 2021.3
- In tutti gli altri percorsi di aggiornamento _alla_ versione 2023.1 o 2023.3
- In tutte le nuove installazioni delle versioni 2023.1 e 2023.3

#### Ulteriori informazioni

A partire dal 16 settembre 2024, tutte le versioni problematiche sono state rimosse dal sito dei download. Se è necessario eseguire l'upgrade alla versione 2023.1.x o 2023.3.x, esegui l'aggiornamento alle versioni di manutenzione 2023.1.16 o successive oppure alla versione 2023.3.9 o successive.

Per maggiori informazioni su questo problema, consulta [Problemi noti](https://issues.salesforce.com/issue/a028c00000zJkyhAAC/tableau-server--following-upgrade-from-2022311-to-202334-published-data-sources-not-embedded-cannot-be-accessed).

## Problemi comuni di importazione delle impostazioni

### L’importazione del file di impostazioni causa un errore di convalida "non presente in alcun nodo" a causa di servizi mancanti

Se esegui l’upgrade installando una nuova versione di Tableau Server e importando un file di impostazioni da una versione precedente, è possibile che si verifichino errori di convalida della topologia durante l’esecuzione del comando `tsm settings import`.

Questo può accadere quando esporti un file delle impostazioni da una versione precedente di Tableau Server e lo importi in una nuova versione, ma sono stati aggiunti nuovi servizi a Tableau tra le due versioni.

Gli errori saranno simili al seguente (il servizio specifico potrebbe essere diverso):

\>tsm settings import -f 20183-export.json  
  
Pending topology set.  
There are 1 topology validation errors/warnings.  
  
Service 'elasticserver' is not present on any node in the cluster.  
Service: Elastic Server

Per risolvere questo problema, aggiungi eventuali servizi mancanti a Tableau Server:

1. Per qualsiasi servizio che ha generato un errore di convalida, aggiungi il servizio con un numero di istanze pari a 1.
    
    Ad esempio, se Elastic Server non è presente nel cluster, imposta il conteggio delle istanze del processo su 1 utilizzando il nome del servizio visualizzato nella prima riga del messaggio di errore di convalida:
    
    tsm topology set-process -n node1 -pr elasticserver -c 1
    
    Ripeti questo passaggio per ogni servizio che genera un errore.
2. Se non sono presenti altri avvisi o errori, applica le modifiche in sospeso:
    
    tsm pending-changes apply

Le impostazioni dovrebbero essere importate correttamente.

### L’importazione del file di impostazioni causa l’errore "il valore di configurazione specificato non corrisponde"

Se installi una nuova versione di Tableau Server e importi un file di impostazioni da una versione precedente, è possibile che si verifichino errori di convalida della configurazione durante l’esecuzione del comando `tsm settings import`. Questi errori possono verificarsi quando un file di impostazioni include un valore di configurazione che è stato successivamente rimosso da Tableau.

L’errore sarà simile al seguente (la chiave di configurazione potrebbe essere diversa):

\>tsm settings import -f 20183-export.json
Configuration error: At least one configuration value you specified does not match a known configuration key. This applies to the following keys: '\[features.TsmConfigFileService\]'
Use this parameter to override unknown key error: --force-keys

Per risolvere il problema, modifica il file di impostazioni che stai importando in modo da rimuovere il riferimento alle chiavi di configurazione indicate nell’errore:

1. Copia il file di impostazioni JSON e salva la copia come backup.
2. Apri il file di impostazioni JSON in un editor di testo.
3. Individua ed elimina l’intera riga che include la chiave. In questo esempio, `features.TsmConfigFileService`:
    
    "configKeys" : {
      "config.version" : 19,
      "tabadmincontroller.port" : "8850",
      "endpoints.enabled" : false,
      "endpoints.health.enabled" : true,
      "features.TsmConfigFileService" : true,
      "tableau\_projects.language" : "en",
    
    Quanto sopra è un esempio di una piccola sezione di un file di impostazioni esportato e non rappresenta l’intero contenuto del file.
4. Salva il file di impostazioni e importalo di nuovo.

Potresti riscontrare ulteriori errori relativi alla convalida della topologia. Per informazioni sulla risoluzione di tali errori, consulta [L’importazione del file di impostazioni causa un errore di convalida "non presente in alcun nodo" a causa di servizi mancanti](#ImportValidationError) più indietro.

### Errore "Impossibile modificare direttamente le istanze del Servizio di coordinamento"

Questo errore può verificarsi in due situazioni:

- Quando si importa un file di impostazioni di Tableau Server in un’installazione con una topologia del Servizio di coordinamento diversa da quella del file di impostazioni
- Quando si tenta di configurare il Servizio di coordinamento utilizzando il comando `tsm topology set-process`

#### Se questo errore viene visualizzato dopo l’importazione di un file di impostazioni:

Il file di impostazioni di Tableau Server ha una topologia del Servizio di coordinamento diversa da quella del server di destinazione. Questo problema può verificarsi se esegui l’upgrade di Tableau Server installando una nuova versione e importi un file di impostazioni da una versione precedente. Se non è stato distribuito in modo esplicito un insieme dei servizi di coordinamento nel server di destinazione, è presente una singola istanza del Servizio di coordinamento, nel nodo iniziale.

Per correggere questo errore, puoi correggere la mancata corrispondenza dalla riga di comando o modificando il file di importazione delle impostazioni. Puoi anche ignorare tutte le modifiche in sospeso, distribuire il Servizio di coordinamento nel computer di destinazione in modo che corrisponda alle impostazioni nel file di importazione e reimportare il file di impostazioni.

Per correggere la mancata corrispondenza dalla riga di comando, per ogni nodo che genera un errore utilizza il comando tsm topology set-process per ripristinare il conteggio delle istanze del Servizio di coordinamento.

1. Esegui il comando `tsm pending-changes list`. L’output mostra in quali nodi sono presenti modifiche.
2. Individua il nodo o i nodi in cui il conteggio del Servizio di coordinamento è cambiato.
    
    Ad esempio, se il file di impostazioni ha un’istanza del Servizio di coordinamento nel nodo 2, ma il sistema di destinazione non dispone di alcuna istanza del Servizio di coordinamento in tale nodo, il conteggio per il nodo 2 indicherà una modifica da 0 a 1 tramite l’importazione del file di impostazioni:
    
    C:\\Windows\\system32>tsm pending-changes list
    Configuration
    There are no pending configuration changes.
    Topology
    node2:
                Coordination Service
                                    New Instance Count:1 
                                    Old Instance Count:0
3. Utilizza il comando `tsm topology set-process` per reimpostare il conteggio sul valore dell’istanza precedente.
    
    Per l’esempio precedente:
    
    tsm topology set-process -n node2 -c 0 -pr "Coordination Service"
4. Dopo aver reimpostato il numero di istanze del Servizio di coordinamento modificate, applica le modifiche in sospeso:
    
    tsm pending-changes apply

#### Se l’errore viene visualizzato durante l’impostazione manuale del conteggio dei processi per il Servizio di coordinamento:

Questo errore può anche verificarsi se tenti di aggiornare direttamente il Servizio di coordinamento, utilizzando il comando `tsm topology set-process` anziché i comandi `tsm topology` per la gestione del Servizio di coordinamento. Se hai tentato di eseguire questo comando:

1. Utilizza il comando `tsm pending-changes discard` per ignorare le modifiche in sospeso.
2. Utilizza i comandi corretti per la configurazione del Servizio di coordinamento. Per maggiori informazioni, consulta [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server-linux/it-it/distrib_ha_zk.htm).

## Avvio di Tableau Server

### Server Tableau non è in grado di determinare se è stato avviato

In alcune istanze il server potrebbe segnalare che non è stato possibile determinare se tutti i componenti sono stati avviati correttamente all’avvio. Verrà visualizzato un messaggio: "Impossibile determinare se tutti i componenti del servizio sono stati avviati correttamente".

Se viene visualizzato questo messaggio dopo l’avvio, verifica che Tableau Server sia in esecuzione utilizzando un comando [`tsm status -v`](https://help.tableau.com/current/server-linux/it-it/cli_status_tsm.htm#status).

Se lo stato è in esecuzione ("Status: RUNNING"), il server è stato avviato correttamente e potrai ignorare il messaggio. Se lo stato è DEGRADED o STOPPED, consulta "Tableau Server non si avvia" nella sezione successiva.

### Tableau Server non si avvia

Se Tableau Server non viene avviato o è in esecuzione in uno stato degradato, esegui il comando [`tsm restart`](https://help.tableau.com/current/server-linux/it-it/cli_restart_tsm.htm#restart) da un prompt dei comandi. Tutti i processi in esecuzione vengono arrestati e Tableau Server viene riavviato.

## Reindicizzazione del server di indicizzazione e ricerca Tableau (2023.3 e versioni successive)

### Problemi che possono essere risolti ricreando l’indice del server di indicizzazione e ricerca

I sintomi di un indice che deve essere ricostruito includono:

- Un elenco vuoto di siti quando un utente tenta di effettuare l’accesso
- Un elenco vuoto di progetti quando un utente tenta di selezionare un progetto
- Contenuti mancanti (cartelle di lavoro, viste, dashboard)
- Avvisi inattesi o imprecisi (ad esempio, un avviso di "aggiornamento non riuscito" su una cartella di lavoro che non include un’estrazione)

Se noti uno di questi comportamenti, ripristina e ricrea l’indice del server di indicizzazione e ricerca utilizzando il comando [`tsm maintenance reindex-search`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsmmaintenancereindex).

## Reindicizzazione di Tableau Server Ricerca e Sfoglia (versione 2023.1 e precedenti)

### Problemi che possono essere risolti ricreando l’indice di Ricerca e Sfoglia

I sintomi di un indice che deve essere ricostruito includono:

- Un elenco vuoto di siti quando un utente tenta di effettuare l’accesso
- Un elenco vuoto di progetti quando un utente tenta di selezionare un progetto
- Contenuti mancanti (cartelle di lavoro, viste, dashboard)
- Avvisi inattesi o imprecisi (ad esempio, un avviso di "aggiornamento non riuscito" su una cartella di lavoro che non include un’estrazione)

Se noti uno di questi comportamenti, ripristina e ricrea l’indice di Ricerca e Sfoglia utilizzando il comando [`tsm maintenance reset-searchserver`](https://help.tableau.com/current/server-linux/it-it/cli_maintenance_tsm.htm#tsm_maint_reset_searchsvr).

## Attivazione di Tableau Server

### L’attivazione della licenza di Tableau Server non riesce

In alcuni casi potrebbe verificarsi un errore nell’attivazione delle licenze Tableau Server. I messaggi di errore possono essere compresi tra un’entità molto generica:

- An error has occurred

e messaggi più specifici:

- Function flxActCommonLicSpcPopulateFromTS returned error 50030, 71521,
- No license found for 'Tableau Server'

Per risolvere il problema, prova queste soluzioni nell’ordine indicato:

#### Confermare l’accesso al server licenze

Per verificare l’accesso, digita l’URL e la porta del server licenze in un browser:

https://licensing.tableau.com:443

e:

https://atr.licensing.tableau.com/\_status/healthz

Se sei in grado di accedere al server, vengono visualizzati un messaggio "Test riuscito" per il primo server e un messaggio "OK" per il secondo.

Per ottenere la licenza, Tableau Server deve stabilire una connessione alle seguenti posizioni Internet:

- atr.licensing.tableau.com:443
- licensing.tableau.tableau.com:443
- register.tableau.com:443
- o.ss2.us
- s.ss2.us
- crt.rootca1.amazontrust.com
- crt.sca1b.amazontrust.com
- crt.sca0a.amazontrust.com
- crt.sca1a.amazontrust.com
- crt.sca2a.amazontrust.com
- crt.sca3a.amazontrust.com
- crt.sca4a.amazontrust.com
- \*.digicert.com
- ocsp.\*.amazontrust.com
- crl.\*.amazontrust.com
- crt.rootg2.amazontrust.com

Le richieste per i domini di cui sopra possono essere nella porta 80 o 443. La porta 80 viene utilizzata per la convalida del certificato (revoca, catena di certificati e così via). La porta 443 viene utilizzata per le connessioni SSL.

Le richieste ai domini `ocsp.*.amazontrust.com` e `crl.*.amazontrust.com` sono gestite da Amazon per le informazioni sulla revoca del certificato. Per maggiori informazioni, consulta [Caratteristiche dei certificati ACM](https://docs.aws.amazon.com/acm/latest/userguide/acm-certificate.html). Si consiglia di installare i certificati radice di Amazon nell'archivio di attendibilità dei certificati sul computer in cui Tableau è in esecuzione. Per scaricare e installare i certificati radice di Amazon, consulta la pagina relativa alle [autorità di certificazione](https://www.amazontrust.com/repository/#cas) sul sito Web Amazon Trust Services.

#### Verificare la data e l’ora

Verificare che la data e l’ora nel computer Tableau Server iniziale siano corrette. Se l’orologio è impostato su una data e un’ora precedenti alla data corrente, Tableau Server non può essere attivato.

#### Forzare la rilettura del codice prodotto

1. Nel computer Tableau Server iniziale accedi come utente con accesso sudo.
2. Passa alla directory di collocazione di Tableau Server. Per impostazione predefinita, è:
    
    `/opt/tableau/tableau_server/packages/bin.<version_code>/`
3. Digita i seguenti comandi:
    
    tsm stop  
    ./lmreread  
    tsm start

#### Inviare il contenuto di archiviazione attendibile all’Assistenza Tableau

Se il servizio di gestione licenze FlexNet è installato ed è in esecuzione, ma si verifica comunque un errore, potrebbe esserci un problema con le informazioni relative al codice prodotto di Tableau. Per risolvere questo problema, completare i seguenti passaggi per creare un file delle informazioni sulla chiave nell’archiviazione attendibile.

1. Nel computer Tableau Server iniziale accedi come utente con accesso sudo.
2. Digita il seguente comando:
    
    serveractutil -view > <machine\_name>-LicResults.txt
    
    Nella directory corrente verrà creato il file `<machine_name>-LicResults.txt` . Se non disponi delle autorizzazioni di scrittura per tale percorso e viene visualizzato un errore, passa a un percorso in cui disponi dell’autorizzazione per creare un file ed eseguire nuovamente il comando.
3. Contatta l’Assistenza Tableau ([http://www.tableau.com/it-it/support/request](http://www.tableau.com/it-it/support/request)) e includi il file `<machine_name>-LicResults.txt` creato.

## Problemi di installazione di tabcmd

### Installare tabcmd separatamente

tabcmd viene installato automaticamente nei nodi di Tableau Server durante l’installazione di Tableau Server, ma se desideri eseguirlo in un altro computer, devi scaricarlo e installarlo separatamente. Per informazioni dettagliate, consulta [Installare tabcmd](https://help.tableau.com/current/server-linux/it-it/tabcmd.htm#tabcmd-install).

### Problemi di installazione di tabcmd su Linux

tabcmd richiede Java 11 per funzionare correttamente. Nei sistemi di tipo RHEL verrà installato come dipendenza durante l’installazione di tabcmd. Nei sistemi di tipo Debian, devi installare Java 11 separatamente se non è già installato.

A partire da luglio 2022, le distribuzioni Debian non sono più supportate. Per maggiori informazioni, consulta [questo post della Community Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).

#### Java non è installato

Se rilevi errori simili a questo durante l’installazione di tabcmd, verifica che Java 11 sia installato nel computer Linux:

Cannot find 'java' in your PATH. Install 'java' and make sure it is in your PATH to continue.

#### È installata una versione errata di Java

Se rilevi errori simili a questi, verifica che Java 11 sia installato:

Exception in thread "main" java.lang.UnsupportedClassVersionError: com/tableausoftware/tabcmd/Tabcmd : Unsupported major.minor version 52.0

o

\*\*\* Uncaught exception NoClassDefFoundError: javax/xml/bind/JAXBException
\*\*\* See the logs for the stacktrace.

## Altri articoli in questa sezione