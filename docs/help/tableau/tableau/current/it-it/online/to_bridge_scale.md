---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a43eadc5587cb233dff84041f08b2abcd796515f06eec1b146fa0c4030e2111
title: Pianificare la distribuzione di Bridge
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eb8e3ee60ef8baca85929af9c582e0dc6b8d1694914abebf6bf6965f0da3a35
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Pianificare la distribuzione di Bridge

In qualità di amministratore del sito, se stai configurando Tableau Bridge per la prima volta o eseguendo l’upgrade, ci sono una serie di suggerimenti, procedure consigliate e attività di pianificazione da seguire per ottimizzare Bridge per la tua organizzazione.

Per una panoramica generale di Bridge, consulta [Utilizzare Bridge per mantenere aggiornati i dati](https://help.tableau.com/current/online/it-it/qs_refresh_local_data.htm).

Prima di distribuire Bridge, esamina le informazioni seguenti per comprendere, in qualità di amministratore del sito, i diversi componenti di Bridge, il modo in cui tali componenti funzionano insieme e come influiscono sulla distribuzione di Bridge.

### Software Bridge

Bridge è un software standalone, fornito senza costi aggiuntivi, da utilizzare in combinazione con Tableau Cloud.Bridge è un thin client che viene installato dietro un firewall per abilitare la connettività tra i dati in una rete privata e Tableau Cloud.

Per sfruttare gli aggiornamenti più recenti per la sicurezza e le funzionalità, installa sempre la versione più recente del client Bridge dalla pagina [Download](https://www.tableau.com/it-it/support/releases/bridge).Per maggiori informazioni, consulta l’argomento [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm).

Nella maggior parte dei casi, dovrai eseguire la configurazione e la gestione di diversi client, o di pool di client, nell’organizzazione.

- I client possono essere registrati solo in un sito alla volta.
- Non è previsto alcun limite per il numero di client che possono essere registrati in un sito.

### Driver del database

Per facilitare la connettività tra i dati in una rete privata e Tableau Cloud, Bridge richiede dei driver per la comunicazione con alcuni database.Alcuni software driver vengono installati con il client.Altri software driver devono essere scaricati e installati separatamente.Per maggiori informazioni, consulta la sezione [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm#database-drivers) nell’argomento Installare Bridge.

### Pooling della capacità

Per impostazione predefinita, le attività di aggiornamento dei dati, le query live e le origini dati o le connessioni virtuali che utilizzano connessioni di estrazione aggiornate con le pianificazioni di aggiornamento Bridge vengono distribuite e sottoposte a bilanciamento del carico tra i client disponibili in un pool.Tableau Cloud invia ciascun processo a uno dei client connessi nel pool.Non puoi scegliere il client su cui eseguire un processo.I client visualizzati come **disconnessi** non ricevono processi.

| Attività di aggiornamento dei dati | Supporto per il pooling | Capacità di concorrenza |
| --- | --- | --- |
| Query live | Sì | 16 query live per client |
| Connessione di estrazione: pianificazione di aggiornamento di Bridge (origini dati pubblicate) | Sì | 10 aggiornamenti per client ([può essere configurato](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#poolcapacity)) |
| Connessione di estrazione - Pianificazione Bridge legacy | No |  1 aggiornamento per client |

Nota sulla concorrenza delle query live:

- La capacità di 16 query live per client è un’impostazione predefinita, non un’impostazione configurabile dal cliente.
- Quando un client raggiunge questo limite, eventuali richieste in entrata aggiuntive vengono messe in attesa in una coda su quel client specifico. Non vengono rifiutate né riassegnate o spostate in un altro client.
- Tableau Cloud effettua la selezione tra i client connessi presenti nel pool, indipendentemente dal carico di ciascuno in quel momento.
- Alla tua distribuzione viene applicato contemporaneamente anche un limite distinto per sito.

Bridge è progettato per la scalabilità verticale e orizzontale.Durante la configurazione della distribuzione di Bridge, tieni presente quanto segue:

- Per un pool di client più piccolo in esecuzione su computer con specifiche più elevate, ogni client può essere scalato in verticale per eseguire più processi di aggiornamento pianificati in parallelo.
- Per un pool di client più grande in esecuzione su computer con specifiche inferiori, anche se ogni client può eseguire meno processi di aggiornamento in parallelo, ogni client fornisce comunque velocità effettiva e capacità elevate per l’intero pool.

Per informazioni sulla capacità del sito Tableau, consulta [Capacità per i processi simultanei](https://help.tableau.com/current/online/it-it/to_site_capacity.htm#concurrent-jobs-capacity).

### Accesso ai dati e autenticazione

I dati sottostanti a cui si connette un’origine dati o una connessione virtuale spesso richiedono l’autenticazione.Se è necessaria l’autenticazione, il Publisher o il proprietario può specificare come ottenere le credenziali database.

Per le origini dati

Le opzioni di configurazione dell’autenticazione per le origini dati sono: Avvisa utente o Password incorporata.

Se l’origine dati è impostata su Avvisa utente, le credenziali database non vengono archiviate con la connessione.Ciò significa che un utente che apre l’origine dati (o la cartella di lavoro che utilizza l’origine dati) deve immettere le proprie credenziali del database per accedere ai dati.Se un’origine dati è impostata con la password incorporata, le credenziali del database vengono salvate con la connessione e utilizzate da chiunque acceda all’origine dati (o alla cartella di lavoro che utilizza l’origine dati).Per maggiori informazioni, consulta [Impostare credenziali per l’accesso ai dati pubblicati](https://help.tableau.com/current/pro/desktop/it-it/publishing_sharing_authentication.htm).

**Per le connessioni virtuali**

Le credenziali del database vengono archiviate con la connessione di una connessione virtuale e utilizzate da chiunque acceda alla connessione virtuale.

### Gestione dei contenuti

Nella maggior parte dei casi, l’amministratore del sito è il proprietario e gestisce i client Bridge.I proprietari dei contenuti gestiscono autonomamente le origini dati o le connessioni virtuali per attività che vanno dalla pubblicazione all’aggiornamento delle credenziali del database e alle pianificazioni di aggiornamento.

### Limiti di timeout

Tableau Cloud (non Bridge) applica un limite di timeout di 15 minuti.Questo limite, applicato per richiesta alle query live e agli aggiornamenti delle estrazioni delle origini dati incorporate (EDS), include il tempo di attesa eventualmente trascorso nella coda del client Bridge.Una sessione utente può durare complessivamente più a lungo perché può contenere diverse richieste singole.Il limite di 15 minuti non si applica agli aggiornamenti delle estrazioni delle origini dati pubblicate (PDS), che sono soggette a un timeout predefinito di 24 ore (configurabile dal client).

Quando viene raggiunto il limite di 15 minuti:

- Nell’interfaccia viene visualizzato un errore di timeout.
- Tableau Cloud interrompe l’attesa della risposta.ma non annulla né interrompe la query in esecuzione sul database sottostante.
- L’esecuzione della query sul database continua, consumando capacità del client Bridge, fino al completamento.
- Quando infine, dopo un certo ritardo, la query restituisce il risultato, questo viene scartato.

Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#timeout).

### Raccomandazioni per l'hardware

Nella tabella seguente sono illustrate linee guida relative all’hardware per gli ambienti virtuali che eseguono Bridge.Queste linee guida si basano sul numero di aggiornamenti simultanei che ogni client deve essere in grado di eseguire in parallelo.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Aggiornamenti in esecuzione in parallelo per client</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">SSD NVMe</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**Considerazioni sullo spazio su disco**

Lo spazio libero necessario è determinato dalla combinazione delle dimensioni delle estrazioni dati (i file .hyper) create in parallelo sul client Bridge.Questo processo è simile alla creazione di un’estrazione in Tableau Desktop, in cui il file di estrazione deve essere salvato temporaneamente su disco.

Per pianificare lo spazio su disco, calcola la dimensione massima delle origini dati che prevedi di aggiornare simultaneamente.Assicurati che l’unità di sistema disponga almeno della stessa quantità di spazio libero, più un buffer in cui ospitare i file temporanei.

Per Tableau Bridge su Windows, nella pianificazione è importante tenere conto dell’utilizzo temporaneo del disco.Consulta la sezione [Pianificazione dello spazio su disco per Windows](#disk-windows) più avanti.

**Ambienti virtuali**

Tutti i prodotti Tableau operano in ambienti virtualizzati quando sono configurati con il sistema operativo Windows sottostante appropriato e i requisiti hardware minimi.

- Amazon EC2
- Ambienti Citrix (non in streaming)
- Piattaforma Google Cloud
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Distribuzione in Linux

Per utilizzare Bridge in Linux, è necessario creare un’immagine Docker personalizzata, installare il pacchetto RPM e quindi eseguire Bridge dall’interno dell’immagine del contenitore.Il progetto Bridge per Linux è supportato in Red Hat e Amazon Linux.Per ulteriori informazioni, consulta [Installare Bridge per Linux per contenitori](https://help.tableau.com/current/online/it-it/to_bridge_linux_install.htm).

## **Distribuzione in Windows**

Tableau consiglia di installare il client Bridge in un computer protetto dal firewall.Esegui un solo client Bridge per computer e configuralo in modalità Servizio.Non eseguire più client sullo stesso computer,neanche accedendo da account utente Windows separati o con account Tableau Cloud diversi.In caso contrario, il client diventa instabile e possono verificarsi interruzioni impreviste dei servizi.

**Nota:** se sono in esecuzione più client con account utente Windows diversi, Tableau Cloud elenca ciascuno come client distinto aggiungendo un numero al nome del computer (ad esempio MYPC\_1), e tutti risultano connessi.Se riscontri questa situazione, disconnettiti e chiudi Bridge per tutti gli account utente secondari, per evitare conflitti con la tua distribuzione in **modalità Servizio**.

- Microsoft Windows 10 o versione successiva, 64 bit
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Nota**: Windows Server 2025 non è ancora supportato. Per maggiori informazioni, consulta l’articolo [Tableau Server Is Not Compatible With Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) nella Knowledge Base del prodotto.
- Le CPU devono supportare i set di istruzioni SSE4.2 e POPCNT

Per maggiori informazioni, consulta [Requisiti del client Windows](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#reqs).[Requisiti del client Windows](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#reqs)

### Pianificazione dello spazio su disco per Windows

La preoccupazione principale associata alla pianificazione dello spazio su disco quando si distribuisce Tableau Bridge su Windows è garantire che sia disponibile una quantità di spazio libero adeguata nell’unità di sistema (in genere C:), indipendentemente dalla posizione in cui è installata l’applicazione Tableau Bridge:

- Comportamento predefinito: a differenza di Tableau Server, che sposta tutti i propri file nell’unità di installazione scelta, il client Tableau Bridge utilizza le impostazioni predefinite del profilo Windows dell’utente che lo esegue.
- Percorso di utilizzo: la parte più significativa dello spazio su disco necessario per gli aggiornamenti delle estrazioni viene utilizzata dai file temporanei (TEMP/TMP) e dalla cartella Repository personale di Tableau Bridge.
- Dipendenza dall’unità di sistema: a meno che l’amministratore Windows non abbia modificato esplicitamente le impostazioni predefinite del profilo dell’utente, le directory TEMP e i profili utente risiedono nell’unità di sistema (ad esempio, C:), anche se il client Bridge è installato in un’unità separata (ad esempio, D:).

Verifica sempre che l’unità di sistema (C:) disponga di spazio libero su disco sufficiente per gestire i file temporanei generati durante la creazione dell’estrazione, poiché questo è il percorso predefinito per le cartelle TEMP/TMP.

### Account richiesti per Windows

Esistono due tipi di account necessari per la distribuzione di Bridge: un account di servizio Windows e un account di Tableau Cloud.

**Account di servizio Windows**

I client Bridge possono essere eseguiti in due modalità: Applicazione o Servizio.Per eseguire il client in modalità Servizio, è necessario un account di servizio Windows con il privilegio “accedi come utente”.La modalità Servizio consente al client di essere eseguito in modo continuo senza un utente connesso dedicato.La modalità Servizio è consigliata per supportare 1) le origini dati o le connessioni virtuali con connessioni live a dati in una rete privata e 2) il bilanciamento del carico (pooling) dei client.Per maggiori informazioni su ciascuna modalità, consulta [Informazioni sul client Bridge](https://help.tableau.com/current/online/it-it/to_bridge_client.htm).

**Nota:** è consigliabile eseguire non più di 10 client con un singolo account di servizio Windows.

**Account Tableau Cloud**

Tableau Cloud autentica il client in base all’utente che ha eseguito l’accesso e gestisce il client.Pertanto, un account amministratore del sito Tableau Cloud è necessario per eseguire alcune attività di gestione, come l’aggiunta o la rimozione di un client da un pool, sia nel client che nel sito Tableau Cloud.

Per gestire Bridge, è necessario uno dei ruoli del sito seguenti:

- Creator amministratore sito
- Explorer amministratore sito

I ruoli del sito non di amministratore, Creator ed Explorer possono pubblicare origini dati, aggiornare i dati e utilizzare Bridge per facilitare le connessioni live e di estrazione tra Tableau Cloud e dati di rete privata.Per pubblicare le connessioni virtuali e mantenere aggiornati i dati con Bridge, sono necessari un ruolo Creator o Explorer (autorizzato a pubblicare) e Data Management.

#### Capacità di pianificazione

Poiché i client Bridge possono essere facilmente connessi e disconnessi, è possibile sfruttare gli script per pianificare la capacità Bridge (ovvero il numero di computer client in esecuzione) in base ai carichi di lavoro previsti per l’aggiornamento dei dati.

Ad esempio, se i client Bridge vengono eseguiti su macchine virtuali in AWS, le seguenti risorse di AWS possono essere utili per iniziare la pianificazione: 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [How do I stop and start my instances using the AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [How do I stop and start Amazon EC2 instances at regular intervals using Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Nuova distribuzione di Bridge in Windows

Per distribuire Bridge, procedi come segue:

1. Per ogni computer accedi utilizzando l’account di servizio Windows e installa il client più recente.
2. Dopo l’installazione, accedi al client utilizzando le credenziali di amministratore del sito Tableau Cloud per assicurarti che il client sia [in esecuzione in modalità Servizio](https://help.tableau.com/current/online/it-it/to_bridge_client.htm) (attivata per impostazione predefinita).
3. Apri un browser, accedi a Tableau Cloud utilizzando le credenziali di amministratore del sito e passa alla pagina delle impostazioni di Bridge per verificare che:
    
    1. [I client installati siano collegati correttamente al sito.](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [I client fanno parte del pool di clienti.](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Monitora](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) le query live di Bridge utilizzando la vista amministratore Origini dati connesse a Bridge e aggiorna i processi dalla pagina Processi in Tableau Cloud.

## Eseguire l’upgrade di una distribuzione di Bridge esistente

Come con le versioni precedenti, i miglioramenti enterprise in questa versione sono progettati per completare la distribuzione Bridge esistente.Come nel caso di altre distribuzioni, è consigliabile procedere come segue.

**Note:** 

- I siti con pool predefiniti non possono essere configurati per l’accesso a una rete privata specifica.Per ridurre l’ambito di accesso di questo pool e abilitare funzionalità di pianificazione più avanzate, è consigliabile creare nuovi pool e mapparli a domini specifici.Per maggiori informazioni, consulta [Fase 2. Configurare un pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step2).
- Poiché i pool Bridge sono mappati e aggiornano i dati da domini specifici, è vivamente consigliabile aggiornare le origini dati di estrazione che contengono connessioni a più domini in uno dei seguenti modi:
    
    - Consolida le posizioni dei dati sottostanti in modo che le connessioni siano nello stesso dominio
    - Modifica il tipo di connessione di ciascuna connessione per l’utilizzo delle query live
    - Converti ogni connessione in un’origine dati
    - Configura le regole di routing con ambito progetto per indirizzare il traffico attraverso più domini.Per maggiori informazioni, consulta [Gestire le regole di routing](https://help.tableau.com/current/online/it-it/routing_rules.htm).
- Quando 1) si utilizza Tableau Desktop su un Mac, 2) si pubblica un’origine dati basata su file da una condivisione file di rete Windows, quindi 3) si configura una pianificazione di aggiornamento Bridge, gli aggiornamenti non riusciranno. Se l’origine dati basata su file è una risorsa aziendale critica per la tua organizzazione, prendi in considerazione la configurazione di una pianificazione Bridge legacy. Per maggiori informazioni, consulta [Impostare una pianificazione Bridge legacy](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#Set).
- Le origini dati esistenti, incluse tutte le origini dati basate su file, già configurate con pianificazioni Bridge legacy e associate a client specifici continueranno a funzionare come previsto. **Importante:** il supporto per le pianificazioni Bridge legacy verrà rimosso nella versione 2025.2. Per garantire una transizione senza problemi, è consigliabile utilizzare le pianificazioni di aggiornamento Bridge. Per maggiori informazioni, consulta [Eseguire la migrazione da pianificazioni Bridge legacy a pianificazioni di aggiornamento Bridge](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#migrate).

### Fasi dell’upgrade

1. Aggiungi i nuovi client.
2. Crea nuovi pool, mappa i domini a un pool e assegna i client della versione ai pool.
    
    Segui le procedure descritte in [Fase 2. Configurare un pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step2), [Fase 3. Configurare le regole di routing per i pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step3) e [Fase 4. Aggiungere i client a un pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step4).
3. Se disponi di pianificazioni legacy di Bridge, richiedi ai proprietari dell’origine dati di convertire le pianificazioni (legacy).Consulta [Eseguire la migrazione da pianificazioni Bridge legacy a pianificazioni di aggiornamento Bridge](https://help.tableau.com/current/online/it-it/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Importante:** per i proprietari delle origini dati è consigliabile iniziare il processo convertendo le pianificazioni di aggiornamento per le origini dati di estrazione, che sono meno critiche per le attività quotidiane.Ciò è dovuto al fatto che la conversione delle pianificazioni Bridge legacy in pianificazioni di aggiornamento Bridge eliminerà immediatamente le pianificazioni di aggiornamento esistenti.
4. Esegui l’upgrade dei client esistenti.Per maggiori informazioni, consulta [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm#upgrade).
5. Aggiungi i client esistenti a un pool.

Dopo l’upgrade, verifica che i client aggiornati siano in esecuzione come servizio Windows e quindi aggiungi tali client al pool.Per maggiori informazioni, consulta [Fase 4. Aggiungere i client a un pool](https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm#step4).

## Altri articoli in questa sezione