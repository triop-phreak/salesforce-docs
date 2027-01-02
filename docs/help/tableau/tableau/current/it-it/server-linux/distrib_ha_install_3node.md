---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be7689c06dcd5fa8729afffe55b6d12a07f5774a710c00142169c2c808e7cf1d
title: "Esempio: installare e configurare un cluster HA a tre nodi"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/distrib_ha_install_3node.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/distrib_ha_install_3node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dab83c8e25cdf6bc9ab9b82e61cd2aaaf8355f1b3bb5aa49011e84090226f44c
description: Install and configure a three-node high-availability Tableau Server cluster step by step.
---
[Passa al contenuto principale](#main-content)

# Esempio: installare e configurare un cluster HA a tre nodi

Un’installazione multinodo ad alta disponibilità di Tableau Server può aiutare a ottimizzare l’efficienza e la disponibilità di Tableau Server. Quando configuri una distribuzione multinodo di Tableau Server, i passaggi da eseguire sono progettati per creare la ridondanza, consentendo di ridurre il potenziale tempo di inattività. Oltre a migliorare l’efficienza spostando o aggiungendo processi server a nodi aggiuntivi, puoi creare un’installazione ad alta disponibilità (HA) di Tableau Server soddisfacendo i seguenti requisiti:

- aggiungendo nodi aggiuntivi per un totale di almeno tre nodi
- distribuendo un insieme dei servizi di coordinamento in almeno tre nodi
- aggiungendo un’istanza del servizio file client (CFS) in almeno un nodo aggiuntivo (è consigliabile aggiungere un’istanza in ogni nodo che esegue il servizio di coordinamento)
- aggiungendo una seconda istanza dell’archivio file in uno dei nodi aggiuntivi (il motore dati verrà installato automaticamente, se non è già presente nel nodo)
- aggiungendo una seconda istanza del repository (pgsql) in uno dei nodi aggiuntivi

Un’installazione di Tableau Server che include tali aggiunte avrà la ridondanza incorporata e potrà supportare i failover in caso di problemi con il repository. In questo esempio viene illustrato come eseguire questa operazione ed altro ancora.

## Un unico sistema server

Dopo l’installazione di Tableau Server su un nodo iniziale, disporrai di un sistema che esegue tutto il necessario per il funzionamento corretto. È presente almeno un’istanza di tutti i processi server ed è la configurazione più semplice di Tableau Server. Non ha ridondanza. La topologia del server presenta l’aspetto seguente (alcuni processi specifici di TSM non vengono visualizzati):

![Schema che illustra una configurazione server a nodo singolo.](/tableau/current/it-it/server-linux/it-it/Img/baseline_config_onenode1_200x1028.png)

## Un sistema a tre nodi

Per incorporare la ridondanza, è necessario inserire nodi aggiuntivi per ospitare le istanze del repository e del motore dati, oltre ai processi di archivio file. Puoi aggiungere istanze di altri processi, comprese le istanze multiple di un processo su un nodo. Inoltre, per ridurre la vulnerabilità del sistema, puoi eseguire più gateway e istanze aggiuntive di alcuni processi server. Per questa configurazione è necessario un numero minimo di tre computer.

Nel diagramma seguente, il processo di archivio file è stato inserito in entrambi i nodi aggiuntivi. È stata inoltre aggiunta una seconda istanza passiva del repository a uno degli altri nodi nuovi. Infine, i processi server (in blu) sono stati inseriti nei nodi aggiuntivi per fornire la ridondanza.

![Schema che illustra una configurazione server a tre nodi.](/tableau/current/it-it/server-linux/it-it/Img/baseline_config_ha_tsm1.png)

## Passaggi di configurazione

In questa procedura viene descritto come configurare un cluster HA a tre nodi di Tableau Server con due istanze di repository e due istanze di archivio file/motore dati nei nodi aggiuntivi, come illustrato in precedenza.

## Prima di iniziare

Prima di installare Tableau Server in tutti i nodi aggiuntivi, verifica che ogni nodo aggiuntivo soddisfi i requisiti distribuiti. Per maggiori informazioni, consulta [Requisiti distribuiti](https://help.tableau.com/current/server-linux/it-it/distrib_requ.htm).

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM.

### Fase 1: installare il nodo iniziale

Vedi [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm).

### Fase 2: generare un file di bootstrap per i nodi aggiuntivi

1. Apri TSM in un browser:
    
    `https://<tsm-computer-name>:8850`
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione e, nella casella Aggiungi un nodo, fai clic su Scarica file bootstrap.
    
    ![Elenco dei processi e numero di istanze in una distribuzione di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-linux-generate-bootstrap.png)
    
    Il file bootstrap viene creato e copiato sul computer locale.
    
    Le credenziali incorporate sono incluse nel file di bootstrap. Se non desideri incorporare le credenziali nel file di bootstrap, deseleziona l’opzione Includi credenziali temporanee nel file. Se desideri disabilitare completamente la possibilità di includere le credenziali incorporate nei file di bootstrap del nodo, puoi impostare un’opzione di configurazione per il server. Per ulteriori dettagli, consulta [features.PasswordlessBootstrapInit](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#pwdlessbootstrap).

### Fase 3: installare e inizializzare il nodo 2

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

### Fase 4: installare e inizializzare il nodo 3

Ripetere la fase 3 precedente.

### Fase 5: configurare il nuovo nodo con una topologia minima

Per completare il processo di aggiunta di nuovi nodi al cluster, è necessario configurarli con una topologia minima. Con una topologia minima, l’unica modifica in sospeso sarà l’aggiunta di Controller cluster, che è richiesto su ogni nodo. Se desideri altri processi sui nodi, puoi aggiungere la maggior parte di essi contemporaneamente. In questo esempio vengono solo configurati i nodi con Controller cluster.

1. Apri TSM in un browser:
    
    `https://<tsm-computer-name>:8850`
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione. Verrà visualizzato un messaggio che segnala l’aggiunta di nuovi nodi.
    
    ![Messaggio che indica che è stato aggiunto un nuovo nodo a un cluster in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-node-added.png)
    
    Fai clic su Continua per chiudere il messaggio.
3. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
    
    Se stai configurando un cluster con tre o più nodi, viene visualizzato un avviso dell’insieme dei servizi di coordinamento. Puoi continuare. L’implementazione dell’insieme dei servizi di coordinamento avverrà in un passaggio distinto.
4. Fai clic su Applica modifiche e riavvia, quindi su Conferma per confermare il riavvio di Tableau Server.
    
    Quando Tableau Server si riavvia, i nodi vengono inclusi con la topologia minima necessaria.

### Fase 6: implementare un insieme dei servizi di coordinamento

Se installi un totale di tre o più nodi, dovresti implementare anche un insieme di servizi di coordinamento. In caso contrario, verrà visualizzato un messaggio di avviso ogni volta che apporti modifiche alla configurazione o alla topologia del server. Puoi ignorare questo messaggio, ma l’implementazione di un insieme di servizi di coordinamento multinodo rappresenta la procedura consigliata.

Quando installi Tableau Server, viene installata una singola istanza del servizio di coordinamento nel nodo iniziale. Il funzionamento corretto di TSM e Tableau Server dipende dal servizio di coordinamento: per fornire ridondanza e assicurare la disponibilità sulle installazioni multinodo, configura quindi le istanze aggiuntive del servizio di coordinamento implementando un insieme di servizi di coordinamento. Gli insiemi di servizi di coordinamento vengono installati con una, tre o cinque istanze del servizio di coordinamento. In un’installazione a tre nodi di Tableau Server, il numero consigliato di istanze del servizio di coordinamento è tre, una su ciascun nodo.

Non tentare di distribuire un insieme dei servizi di coordinamento se sono presenti altre modifiche in sospeso. Elimina o applica qualsiasi modifica in sospeso prima di distribuire un nuovo insieme dei servizi di coordinamento.

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM.

I passaggi successivi illustrano come impiegare un nuovo gruppo di Servizi di coordinamento su un cluster Tableau Server di tre nodi esistente e ripulire il vecchio gruppo.

1. Sul nodo iniziale, apri una sessione di terminale.
2. Arresta Tableau Server:
    
    `tsm stop`
    
    Se richiesto, accedi come amministratore TSM.
    
    Alcuni processi TSM continueranno a funzionare, compresi il Controllore e l’Agente di amministrazione.
3. Verifica che non siano presenti modifiche in sospeso:
    
    `tsm pending-changes list`
    
    Se sono presenti modifiche in sospeso, devi eliminare le modifiche o applicarle. L’applicazione delle modifiche in sospeso richiederà un certo tempo:
    
    - Elimina le modifiche
        
        tsm pending-changes discard
    
    oppure
    
    - Applica le modifiche:
        
        tsm pending-changes apply
    
    Attendi il completamento del comando e verrà nuovamente visualizzato il prompt del sistema.
4. Ottieni gli ID dei nodi per ciascun nodo del cluster:
    
    `tsm topology list-nodes -v`
5. Usa il comando `tsm topology deploy-coordination-service` per aggiungere un nuovo insieme di servizi di coordinamento aggiungendo il servizio di coordinamento ai nodi specificati. Devi specificare il nodo o i nodi a cui il servizio di coordinamento deve essere aggiunto, utilizzando l’attuale ID del nodo per identificare ogni nodo. Il comando, inoltre, rende il nuovo insieme l’insieme di "produzione" (l’insieme in uso) e rimuove l’insieme precedente, a meno che la distribuzione non abbia esito negativo. In questo caso, consulta il passaggio 6 di seguito.
    
    **Nota:** viene visualizzato un messaggio "y/n" che conferma che verrà eseguito un riavvio del server. Per eseguire il comando senza input, includi l’opzione `--ignore-prompt`.
    
    Ad esempio, distribuisci il Servizio di coordinamento su tutti i tre nodi di un cluster con tre nodi, in cui i nodi sono nodo1, nodo2 e nodo3:
    
    `tsm topology deploy-coordination-service -n node1,node2,node3`
    
    Attendi il completamento del comando e verrà nuovamente visualizzato il prompt del sistema.
6. (Facoltativo) Se la distribuzione non riesce, è necessario eseguire il comando `tsm topology cleanup-coordination-service` per rimuovere l’insieme distribuito senza successo. Per informazioni dettagliate sull’esecuzione del comando, consulta [tsm topology cleanup-coordination-service](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMCleanupCoordination).
7. Avvia Tableau Server:
    
    `tsm start`

Per maggiori informazioni e dettagli sull’implementazione di un nuovo insieme di servizi di coordinamento, consulta [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server-linux/it-it/distrib_ha_zk.htm).

### Fase 7: configurare il servizio file client (CFS) nei nodi aggiuntivi

Aggiungi CFS ai nodi aggiuntivi. È consigliabile aggiungere CFS a ogni nodo in cui è in esecuzione il servizio di coordinamento.

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM.

1. Sul nodo iniziale, apri una sessione di terminale.
2. Trova l’ID nodo del nodo a cui stai aggiungendo CFS:
    
    `tsm topology list-nodes -v`
3. Aggiungi CFS sul nodo specificando il nodo, il processo e una singola istanza.
    
    Ad esempio, questo comando aggiunge un’istanza di CFS a node2:
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    Se tenti di aggiungere un’istanza di CFS a un nodo già configurato con CFS, verrà visualizzato un messaggio di errore che indica che esiste già un’istanza nel nodo.
    
    Per aggiungere CFS ad altri nodi, ripeti questo passaggio per ogni nodo.
4. Applica le modifiche:
    
    `tsm pending-changes apply`

### Fase 8: configurare i processi per il nodo 2

1. Apri TSM in un browser:
    
    `https://<tsm-computer-name>:8850`
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione.
3. Specifica i processi e il numero di istanze da eseguire nel primo nodo aggiuntivo.
    
    In questo esempio:
    
    1. Seleziona Gateway.
    2. Imposta il conteggio di Server applicazioni (vizportal) su 2.
    3. Imposta il conteggio di VizQL Server su 2.
    4. Imposta il conteggio di Server della cache su 2.
    5. Imposta il conteggio di Gestione componenti in background su 2.
        
        L’aggiunta di Gestione componenti in background a un nodo aggiungerà anche un’istanza del motore dati, se questa non è già presente sul nodo.
    6. Imposta il conteggio di Data Server su 2.
    7. Seleziona File Store.
    8. Seleziona Repository (pgsql).
    9. Seleziona Servizio Metriche. (La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).)
    10. Seleziona Servizio di messaggistica.
    11. Seleziona Proprietà origine dati.
    12. Seleziona Servizio di esplorazione dei contenuti.
    13. Seleziona Servizio Raccolte.
    14. Seleziona Server di indicizzazione e ricerca.
    
    I processi specifici e i conteggi dei processi impostati dipendono dall’ambiente organizzativo e dalle relative esigenze. Alcuni processi vengono aggiunti automaticamente quando si aggiunge un altro processo. Per maggiori informazioni, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm) e [Processi di Tableau Server](https://help.tableau.com/current/server-linux/it-it/processes.htm).
    
    **Nota:** l’interfaccia utente Web di TSM limita a un massimo di 8 istanze di processi che ti consentono di selezionare il numero di istanze. Per configurare più istanze, utilizza la riga di comando e il comando `TSM topology set-process` . Per ulteriori informazioni, consulta il paragrafo [tsm topology set-process](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMSetProcess).

### Fase 9: configurare i processi per il nodo 3

1. In TSM, nella scheda Configuration , specifica i processi e il numero di istanze che devono essere eseguiti nel secondo nodo aggiuntivo.
    
    In questo esempio:
    
    1. Seleziona Gateway.
    2. Imposta il conteggio di Server applicazioni (vizportal) su 2.
    3. Imposta il conteggio di VizQL Server su 2.
    4. Imposta il conteggio di Server della cache su 2.
    5. Imposta il conteggio di Gestione componenti in background su 2.
        
        L’aggiunta di Gestione componenti in background a un nodo aggiungerà anche un’istanza del motore dati, se questa non è già presente sul nodo.
    6. Imposta il conteggio di Data Server su 2.
    7. Seleziona File Store.
    8. Seleziona Servizio Metriche. (La funzionalità legacy Metriche è stata ritirata nel febbraio 2024 per Tableau Cloud e in Tableau Server versione 2024.2. Per maggiori informazioni, consulta [Creare metriche e risolverne i problemi (ritirato)](https://help.tableau.com/current/online/it-it/metrics_create.htm).)
    9. Seleziona Proprietà origine dati.
    10. Seleziona Servizio di esplorazione dei contenuti.
    11. Seleziona Servizio Raccolte.
    12. Seleziona Server di indicizzazione e ricerca.
2. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
    
    Viene visualizzato l’elenco delle modifiche in sospeso.
3. Fai clic su Applica modifiche e riavvia, quindi su Conferma per confermare il riavvio di Tableau Server.

### Fase 1: installare il nodo iniziale

Vedi [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm).

### Fase 2: generare un file di bootstrap per i nodi aggiuntivi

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

### Fase 3: installare e inizializzare il nodo 2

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

### Fase 4: installare e inizializzare il nodo 3

Installa Tableau Server sul nodo 3:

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

### Fase 5: aggiungere un processo ai nodi aggiuntivi

1. Nel nodo iniziale, configura un’istanza del controller di cluster in ogni nodo aggiuntivo:
    
    `tsm topology set-process -n <nodeID_second-node> -pr clustercontroller -c 1`
    
    `tsm topology set-process -n <nodeID_third-node> -pr clustercontroller -c 1`
2. Applica le modifiche alla configurazione del nodo:
    
    ```
    tsm pending-changes apply --ignore-warnings
    ```
    
    Viene visualizzato un avviso relativo alla distribuzione di un insieme dei servizi di coordinamento in quanto è stato distribuito un cluster multinodo. Utilizza l’opzione `--ignore-warnings` per applicare le modifiche di configurazione nonostante l’avviso. L’implementazione del nuovo insieme dei servizi di coordinamento avverrà in un passaggio successivo.

### Fase 6: implementare un insieme dei servizi di coordinamento

Se installi un totale di tre o più nodi, dovresti implementare anche un insieme di servizi di coordinamento. In caso contrario, verrà visualizzato un messaggio di avviso ogni volta che apporti modifiche alla configurazione o alla topologia del server. Puoi ignorare questo messaggio, ma l’implementazione di un insieme di servizi di coordinamento multinodo rappresenta la procedura consigliata.

Quando installi Tableau Server, viene installata una singola istanza del servizio di coordinamento nel nodo iniziale. Il funzionamento corretto di TSM e Tableau Server dipende dal servizio di coordinamento: per fornire ridondanza e assicurare la disponibilità sulle installazioni multinodo, configura quindi le istanze aggiuntive del servizio di coordinamento implementando un insieme di servizi di coordinamento. Gli insiemi di servizi di coordinamento vengono installati con una, tre o cinque istanze del servizio di coordinamento. In un’installazione a tre nodi di Tableau Server, il numero consigliato di istanze del servizio di coordinamento è tre, una su ciascun nodo.

Non tentare di distribuire un insieme dei servizi di coordinamento se sono presenti altre modifiche in sospeso. Elimina o applica qualsiasi modifica in sospeso prima di distribuire un nuovo insieme dei servizi di coordinamento.

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM.

I passaggi successivi illustrano come impiegare un nuovo gruppo di Servizi di coordinamento su un cluster Tableau Server di tre nodi esistente e ripulire il vecchio gruppo.

1. Sul nodo iniziale, apri una sessione di terminale.
2. Arresta Tableau Server:
    
    `tsm stop`
    
    Se richiesto, accedi come amministratore TSM.
    
    Alcuni processi TSM continueranno a funzionare, compresi il Controllore e l’Agente di amministrazione.
3. Verifica che non siano presenti modifiche in sospeso:
    
    `tsm pending-changes list`
    
    Se sono presenti modifiche in sospeso, devi eliminare le modifiche o applicarle. L’applicazione delle modifiche in sospeso richiederà un certo tempo:
    
    - Elimina le modifiche
        
        tsm pending-changes discard
    
    oppure
    
    - Applica le modifiche:
        
        tsm pending-changes apply
    
    Attendi il completamento del comando e verrà nuovamente visualizzato il prompt del sistema.
4. Ottieni gli ID dei nodi per ciascun nodo del cluster:
    
    `tsm topology list-nodes -v`
5. Usa il comando `tsm topology deploy-coordination-service` per aggiungere un nuovo insieme di servizi di coordinamento aggiungendo il servizio di coordinamento ai nodi specificati. Devi specificare il nodo o i nodi a cui il servizio di coordinamento deve essere aggiunto, utilizzando l’attuale ID del nodo per identificare ogni nodo. Il comando, inoltre, rende il nuovo insieme l’insieme di "produzione" (l’insieme in uso) e rimuove l’insieme precedente, a meno che la distribuzione non abbia esito negativo. In questo caso, consulta il passaggio 6 di seguito.
    
    **Nota:** viene visualizzato un messaggio "y/n" che conferma che verrà eseguito un riavvio del server. Per eseguire il comando senza input, includi l’opzione `--ignore-prompt`.
    
    Ad esempio, distribuisci il Servizio di coordinamento su tutti i tre nodi di un cluster con tre nodi, in cui i nodi sono nodo1, nodo2 e nodo3:
    
    `tsm topology deploy-coordination-service -n node1,node2,node3`
    
    Attendi il completamento del comando e verrà nuovamente visualizzato il prompt del sistema.
6. (Facoltativo) Se la distribuzione non riesce, è necessario eseguire il comando `tsm topology cleanup-coordination-service` per rimuovere l’insieme distribuito senza successo. Per informazioni dettagliate sull’esecuzione del comando, consulta [tsm topology cleanup-coordination-service](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMCleanupCoordination).
7. Avvia Tableau Server:
    
    `tsm start`

Per maggiori informazioni e dettagli sull’implementazione di un nuovo insieme di servizi di coordinamento, consulta [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server-linux/it-it/distrib_ha_zk.htm).

### Fase 7: configurare il servizio file client (CFS) nei nodi aggiuntivi

Aggiungi CFS ai nodi aggiuntivi. È consigliabile aggiungere CFS a ogni nodo in cui è in esecuzione il servizio di coordinamento.

**Nota:** questa operazione include i passaggi che potrebbe essere necessario eseguire utilizzando la riga di comando TSM.

1. Sul nodo iniziale, apri una sessione di terminale.
2. Trova l’ID nodo del nodo a cui stai aggiungendo CFS:
    
    `tsm topology list-nodes -v`
3. Aggiungi CFS sul nodo specificando il nodo, il processo e una singola istanza.
    
    Ad esempio, questo comando aggiunge un’istanza di CFS a node2:
    
    `tsm topology set-process -n node2 -pr clientfileservice -c 1`
    
    Se tenti di aggiungere un’istanza di CFS a un nodo già configurato con CFS, verrà visualizzato un messaggio di errore che indica che esiste già un’istanza nel nodo.
    
    Per aggiungere CFS ad altri nodi, ripeti questo passaggio per ogni nodo.
4. Applica le modifiche:
    
    `tsm pending-changes apply`

### Fase 8: configurare i processi per il nodo 2

1. Nel nodo iniziale, imposta la topologia per il nodo 2. La topologia specifica i processi da eseguire sul nodo e quante istanze di ogni processo eseguire. Per maggiori informazioni sulla configurazione dei nodi, consulta [Configurazione dei nodi](https://help.tableau.com/current/server-linux/it-it/config_nodes.htm). Il motore dati verrà aggiunto automaticamente quando si aggiungono altri processi. Per informazioni dettagliate sull’aggiunta del motore dati, consulta [Processi di Tableau Server](https://help.tableau.com/current/server-linux/it-it/processes.htm).
    
    1. Ottieni il node-id per il nuovo nodo: `tsm topology list-nodes -v`
    2. Specifica i singoli processi che verranno eseguiti sul nuovo nodo:
        
        `tsm topology set-process -n <node-id> -pr gateway -c 1`
        
        `tsm topology set-process -n <node-id> -pr vizqlserver -c 2`
        
        `tsm topology set-process -n <node-id> -pr vizportal -c 2`
        
        `tsm topology set-process -n <node-id> -pr backgrounder -c 2`
        
        `tsm topology set-process -n <node-id> -pr cacheserver -c 2`
        
        `tsm topology set-process -n <node-id> -pr indexandsearchserver -c 1`
        
        `tsm topology set-process -n <node-id> -pr dataserver -c 2`
        
        `tsm topology set-process -n <node-id> -pr filestore -c 1`
        
        `tsm topology set-process -n <node-id> -pr pgsql -c 1`
        
        `tsm topology set-process -n <node-id> -pr metrics -c 1`
        
        `tsm topology set-process -n <node-id> -pr activemqserver -c 1`
        
        `tsm topology set-process -n <node-id> -pr tdsservice -c 1`
        
        `tsm topology set-process -n <node-id> -pr contentexploration -c 1`
        
        `tsm topology set-process -n <node-id> -pr collections -c 1`
2. Applica le modifiche alla configurazione del nodo. Riceverai un messaggio che ti avviserà del riavvio di Tableau Server.
    
    ```
    tsm pending-changes apply
    ```

### Fase 9: configurare i processi per il nodo 3

Nel nodo iniziale, imposta la topologia per il nodo 3. La topologia specifica i processi da eseguire sul nodo e quante istanze di ogni processo eseguire. Il motore dati verrà aggiunto automaticamente quando si aggiungono altri processi. Per informazioni dettagliate sull’aggiunta del motore dati, consulta [Processi di Tableau Server](https://help.tableau.com/current/server-linux/it-it/processes.htm).

1. Ottieni il node-id per il nuovo nodo:
    
    `tsm topology list-nodes -v`
2. Specifica i singoli processi che verranno eseguiti sul nuovo nodo:
    
    `tsm topology set-process -n <node-id> -pr gateway -c 1`
    
    `tsm topology set-process -n <node-id> -pr vizqlserver -c 2`
    
    `tsm topology set-process -n <node-id> -pr vizportal -c 2`
    
    `tsm topology set-process -n <node-id> -pr backgrounder -c 2`
    
    `tsm topology set-process -n <node-id> -pr cacheserver -c 2`
    
    `tsm topology set-process -n <node-id> -pr indexandsearchserver -c 1`
    
    `tsm topology set-process -n <node-id> -pr dataserver -c 2`
    
    `tsm topology set-process -n <node-id> -pr filestore -c 1`
    
    `tsm topology set-process -n <node-id> -pr metrics -c 1`
    
    `tsm topology set-process -n <node-id> -pr tdsservice -c 1`
    
    `tsm topology set-process -n <node-id> -pr contentexploration -c 1`
    
    `tsm topology set-process -n <node-id> -pr collections -c 1`
3. Applica la configurazione del nodo. Riceverai un messaggio che ti avviserà del riavvio di Tableau Server.
    
    ```
    tsm pending-changes apply
    ```
4. Avvia il server:
    
    `tsm start`

### Fase 10: configurare le regole del firewall (facoltativo)

Se esegui un firewall locale, devi configurare le regole del firewall per tutti i nodi del cluster. Per maggiori informazioni, consulta [Configurazione del firewall locale](https://help.tableau.com/current/server-linux/it-it/requ.htm#firewall) e [Configurare il firewall locale](https://help.tableau.com/current/server-linux/it-it/config_firewall_linux.htm).

## Aggiungere un bilanciamento del carico

A questo punto, tutti e tre i nodi dispongono di gateway, utilizzati per instradare le richieste ai processi server disponibili. Tutti i gateway sono attivi, ma per ridurre ulteriormente il potenziale di inattività nel cluster, puoi configurare un bilanciamento del carico. Per maggiori informazioni, consulta [Aggiungere un bilanciamento del carico](https://help.tableau.com/current/server-linux/it-it/distrib_lb.htm).