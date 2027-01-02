---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd4b43c5defb55c27cd84931f80d5489d2fb557a695dbb004b7addefb1d580e6
title: Installazione di Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-admin-installation.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-admin-installation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7598e1b13e2ad61b14f9076c5f76d0a9100c63e978844ba22a045a9640b2f58
description: Install the Tableau Resource Monitoring Tool RMT Server and Agent.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Installare lo Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool include due componenti: il server RMT e l’agente.

I prerequisiti di Resource Monitoring Tool e il server RMT devono essere installati su un hardware dedicato per garantire che dispongano delle risorse necessarie e che non vi siano conflitti per le risorse del computer con altri programmi o software. Questi non devono essere installati sul computer di Tableau Server, tranne in casi eccezionali (ad esempio, per scopi dimostrativi limitati in ambienti di non produzione).

Gli agenti sono installati in tutti i nodi di Tableau Server che desideri monitorare.

Il programma di installazione per Resource Monitoring Tool è disponibile sul [sito dei download di Advanced Management](https://www.tableau.com/it-it/support/releases/server-management). Scarica tutti i file che iniziano con **Tabrmt**.

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

## Cronologia delle versioni dell’installazione

In questa sezione sono indicate le modifiche significative al processo di installazione. Utilizza questa sezione per capire quali modifiche sono state apportate in base alla tua versione attuale e a quella a cui stai eseguendo l’upgrade.

- A partire dalla versione **2025.3.4**, un aggiornamento del programma di installazione di Windows ha leggermente modificato il flusso di lavoro. Le finestre di dialogo visualizzate potrebbero avere una formulazione leggermente diversa rispetto alle versioni precedenti e il percorso di installazione non predefinito può essere configurato dalla finestra di dialogo di benvenuto facendo clic su Options.
- A partire dalla versione **2022.3**, puoi scegliere di configurare il servizio di messaggistica RabbitMQ e il database PostgreSQL utilizzato da Resource Monitoring Tool su una piattaforma cloud. Attualmente, sono supportati AMQ di AWS per RabbitMQ e Amazon RDS per il database PostgreSQL. Con questa aggiunta, puoi scegliere di installare il repository e il servizio della coda di messaggi con il server RMT sullo stesso computer o separatamente sulla piattaforma AWS.
- A partire dalla versione **2020.4**, è possibile installare Resource Monitoring Tool nei computer Linux. In precedenza, l’installazione di Resource Monitoring Tool era supportata solo su computer Windows.

## Prima di installare Resource Monitoring Tool

- Esamina i requisiti e le istruzioni seguenti:
    - [Requisiti hardware minimi e consigliati per Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-min-hardware-req.htm)
    - [Elenco di controllo preinstallazione - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-install-checklist.htm)
    - Sono supportati i seguenti sistemi operativi:
        - Windows Server 2022 (a partire dalla versione 2023.3.1)
        - Windows Server 2016
        - Windows Server 2019
- Accertati che l’installazione di Tableau Server che stai per monitorare disponga della licenza di Advanced Management. Devi disporre di una licenza di Advanced Management valida per utilizzare Resource Monitoring Tool.
- Controlla le dimensioni dei log di Tableau Server. Dopo aver installato e configurato l’agente, Resource Monitoring Tool elabora i dati cronologici rilevanti dei log di Tableau Server prima che vengano visualizzati. Se è presente una grande quantità di dati di log cronologici, potrebbe essere necessario un po' di tempo per elaborare le informazioni, il che a sua volta potrebbe causare un ritardo nell’elaborazione degli eventi più recenti sul server.
    
    Se preferisci evitare il ritardo e non hai problemi a rinunciare ad avere informazioni cronologiche, attieniti alla procedura seguente per ripulire i file esistenti:
    
    - [Rimuovere file non necessari](https://help.tableau.com/current/server/it-it/maintenance_cleanup.htm) e valuta se archiviare i log con la funzione [Snapshot dei file di registro (archiviare file di registro)](https://help.tableau.com/current/server/it-it/logs_archive.htm) prima di rimuovere i file di log.
    
    **Nota:** i dati sulle prestazioni, come l’utilizzo della CPU e della memoria, non vengono raccolti utilizzando i dati di log cronologici. La raccolta avviene dopo l’installazione e la configurazione dell’agente, in modo che la pulizia dei dati cronologici non abbia effetto sui dati sulle prestazioni.
- Abilita l’utente predefinito di sola lettura per il repository di Tableau Server. Questo utente viene utilizzato durante l’installazione dell’agente dello Resource Monitoring Tool. **Questo è un requisito obbligatorio a partire dalla versione 2022.3.** Per maggiori informazioni, consulta [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).
- Stabilisci se desideri configurare il repository e il servizio della coda di messaggi esternamente a Resource Monitoring Tool.

### Architettura di installazione

Una panoramica generale della configurazione di Resource Monitoring Tool. Questo diagramma mostra due cluster Tableau Server monitorati dal server RMT.

![Diagramma che illustra le relazioni tra un server master e i cluster di server Tableau sia per la produzione che per lo sviluppo e i test.](/tableau/current/it-it/server/it-it/Img/rmt-setup-architecture.png)

Una vista dettagliata dei componenti di Resource Monitoring Tool installati nel server RMT e nell’agente.

![Diagramma che mostra i programmi e le dipendenze di Tableau Resource Monitoring Tool.](/tableau/current/it-it/server/it-it/Img/rmt-setup-architecture-details.png)

## Panoramica dell’installazione

Il server RMT può essere installato in entrambi i sistemi operativi e non dipende dal sistema operativo in cui è installato l’agente. Ciò significa che è possibile installare il server RMT e l’agente su sistemi operativi differenti.

Tuttavia, l’agente viene installato nei nodi del cluster Tableau Server, pertanto la scelta del sistema operativo per l’agente dipende dall’installazione di Tableau Server.

Puoi monitorare più cluster Tableau Server utilizzando la stessa istanza di Resource Monitoring Tool. Ogni cluster Tableau deve essere configurato come un ambiente distinto.

### Configurazione esterna

Il repository e il servizio della coda di messaggi possono essere entrambi ospitati all’esterno del server RMT sulla piattaforma AWS. Per ospitare il repository, utilizza l’istanza RDS di AWS, mentre per la coda di messaggi utilizza AMQ di AWS. Per maggiori dettagli sulla configurazione, le istruzioni passo passo e altri dettagli, consulta:

- [Repository esterno per Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-external-repo.htm)
- [Servizio esterno per la coda di messaggi (RabbitMQ) per Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-external-messagequeue.htm)

### Installazione su Windows

È possibile utilizzare l’interfaccia Web o la riga di comando per installare il server RMT e l’agente.

Ecco la procedura per l’installazione di Resource Monitoring Tool:

1. Installa il server RMT [tramite l’interfaccia Web](https://help.tableau.com/current/server/it-it/rmt-admin-master-install.htm) o [tramite la riga di comando](https://help.tableau.com/current/server/it-it/rmt-admin-master-install-cli.htm).
    
    Quando avvii il programma di installazione di Resource Monitoring Tool, questo installerà innanzitutto alcuni programmi necessari per l’esecuzione di Resource Monitoring Tool. I programmi installati sono RabbitMQ, Erlang e un database PostgreSQL dedicato. Il programma procederà quindi all’installazione del server RMT.
2. Installa l’agente [tramite l’interfaccia Web](https://help.tableau.com/current/server/it-it/rmt-admin-agent-install.htm) o [tramite la riga di comando](https://help.tableau.com/current/server/it-it/rmt-admin-agent-install-cli.htm).
    
    Installa l’agente su tutti i nodi di Tableau Server. L’agente invia informazioni sull’utilizzo e sulle prestazioni di Tableau Server al server RMT per il reporting.

### Antivirus

Si consiglia di escludere [File di log Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-admin-logs.htm) dalle scansioni antivirus. In questo modo le prestazioni vengono migliorate evitando conflitti quando Resource Monitoring Tool scrive nei file di log.

### HTTPS

Come procedura consigliata, è opportuno utilizzare HTTPS per proteggere le informazioni sensibili e le credenziali dell’utente.

L’impostazione **Richiedi HTTPS** nella configurazione di Tableau Server viene utilizzata per le comunicazioni tra gli utenti e il server RMT. Viene utilizzata anche quando si registra un agente. Le comunicazioni periodiche tra l’agente e il server RMT per la raccolta di dati vengono eseguite tramite Rabbit MQ.

Per impostazione predefinita, il server RMT viene installato con un certificato autofirmato e utilizza tale certificato per la comunicazione HTTPS, che include la comunicazione durante la registrazione dell’agente. Puoi utilizzare un tuo certificato per sostituire il certificato autofirmato. Questa operazione può essere eseguita durante l’installazione del server RMT nella pagina di configurazione del server o al termine dell’installazione. Nella sezione seguente sono descritti i requisiti:

#### Modalità e requisiti per i certificati SSL

Resource Monitoring Tool supporta le seguenti modalità di utilizzo dei certificati SSL:

- **Default:** questa modalità utilizza il certificato autofirmato predefinito fornito dal programma di installazione.
- **Store:** questa modalità consente di immettere l’identificazione personale di un certificato nell’archivio certificati di Windows.
- **Local:**questa modalità consente di specificare un certificato basato su file nella cartella `<installation directory>\config`. Per impostazione predefinita, è `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config`.

Se utilizzi un certificato personalizzato, puoi selezionare **Local** o **Store**.

- Se scegli l’opzione **Local**, il certificato, l’autorità di certificazione e le chiavi private devono essere disponibili nei file raggruppati o in un singolo file.
- Se scegli l’opzione **Store**, puoi archiviare in anticipo il certificato e l’identificazione personale e farvi riferimento durante l’installazione. Il certificato e la chiave privata devono essere compressi insieme e deve essere possibile farvi riferimento da un’unica identificazione personale. Il certificato compresso deve essere archiviato in un percorso specifico definito dai requisiti di .NET e documentato nel sito Web di Microsoft [qui](https://docs.microsoft.com/en-us/dotnet/api/system.security.cryptography.x509certificates.storename?view=netcore-3.1). Dopo aver importato il certificato nel computer, puoi utilizzarlo per configurare HTTPS.

Segui queste linee guida e requisiti per il certificato:

- Devi disporre di un certificato HTTPS (come X.509) per i domini appropriati. Dipende dai criteri di sicurezza locali e dai requisiti per i certificati. Ad esempio, se Resource Monitoring Tool utilizza un proxy passthrough CName o SSL, potrebbe essere necessario utilizzare un certificato SAN. Per più sottodomini, sono supportati i certificati con caratteri jolly.
- Resource Monitoring Tool supporta solo i formati PKCS #12 e PEM.
- Il server Web di Resource Monitoring Tool richiede un certificato e una chiave privata e, facoltativamente, una catena di attendibilità.
    
    La chiave privata può essere RSA o DSA.
    
    Questi elementi possono essere forniti in un singolo file o in file raggruppati.
    
    - Esempi di file singoli:
        - PKCS #12: un singolo file con estensione .pfx o .p12.
        - PEM: certificato con codifica PEM e chiave privata (più, facoltativamente, concatenamento delle CA intermedie fino alla CA radice) in un unico file con estensione .pem. Gli elementi nel file non devono essere in alcun ordine specifico.
    - Esempi di file raggruppati:
        - Certificato con codifica PEM in un file .crt o .cer PIÙ
        - Chiave privata con codifica PEM in un file .key PIÙ (facoltativo)
        - Autorità di certificazione con codifica PEM in uno o più file .ca

### Percorsi predefiniti di file e directory:

#### Server RMT:

- Directory di installazione: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master`
- File di configurazione: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config.json`
- Directory dei log: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\logs`

#### Agente:

- Directory di installazione: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent`
- Directory dei log: `C:\Program Files\Tableau\Tableau Resource Monitoring Tool\agent\logs`

## Chi può farlo

Per installare Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

- Autorizzazioni di amministratore sul computer in cui desideri installare Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.
- Account di amministratore per Resource Monitoring Tool.

## Fase successiva

Installa il server RMT:

- [Tramite l’interfaccia Web](https://help.tableau.com/current/server/it-it/rmt-admin-master-install.htm)
- [Tramite la riga di comando](https://help.tableau.com/current/server/it-it/rmt-admin-master-install-cli.htm)

## Altri articoli in questa sezione