---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3dd690a2fb99f259090bd210abe54bc9862efd1c1f162c90c5fa4164e232a29
title: Configurazioni di base consigliate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server_baseline_config.md
canonical_url: https://help.tableau.com/current/server/it-it/server_baseline_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee4d13b5c9135617503e788e72ad2c119af5de38ba36e292ef1d74931c1e57a4
description: Understand recommended baseline configurations for Tableau Server deployments.
---
[Passa al contenuto principale](#main-content)

# Configurazioni di base consigliate

Per determinare la topologia (numero di nodi, numero di processi di Tableau Server) della distribuzione Tableau Server, considera queste variabili: l’ambiente, le origini dati e la gestione per consentire l’accesso ai dati in modalità self-service, il carico di lavoro e l’utilizzo. Tuttavia, potresti non disporre di informazioni sufficienti in merito a queste variabili quando distribuisci Tableau Server per la prima volta. In questo argomento vengono descritte tre architetture di base che possono essere utilizzate come punti di partenza per le installazioni di Tableau Server.

## Convalida del piano di distribuzione del server

Prima di iniziare a installare una nuova distribuzione di Tableau Server nella tua organizzazione, assicurati di valutare attentamente le opzioni a tua disposizione. Per la maggior parte delle organizzazioni, Tableau Cloudoffrirà una soluzione analitica più affidabile, funzionale ed economica rispetto a Tableau Server in self-hosting. Per informazioni sulla validità di Tableau Cloud per la tua organizzazione, consulta il post di blog [Should I move my analytics to the cloud?](https://www.tableau.com/it-it/blog/should-i-move-my-analytics-cloud)

Stai già eseguendo Tableau Server e vuoi eseguire la migrazione a Tableau Cloud? Vedi [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm).

## Raccomandazioni hardware per le installazioni di produzione

Le raccomandazioni hardware per le installazioni Tableau Server di produzione riportate di seguito sono basate sull’hardware utilizzato dal team di Tableau per testare la scalabilità di Tableau Server. Ti consigliamo di usare questi suggerimenti come punti di partenza per le distribuzioni di produzione. Per le distribuzioni proof-of-concept (PoC), è consigliabile utilizzare Tableau Cloud. Per maggiori informazioni, consulta [Requisiti hardware minimi per l’installazione](https://help.tableau.com/current/server/it-it/server_hardware_min.htm#MinReq).

<table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Tipo di installazione</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processore</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Spazio libero su disco</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Nodo singolo</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 bit (chipset x86_64)</li><li>È necessario il supporto per i set di istruzioni SSE4.2 e POPCNT</li><li>I processori basati su ARM non sono supportati</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 core (16 vCPU), 2,0 GHz o superiore</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versione 2022.3 e successive:</p><ul><li>128 GB</li></ul><p>Dalla versione 2021.4.0 alla versione 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versione 2021.3.x e precedenti:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>500 GB - 1 TB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Se aggiungi Tableau Prep Conductor all’installazione del server di Tableau Server, consigliamo di aggiungere un secondo nodo e di dedicarlo all’esecuzione di Tableau Server Prep Conductor. Questo nodo deve avere un minimo di 4 core (8 vCPU) e 16 GB di RAM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Memoria di swap consigliata: impostazione predefinita del file di paging di Windows. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implementazioni multi-nodo e aziendali</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Contatta Tableau per informazioni tecniche.</p><p>I nodi devono soddisfare o superare i suggerimenti hardware minimi, tranne:</p><ul><li><p>Nodi dedicati di Gestione componenti in background che eseguono fino a due istanze del componente in background, mentre 4 core potrebbero essere accettabili.</p></li><li><p>Nodo dedicato per Tableau Conductor Prep: minimo 4 core (8 vCPU) e 16 GB di RAM.</p></li><li><p>Nodo dedicato per gateway indipendente: minimo 2 core (4 vCPU), 8 GB di RAM e 100 GB di spazio libero su disco.</p></li></ul></td></tr></tbody></table>

**Nota:** per le distribuzioni che usano macchine virtuali, Tableau consiglia un’affinità della CPU dedicata. Se esegui Tableau Server in un ambiente virtuale, utilizza le migliori pratiche dell’host della macchina virtuale per l’allocazione delle vCPU in relazione al numero di core fisici della CPU sull’host della macchina virtuale. Tipicamente 2 vCPU = 1 core fisico per Tableau Server. Ad esempio, per le installazioni AWS, il requisito minimo di 4 core è equivalente a 8 vCPU AWS. Analogamente, segui le procedure consigliate fornite dal provider di infrastrutture virtuali per verificare che Tableau Server disponga dell’accesso alle risorse di calcolo, di memoria e di dati appropriati. Se stai installando Tableau Server in un ambiente virtuale o in una distribuzione basata su cloud, vedi la sezione [Macchine virtuali e distribuzioni cloud pubbliche](#virtual_and_cloud) più avanti in questo argomento.

### Stimare lo spazio su disco

Sono molti i fattori che influenzano i requisiti di spazio su disco, tra cui la pubblicazione o meno di estrazioni, flussi e il numero di cartelle di lavoro su Tableau Server. Per maggiori informazioni, vedi [Requisiti di spazio su disco](https://help.tableau.com/current/server/it-it/requ_diskspace.htm).

## Configurazioni di base

- [Installazioni di un singolo server](#single_server)
- [Installazione a due nodi specializzata per ambienti con utilizzo intensivo delle estrazioni](#two_node_extract_heavy)
- [Installazione a due nodi specializzata per ambienti con utilizzo di flussi](#two-node_flow_heavy)
- [Installazioni a disponibilità elevata (HA)](#ha)

### Installazioni di un singolo server

#### Suggerimenti

Ti consigliamo di utilizzare un solo computer per installare Tableau Server per le distribuzioni iniziali con un utilizzo limitato e non mission critical. Le installazioni di un singolo server possono anche essere estese all’installazione multi-nodo man mano che il carico di lavoro aumenta.

Di seguito sono indicate alcune istanze in cui una singola installazione server potrebbe non essere adatta:

- Se il sistema è considerato mission critical e deve essere estremamente disponibile. La disponibilità elevata sta per ridurre il tempo di inattività del sistema. Si ottiene eliminando singoli punti di guasto e disponendo di un meccanismo di failover affidabile. Tableau Server richiede una configurazione minima di tre nodi per fornire ridondanza ed eliminare i singoli punti di guasto. Si tratta di uno dei motivi principali per passare a una configurazione multi-nodo.
- Se hai molti utenti attivi e molti aggiornamenti estrazioni, i due tipi di carichi possono essere in competizione per le stesse risorse sulla macchina. In uno scenario di questo tipo, una configurazione del singolo server potrebbe non essere l’opzione giusta, in quanto potrebbero essere necessari ulteriori nodi specializzati per isolare i diversi carichi di lavoro.

**Nota:** gli utenti attivi rappresentano le richieste interattive e simultanee presentate a Tableau Server, tra cui il consumo di dashboard su un computer portatile o dispositivo mobile, il Web authoring, la connessione e l’esecuzione di query di origine dati pubblicata.

#### Configurazione del server

![Diagramma della topologia per Tableau Server con nodo singolo](/tableau/current/it-it/server/it-it/Img/baseline_config_onenode1.png)

- Nodo del server singolo autonomo con tutti i processi installati in un computer.
- Per impostazione predefinita, il programma di installazione di Tableau Server configura il numero di istanze del processo in base all’hardware del computer. Ti consigliamo di mantenere la configurazione predefinita come punto iniziale. Di seguito sono riportati i processi per un computer a 8 core.
    
    - VizQL Server: impostato su 2 istanze (calcolo predefinito: numero di core fisici diviso per 4, fino a un massimo di 4).
    - Gestione componenti in background, Cache Server e Data Server: impostati su 2 istanze.
    - Per tutti gli altri processi, viene installata una sola istanza del processo, indipendentemente dall’hardware.

**Nota:** un’istanza di Tableau Prep Conductor viene configurata automaticamente con Gestione componenti in background quando il codice prodotto Data Management è attivato sul server. Tuttavia, è consigliabile disporre di un nodo dedicato a Tableau Prep Conductor. Se prevedi di avere flussi sul tuo Tableau Server, ti consigliamo di utilizzare due o più nodi e dedicare uno di essi esclusivamente all’esecuzione dei flussi. La configurazione di esempio descritta sopra non include Tableau Prep Conductor perché si tratta di un server a singolo nodo.

## Installazioni multi-nodo

L’esecuzione di Tableau Server su più computer è denominata installazione multi-nodo o cluster. Sono diversi i motivi per cui potresti dover disporre di un’installazione multi-nodo. Ad esempio, potresti avere ambienti con utilizzo intensivo delle estrazioni, il che può significare dedicare alcune risorse hardware al processo di Gestione componenti in background. Per i sistemi con requisiti di disponibilità elevata, avrai bisogno di un ambiente multi-nodo con almeno tre nodi.

### Installazione a due nodi specializzata per ambienti con utilizzo intensivo delle estrazioni

#### Suggerimenti

Avvia una configurazione di nodo quando disponi delle condizioni seguenti:

- **Ambiente con utilizzo intensivo delle estrazioni:** la maggior parte delle tue origini dati sono estrazioni. In presenza di un numero esiguo di estrazioni estremamente grandi la tua distribuzione potrebbe essere reindirizzata in questa categoria, così come nel caso di svariate e piccole estrazioni.
- **Aggiornamento estrazioni frequenti**: aggiornare un’estrazione è un compito che richiede molta CPU. Le distribuzioni in cui le estrazioni sono spesso aggiornate (ad esempio, più volte al giorno durante l’orario di lavoro) hanno spesso una maggiore enfasi sul processo in background, che gestisce le attività di aggiornamento.

**Importante:** le configurazioni a due nodi non soddisfano i requisiti minimi di disponibilità elevata. Se necessiti di un sistema a disponibilità elevata, vedi [Installazioni a disponibilità elevata (HA)](#ha).

#### Configurazione del server

![Diagramma della topologia di un sistema Tableau Server a due nodi con processo Gestione componenti in background isolato sul secondo nodo](/tableau/current/it-it/server/it-it/Img/baseline_config_twonode_backgrounder_tsm1.png)

- Sul nodo iniziale, installa tutti i processi ad eccezione di Gestione componenti in background. Di seguito è riportato il numero di istanze dei processi per un computer a 8 core:
    
    - VizQL Server: impostato su 2 istanze (calcolo predefinito: numero di core fisici diviso per 4, fino a un massimo di 4).
    - Cache Server e Data Server: impostati su 2 istanze. Un’istanza di Chiedilo ai dati viene configurata automaticamente sul nodo che dispone di Data Server.
    
    - Server di indicizzazione e ricerca: la memoria di Server di indicizzazione e ricerca può essere configurata per migliorare le prestazioni utilizzando l’opzione di configurazione di TSM `indexandsearchserver.vmopts`. Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm).
    - Per tutti gli altri processi, viene installata una sola istanza del processo, indipendentemente dall’hardware. Un’istanza del contenitore per microservizi interattivi è installata su un nodo con abilitato Server applicazioni, mentre un’istanza del contenitore per microservizi non interattivi è installata su un nodo con abilitato Gestione componenti in background.
- Isola Gestione componenti in background sul nodo aggiuntivo. Per calcolare il numero minimo di processi di Gestione componenti in background da eseguire su questo nodo, dividi il numero totale di core fisici del computer per 4. Per calcolare il numero massimo, dividi i core fisici totali del computer per 2. Nell’esempio mostrato in precedenza, entrambi i nodi sono su macchine con 8 core fisici. Quando installi Gestione componenti in background, Tableau Server installa automaticamente un’istanza del motore dati.

**Nota:** questa configurazione presuppone che su Tableau Server non sia abilitato Tableau Prep Conductor. Se stai utilizzando Tableau Prep Conductor per pianificare e gestire i flussi e disponi di un ambiente con utilizzo intensivo di estrazioni, o devi supportare i flussi con carichi di lavoro intensi, è consigliabile avere almeno 3 nodi e utilizzare la configurazione a 3 nodi descritta più avanti in questo argomento.

Durante il monitoraggio e la raccolta dei dati relativi alle prestazioni e all’utilizzo, puoi perfezionare e configurare il numero di istanze per tali processi. Ad esempio, sul nodo dedicato all’esecuzione del componente in background, puoi impostare il numero di componenti in background su quello minimo consigliato (numero totale di core diviso per quattro) e aumentare il numero di processi del componente in background in un secondo momento se scopri che:

- Gli aggiornamenti estrazioni richiedono molto tempo per il completamento
- Le sottoscrizioni e gli avvisi non vengono completati in tempo

Per i nodi dedicati di Gestione componenti in background o Tableau Prep Conductor, a seconda del carico di lavoro e delle risorse di sistema, potrebbe essere necessario aumentare o diminuire il numero di istanze di gestione componenti in background o Tableau Prep Conductor. L’adeguamento del numero di queste istanze può avere un impatto positivo e negativo sulle prestazioni del nodo. È tua responsabilità monitorare attentamente le risorse di RAM e CPU e altri aspetti di Tableau Server per determinare la configurazione migliore per il tuo ambiente e i tuoi carichi di lavoro. I suggerimenti qui descritti sono punti di partenza pensati per gestire il caso d'uso medio e potrebbero non essere adatti alle tue esigenze specifiche. Se hai bisogno di ulteriore assistenza, contatta i [Servizi di consulenza di Tableau](https://www.tableau.com/it-it/resources/teams-organizations/professional-services).

Per ulteriori informazioni sull’ottimizzazione delle prestazioni, vedi [Ottimizzazione delle prestazioni](https://help.tableau.com/current/server/it-it/perf_tuning.htm).

### Installazione a due nodi specializzata per ambienti con utilizzo di flussi

Inizia con una configurazione a due nodi se prevedi di pubblicare, programmare e gestire flussi sul tuo Tableau Server.

**Importante:** le configurazioni a due nodi non soddisfano i requisiti minimi di disponibilità elevata. Se necessiti di un sistema a disponibilità elevata, vedi [Installazioni a disponibilità elevata (HA)](#ha).

#### Configurazione del server

![Diagramma della topologia a due nodi di Tableau Server con un secondo nodo dedicato per Prep Conductor. ](/tableau/current/it-it/server/it-it/Img/baseline_config_twonode_prepconductor1.png)

- Sul nodo iniziale, installa tutti i processi. Di seguito è riportato il numero di istanze dei processi per un computer a 8 core:
    
    - VizQL Server: impostato su 2 istanze (calcolo predefinito: numero di core fisici diviso per 4, fino a un massimo di 4).
    - Cache Server e Data Server: impostati su 2 istanze. Un’istanza di Chiedilo ai dati viene configurata automaticamente sul nodo che dispone di Data Server.
    - Gestione componenti in background: minimo 2, massimo 4. Il diagramma sopra riportato mostra il massimo per un nodo di 8 core. Tableau Prep Conductor è automaticamente configurato sul nodo in cui hai installato la gestione componenti in background. Sul nodo iniziale, imposta il ruolo del nodo di Gestione componenti in background per eseguire tutti i tipi di processo, compresi i flussi, utilizzando la configurazione `tsm topology set-node-role` di tsm. Per maggiori informazioni, consulta il paragrafo [tsm topology set-node-role](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMSetNodeRole).
    - Server di indicizzazione e ricerca: la memoria di Server di indicizzazione e ricerca è configurata per impostazione predefinita su 1 GB e può essere regolata per migliorare le prestazioni utilizzando l’opzione di configurazione di TSM `indexandsearchserver.vmopts`. Per maggiori informazioni, consulta [Opzioni di tsm configuration set](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm).
    - Per tutti gli altri processi, viene installata una sola istanza del processo, indipendentemente dall’hardware. Un’istanza del contenitore per microservizi interattivi è installata su un nodo con abilitato Server applicazioni, mentre un’istanza del contenitore per microservizi non interattivi è installata su un nodo con abilitato Gestione componenti in background.
- Sul secondo nodo, configura la gestione componenti in background e Tableau Prep Conductor per supportare i flussi.
    
    - Isola la gestione componenti in background sul nodo aggiuntivo e configurala per eseguire solo i flussi. Utilizza il comando tsm `tsm topology set-node-role` per configurare questa impostazione. Per maggiori informazioni, consulta il paragrafo [tsm topology set-node-role](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMSetNodeRole).

**Nota**: se disponi di un ambiente a utilizzo elevato di estrazioni e pianifichi e gestisci i flussi sul server, o devi supportare i flussi con carichi di lavoro intensi, è consigliabile utilizzare la configurazione a 3 nodi descritta di seguito.

### Installazioni a disponibilità elevata (HA)

#### Suggerimenti

Un’installazione a disponibilità elevata (HA) di Tableau Server è un’installazione distribuita progettata per massimizzare la disponibilità di Tableau Server. La disponibilità elevata indica che il sistema è disponibile con un tempo di inattività minimo. Per creare la ridondanza per gli elementi correlati alle installazioni a disponibilità elevata (HA) come il repository, la ridondanza dei file e il failover, devi disporre di **almeno tre nodi**. La tolleranza per il tempo di inattività varia per ogni organizzazione e dipende dagli SLA stabiliti nell’organizzazione.

La disponibilità elevata viene ottenuta eliminando i singoli punti di errore, rilevando errori e impostando un sistema di failover affidabile. Le installazioni a disponibilità elevata (HA) in Tableau Server sono ricavate principalmente da:

- Ridondanza dei file con più istanze di Archivio file/Motore dati.
- Repository attivo/passivo tra due nodi.
- Server di indicizzazione e ricerca su tutti e tre i nodi.
- Aggiunta di carichi bilanciati esterni per assicurarsi che l’installazione sia affidabile in caso di guasti Gateway e che le richieste vengano indirizzate solo ai processi Gateway funzionanti.

#### Configurazione del server

Configurazione a tre nodi:

![Topologia di base a tre nodi a disponibilità elevata per Tableau Server](/tableau/current/it-it/server/it-it/Img/baseline_config_ha_tsm1.png)

- Per creare la ridondanza, è necessario che tu aggiunga ulteriori nodi per ospitare istanze del repository e dei processi di Archivio file/Motore dati. Puoi aggiungere istanze di altri processi, comprese le istanze multiple di un processo su un nodo.
- Per generare ridondanza per il tipo di processi di Gestione componenti in background, fai in modo che uno dei nodi (il nodo iniziale in questo esempio) esegua tutti i tipi di processi. Gestione componenti in background esegue tutti i tipi di processi per impostazione predefinita. Imposta Gestione componenti in background su uno dei nodi aggiuntivi in modo che esegua solo i flussi. Imposta l’altro nodo aggiuntivo per l’esecuzione di tutti i processi ad eccezione dei flussi.
- Il corretto funzionamento di Tableau Server dipende dal funzionamento del servizio di coordinamento. Per installazioni di server di tre o più nodi, è consigliabile aggiungere ulteriori istanze del servizio di coordinamento distribuendo un nuovo insieme di servizi di coordinamento. Questo garantisce la ridondanza e una migliore disponibilità nel caso in cui si verifichino problemi con un’istanza del servizio. Per ulteriori informazioni, vedi [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server/it-it/distrib_ha_zk.htm).
- La memoria di Server di indicizzazione e ricerca viene aggiunta a tutti e tre i nodi per la ridondanza e può essere regolata per migliorare le prestazioni utilizzando l’opzione di configurazione di TSM `indexandsearchserver.vmopts`. Per maggiori informazioni, consulta [indexandsearchserver.vmopts](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#indexandsearchserver).
- Per ridurre la vulnerabilità del sistema, puoi eseguire più gateway e istanze aggiuntive di alcuni dei processi server. Per questa configurazione è necessario un numero minimo di tre computer.
- Il repository è stato inoltre spostato dal nodo iniziale a uno dei nodi aggiuntivi e all’altro nodo è stata aggiunta una seconda istanza passiva.
- Un’istanza del contenitore per microservizi interattivi è installata su un nodo con abilitato Server applicazioni, mentre un’istanza del contenitore per microservizi non interattivi è installata su un nodo con abilitato Gestione componenti in background.
    
    Per i nodi dedicati di Gestione componenti in background o Tableau Prep Conductor, a seconda del carico di lavoro e delle risorse di sistema, potrebbe essere necessario aumentare o diminuire il numero di istanze di gestione componenti in background o Tableau Prep Conductor. L’adeguamento del numero di queste istanze sul nodo può avere un impatto positivo e negativo sulle prestazioni del nodo. È tua responsabilità monitorare attentamente le risorse di RAM e CPU e altri aspetti di Tableau Server per determinare la configurazione migliore per il tuo ambiente e i tuoi carichi di lavoro. I suggerimenti qui descritti sono punti di partenza pensati per gestire il caso d'uso medio e potrebbero non essere adatti alle tue esigenze specifiche. Se hai bisogno di ulteriore assistenza, contatta i [Servizi di consulenza di Tableau](https://www.tableau.com/it-it/resources/teams-organizations/professional-services).

**NOTA:** in alcune circostanze potresti voler limitare i processi in esecuzione nel nodo iniziale. Tra i motivi per l’esecuzione di questa operazione sono inclusi il minor numero possibile di processi nel nodo per limitare le richieste di elaborazione nel nodo. Puoi inoltre rimuovere dal nodo i processi di Tableau Server con licenza se disponi di una licenza basata su core e non desideri che i core iniziali del nodo penalizzino il core principale. Per ulteriori informazioni sui processi con licenza Tableau Server, vedi [Processi di Tableau Server](https://help.tableau.com/current/server/it-it/processes.htm) dal nodo.

### Macchine virtuali e distribuzioni cloud pubbliche

In generale, le considerazioni e i suggerimenti descritti in questo argomento si applicano all’ambiente virtuale e alle distribuzioni cloud.

Se esegui Tableau Server in un ambiente virtuale, utilizza le migliori pratiche dell’host della macchina virtuale per l’allocazione delle vCPU in relazione al numero di core fisici della CPU sull’host della macchina virtuale. Tipicamente 2 vCPU = 1 core fisico per Tableau Server. Ad esempio, per le installazioni AWS, il requisito minimo di 4 core è equivalente a 8 vCPU AWS.

Per ulteriori informazioni sulle distribuzioni basate su cloud, vedi:

- [Self-hosting di Tableau Server in un servizio cloud pubblico](https://help.tableau.com/current/server/it-it/ts_tableau_server_cloud_overview.htm).

## Oltre le configurazioni di base

Se stai progettando un sistema la cui configurazione supera i limiti documentati in questa pagina, contatta i [Servizi professionali di Tableau](https://www.tableau.com/it-it/support/consulting).

#### Considerazioni sui picchi di utilizzo di VizQL

Per garantire prestazioni ottimali per Tableau Server, è consigliabile isolare il repository su un nodo dedicato nella tua distribuzione. Se disponi di una licenza Advanced Management, valuta la possibilità di eseguire il repository come database esterno.

Se la tua organizzazione ha un carico di picco di oltre 1.000 sessioni VizQL all’ora, è anche consigliabile eseguire Tableau Server su Linux. In questo scenario, le sessioni VizQL fanno riferimento a qualsiasi azione dell’utente che visualizza o genera visualizzazioni da Tableau Server.

Per maggiori informazioni, consulta [Repository esterno di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_external_repo.htm).

#### Considerazioni sul ripristino di emergenza

Mentre le installazioni a disponibilità elevata riducono il tempo di inattività, potresti ancora incorrere in errori in caso di problemi di emergenza o hardware. Oltre alle considerazioni precedenti, dovresti valutare l’importanza del ripristino di emergenza nell’organizzazione e pianificare una distribuzione che consenta di soddisfare gli obiettivi e gli obiettivi del ripristino di emergenza.

Quando pianifichi il ripristino di emergenza (DR) nell’ambiente Tableau, sono due i fattori principali da considerare:

- Obiettivo del tempo di ripristino (RTO), una misura del tempo di inattività che l’azienda può accettare prima di un ripristino completo.
    
    - Influenza la frequenza con cui ripristini i backup in un cluster alternativo e la quantità di investimenti infrastrutturali.
- Obiettivo del punto di ripristino (RPO), una misura della quantità di perdita di dati che l’azienda può tollerare.
    
    - Influenza la frequenza con cui è necessario che tu esegua i backup del sistema.
    - Per Tableau Server l’RPO non può essere minore del tempo necessario per un backup completo del server.

Nel diagramma seguente viene illustrato come pianificare un intervallo di requisiti del tempo di ripristino (RTO):

![Diagramma con le indicazioni per pianificare i requisiti degli obiettivi del tempo di ripristino.](/tableau/current/it-it/server/it-it/Img/baseline_config_dr.png)

#### Scalabilità di Tableau Server

Queste configurazioni di base potrebbero non essere sufficienti per le esigenze di modifica e di aumento e potresti dover ridimensionare Tableau Server oltre queste configurazioni. Come altre piattaforme aziendali, Tableau Server è scalabile aggiungendo processore, memoria e spazio su disco ai nodi esistenti e scalabile aggiungendo più nodi a un cluster. Tuttavia, la scalabilità e le prestazioni dipendono ampiamente da sistemi esterni e dall’attività dell’utente. La configurazione di Tableau Server può essere diversa a seconda dei requisiti e delle variabili:

![Diagramma che illustra i fattori che influiscono sulle prestazioni del database, tra cui ambiente, dati, carico di lavoro e utilizzo.](/tableau/current/it-it/server/it-it/Img/baseline_config_variables.png)

Per maggiori informazioni sulla scalabilità di Tableau Server e sulle variabili che influiscono sulla scalabilità, consulta [White paper sulla scalabilità di Tableau Server](https://www.tableau.com/it-it/learn/whitepapers/tableau-server-scalability-10-5) .