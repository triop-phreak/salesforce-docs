---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 636959c6644a4b3f258d0a056a9856e5a0a998b1be0cd94b92fd9bec289ec132
title: Installare e configurare nodi aggiuntivi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/install_additional_nodes.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a9d2da8fd9fe104f71034b46a701817064e3baa6ef81e580bdbbc5dbd82d8cb
description: Install and configure additional Tableau Server nodes for redundancy and capacity.
---
[Passa al contenuto principale](#main-content)

# Installare e configurare nodi aggiuntivi

Dopo l’installazione di Tableau Server su un computer o su un nodo, il server è funzionante e pronto all’uso, ma non ha ridondanza. Se si verifica un problema con un processo o con il computer, Tableau Server potrebbe non essere disponibile. Inoltre, tutti i processi vengono eseguiti in un singolo computer, quindi possono verificarsi conflitti per le risorse in tale computer.

Puoi estendere l’installazione di Tableau Server aggiungendo Tableau a nodi aggiuntivi, creando un’installazione distribuita. Questo articolo descrive i passaggi generali per l’installazione di Tableau Server in nodi aggiuntivi. Si presuppone che Tableau sia già stato installato in un nodo iniziale. Per maggiori informazioni sull’installazione di Tableau nel nodo iniziale, consulta [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm).

Se installi Tableau Server in più nodi, è consigliabile installare e configurare un nodo alla volta. Ciò semplifica la risoluzione di eventuali problemi.

**Importante**: è consigliabile aggiungere e configurare nodi aggiuntivi quando puoi completare fino in fondo il processo applicando le modifiche in sospeso. L’aggiunta di un nodo senza applicazione finale delle modifiche in sospeso può causare l’impossibilità per gli utenti di accedere a Tableau Server.

## Percorso di installazione

Tieni presente i seguenti requisiti e limitazioni:

- I percorsi di installazione e della directory dei dati di Tableau Server devono essere gli stessi in tutti i nodi di un cluster.
- Puoi specificare un percorso di installazione non predefinito nelle distribuzioni di tipo RHEL, ma non puoi modificare il percorso su Ubuntu. Per maggiori informazioni, consulta [Directory di installazione](https://help.tableau.com/current/server-linux/it-it/requ.htm#InstallDir).
- Durante l’inizializzazione di Tableau, puoi specificare un percorso non predefinito per la directory dei dati. Per maggiori informazioni, consulta [Directory dati](https://help.tableau.com/current/server-linux/it-it/requ.htm#Data).

### Generare il file di bootstrap del nodo

1. Apri TSM in un browser:
    
    `https://<tsm-computer-name>:8850`
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione e, nella casella Aggiungi un nodo, fai clic su Scarica file bootstrap.
    
    ![Elenco dei processi e numero di istanze in una distribuzione di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-linux-generate-bootstrap.png)
    
    Il file bootstrap viene creato e copiato sul computer locale.
    
    Le credenziali incorporate sono incluse nel file di bootstrap. Se non desideri incorporare le credenziali nel file di bootstrap, deseleziona l’opzione Includi credenziali temporanee nel file. Se desideri disabilitare completamente la possibilità di includere le credenziali incorporate nei file di bootstrap del nodo, puoi impostare un’opzione di configurazione per il server. Per ulteriori dettagli, consulta [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#pwdlessbootstrap).

### Installare e inizializzare un nodo aggiuntivo

Prima di iniziare, verifica che il file di bootstrap del nodo sia recente. Se, ad esempio, hai eseguito `[tsm security regenerate-internal-tokens](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#regenerate-tokens)` dopo aver generato un file di bootstrap, l’inizializzazione avrà esito negativo.

1. Copia il programma di installazione originale utilizzato sul primo computer insieme al file di bootstrap generato e mettili in una posizione accessibile dal nuovo computer in cui stai aggiungendo Tableau Server. La posizione può trovarsi in una condivisione di rete montata o direttamente sul nuovo computer.
2. Se esegui un firewall locale, devi configurare le regole del firewall per tutti i nodi del cluster. Per maggiori informazioni, consulta [Configurare il firewall locale](https://help.tableau.com/current/server-linux/it-it/config_firewall_linux.htm).
3. Nel nuovo nodo, esegui il programma di installazione di Tableau Server:
    
    Utilizza il gestore di pacchetti per installare il pacchetto di Tableau Server.
    
    È necessario installare la nuova versione nello stesso percorso della versione esistente. Il percorso di installazione deve essere lo stesso in tutti i nodi. Non eseguire l’installazione in una posizione utilizzando un collegamento simbolico o in una directory in un volume NFS (Network File System).
    
    - Nelle distribuzioni RHEL-like, tra cui CentOS, puoi installare Tableau in una posizione non predefinita.
        
        - **Posizione predefinita**: per eseguire l’installazione nella posizione non predefinita (`/opt/tableau/tableau_server`), esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Posizione non predefinita**: per eseguire l’installazione in una posizione non predefinita, devi utilizzare `rpm -i`. Dovrai inoltre installare tutti i pacchetti dipendenti. Consulta la nota sotto riportata.
            
            Esegui questo comando:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Nota:** quando si utilizza `yum` per installare Tableau Server, tutti i pacchetti dipendenti vengono scaricati e installati automaticamente. Questo è il metodo consigliato per l’installazione di Tableau. Se desideri eseguire l’installazione in una posizione non predefinita oppure la tua azienda non consente l’utilizzo di `yum` e devi effettuare l’installazione tramite, `rpm -i`dovrai installare anche tutti i pacchetti dipendenti separatamente. Per informazioni sull’installazione dei pacchetti dipendenti, consulta [Installazione di Tableau Server su un computer air gapped con Linux](https://help.tableau.com/current/server-linux/it-it/install_air_gapped.htm#InstallAirgap).
    - In Ubuntu, esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Per inizializzare le comunicazioni tra il nuovo nodo e quello iniziale, esegui lo script initialize-tsm installato al momento dell’installazione di Tableau Server.
    
    Passa alla directory `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Esegui lo script initialize-tsm:
    
    ```
    sudo ./initialize-tsm -b /path/to/<bootstrap>.json --accepteula
    ```
    
    - Utilizza il flag `-b` per fornire il percorso del file di bootstrap copiato sul computer. Se il file di bootstrap è stato crittografato, è necessario eseguire il pipe del file come descritto in [Proteggere i segreti per le operazioni di importazione ed esportazione](https://help.tableau.com/current/server-linux/it-it/security_secret_storage.htm#Securing).
    - Se il file di bootstrap è stato generato senza credenziali incorporate, usa il flag `-u` per specificare il nome utente dell’utente amministratore sul nodo iniziale. È il nome di un utente amministratore del computer, non quello dell’amministratore di Tableau Server. Ti sarà richiesta la password utente. Per maggiori informazioni, consulta [tsm topology nodes get-bootstrap-file](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMGetBootstrap).
        
        ```
        sudo ./initialize-tsm -b /path/to/<bootstrap>.json -u <admin-user-on-first-node> --accepteula
        ```
        
        **Importante**: è necessario inserire le credenziali dello stesso utente utilizzato durante il processo di installazione nel nodo iniziale.
    - Il flag `--accepteula` accetta il Contratto di licenza con l’utente finale (EULA) di Tableau Server. L’EULA è disponibile al seguente indirizzo: [Contratto di licenza per l’utente finale](http://www.tableau.com/it-it/legal/eula).[](http://www.tableau.com/it-it/legal/eula)

### Configurare il nodo aggiuntivo con Cluster Controller

1. Apri TSM in un browser:
    
    https://<tsm-computer-name>:8850
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione. Un messaggio indica che il nuovo nodo è stato aggiunto.
    
    ![Messaggio che indica che è stato aggiunto un nuovo nodo a un cluster in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-node-added.png)
    
    Fai clic su Continua per chiudere il messaggio.
3. Cluster Controller fa parte della topologia minima ed è già selezionato. Ogni nodo deve eseguire Cluster Controller.
    
    Se vuoi impostare la topologia minima solo per il nodo, vai al Fase 4 riportato di seguito. Puoi eseguire questa operazione se aggiungi ulteriori nodi e non sei pronto a configurare questo nodo oltre il minimo.
    
    Se vuoi aggiungere ulteriori processi alla topologia minima, specifica i processi da eseguire nel nodo. A tale scopo, seleziona i processi desiderati oppure specifica il numero di processi da eseguire nel nodo.
    
    Ad esempio, per aggiungere un gateway e due istanze di Gestione componenti in background nel nodo:
    
    1. Seleziona Gateway.
    2. Imposta il conteggio di Gestione componenti in background su 2.
        
        L’aggiunta di Gestione componenti in background a un nodo aggiungerà anche un’istanza del motore dati, se questa non è già presente sul nodo.
    
    I processi specifici e i conteggi dei processi impostati dipendono dall’ambiente organizzativo e dalle relative esigenze. Alcuni processi vengono aggiunti automaticamente quando si aggiunge un altro processo. Per maggiori informazioni, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm) e [Processi di Tableau Server](https://help.tableau.com/current/server-linux/it-it/processes.htm).
    
    **Nota:** l’interfaccia utente Web di TSM limita a un massimo di 8 istanze di processi che ti consentono di selezionare il numero di istanze. Per configurare più istanze, utilizza la riga di comando e il comando `TSM topology set-process` . Per ulteriori informazioni, consulta il paragrafo [tsm topology set-process](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMSetProcess).
4. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
    
    Se stai configurando un cluster con tre o più nodi, viene visualizzato un avviso dell’insieme dei servizi di coordinamento. Puoi continuare. L’implementazione dell’insieme dei servizi di coordinamento avverrà in un passaggio distinto.
5. Fai clic su Applica modifiche e riavvia, quindi su Conferma per confermare il riavvio di Tableau Server.
    
    Dopo il riavvio di Tableau Server, il nodo viene incluso nella topologia minima necessaria e in tutti i processi aggiuntivi configurati.

### Generare il file di bootstrap del nodo

Per installare Tableau Server su computer aggiuntivi si usa lo stesso programma di installazione del nodo iniziale, insieme a un file di "bootstrap" generato nel nodo iniziale.

**Importante**: il file di bootstrap contiene una copia del file dell’archivio delle chiavi principale utilizzato per crittografare i segreti di configurazione. Il file può anche incorporare credenziali valide per un periodo di tempo predeterminato (consulta [tabadmincontroller.auth.expiration.minutes](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#tabadminctrlrauthexpire)) e che fungono da cookie di sessione. È consigliabile adottare misure aggiuntive per proteggere il file di bootstrap.

Nell’insieme di comandi riportato di seguito viene fornito un metodo di esempio per crittografare l’output del file di bootstrap. Questo metodo è simile al processo di crittografia descritto in modo più dettagliato in [Proteggere i segreti per le operazioni di importazione ed esportazione](https://help.tableau.com/current/server-linux/it-it/security_secret_storage.htm#Securing).

Tieni tuttavia presente che il metodo deve essere passato come argomenti separati con gli operatori `&& \` finali, come segue:

`mkfifo -m 600 /tmp/secure1 && \`

`tsm topology nodes get-bootstrap-file --file /tmp/secure1 && \`

`gpg --symmetric --batch --yes --passphrase-file ~/.secrets/pgppassphrase.txt --cipher-algo AES256 --output encrypted.enc < /tmp/secure1 && \`

`rm /tmp/secure1`

1. Dopo aver installato Tableau Server sul nodo iniziale, genera il file di bootstrap del nodo.
2. Sul nodo iniziale, apri una sessione di terminale.
3. Digita questo comando per generare il file di bootstrap:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json`
    
    Le credenziali incorporate sono incluse nel file di bootstrap. Se non desideri che il file di bootstrap includa le credenziali, utilizza l’opzione `-nec` o `--no-embedded-credentials`:
    
    `tsm topology nodes get-bootstrap-file --file <path\file>.json --no-embedded-credentials`.
    
    Se desideri disabilitare completamente la possibilità di includere le credenziali incorporate nei file di bootstrap del nodo, puoi impostare un’opzione di configurazione per il server. Per ulteriori dettagli, consulta [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#pwdlessbootstrap).

### Installare e inizializzare un nodo aggiuntivo

1. Copia il programma di installazione originale utilizzato sul primo computer insieme al file di bootstrap generato e mettili in una posizione accessibile dal nuovo computer in cui stai aggiungendo Tableau Server. La posizione può trovarsi in una condivisione di rete montata o direttamente sul nuovo computer.
2. Se esegui un firewall locale, devi configurare le regole del firewall per tutti i nodi del cluster. Per maggiori informazioni, consulta [Configurare il firewall locale](https://help.tableau.com/current/server-linux/it-it/config_firewall_linux.htm).
3. Nel nuovo nodo, esegui il programma di installazione di Tableau Server:
    
    Utilizza il gestore di pacchetti per installare il pacchetto di Tableau Server.
    
    È necessario installare la nuova versione nello stesso percorso della versione esistente. Il percorso di installazione deve essere lo stesso in tutti i nodi. Non eseguire l’installazione in una posizione utilizzando un collegamento simbolico o in una directory in un volume NFS (Network File System).
    
    - Nelle distribuzioni RHEL-like, tra cui CentOS, puoi installare Tableau in una posizione non predefinita.
        
        - **Posizione predefinita**: per eseguire l’installazione nella posizione non predefinita (`/opt/tableau/tableau_server`), esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2025-3-5`):
            
            `sudo yum update`
            
            `sudo yum install tableau-server-<version>.x86_64.rpm`
        - **Posizione non predefinita**: per eseguire l’installazione in una posizione non predefinita, devi utilizzare `rpm -i`. Dovrai inoltre installare tutti i pacchetti dipendenti. Consulta la nota sotto riportata.
            
            Esegui questo comando:
            
            sudo rpm -i --prefix /preferred/install/path tableau-server.rpm
        
        **Nota:** quando si utilizza `yum` per installare Tableau Server, tutti i pacchetti dipendenti vengono scaricati e installati automaticamente. Questo è il metodo consigliato per l’installazione di Tableau. Se desideri eseguire l’installazione in una posizione non predefinita oppure la tua azienda non consente l’utilizzo di `yum` e devi effettuare l’installazione tramite, `rpm -i`dovrai installare anche tutti i pacchetti dipendenti separatamente. Per informazioni sull’installazione dei pacchetti dipendenti, consulta [Installazione di Tableau Server su un computer air gapped con Linux](https://help.tableau.com/current/server-linux/it-it/install_air_gapped.htm#InstallAirgap).
    - In Ubuntu, esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Per inizializzare le comunicazioni tra il nuovo nodo e quello iniziale, esegui lo script initialize-tsm installato al momento dell’installazione di Tableau Server.
    
    Sul nuovo nodo:
    
    Passa alla directory `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Esegui lo script initialize-tsm:
    
    ```
    sudo ./initialize-tsm -b /path/to/<bootstrap>.json --accepteula
    ```
    
    - Utilizza il flag `-b` per fornire il percorso del file di bootstrap copiato sul computer. Se il file di bootstrap è stato crittografato, è necessario eseguire il pipe del file come descritto in [Proteggere i segreti per le operazioni di importazione ed esportazione](https://help.tableau.com/current/server-linux/it-it/security_secret_storage.htm#Securing).
    - Se il file di bootstrap è stato generato senza credenziali incorporate, usa il flag `-u` per specificare il nome utente dell’utente amministratore sul nodo iniziale. È il nome di un utente amministratore del computer, non quello dell’amministratore di Tableau Server. Ti sarà richiesta la password utente. Per maggiori informazioni, consulta [tsm topology nodes get-bootstrap-file](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMGetBootstrap).
        
        ```
        sudo ./initialize-tsm -b /path/to/<bootstrap>.json -u <admin-user-on-first-node> --accepteula
        ```
        
        **Importante**: è necessario inserire le credenziali dello stesso utente utilizzato durante il processo di installazione nel nodo iniziale.
    - Il flag `--accepteula` accetta il Contratto di licenza con l’utente finale (EULA) di Tableau Server. L’EULA è disponibile al seguente indirizzo:
        
        ```
        /opt/tableau/tableau_server/packages/docs.<version_code>/EULA.rtf
        ```

### Configurare il nodo aggiuntivo

**Nota:** questo esempio di base illustra come impostare la topologia in un nodo. Per maggiori informazioni su un esempio che lavora in più nodi, consulta [Esempio: installare e configurare un cluster HA a tre nodi](https://help.tableau.com/current/server-linux/it-it/distrib_ha_install_3node.htm).

Nel nodo iniziale od originale, imposta la topologia per il nodo appena aggiunto. La topologia specifica i processi da eseguire sul nodo e quante istanze di ogni processo eseguire. La topologia del nodo dipende dall’ambiente e dalle esigenze organizzative. Di seguito sono riportati solo esempi di impostazione della topologia.

1. Nel nodo iniziale (originale), apri una sessione di terminale.
2. Ottieni il node-id per il nuovo nodo:
    
    tsm topology list-nodes -v
    
    L’opzione `-v` elenca i nodi e i processi in esecuzione. Puoi identificare il nodo appena aggiunto perché non avrà processi associati.
3. Specifica i singoli processi da eseguire su questo nodo.
    
    A tale scopo, usa il comando seguente:
    
    `tsm topology set-process -n <nodeID> -pr <processname> -c <n>`
    
    Devi aggiungere un’istanza di Cluster Controller a ogni nodo.
    
    Ad esempio, per aggiungere Controller cluster, due istanze di Gestione componenti in background e un gateway a nodo2:
    
    tsm topology set-process -n node2 -pr clustercontroller -c 1
    tsm topology set-process -n node2 -pr backgrounder -c 2
    tsm topology set-process -n node2 -pr gateway -c 1
    
    I processi specifici e i conteggi dei processi impostati dipendono dall’ambiente organizzativo e dalle relative esigenze. Alcuni processi vengono aggiunti automaticamente quando si aggiunge un altro processo. Per maggiori informazioni, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm) e [Processi di Tableau Server](https://help.tableau.com/current/server-linux/it-it/processes.htm).
4. Applica la configurazione del nodo. Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).
    
    `tsm pending-changes apply`
    
    Se è stato distribuito un cluster a tre o cinque nodi, viene visualizzato un avviso relativo alla distribuzione di un servizio di coordinamento. Se questo è l’unico avviso, puoi tranquillamente ignorarlo utilizzando l’opzione `--ignore-warnings` per applicare le modifiche di configurazione nonostante l’avviso.
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```

## Installare i driver

Devi installare i driver in modo che Tableau Server possa connettersi ai dati ed eseguire estrazioni. Installa questi driver nei nodi che eseguono uno dei processi seguenti:

- VizQL Server (vizqlserver)
- Server applicazioni (vizportal)
- Data Server (dataserver)
- Gestione componenti in background (backgrounder)

### Driver e viste amministrative

Se vuoi utilizzare le viste amministrative incorporate in Tableau Server, devi anche installare il driver PostgreSQL in tutti i nodi che eseguono uno dei processi sopra descritti.

Per maggiori informazioni, consulta [Driver del database](https://help.tableau.com/current/server-linux/it-it/dbdriver.htm).