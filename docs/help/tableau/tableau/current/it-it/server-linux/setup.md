---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e15fc7f670f0971c65663cc3c3cc53cfe04340b6a04fe4ceafe18f7e114acc27
title: Installare e inizializzare TSM
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/setup.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: add9d3a711017fdcdb4e91a71fcba166c7a7bfd20dcefe14f0da9fe06279b095
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Installare e inizializzare TSM

In questa sezione viene illustrato il processo di installazione Tableau Server e di inizializzazione di TSM (Tableau Services Manager).

**Importante:** non installare una versione beta di Tableau Server nell’ambiente di produzione. Inoltre, non ripristinare mai un’installazione Tableau Server di produzione utilizzando un backup di una versione beta.

## Prerequisiti

Prima di continuare, esamina l’argomento [Prima dell’installazione...](https://help.tableau.com/current/server-linux/it-it/requ.htm).

### Riesaminare i parametri di inizializzazione opzionali

Prima di installare e inizializzare TSM, è fondamentale riesaminare i parametri che puoi impostare come parte del processo di inizializzazione. Puoi eseguire `initialize-tsm` una volta soltanto, quindi assicurati di eseguirla con tutte le opzioni necessarie per la tua organizzazione. Alcune opzioni, ad esempio gruppo e utente di sistema non predefinito, possono essere configurate esclusivamente durante l’operazione di inizializzazione. Altre configurazioni, ad esempio il proxy di inoltro e le impostazioni della porta dinamica, possono essere impostate manualmente dopo l’inizializzazione, ma si tratta di un processo molto più laborioso.

Per un elenco completo dei parametri facoltativi, consulta [Guida di output per lo script initialize-tsm.](https://help.tableau.com/current/server-linux/it-it/initialize_tsm-h.htm).

Alcuni scenari comuni in cui vengono utilizzati parametri di inizializzazione facoltativi sono i seguenti:

- Configurare Tableau Server in modo che funzioni con un server proxy di inoltro. Vedi [Facoltativo: parametri comuni initalize-tsm](#optional_parameters), più avanti in questo argomento, per configurare Tableau Server durante l’installazione. Puoi inoltre configurare Tableau Server dopo l’installazione, consulta [Configurare Tableau Server su Linux per il funzionamento con un proxy di inoltro](https://help.tableau.com/current/server-linux/it-it/proxy.htm#Configur3).
- Specifica il mapping della porta dinamica. Per impostazione predefinita, la maggior parte delle porte necessarie per Tableau Server viene assegnata (mappata) in modo dinamico da un intervallo predefinito di porte. Le assegnazioni delle porte vengono effettuate per ogni servizio o processo durante l’installazione. Se desideri modificare il mapping delle porte, è consigliabile configurare questa impostazione durante l’installazione, consulta la sezione [Controllare il remapping delle porte con initialize-tsm](https://help.tableau.com/current/server-linux/it-it/ports.htm#PortsAtInitializeTSM).
- L’impostazione dell’utente o del gruppo di sistema non predefinito può essere eseguita solo durante l’inizializzazione. Vedi [Utente e gruppi del sistema](https://help.tableau.com/current/server-linux/it-it/plan_identity_store.htm#System).
- Specifica una directory dati non predefinita. Questa modifica di configurazione può essere eseguita solo in fase di inizializzazione. Consulta [Directory dati](https://help.tableau.com/current/server-linux/it-it/requ.htm#Data).
- Configurazione di Tableau Server per l’esecuzione in modalità FIPS. Vedi [Facoltativo: parametri comuni initalize-tsm](#optional_parameters), più avanti in questo argomento, per configurare Tableau Server durante l’installazione. Puoi configurare Tableau Server per l’esecuzione in modalità FIPS solo al momento dell’inizializzazione. Consulta [Conformità a FIPS in Tableau Server su Linux](https://help.tableau.com/current/server-linux/it-it/fips-compliance_tsm.htm#Configur3).

Come procedura consigliata di sicurezza, non esporre la porta TSM (per impostazione predefinita, `8850`) a Internet.

## Installare Tableau Server

Installa Tableau Server con il gestore di pacchetti della distribuzione, quindi esegui uno script per lanciare TSM. Lo script è incluso nel pacchetto installato.

**Importante**: il nome host del server non deve cambiare dopo l’avvio di TSM. Ad esempio, questo potrebbe accadere se utilizzi il pacchetto cloud-init per inizializzare una macchina virtuale e installi Tableau Server su quella macchina virtuale.

### Installare il pacchetto Tableau Server

Per impostazione predefinita, Tableau Server viene installato nella directory `/opt`. Nelle distribuzioni di tipo RHEL puoi specificare un percorso di installazione diverso.

1. Accedi come utente con accesso `sudo` al computer in cui desideri installare Tableau Server.
    
    **Nota:** per evitare possibili complicazioni, è consigliabile utilizzare un account utente che non contenga caratteri speciali (ad esempio, caratteri non ASCII, "+", "-"). Questi caratteri possono causare problemi, inclusa l’impossibilità di installare completamente Tableau Server, a seconda della configurazione dell’ambiente.
2. Scarica il pacchetto del programma di installazione `.rpm` o `.deb` dalla pagina [Scarica Tableau Server e note sulla versione](https://www.tableau.com/it-it/support/releases/server/).
3. Passa alla directory in cui hai copiato il pacchetto `.rpm` o `.deb`.
4. Utilizza il gestore di pacchetti per installare il pacchetto di Tableau Server.
    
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

### Inizializzazione di TSM

Puoi specificare un percorso distinto per i dati (estrazioni e metadati di estrazioni), indipendentemente dal fatto che installi Tableau nel percorso predefinito.

1. Passa alla directory `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
2. Esegui il seguente script per avviare TSM:
    
    `sudo ./initialize-tsm --accepteula --activation-service --<optional_parameters>`
    
    L’unico parametro richiesto per lo script `initialize-tsm` è `--accepteula`. Devi includere questo parametro per accettare il Contratto di licenza per l’utente finale di Tableau Server (End User License Agreement - EULA). L’EULA è disponibile al seguente indirizzo:
    
    `/opt/tableau/tableau_server/packages/docs.<version_code>/Commercial_EULA.txt`
    
    Tuttavia, prima di eseguire lo script, riesamina i seguenti parametri comuni.
    
    Facoltativo: parametri comuni initalize-tsm
    
    Esistono diversi parametri (denominati anche _flag_) che puoi impostare quando esegui `initialize-tsm`. I flag comuni sono elencati di seguito. Per un elenco completo, esegui il comando `sudo ./initialize-tsm -h` o consulta la [Guida di output per lo script initialize-tsm.](https://help.tableau.com/current/server-linux/it-it/initialize_tsm-h.htm).
    
    - Utilizza l’opzione `--activation-service` per attivare Tableau Server utilizzando il servizio ATR (Authorization-To-Run) di Tableau. A partire da Tableau Server 2021.4 e versioni successive, questa opzione è l’impostazione predefinita per Tableau Server in Microsoft Windows, Tableau Server in Linux e Tableau Server nei contenitori. La configurazione ATR del server è valida solo per le nuove installazioni, non per gli upgrade. Questa opzione è ideale per gli ambienti basati su cloud o virtuali, ma è disponibile per chiunque possa attivare la propria copia di Tableau Server online. La selezione di ATR per l’attivazione del prodotto è una scelta permanente che non può essere annullata in un secondo momento. Per maggiori informazioni, consulta [Attivare Tableau Server utilizzando il servizio ATR (Authorization-To-Run)](https://help.tableau.com/current/server-linux/it-it/atr_service.htm). Se non desideri utilizzare il server ATR per l’attivazione di Tableau Server, usa l’opzione `--no-activation-service`.
    - Il flag `-a` è necessario per specificare un utente da aggiungere ai gruppi tsmadmin e tableau anziché all’utente che esegue questo script. Se esegui l’installazione con l’account di root, devi specificare il flag `-a`.
    - Il flag `--unprivileged-user` serve per impostare un account di servizio diverso. Per impostazione predefinita, viene creato un nuovo utente denominato `tableau`. Questo account è un account di servizio senza privilegi in cui viene eseguita la maggior parte del processo di Tableau. È consigliabile creare un utente diverso solo nel caso in cui un account utente `tableau` è già presente nel computer.
    - Il flag `-d` consente di specificare una posizione non predefinita della "directory dati" in cui Tableau Server archivia le estrazioni, le informazioni sull’estrazione e altro ancora.
        
        Per impostazione predefinita, Tableau Server utilizza il percorso seguente per la directory:
        
        `/var/opt/tableau/tableau_server`
        
        Quando imposti questo flag, lo script `intialize-tsm` creerà e applicherà le autorizzazioni alla directory specificata. Per modificare il percorso predefinito della directory sono previste delle restrizioni importanti. Consulta [Directory dati](https://help.tableau.com/current/server-linux/it-it/requ.htm#Data).
    - Si consiglia di configurare Tableau Server per una soluzione di proxy di inoltro durante l’installazione.
        
        A tale scopo, includi i flag `--http_proxy` e/o `--https_proxy` per specificare il server proxy di inoltro. Specifica l’URL con la porta, ad esempio:
        
        `--http_proxy=http://proxy.exampe.lan:80/`
        
        `--https_proxy=http://1.2.3.4:443/`
        
        Presta attenzione a usare `http` quando specifichi l’URL per la variabile d’ambiente `https_proxy`. Non specificare il protocollo `https` per il valore della variabile ambientale `https_proxy`.
        
        Per configurare Tableau Server in modo da escludere il proxy di inoltro, includi il contrassegno `--no_proxy`. Puoi inoltre aggiungere eccezioni a questa configurazione proxy per garantire che tutte le comunicazioni all’interno di un cluster locale di Tableau Server (se disponi di uno ora o in seguito) non vengano indirizzate al server proxy. Ad esempio:
        
        `--no_proxy=localhost,127.0.0.1,localaddress,.localdomain.com`.
    - Se desideri gestire manualmente l’assegnazione delle porte per i processi TSM e Tableau Server, potrebbe essere necessario utilizzare uno o più switch relativi alle porte con `initialize-tsm`. Per maggiori informazioni, consulta [Controllare il remapping delle porte con initialize-tsm](https://help.tableau.com/current/server-linux/it-it/ports.htm#PortsAtInitializeTSM).
    - Il flag `--enable-fips` inizializza Tableau Server in modalità FIPS (Federal Information Processing Standard). Una volta in modalità FIPS, il server non può essere impostato sulla modalità non FIPS.
        
        Questa selezione deve essere effettuata al momento dell’installazione e non può essere modificata dopo l’installazione. In una configurazione a più nodi, tutti i nodi devono essere abilitati per FIPS oppure non esserlo. Gli ambienti misti non sono supportati. Per maggiori informazioni, consulta [Conformità a FIPS in Tableau Server su Linux](https://help.tableau.com/current/server-linux/it-it/fips-compliance_tsm.htm).
        
        Per eseguire la migrazione di Tableau Server non FIPS a Tableau Server abilitato per FIPS, segui le istruzioni riportate in questa pagina:
        
        **Nota**: questa opzione è stata aggiunta con la versione 2025.3.1.
    - Il flag `--debug` è necessario per la risoluzione dei problemi. Questa opzione consente di visualizzare ogni comando nello script durante l’esecuzione e di facilitare la risoluzione dei problemi. L’uso di questa opzione determina un output di grandi dimensioni sullo schermo.
        
        **Nota:** a partire dalla versione 2021.3, questa opzione è stata rimossa e l’output dello script che sarebbe stato visualizzato viene registrato in`/var/tmp/`.
3. Disconnettiti e accedi nuovamente al terminale prima di configurare Tableau Server.
    
    Quando esegui nuovamente l’accesso, si crea una nuova sessione in cui sono state apportate le modifiche all’appartenenza ai gruppi. La nuova sessione ha inoltre accesso alle variabili di ambiente aggiunte dallo script `initialize-tsm`.

## Fase successiva

- [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm)