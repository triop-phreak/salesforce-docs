---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cff40561b1f5f880c0793f85a3194ae2b4040d6dc002a4e48539c85c75dd6ab
title: Installazione rapida
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/jumpstart.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/jumpstart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bfe96010422942add8f8cdec428c12ad63200bae87bc480e2d6ec8bef42951b4
description: Perform a basic, quick-start installation of Tableau Server.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Installazione rapida

In questo argomento vengono illustrati tutti i passaggi necessari per eseguire un’installazione rapida di base di Tableau Server usando la riga di comando. Lo scopo della configurazione qui descritta è quello di fornire il percorso più rapido e semplice a un’installazione di Tableau Server in un computer che esegue una distribuzione CentOS o Ubuntu supportata di Linux. Utilizza questa procedura per fare pratica, provando l’installazione, la gestione e l’esperienza utente di Tableau Server prima della distribuzione effettiva sul server.

**Importante**: non utilizzare questa procedura come risorsa autonoma per la distribuzione di Tableau Server in un ambiente di produzione. Per distribuire Tableau Server in un ambiente di produzione, fai riferimento al contenuto di [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm).

Nelle procedure riportate in questo argomento verrà installata un’istanza di Tableau Server per Linux con le caratteristiche seguenti:

- Sistema operativo: supporta distribuzioni Linux simili a RHEL oppure Ubuntu o Debian. (A partire da luglio 2022, Tableau non supporta più le distribuzioni Debian. Per maggiori informazioni, consulta [questo post della Community Tableau](https://community.tableau.com/s/news/a0A4T0000011xDOUAY/debian-end-of-life).
- Archivio identità: autenticazione locale
- Porta gateway: 80
- Account amministratore di Tableau Server: admin

## Prima di iniziare

Esamina l’argomento [Prima dell’installazione...](https://help.tableau.com/current/server-linux/it-it/requ.htm). Nella procedura seguente si presuppone che Linux sia installato su hardware conforme e in base ai requisiti ambientali specificati in tale argomento.

Nota che il computer su cui esegui l’installazione deve soddisfare i requisiti hardware minimi specificati in [Requisiti hardware minimi e raccomandazioni per Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_hardware_min.htm). Il programma di setup non installa Tableau Server su sistemi che non soddisfano i requisiti hardware minimi.

## Fase 1: installare il pacchetto Tableau Server e avviare Tableau Services Manager

Installa Tableau Server con il gestore di pacchetti della distribuzione, quindi esegui uno script per lanciare Tableau Services Manager (TSM). Tableau Services Manager è un insieme di strumenti di gestione utilizzato per installare, configurare e gestire i servizi Tableau.

Lo script di inizializzazione è incluso nel pacchetto installato. Per maggiori informazioni, consulta [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm).

1. Accedi come utente con accesso `sudo` al computer in cui desideri installare Tableau Server.
2. Vai alla directory in cui hai copiato il pacchetto di installazione di Tableau Server.
3. Utilizza il gestore di pacchetti per installare il pacchetto di Tableau Server.
    
    Non eseguire l’installazione in una posizione utilizzando un collegamento simbolico o in una directory in un volume NFS (Network File System).
    
    - Per distribuzioni di tipo RHEL, incluso CentOS, esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2019-2-5`):
        
        `sudo yum update`
        
        `sudo yum install tableau-server-<version>.x86_64.rpm`
        
        **Nota:** quando si utilizza `yum` per installare Tableau Server, tutti i pacchetti dipendenti vengono scaricati e installati automaticamente. Questo è il metodo consigliato per l’installazione di Tableau. Se la tua azienda non consente l’utilizzo di `yum` e devi effettuare l’installazione tramite `rpm -i`, dovrai installare anche tutti i pacchetti dipendenti separatamente.
    - In Ubuntu, esegui i seguenti comandi, dove `<version>` è nel formato principale-secondaria-manutenzione (ad esempio: `2019-2-5`):
        
        sudo apt-get update
        sudo apt-get upgrade
        sudo apt-get -y install gdebi-core
        sudo gdebi -n tableau-server-<version>\_amd64.deb
4. Passa alla directory `scripts`:
    
    cd /opt/tableau/tableau\_server/packages/scripts.<version\_code>/
5. Esegui il seguente script per avviare TSM:
    
    `sudo ./initialize-tsm --accepteula`
6. Una volta completata l’inizializzazione, chiudi la sessione del terminale:
    
    `exit` oppure `logout`

## Fase 2: attivare e registrare Tableau Server

Prima di poter configurare Tableau Server è necessario attivare una licenza e registrarsi. Per maggiori dettagli, consulta [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm).

1. Apri una sessione Bash e accedi con lo stesso account utilizzato in precedenza per eseguire `initialize-tsm`.
2. Attiva la licenza di Tableau Server. Esegui questo comando:
    
    `[tsm licenses](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm) activate -k <license_key>`
3. Registra Tableau Server. Genera un modello che puoi modificare eseguendo il comando:
    
    `[tsm register](https://help.tableau.com/current/server-linux/it-it/cli_register_tsm.htm) --template > /path/to/registration_file.json`
4. Apri un programma di modifica del testo, compila il file di registrazione, salvalo e quindi passalo con il comando seguente:
    
    `[tsm register](https://help.tableau.com/current/server-linux/it-it/cli_register_tsm.htm) --file /path/to/registration_file.json`

## Fase 3: configurare l’archivio identità locale

Devi configurare le impostazioni dell’archivio identità. Questa procedura semplifica l’installazione impostando l’archivio di identità per l’autenticazione locale. Le cartelle di lavoro esemplificative sono installate per impostazione predefinita. Per maggiori dettagli sulla personalizzazione di queste impostazioni predefinite, consulta [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm).

- Passa il file di configurazione con il comando seguente:
    
    ``[tsm settings](https://help.tableau.com/current/server-linux/it-it/cli_settings_tsm.htm) import -f `/opt/tableau/tableau_server/packages/scripts.<version_code>/`config.json``

## Fase 4: finalizzare l’installazione

I passaggi finali dell’installazione servono ad applicare le modifiche, inizializzare e avviare TSM e quindi creare l’account di amministrazione. Ulteriori informazioni su questi passaggi sono disponibili in [Configurare le impostazioni iniziali dei nodi](https://help.tableau.com/current/server-linux/it-it/config_general.htm).

1. Applica le configurazioni effettuate nei passaggi precedenti. Esegui questo comando:

`[tsm pending-changes](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm) apply`

3. Inizializza e avvia Tableau Server. Esegui questo comando:

`[tsm initialize](https://help.tableau.com/current/server-linux/it-it/cli_initialize_tsm.htm) --start-server --request-timeout 1800`

5. Creare l’account amministratore di Tableau Server. Esegui questo comando:
    
    `tabcmd [initialuser](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#initialu) --server 'localhost:80' --username 'admin' --password '<password>'`
    
    in cui `'<password>'` è una password complessa. Racchiudi la password e gli altri argomenti in virgolette singole.

Utilizza l’account `admin` creato per accedere alle pagine Web di amministrazione di Tableau Server. Vedi [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/sign_in_server_admin.htm).

## Fase 5: installare i driver PostgreSQL

Per convalidare che Tableau Server sia correttamente installato e in esecuzione e per rivedere le viste amministrative integrate, è necessario installare il driver PostgreSQL.

1. Scarica i driver di PostgreSQL dalla [pagina di download dei driver](https://www.tableau.com/it-it/support/drivers).
2. Copia il file .jar in questa cartella (potrebbe essere necessario crearla manualmente): `/opt/tableau/tableau_driver/jdbc`.
3. Riavvia TSM:
    
    `tsm restart`
4. Per convalidare l’installazione dei driver, passa a [Viste amministrative](https://help.tableau.com/current/server-linux/it-it/adminview.htm) in Tableau Server.