---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f7f6c12674547c4d966424d95e1ade23f79be5a6db1e300d9696e24a60d8459
title: Informazioni sui modelli di licenza e i codici prodotto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4522da8c96f3e2185228a73bac3f1aa8101746a3cec2c10e82bd6aeab02fa2b
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Passa al contenuto principale](#main-content)

# Informazioni sui modelli di licenza e i codici prodotto

In questo argomento vengono descritti i diversi modelli di licenza e i codici prodotto o abbonamenti ad essi associati. Un’utile rappresentazione visiva dei codici prodotto in Tableau Server è disponibile in [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList). Anche il [portale clienti Tableau](http://customer.tableausoftware.com/) mostra informazioni sul codice prodotto, tra cui il tipo e il numero di postazioni.

Quando visualizzi i codici prodotto utilizzando [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList) (Tableau Server) o nel Portale clienti di Tableau (Tableau Desktop e Tableau Prep Builder), osserva i prefissi specifici del prodotto.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Prefisso del codice prodotto</td><td>Descrizione</td></tr><tr><td>TC</td><td>Codice prodotto Creator di Tableau, può essere utilizzato per attivare o disattivare <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>.</td></tr><tr><td>TD</td><td>Codice prodotto di <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, può essere utilizzato per attivare o disattivare soltanto <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Si tratta di un codice prodotto legacy che non viene più venduto o fornito.</td></tr><tr><td>TS</td><td>Codice prodotto di <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>, può essere utilizzato per attivare o disattivare <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>. I codici prodotto di Tableau Server possono essere basati su ruoli, core o funzionalità.</td></tr></tbody></table>

## Modelli con licenze a termine

Il modello con licenze a termine di Tableau è definito dalla metrica che consente l’utilizzo di Tableau Server. Le licenze a termine sono definite anche licenze d’abbonamento. Tableau attualmente vende l’accesso a Tableau Server con licenze d’abbonamento. Nel modello con licenze d’abbonamento, i clienti pagano un abbonamento annuale. Se l’abbonamento scade, il software smetterà di funzionare.

Le licenze in abbonamento di Tableau Server sono sottoscrizioni basate sui ruoli o su core. È possibile acquistare un singolo codice di licenza con tutti i ruoli e le funzionalità. Questa licenza è chiamata licenza in abbonamento aggiornabile (Updatable Subscription License, USL). Per rappresentare l’intero acquisto, è sufficiente attivare un solo codice su Tableau Server.

Le precedenti licenze d’abbonamento (non USL) erano fornite con un tipo di ruolo per codice e le licenze venivano "impilate" e attivate insieme per ottenere la configurazione acquistata su Tableau Server.

- Una _licenza basata sui ruoli_ consente di distribuire Tableau Server in un singolo computer o in più computer in un cluster. Ogni utente che accede a Tableau Server deve disporre di una licenza e di un ruolo assegnato. Gli amministratori possono aggiungere gli utenti in base alle licenze disponibili di ogni tipo.
- Una licenza _basata su core_ non impone limitazioni al numero di account utente in Tableau Server. La licenza specifica il numero massimo di core del computer in cui puoi eseguire in Tableau Server. Puoi installare Tableau Server in un singolo computer o in più computer come cluster multi-nodo, purché il numero totale di core in tutti i computer non superi il numero totale consentito dalla licenza.
    
    Non tutti i processi installati con Tableau Server influiscono sul numero totale di core utilizzati. I "processi con licenza" costituiscono un sottoinsieme dei processi. La licenza core viene calcolata solo nei computer che eseguono processi con licenza. Se in un computer sono installati uno o più processi con licenza, i core in tale computer vengono inseriti nel numero totale di core utilizzati. Per ulteriori informazioni sui processi con licenza, consulta [Processi concessi in licenza](https://help.tableau.com/current/server-linux/it-it/processes.htm#LicensedProcess).
- Una _licenza d’abbonamento aggiornabile_ consente di consolidare le licenze e aggiornare Tableau Server utilizzando un singolo codice prodotto. Puoi aggiungere nuove funzionalità, regolare la capacità e applicare i rinnovi della licenza a una singola licenza Tableau Server esistente. Non devi più aggiungere nuove licenze o sostituire quelle esistenti. USL:
    
    - Semplifica la gestione dei codici riducendo il numero di condici prodotto da gestire per una manutenzione più semplice.
    - Riduce al minimo le interruzioni del servizio perché non è necessario riavviare Tableau Server dopo il rinnovo di una licenza, la regolazione della capacità è l’aggiunta di nuove funzionalità.

Per le licenze d’abbonamento aggiornabili (USL), il codice prodotto nel Portale clienti di Tableau non varia nemmeno dopo l’aggiornamento con nuove funzioni o con le modifiche al numero dei ruoli. Con il modello di licenza d’abbonamento non USL, ricevi un nuovo codice nel Portale clienti dopo ciascun rinnovo della licenza. Un nuovo codice prodotto verrà visualizzato nell’interfaccia utente Web di TSM dopo la scadenza del codice prodotto precedente durante la visualizzazione di un codice prodotto non in abbonamento USL. Per le licenze d’abbonamento aggiornabili (USL), il codice prodotto non varia nell’interfaccia utente e nel Portale clienti di Tableau. Nel Portale clienti di Tableau, le licenze USL visualizzano la casella di controllo È la chiave USL selezionata nella pagina Dettagli licenza oppure **true** nella colonna È la chiave USL nella scheda Licenze.

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), il campo TYPE descrive la metrica della licenza utente. Nell’interfaccia utente Web di Tableau Services Manager, passa il mouse sopra il campo (o colonna) Tipo per verificare se il codice prodotto corrisponde a una licenza d’abbonamento aggiornabile (USL).

### Modello con licenze basate sui ruoli

Tableau offre licenze a termine basate sui ruoli che garantiscono una vasta gamma di funzionalità a varie soglie di prezzo. Sono disponibili quattro tipi di licenze a termine basate sui ruoli: Display, Viewer, Explorer e Creator.

- Le _licenze Display_ consentono agli utenti di condividere e visualizzare il contenuto di Tableau con un vasto pubblico interno di utenti che utilizzano le dashboard attraverso visualizzazioni condivise senza interazione. Non esiste un ruolo del sito separato per le licenze Display; quando utilizzano una licenza Display, gli amministratori creano un account di accesso dedicato per ciascuna posizione Display concessa in licenza, diverso dall’account di accesso di un utente individuale, e assegnano il ruolo del sito massimo di Viewer.
- Le _licenze Viewer_ consentono agli utenti di visualizzare e interagire con le cartelle di lavoro in Tableau Server. Le licenze Viewer consentono inoltre agli utenti di accedere a Tableau Mobile, aggiungere commenti alle cartelle di lavoro, esportare elementi grafici in vari formati, scaricare dati di riepilogo delle cartelle di lavoro, creare sottoscrizioni per se stessi e ricevere avvisi basati sui dati.
- Le _licenze Explorer_ sono simili alle licenze basate sugli utenti disponibili nelle versioni precedenti di Tableau Server e includono le funzionalità offerte con le licenze Viewer, oltre a funzionalità aggiuntive. Una licenza Explorer consente l’accesso alle funzionalità di creazione delle cartelle di lavoro tramite un Web browser e a un insieme completo di caratteristiche di collaborazione.
- Le _licenze Creator_ offrono un’ampia gamma di funzionalità per l’utilizzo di Tableau Server e consentono inoltre di utilizzare Tableau Desktop e Tableau Prep Builder. Una licenza Creator consente tutte le funzionalità disponibili con la licenza Explorer, nonché le seguenti funzionalità quando utilizzi Tableau Server:
    - Creare e pubblicare nuove cartelle di lavoro da una nuova origine dati.
    - Modificare le origini dati incorporate nel riquadro Dati.
    - Creare e pubblicare nuove connessioni dati.
    - Utilizza l’attivazione gestione delle licenze basata sull’accesso su Tableau Desktop e Tableau Prep Builder.

**Nota**: gli amministratori di Tableau Server utilizzeranno sempre il ruolo più alto disponibile. Se si attiva un codice prodotto contenente il ruolo Creator, gli amministratori del server Tableau assumeranno questo ruolo. Se il ruolo più alto disponibile in Tableau Server è Explorer, l’amministratore del server assumerà il ruolo Explorer. Se viene aggiunto un ruolo Creator a un server senza alcuna licenza Creator attualmente attivata, tutti gli account di amministratore del server esistenti che usano licenze Explorer verranno automaticamente convertiti per l’utilizzo delle licenze Creator.  
  
Gli account amministratore di TSM non richiedono licenze.

Per le licenze non USL, i codici prodotto vengono utilizzati per attivare e aggiungere licenze a Tableau Server. Quando viene acquistato un aggiornamento della capacità o della funzionalità con un codice prodotto non USL, l’Amministratore di Tableau Server: può attivare questi codici prodotto aggiuntivi. Per i codici prodotto USL, viene attivato un codice prodotto che contiene tutti i ruoli e le funzionalità. Se una licenza USL è stata aggiornata per cambiare funzionalità, funzioni o numero di ruoli, non verrà emesso né sarà necessario attivare alcun codice prodotto aggiuntivo.

Per i codici prodotto di licenze d’abbonamento aggiornabili (USL), quando un codice è stato aggiornato con un nuovo termine di abbonamento, funzionalità o variazione del numero di ruoli, il servizio ATR del server riceve automaticamente questi aggiornamenti e non è necessario attivare alcun codice prodotto aggiuntivo. Le licenze USL e le attivazioni ATR del server non richiedono aggiornamenti per ottenere queste modifiche. Tutto viene gestito dal servizio ATR del server. Per un codice prodotto USL che utilizza il metodo di attivazione senza server ATR, è necessario effettuare gli aggiornamenti per ottenere gli aggiornamenti del codice prodotto USL. Per i codici prodotto non USL, quando viene acquistato un aggiornamento della capacità o della funzionalità, vengono forniti codici prodotto aggiuntivi nel Portale clienti di Tableau che devi attivare sul Tableau Server.

Se utilizzi codici prodotto non USL, seleziona un codice prodotto Creator di Tableau Server dal Portale clienti di Tableau per assicurarti di poter creare un Amministratore di Tableau Server. È quindi possibile attivare codici prodotto Explorer e Viewer per aggiungere ulteriori licenze. Una volta attivati i codici prodotto, gli amministratori possono aggiungere utenti e assegnare loro i ruoli del sito, che utilizzano automaticamente le licenze disponibili.

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), i campi CREATOR, EXPLORER e VIEWER mostrano il numero di licenze per il tipo di licenza di ogni ruolo. Per i codici prodotto non USL, ciascun ruolo è regolato dal proprio codice prodotto. Pertanto, se l’organizzazione ha acquistato licenze per tutti e tre i ruoli, è necessario attivare tre codici prodotto. Per i codici prodotto USL, un codice dispone di tutti i ruoli e le funzionalità che si riflettono in TSM.

### Modello con licenze basate sui core

In un modello con licenze basate sui core, la licenza definisce il numero di core dei computer totali in cui il server può essere eseguito, anziché il numero di utenti che possono essere aggiunti. Ciò significa che il server può supportare praticamente un numero illimitato di utenti (come Explorer o Viewer; il termine legacy per questi tipi di ruoli era “Interactor”). La licenza basata sui core consente inoltre un account [Utente Guest](https://help.tableau.com/current/server-linux/it-it/users_guest.htm), che non è fornito con le licenze basate sui ruoli.

Tuttavia, le licenze core di per sé non includono postazioni Creator nel server (tali ruoli sul sito saranno disattivati quando si aggiungono gli utenti).

È possibile aggiungere nuove origini dati al server solo eseguendo la pubblicazione da Tableau Desktop o tramite un browser da un utente con un ruolo sul sito Creator nel server. Pertanto, devono essere presenti (a) un utente con il ruolo sul sito Creator nel server oppure (b) un sistema Tableau Desktop con licenza e un utente con il ruolo sul sito Explorer (autorizzato a pubblicare). Per il caso (b), esistono due modi per ottenere la licenza Tableau Desktop in un’organizzazione con server basato su core:

- Almeno una licenza Creator basata sui ruoli (che include Tableau Desktop e Tableau Prep Builder) oppure
- Almeno un sistema Tableau Desktop con licenza che utilizza un codice prodotto Tableau Desktop legacy.

Tieni presente che se una licenza Creator viene utilizzata in un server con licenze basate su core, tale licenza Creator basata sul ruolo verrà utilizzata da un amministratore. L’unico modo per assegnare un ruolo sul sito Creator a un utente non amministratore è innanzitutto assicurarsi che tutti gli amministratori dispongano di licenze Creator. Solo allora sarà possibile utilizzare licenze Creator aggiuntive per assegnare un ruolo sul sito Creator a utenti non amministratori.

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), il campo TYPE mostra il numero di core concessi in licenza. Inoltre, nel campo GUEST ACCESS viene visualizzato `true`.

## Modello basato sull’utilizzo di Embedded Analytics

L’offerta Embedded Analytics di Tableau è una licenza basata sull’utilizzo per Tableau Server, messa a disposizione dei clienti che desiderano incorporare le funzioni di Tableau Server in una soluzione esterna per fornire contenuto di Tableau e informazioni approfondite a clienti esterni all’organizzazione.

**Nota:** le licenze Embedded Analytics non possono essere utilizzare nello stesso ambiente delle licenze con utilizzo completo. Per passare a una licenza Embedded Analytics, disattivare innanzitutto le licenze con utilizzo completo esistenti, quindi attivare la licenza Embedded Analytics.

Supponiamo ad esempio che un’organizzazione esegua un servizio che analizza i dati dei consumatori e genera report sui modelli comportamentali relativi ai dati demografici di differenti consumatori. In questo scenario, Tableau Server viene utilizzato a supporto di una specifica applicazione proprietaria denominata "Demographics Analyzer" e si connette con file TXT esportati e un database SQL. L’organizzazione rende disponibili le visualizzazioni ai propri clienti in un portale sicuro, a cui i client accedono per gestire il proprio account e visualizzare i risultati. Gli utenti finali sono identificati in modo univoco dall’account che utilizzano per accedere al portale; questo determina il numero di licenze di Embedded Analytics Server basate sull’utente.

La licenza di Embedded Analytics non è visualizzata nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList). Per verificare la licenza, contatta il team per il [successo del cliente](https://www.tableau.com/it-it/support/customer-success).

## Modello con licenze perpetue (legacy)

In passato, Tableau commercializzava l’accesso a Tableau Server attraverso licenze perpetue. Anche se queste licenze non sono più disponibili, alcuni clienti utilizzano questo sistema per la gestione delle licenze.

Nel modello con licenze perpetue i clienti pagano un abbonamento di manutenzione che viene rinnovato annualmente. Se la manutenzione scade, il software continua a funzionare, ma il cliente perde l’accesso all’assistenza tecnica e agli aggiornamenti software. Non è più possibile acquistare la manutenzione annuale per le licenze perpetue.

Le licenze perpetue venivano vendute per un numero specifico di utenti, denominati Interagenti, o per un numero specifico di core:

- Le licenze Interagenti rappresentavano un modello con utenti denominati in cui i clienti acquistavano le licenze in base alle postazioni, in modo simile alle attuali licenze basate sui ruoli. Tuttavia, a differenza delle licenze basate sui ruoli, in cui i diversi ruoli di accesso hanno prezzi differenti, nel modello con licenze Interagenti, le licenze non erano associate al ruolo. Gli utenti con licenza potevano essere Amministratori del server, Amministratori del sito, Publisher, Interagenti o Viewer. I ruoli utente venivano impostati dall’amministratore solo al fine di gestire l’accesso al contenuto e alla configurazione del server.
    
    Se attivi un codice Server Interactor valido sulla versione 2020.4 o successive, il conteggio di Interactor viene mappato al ruolo Explorer.
    
    Le licenze core Interactor perpetue non possono utilizzare la gestione licenze basate su accesso. Devi acquistare una licenza a termine Creator, anche detta licenza d’abbonamento Creator, per poter utilizzare gestione delle licenze basata sull’accesso con Tableau Desktop o Tableau Prep Builder.
- Le licenze core perpetue hanno lo stesso modello delle licenze core in abbonamento, specificano il numero di core dei computer in cui il software può essere eseguito e supportano un numero illimitato di utenti e un account guest.

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), il campo TYPE mostra `Perpetual`. Viene inoltre visualizzata la data MAINT EXP.

## Edizioni in licenza

Le edizioni in licenza includono una serie di funzioni e funzionalità a cui gli utenti hanno diritto. Non è possibile utilizzare edizioni con licenza diverse all’interno di una distribuzione, il che significa che tutti gli utenti di una distribuzione devono avere la stessa edizione in licenza. Considera le esigenze dell’intera distribuzione quando selezioni l’edizione in licenza.

### Edizioni in licenza di Tableau Cloud

- #### Licenza per l’edizione Tableau Standard
    
    L’edizione Standard di Tableau è l’edizione di base di Tableau Cloud. Fornisce l’accesso a Tableau Cloud per ogni utente provvisto di licenza, oltre a funzionalità di governance, collaborazione, preparazione dei dati e analisi visiva.
- #### Licenza per l’edizione Tableau Enterprise
    
    L’edizione Enterprise è progettata per ambienti aziendali sofisticati in Tableau Cloud. È ideale per le organizzazioni che richiedono funzionalità avanzate di amministrazione, sicurezza e data management per adattarsi a più utenti in ambienti dati più complessi e soddisfare gli standard di Enterprise.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau Enterprise, consulta [Informazioni su Tableau Enterprise](https://help.tableau.com/current/server-linux/it-it/to_tab_enterprise_features.htm).
- #### Licenza per l’edizione Tableau Cloud+
    
    L’edizione Tableau Cloud+ è disponibile esclusivamente per Tableau Cloud. È su misura per l’adozione completa dell’analisi self-service basata sull’intelligenza artificiale. Comprende funzionalità premium su misura per distribuzioni più estese o complesse, come funzionalità di intelligenza artificiale premium con Tableau Agent, un limite di 50 siti, Release Preview e Premier Success per Tableau Cloud.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse nell’edizione Tableau Cloud+, consulta [Informazioni sull’edizione Tableau Cloud+](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm "Collegamento all’argomento relativo alle funzionalità di Tableau+") nella Guida di Tableau Cloud.
- #### Licenza per Tableau+ Bundle
    
    Tableau+ Bundle è disponibile per Tableau Cloud. Include l’analisi agentica con Tableau Next e la licenza per l’edizione Tableau Cloud+.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau+ Bundle, consulta [Informazioni su Tableau+ Bundle](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm "Collegamento all’argomento relativo alle funzionalità di Tableau+") nella Guida di Tableau Cloud.

### Edizioni in licenza di Tableau Server

- #### Licenza per l’edizione Tableau Standard
    
    L’edizione Standard di Tableau è l’edizione di base di Tableau Server. Fornisce l’accesso a Tableau Server per ogni utente provvisto di licenza, oltre a funzionalità di governance, collaborazione, preparazione dei dati e analisi visiva.
- #### Licenza per l’edizione Tableau Enterprise
    
    L’edizione Enterprise è progettata per ambienti aziendali sofisticati in Tableau Server. È ideale per le organizzazioni che richiedono funzionalità avanzate di amministrazione, sicurezza e data management per adattarsi a più utenti in ambienti dati più complessi e soddisfare gli standard di Enterprise.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse in Tableau Enterprise, consulta [Informazioni su Tableau Enterprise](https://help.tableau.com/current/server-linux/it-it/to_tab_enterprise_features.htm).
- #### Licenza per l’edizione Tableau Server+
    
    L’edizione Server+ è progettata per le organizzazioni che desiderano tutta la potenza di Tableau Server con la flessibilità e l’intelligenza necessarie per una maggiore scalabilità. È ideale per le aziende che richiedono ambienti di distribuzione espansi (un ambiente di produzione e fino a 6 ambienti non di produzione aggiuntivi per i test), una configurazione accelerata con contenitori preconfigurati, e un’assistenza Premier Success per favorire l’adozione e ottenere il massimo valore in tutta l’organizzazione.
    
    Per maggiori informazioni e per un elenco delle funzionalità incluse nell’edizione Tableau Server+, consulta [Informazioni su Tableau Server+](https://help.tableau.com/current/server-linux/it-it/tab_server_plus_features.htm).

## Concessione in licenza di Private Connect

Se disponi di Tableau Cloud con un’edizione Tableau Enterprise o Tableau Cloud+ o con Tableau+ Bundle, Private Connect è disponibile per l’acquisto come licenza aggiuntiva. È necessaria una licenza aggiuntiva per ogni connessione privata.

È inoltre necessario acquistare blocchi di utilizzo dei dati per inviare e ricevere dati tramite la connessione privata. L’utilizzo dei dati della connessione privata viene fatturato per terabyte.

I riepiloghi mensili relativi all’utilizzo vengono inviati come descritto in [Domande frequenti sul Riepilogo account mensile](https://help.salesforce.com/s/articleView?id=000390885&type=1). Gli amministratori cloud che desiderano statistiche più frequenti e granulari possono utilizzare il [Log attività](https://help.tableau.com/current/server-linux/it-it/activity_log_overview.htm) per ottenere informazioni sull’utilizzo. L’ID endpoint della connessione privata visualizzato nell’elenco delle connessioni private in Tableau Cloud Manager viene mappato a `endpointID` negli eventi del log attività.

## Licenze per le funzionalità

**Importante:** a partire dal 16 settembre 2024, Advanced Management e Data Management non sono più disponibili come opzioni aggiuntive indipendenti. Le funzionalità di Advanced Management e Data Management sono disponibili solo se sono state acquistate in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

Le licenze per le funzionalità sono vendute in modo diverso rispetto alle altre licenze. Le funzionalità con licenze indipendenti devono essere concesse in licenza per ogni utente (o tutti i core) nella distribuzione. Una distribuzione include un’installazione di Tableau Server di produzione con licenza e le installazioni di Tableau Server non di produzione con licenza che supportano l’installazione di produzione.

Le funzionalità sono concesse in licenza annualmente e, nel contesto delle licenze, la disponibilità di queste funzionalità per la base di utenti è "tutte o nessuna".

- Data Management
- Advanced Management
- Gestione delle licenze basata sull’accesso

**Nota:** le licenze d’abbonamento aggiornabili includono funzionalità e ruoli in una singola licenza. Non devi più attivare più licenze e codici prodotto per funzionalità diverse e i relativi ruoli associati.

### Data Management

La licenza di Data Management include Tableau Catalog e Tableau Prep Conductor per una singola distribuzione di Tableau Server, che può essere basata sui ruoli o basata sui core. Per maggiori informazioni, consulta [Informazioni su Data Management](https://help.tableau.com/current/server-linux/it-it/dm_overview.htm)

Data Management può richiedere i Resource Core, che specificano la potenza di calcolo utilizzata per eseguire i flussi per Prep Conductor. I server con licenze basate su core richiedono l’acquisto di almeno quattro Resource Core (inclusi nell’edizione Enterprise). Consulta [Licenza di Data Management](https://help.tableau.com/current/server-linux/it-it/dm_license.htm).

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), un singolo codice prodotto per Data Management è indicato dal campo DATA MANAGEMENT, che visualizza `true` sotto la licenza appropriata.

### Advanced Management

Tableau Server Advanced Management è concesso in licenza secondo la distribuzione, che può essere basata sui ruoli o basata sui core. Per maggiori informazioni su Advanced Management e sulle funzionalità incluse, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server-linux/it-it/itm_intro.htm).

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), un singolo codice prodotto per Advanced Management è indicato dal campo SERVER MANAGEMENT ADD-ON, che visualizza `true` sotto la licenza appropriata.

### Gestione delle licenze basata sull’accesso

La gestione delle licenze basata sull’accesso (LBLM) semplifica l’utilizzo delle licenze per Tableau Desktop e Tableau Prep Builder. Anziché utilizzare i codici prodotto, questi prodotti vengono attivati quando un utente con una licenza Creator esegue l’autenticazione con Tableau Server. Se un cliente usa Tableau Desktop o Tableau Prep Builder senza Tableau Server, la gestione delle licenze basata sull’accesso non può essere utilizzata.

**Nota**: a partire dalla versione 2023.1 di Tableau Server, LBLM è supportato nelle distribuzioni offline. Per distribuire Tableau Server con la gestione delle licenze basata sull’accesso (LBLM), devi configurare Tableau Server per l’utilizzo del servizio ATR (Authorization-To-Run). Per maggiori informazioni, consulta [Attivare Tableau Server offline](https://help.tableau.com/current/server-linux/it-it/activate_off.htm).

Per maggiori informazioni, consulta [Gestione delle licenze basata sull’accesso](https://help.tableau.com/current/server-linux/it-it/license_lblm.htm).

Nell’output restituito da [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList), un singolo codice prodotto per la gestione delle licenze basata sull’accesso è indicato dal campo LBLM, che visualizza `true` sotto la licenza appropriata.