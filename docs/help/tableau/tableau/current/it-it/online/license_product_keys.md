---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1452375aaf1c461bb79a31c49bcdbbc1bea1fca5faaf59f698156023e6823ef2
title: Informazioni sui modelli di licenza
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/it-it/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 067f3e9fd84c22dbe8fcdc400595faa1b762d7e01cc5f7a80ae68821b83a61ba
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Passa al contenuto principale](#main-content)

# Informazioni sui modelli di licenza

In questo argomento vengono descritti i diversi modelli di licenza e i codici prodotto o abbonamenti ad essi associati. Un’utile visualizzazione di come sono rappresentati i codici prodotto e gli abbonamenti in Tableau Cloud è disponibile nel [Portale clienti di Tableau](http://customer.tableausoftware.com/).

Quando visualizzi i codici prodotto utilizzando il Portale clienti di Tableau (Tableau Desktop e Tableau Prep Builder), osserva i prefissi specifici del prodotto.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Prefisso del codice prodotto</td><td>Descrizione</td></tr><tr><td>TC</td><td>Codice prodotto Creator di Tableau, può essere utilizzato per attivare o disattivare <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>Codice prodotto di <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, può essere utilizzato per attivare o disattivare soltanto <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Si tratta di un codice prodotto legacy che non viene più venduto o fornito.</td></tr></tbody></table>

## Modelli con licenze a termine

Il modello con licenze a termine di Tableau è definito dalla metrica che consente l’utilizzo di Tableau Cloud. Le licenze a termine sono definite anche licenze d’abbonamento. Tableau attualmente vende l’accesso a Tableau Cloud con licenze d’abbonamento. Nel modello con licenze d’abbonamento, i clienti pagano un abbonamento annuale. Se l’abbonamento scade, il software smetterà di funzionare.

Le licenze in abbonamento di Tableau Cloud sono basate sui ruoli, su core o sulla capacità. È possibile acquistare un singolo codice di licenza con tutti i ruoli e le funzionalità. Questa licenza è chiamata licenza in abbonamento aggiornabile (Updatable Subscription License, USL). Per rappresentare l’intero acquisto, è sufficiente attivare un solo codice su Tableau Cloud.

- Una _licenza basata sui ruoli_ consente di aggiungere utenti in base alle licenze disponibili di ciascun tipo di ruolo.
- Una licenza _basata sull’utilizzo_ non impone limitazioni al numero di account utente Viewer in Tableau Cloud. Invece, la licenza è per utilizzo, più specificamente per impressioni analitiche. Una _licenza basata sull’utilizzo di Embedded Analytics_ è uno dei tipi di licenza basati sull’utilizzo.
- Una _licenza basata sulla capacità_ offre un numero illimitato di utenti Viewer per Tableau Cloud, sostituendo le licenze Viewer per utente per mese. Invece di pagare per ogni Viewer, acquisti unità di capacità che definiscono la quantità di utilizzo simultaneo che la tua distribuzione può supportare. È necessaria la distribuzione di almeno una licenza Creator. Gli utenti Creator ed Explorer continuano a essere concessi in licenza per utente per mese.

### Modello con licenze basate sui ruoli

Tableau offre licenze a termine basate sui ruoli che garantiscono una vasta gamma di funzionalità a varie soglie di prezzo. Sono disponibili quattro tipi di licenze a termine basate sui ruoli: Display, Viewer, Explorer e Creator.

- Le _licenze Display_ consentono agli utenti di condividere e visualizzare il contenuto di Tableau con un vasto pubblico interno di utenti che utilizzano le dashboard attraverso visualizzazioni condivise senza interazione. Non esiste un ruolo del sito separato per le licenze Display; quando utilizzano una licenza Display, gli amministratori creano un account di accesso dedicato per ciascuna posizione Display concessa in licenza, diverso dall’account di accesso di un utente individuale, e assegnano il ruolo del sito massimo di Viewer.
- Le _licenze Viewer_ consentono agli utenti di visualizzare e interagire con le cartelle di lavoro in Tableau Cloud. Le licenze Viewer consentono inoltre agli utenti di accedere a Tableau Mobile, aggiungere commenti alle cartelle di lavoro, esportare elementi grafici in vari formati, scaricare dati di riepilogo delle cartelle di lavoro, creare sottoscrizioni per se stessi e ricevere avvisi basati sui dati.
- Le _licenze Explorer_ sono simili alle licenze basate sugli utenti disponibili nelle versioni precedenti di Tableau Cloud e includono le funzionalità offerte con le licenze Viewer, oltre a funzionalità aggiuntive. Una licenza Explorer consente l’accesso alle funzionalità di creazione delle cartelle di lavoro tramite un Web browser e a un insieme completo di caratteristiche di collaborazione.
- Le _licenze Creator_ offrono un’ampia gamma di funzionalità per l’utilizzo di Tableau Cloud e consentono inoltre di utilizzare Tableau Desktop e Tableau Prep Builder. Una licenza Creator consente tutte le funzionalità disponibili con la licenza Explorer, nonché le seguenti funzionalità quando utilizzi Tableau Cloud:
    - Creare e pubblicare nuove cartelle di lavoro da una nuova origine dati.
    - Modificare le origini dati incorporate nel riquadro Dati.
    - Creare e pubblicare nuove connessioni dati.
    - Utilizza l’attivazione gestione delle licenze basata sull’accesso su Tableau Desktop e Tableau Prep Builder.

### Modello con licenze basate sull’utilizzo

In un modello con licenze basato sull’utilizzo, agli Usage Viewer viene concessa una licenza in base all’utilizzo misurato in impressioni analitiche, mentre i Creator ed Explorer sono definiti in base all’utente.

Un’impressione analitica viene generata quando uno Usage Viewer (che deve essere un Viewer esterno all’organizzazione) accede a una o più analisi incorporate nell’applicazione esterna (o ad essa correlate) oppure a una metrica di Pulse. Ad esempio, quando un Viewer esegue le seguenti azioni:

- Caricamento di una dashboard.
- Caricamento di un foglio di lavoro.
- Download o esportazione di una visualizzazione (dashboard o foglio di lavoro) come un’immagine, PDF, PowerPoint o cartella di lavoro di Tableau tramite l’API o l’interfaccia utente.
- Ricezione di un abbonamento.
- Richieste riuscite di informazioni dettagliate su Pulse. Una richiesta di dettagli riuscita può avvenire da parte di utenti che interagiscono con l’interfaccia di Pulse all’interno di Tableau o da scenari incorporati in cui un’applicazione esterna effettua richieste all’API per le informazioni dettagliate di Pulse.
- Ottenere una risposta da una richiesta di VizQL Data Service.

**Nota:** Tableau Pulse sarà disponibile per i siti basati sull’utilizzo al momento del rilascio e inizierà a misurare le impressioni analitiche a giugno 2024.

Gli amministratori dei siti riceveranno [e-mail di riepilogo mensili](https://help.salesforce.com/s/articleView?id=000390885&type=1) che li aggiorneranno sul consumo di impressioni analitiche in modo che possano monitorare il loro utilizzo e gestire il loro budget. Puoi anche richiedere le metriche di utilizzo in qualsiasi momento ai tuoi responsabili dell’account per monitorare l’utilizzo.

### Modello di licenza basato sulla capacità

A partire da luglio 2026, il modello di concessione in licenza basato sulla capacità offre ai clienti che devono espandere e ridimensionare in modo più ampio l’accesso all’analisi la possibilità di acquistare unità basate sulla capacità.

In un modello di concessione in licenza basato sulla capacità, gli utenti Viewer non vengono concessi in licenza per account utente. Puoi invece acquistare Blocchi Viewer basati sulla capacità che definiscono la quantità di utilizzo simultaneo che la tua distribuzione ha bisogno di supportare. Con questo modello, non esiste alcun limite al numero di account utente Viewer che puoi aggiungere a Tableau Cloud.

Gli utenti Creator ed Explorer continuano a essere concessi in licenza per utente per mese. Per poter acquistare Blocchi Viewer basati sulla capacità, è necessaria almeno una licenza Creator per distribuzione. Una distribuzione può utilizzare il modello di licenze Viewer basato sulla capacità o sui ruoli, ma non entrambi.

Ogni blocco di Viewer basato sulla capacità definisce i limiti per i seguenti tipi di azioni. Questi tipi sono soggetti a modifiche man mano che la nostra infrastruttura si evolve.

**Azioni di visualizzazione:**

- Apertura e aggiornamento di dashboard e viste
- Chiamate API VizQL Data Service (VDS)
- Esplorazione delle metriche di Pulse
- Chiamate API per informazioni dettagliate di Pulse

**Azioni in background:** 

- Aggiornamenti simultanei delle estrazioni
- Chiamate API di estrazione
- Chiamate API di pubblicazione
- Sottoscrizioni simultanee
- Riepiloghi di Pulse pianificati

Le licenze basate sulla capacità sono disponibili nelle edizioni Standard, Enterprise, Cloud+ e Tableau+ Bundle. La capacità viene fornita a livello di tenant e può essere allocata a singoli siti dagli amministratori di Tableau Cloud in Tableau Cloud Manager (TCM). Per maggiori informazioni sui tipi e sui limiti di capacità specifici, consulta [Capacità di Tableau Cloud](https://help.tableau.com/current/online/it-it/to_site_capacity.htm).

## di Embedded Analytics

L’offerta Embedded Analytics di Tableau è una licenza con utilizzo limitato per Tableau Cloud che viene messa a disposizione dei clienti che desiderano incorporare le funzioni analitiche di Tableau Cloud in una soluzione esterna per fornire contenuti e informazioni di Tableau ai clienti esterni all’organizzazione.

**Nota:** le licenze Embedded Analytics non possono essere utilizzare nello stesso ambiente delle licenze con utilizzo completo. Per passare a una licenza Embedded Analytics, disattivare innanzitutto le licenze con utilizzo completo esistenti, quindi attivare la licenza Embedded Analytics.

Supponiamo ad esempio che un’organizzazione esegua un servizio che analizza i dati dei consumatori e genera report sui modelli comportamentali relativi ai dati demografici di differenti consumatori. In questo scenario, Tableau Cloud viene utilizzato a supporto di una specifica applicazione proprietaria denominata "Demographics Analyzer" e si connette con file TXT esportati e un database SQL. L’organizzazione rende disponibili le visualizzazioni ai propri clienti in un portale sicuro, a cui i client accedono per gestire il proprio account e visualizzare i risultati. Gli utenti finali sono identificati in modo univoco dall’account che utilizzano per accedere al portale.

Per verificare la licenza, contatta il team per il [successo del cliente](https://www.tableau.com/it-it/support/customer-success).

## Edizioni in licenza

Le edizioni in licenza includono una serie di funzioni e funzionalità a cui gli utenti hanno diritto. Non è possibile utilizzare edizioni con licenza diverse all’interno di una distribuzione, il che significa che tutti gli utenti di una distribuzione devono avere la stessa edizione in licenza. Considera le esigenze dell’intera distribuzione quando selezioni l’edizione in licenza.

### Edizioni in licenza di Tableau Cloud

- #### Licenza per l’edizione Tableau Standard
    
    L’edizione Standard di Tableau è l’edizione di base di Tableau Cloud. Fornisce l’accesso a Tableau Cloud per ogni utente provvisto di licenza, oltre a funzionalità di governance, collaborazione, preparazione dei dati e analisi visiva.
- #### Licenza per l’edizione Tableau Enterprise
    
    L’edizione Enterprise è progettata per ambienti aziendali sofisticati in Tableau Cloud. È ideale per le organizzazioni che richiedono funzionalità avanzate di amministrazione, sicurezza e data management per adattarsi a più utenti in ambienti dati più complessi e soddisfare gli standard di Enterprise.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau Enterprise, consulta [Informazioni su Tableau Enterprise](https://help.tableau.com/current/online/it-it/to_tab_enterprise_features.htm).
- #### Licenza per l’edizione Tableau Cloud+
    
    L’edizione Tableau Cloud+ è disponibile esclusivamente per Tableau Cloud. È su misura per l’adozione completa dell’analisi self-service basata sull’intelligenza artificiale. Comprende funzionalità premium su misura per distribuzioni più estese o complesse, come funzionalità di intelligenza artificiale premium con Tableau Agent, un limite di 50 siti, Release Preview e Premier Success per Tableau Cloud.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse nell’edizione Tableau Cloud+, consulta [Informazioni sull’edizione Tableau Cloud+](https://help.tableau.com/current/online/it-it/to_tab_cloud_plus_features.htm).
- #### Licenza per Tableau+ Bundle
    
    Tableau+ Bundle è disponibile per Tableau Cloud. Include l’analisi agentica con Tableau Next e la licenza per l’edizione Tableau Cloud+.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau+ Bundle, consulta [Informazioni su Tableau+ Bundle](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm).

### Edizioni in licenza di Tableau Server

- #### Licenza per l’edizione Tableau Standard
    
    L’edizione Standard di Tableau è l’edizione di base di Tableau Server. Fornisce l’accesso a Tableau Server per ogni utente provvisto di licenza, oltre a funzionalità di governance, collaborazione, preparazione dei dati e analisi visiva.
- #### Licenza per l’edizione Tableau Enterprise
    
    L’edizione Enterprise è progettata per ambienti aziendali sofisticati in Tableau Server. È ideale per le organizzazioni che richiedono funzionalità avanzate di amministrazione, sicurezza e data management per adattarsi a più utenti in ambienti dati più complessi e soddisfare gli standard di Enterprise.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau Enterprise, consulta [Informazioni su Tableau Enterprise](https://help.tableau.com/current/online/it-it/to_tab_enterprise_features.htm).
- #### Licenza per l’edizione Tableau Server+
    
    L’edizione Server+ è progettata per le organizzazioni che desiderano tutta la potenza di Tableau Server con la flessibilità e l’intelligenza necessarie per una maggiore scalabilità. È ideale per le aziende che richiedono ambienti di distribuzione espansi (un ambiente di produzione e fino a 6 ambienti non di produzione aggiuntivi per i test), una configurazione accelerata con contenitori preconfigurati, e un’assistenza Premier Success per favorire l’adozione e ottenere il massimo valore in tutta l’organizzazione.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse nell’edizione Tableau Server+, consulta [Informazioni sull’edizione Tableau Server+](https://help.tableau.com/current/online/it-it/tab_server_plus_features.htm "Collegamento all’argomento relativo alle funzionalità di Tableau Server+") nella Guida di Tableau Server.

## Concessione in licenza di Private Connect

Se disponi di Tableau Cloud con un’edizione Tableau Enterprise o Tableau Cloud+ o con Tableau+ Bundle, Private Connect è disponibile per l’acquisto come licenza aggiuntiva. È necessaria una licenza aggiuntiva per ogni connessione privata.

È inoltre necessario acquistare blocchi di utilizzo dei dati per inviare e ricevere dati tramite la connessione privata. L’utilizzo dei dati della connessione privata viene fatturato per terabyte.

I riepiloghi mensili relativi all’utilizzo vengono inviati come descritto in [Domande frequenti sul Riepilogo account mensile](https://help.salesforce.com/s/articleView?id=000390885&type=1). Gli amministratori cloud che desiderano statistiche più frequenti e granulari possono utilizzare il [Log attività](https://help.tableau.com/current/online/it-it/activity_log_overview.htm) per ottenere informazioni sull’utilizzo. L’ID endpoint della connessione privata visualizzato nell’elenco delle connessioni private in Tableau Cloud Manager viene mappato a `endpointID` negli eventi del log attività.

## Licenze per le funzionalità

**Importante:** a partire dal 16 settembre 2024, Advanced Management e Data Management non sono più disponibili come opzioni aggiuntive indipendenti. Le funzionalità di Advanced Management e Data Management sono disponibili solo se sono state acquistate in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

Le licenze per le funzionalità sono vendute in modo diverso rispetto alle altre licenze. Le funzionalità con licenze indipendenti devono essere concesse in licenza per ogni utente nella distribuzione.

Le funzionalità sono concesse in licenza annualmente e, nel contesto delle licenze, la disponibilità di queste funzionalità per la base di utenti è "tutte o nessuna".

- Data Management
- Advanced Management
- Gestione delle licenze basata sull’accesso

**Nota:** le licenze d’abbonamento aggiornabili includono funzionalità e ruoli in una singola licenza. Non devi più attivare più licenze e codici prodotto per funzionalità diverse e i relativi ruoli associati.

### Data Management

La licenza Data Management include Tableau Catalog e Tableau Prep Conductor. Per maggiori informazioni, consulta [Informazioni su Data Management](https://help.tableau.com/current/online/it-it/dm_overview.htm)

### Advanced Management

Tableau Cloud Advanced Management è concesso in licenza per implementazione. Per maggiori informazioni su Advanced Management e sulle funzionalità incluse, consulta [Informazioni su Tableau Advanced Management su Tableau Cloud](https://help.tableau.com/current/online/it-it/itm_intro.htm).

### Gestione delle licenze basata sull’accesso

La gestione delle licenze basata sull’accesso (LBLM) semplifica l’utilizzo delle licenze per Tableau Desktop e Tableau Prep Builder. Invece di dover attivare i codici prodotto per gli utenti finali, i Cloud Creator possono attivare e utilizzare Tableau Desktop e Tableau Prep Builder accedendo al sito Cloud (LBLM).

Per maggiori informazioni, consulta [Attivare Tableau utilizzando la gestione delle licenze basata sull’accesso](https://help.tableau.com/current/online/it-it/license_lblm.htm).