---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 45cb74fa5ebb79b1dff14aaccc085a3d0905293948f605a509c3957140a572ce
title: Progettazione dell'azienda agente con MuleSoft
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/fundamentals/guides/mulesoft-architecting-agentic-enterprise.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/mulesoft-architecting-agentic-enterprise.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6fc9c527743690402736978d6e53bdc5b979dde90fdde09d366f2e2c6ab632f2
products:
  - Nozioni di base
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Dall'integrazione componibile a un'azienda agente gestita

Il passaggio all'Agenteic Enterprise rappresenta il cambiamento architetturale più significativo dagli albori del cloud. Promette livelli di produttività e automazione senza precedenti, ma introduce anche sfide profonde relative a governance, sicurezza e complessità operativa. Utilizzare un approccio frammentario - distribuire gli agenti in silos senza una strategia unificante - è un percorso diretto verso il debito tecnico e il caos organizzativo.

La distribuzione degli agenti senza un piano di gestione centrale crea un rischio operativo significativo, incluse vulnerabilità della sicurezza dovute all'accesso diretto al sistema, alla mancanza di osservabilità nelle interazioni e nelle azioni degli agenti e ai costi elevati dovuti a integrazioni ridondanti da punto a punto. Questa strategia di distribuzione in silo si traduce in un ambiente fragile difficile da gestire su larga scala. Un modello sostenibile richiede una piattaforma unificata per l'integrazione e la governance degli agenti.

_MuleSoft_ offre una piattaforma completa, unificata e aperta per guidare con sicurezza le aziende durante il loro percorso. Sfrutta il panorama API esistente dell'azienda come base per le azioni degli agenti e accelera la creazione di nuovi asset pronti per gli agenti attraverso un ciclo di vita di sviluppo affidabile basato sull'intelligenza artificiale. Grazie al supporto di livello aziendale per standard aperti come i protocolli MCP (Model Context Protocol) e Agent2Agent (A2A), questi asset diventano fruibili sia per comandi semplici che per la collaborazione complessa tra più agenti, indipendentemente dall'evoluzione del panorama AI. [_MuleSoft Agent Fabric_](https://docs.mulesoft.com/agent-fabric/) offre una soluzione per scoprire, orchestrare, governare e osservare l'intero ecosistema degli agenti. Attraverso questo approccio integrato, _MuleSoft Agent Fabric_ fornisce una base collaudata per scalare una rete di agenti Intelligenza artificiale affidabili, che trasforma la promessa dell'intelligenza artificiale in risultati aziendali tangibili e automatizzati e realizza il pieno potenziale dell'impresa intelligente.

## **La base componibile per l'intelligenza artificiale fruibile**

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/mulesoft-composobility.png" alt="Architettura di connettività a tre livelli basata su API">

L'approccio consolidato a tre livelli della connettività basata su API - API di sistema, di processo ed Experience - offre un framework efficace per strutturare l'agibilità degli agenti.

- Le **API di sistema** offrono un'interfaccia coerente, sicura e astratta ai sistemi di record sottostanti. Disaccoppiano gli agenti dalla complessità dei protocolli di backend e dei modelli di dati, assicurando che tutte le azioni degli agenti vengano eseguite su endpoint governati e affidabili.
- Le **API dei processi** incapsulano una logica aziendale complessa in più fasi. Non è necessario che gli agenti comprendano la complessa orchestrazione che sta dietro alla creazione di ordini di vendita, al controllo dell'inventario o all'avvio delle spedizioni. Possono utilizzare le API dei processi (ad esempio, "Process Order") senza dover gestire le complessità sottostanti. Le API dei processi offrono agli agenti un meccanismo sicuro, transazionale e controllabile per l'esecuzione dei processi aziendali, che riduce notevolmente il ragionamento degli agenti richiesto e garantisce che le regole aziendali vengano applicate in modo coerente.
- Le **API Experience sono** state tradizionalmente progettate per servire applicazioni dell'interfaccia utente specifiche (ad esempio, l'app Gestione ordini); tuttavia, possono anche essere riutilizzate come azioni ricche di contesto per gli agenti. Questo fornisce agli agenti le informazioni essenziali per eseguire una determinata operazione senza richiedere più chiamate ai sistemi a valle.

## 1\. Creazione generativa: Accelerazione dello sviluppo di asset pronti per l'uso da parte degli agenti

Per soddisfare la crescente domanda di strumenti e funzionalità pronti per gli agenti, le aziende devono accelerare lo sviluppo delle API e delle integrazioni che costituiscono la base componibile. _MuleSoft_ affronta questa sfida incorporando l'intelligenza artificiale generativa direttamente nel ciclo di vita dello sviluppo, creando un ciclo virtuoso che utilizza l'intelligenza artificiale per creare gli asset di alta qualità consumati da altri agenti.

### **1.1 MuleSoft Vibes**

Per gli sviluppatori, [MuleSoft Vibes](https://www.mulesoft.com/platform/api/anypoint-code-builder/announcing-mulesoft-vibes) funge da partner intelligente automatizzando gli aspetti più ripetitivi dello sviluppo dell'integrazione e fornendo un'interfaccia agente unificata per l'intero ciclo di vita dello sviluppo software. Tramite MuleSoft Vibes in [Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/), gli sviluppatori interagiscono con le capacità generative basate sulle [affidabili _pipeline Einstein AI_](https://blogs.mulesoft.com/automation/how-mulesoft-turns-generative-output-into-value/), che rendono il processo di sviluppo assistito dall'intelligenza artificiale fluido ed efficiente. Questa pipeline - l'_Inference Graph Execution Service (IGES)_ \- è un processo a più fasi utilizzato per ottenere risultati di alta qualità. Consiste in radicamento, convalida, correzione degli errori e valutazione rigorosa.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/high-level-architecture.png" alt="Schema dell&apos;architettura che mostra come MuleSoft Vibes sfrutta Trusted Einstein AI Pipelines">

- La funzionalità dei [**flussi generativi**](https://blogs.mulesoft.com/dev-guides/einstein-for-acb/) in _MuleSoft Vibes_ è basata sul framework _AI Agentforce_. Trasforma la logica aziendale del linguaggio naturale (prompt utente) in applicazioni Mule funzionali. La _pipeline IGES si_ articola nelle seguenti fasi:
  - **Riepilogo cronologia conversazioni:** LLM analizza il prompt corrente e i messaggi precedenti dell'utente per creare un prompt riepilogato che acquisisce l'intento dell'utente e la cronologia delle conversazioni. Questo prompt consolidato migliora la precisione delle fasi successive di recupero e generazione dei dati.
  - **Recupero semantico dei flussi da un database vettoriale:** Il sistema riprende il prompt riepilogato del passaggio precedente ed esegue una ricerca semantica in un database vettoriale contenente oltre 200 connettori, oltre 7.000 operazioni sui connettori e oltre 7.000 snippet di codice di esempio. Recupera i connettori, le operazioni e gli esempi di codice più pertinenti per basare il processo di generazione utilizzando dati precisi e garantisce che gli output siano allineati all'ampio ecosistema di connettori di MuleSoft. Poiché MuleSoft è lo standard del settore per connettori e operazioni, questa base fornisce al modello un contesto e una precisione di dominio completi che mancano agli LLM generici.
  - **Aumento:** I messaggi del contenuto e della cronologia delle conversazioni recuperati vengono quindi combinati con il prompt di riepilogo. Questo prompt aumentato guida il LLM a ridurre le allucinazioni. Include anche istruzioni per prevenire la generazione di contenuto tossico.
  - **Generazione di flusso:** Questo passaggio sfrutta il modello _Einstein AI LLM_ per generare codice XML non formattato basato sul contesto e sugli esempi forniti. Questa è la fase centrale della pipeline di generazione.
  - **Post-elaborazione e convalida:** Il post-processore e il validatore controllano il codice per verificare la sintassi corretta e l'uso di operazioni valide del connettore mentre un controllo della tossicità separato segnala i contenuti dannosi.
  - **Correzione dell'errore in più fasi:** Se tutte le generazioni iniziali non sono valide, il meccanismo di correzione automatica degli errori analizza i messaggi di errore per rilevare gli schemi. Quindi, invia nuovamente il prompt al LLM insieme a messaggi di errore arricchiti e metadati correttivi.
  - **Configura generazione file:** Questo passaggio estrae i metadati pertinenti del connettore, aumenta il prompt e li invia al componente LLM per generare configurazioni del connettore accurate. Infine, tutti gli spazi dei nomi POM e XML vengono generati in modo deterministico utilizzando la versione più recente di ogni dipendenza, eliminando le allucinazioni e garantendo coerenza.
- [**La trasformazione dati**](https://blogs.mulesoft.com/dev-guides/dataweave-generative-transformation/) è spesso la parte che richiede più tempo nello sviluppo dell'integrazione.**:** _MuleSoft Vibes_ affronta questo processo utilizzando l'approccio a più fasi simile alla generazione _XML Mule Flow_.
  - **Ragionamento intenzionale:** LLM analizza gli esempi di dati di input e output degli utenti per dedurre e articolare una logica di trasformazione di alto livello in linguaggio naturale. Questo passaggio separa l'obiettivo dell'utente dai valori di dati letterali che potrebbero essere stati forniti nel prompt.
  - **DataWeave Recupero semantico:** Per trovare la documentazione della funzione DataWeave più rilevante dal punto di vista semantico e gli esempi completi di trasformazione, il sistema utilizza il prompt generato dalla fase precedente come query al database vettoriale. Questo basa il processo di generazione su informazioni verificate di alta qualità.
  - **Aumento:** Le funzioni e gli esempi recuperati vengono combinati con il prompt utente originale per creare una serie di istruzioni sensibili al contesto per la successiva chiamata LLM, che influenza il comportamento del LLM per ridurre le allucinazioni.
  - **Generazione DataWeave:** Questo passaggio sfrutta il modello LLM per generare uno script di trasformazione DataWeave e una spiegazione basata sul contesto e sugli esempi forniti. Questa è la fase centrale della pipeline di generazione.
  - **Post-elaborazione e convalida** Lo script generato viene valutato in base a due metriche specifiche: validità e correttezza. Lo script deve essere compilato senza errori di sintassi (validità) e generare l'output previsto quando viene eseguito utilizzando l'input di esempio (correttezza).
  - **Correzione dell'errore in più fasi:** Se la convalida iniziale non riesce, questo plugin identifica le categorie di errore e corregge i problemi nello script generato. Questo perfezionamento consente di migliorare la percentuale di successo complessiva e la precisione del sistema.
  - **Post-elaborazione e convalida** finali Lo script corretto del modulo di correzione degli errori viene sottoposto a un nuovo processo di convalida per assicurarsi che sia sintatticamente valido e funzionalmente corretto. Questo gate di qualità finale garantisce che l'output sia preciso e affidabile prima di inviarlo nuovamente all'utente.
- Gli sviluppatori di [**specifiche API**](https://docs.mulesoft.com/anypoint-code-builder/api-ai-create-spec) **e [generazione di documentazione](https://docs.mulesoft.com/exchange/generating-documentation-with-ai):** possono generare specifiche _OpenAPI (OAS)_ o _RAML_ completamente convalidate descrivendo l'API desiderata in linguaggio naturale. _MuleSoft Vibes_ inserisce il prompt (che include dettagli su risorse, metodi, schemi di sicurezza e parametri) e genera una definizione API valida e sintatticamente corretta. Dopo la generazione, può creare documentazione per l'API in _Anypoint Exchange_, che copre qualsiasi cosa, dall'autenticazione ai dettagli dell'endpoint e alla gestione degli errori, liberando gli sviluppatori da questi tipi di operazioni noiose.
- **Generazione MUnit assistita da AI:** L'assicurazione della qualità è fondamentale per gli asset consumati da agenti autonomi. _MuleSoft Vibes_ consente di generare casi di test MUnit direttamente dal codice flusso Mule. Ciò consente di ingannare le dipendenze e le asserzioni esterne e di identificare le lacune comuni nei test, riducendo drasticamente l'impegno manuale necessario per ottenere un'elevata copertura dei test e garantire l'affidabilità della logica di integrazione.

### **1.2 MuleSoft a modo tuo**

Gli sviluppatori prosperano nei loro ambienti preferiti. Ecco perché _MuleSoft_ incontra gli sviluppatori ovunque si trovino, il che consente loro di creare integrazioni nell'IDE AI preferito. [Il server MCP](https://www.npmjs.com/package/@mulesoft/mcp-server) espone le funzionalità di sviluppo, distribuzione e gestione come strumenti MCP che qualsiasi IDE nativo dell'intelligenza artificiale basato su VS Code (ad esempio, Cursore, Windsurf o Trae) può utilizzare per interagire con la _piattaforma Anypoint_ utilizzando un linguaggio naturale.

Incorporando le sue funzionalità IDE principali in un'[estensione VS Code standard](https://marketplace.visualstudio.com/items?itemName=salesforce.mule-dx-extension-pack), _MuleSoft_ disaccoppia i suoi strumenti da una shell IDE con immagine aziendale, il che consente agli strumenti di sviluppo di essere indipendenti dall'IDE. Anziché competere con la rapida evoluzione delle IDE, questa scelta di architettura consente agli strumenti di sviluppo di MuleSoft di rimanere compatibili e accessibili in tutto l'ecosistema in crescita delle moderne IDE basate sull'intelligenza artificiale.

## 2\. Abilita fruibilità: Trasformazione delle API in strumenti per gli agenti

In un'organizzazione Agentic Enterprise, avere una solida base di API componibili è necessario, ma insufficiente. Il passaggio successivo è assicurarsi che questi asset siano individuabili, comprensibili e invocabili dagli agenti dell'intelligenza artificiale. Ciò richiede un "livello di fruibilità" basato su standard aperti progettati specificamente per la comunicazione tra agenti. _MuleSoft_ fornisce strumenti di livello aziendale per i due protocolli emergenti dominanti:

- **MCP** per le interazioni tra agenti e sistemi
- **A2A** per le interazioni tra agenti

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/mulesoft-actionability.png" alt="Architettura aziendale agenziale con protocolli MCP e A2A">

### **2.1 Protocollo contesto modello (MCP)**

_MCP_ è rapidamente emerso come lo standard del settore per la comunicazione da agente a strumento, che è analogo a quello che _REST_ è diventato per i servizi Web. _MCP_ consente agli agenti AI di scoprire dinamicamente le funzionalità di un sistema, comprenderne gli input e gli output e invocarlo per eseguire un'azione, il tutto senza richiedere una logica pre-programmata o codificata.

Il [connettore MuleSoft MCP](https://docs.mulesoft.com/mcp-connector/latest/) consente a qualsiasi API implementata come applicazione Mule di essere pubblicata come server MCP. Poiché _MuleSoft_ fornisce centinaia di connettori predefiniti praticamente a tutti i principali sistemi aziendali (ad esempio, SaaS, legacy e database), ciò trasforma immediatamente le API e le applicazioni di un'organizzazione in una serie di strumenti pronti per l'uso da parte degli agenti. Un'API progettata per controllare l'inventario in SAP, un flusso che elabora un nuovo lead in Salesforce o un'applicazione personalizzata connessa tramite _MuleSoft_ possono essere tutti resi disponibili agli agenti AI come strumenti atomici governati utilizzando il _connettore MCP_.

### **2.2 Protocollo tra agenti (A2A)**

Mentre l'_MCP_ eccelle nelle interazioni gerarchiche tra agenti e strumenti di invocazione, i processi aziendali complessi spesso richiedono la collaborazione tra più agenti specializzati. Il protocollo _A2A (Agent-to-Agent)_ è lo standard aperto emergente progettato per facilitare la comunicazione peer-to-peer che consente flussi di lavoro sofisticati e multi-agente.

Il supporto di MuleSoft per A2A consente alle aziende di progettare e creare sistemi avanzati con lo stesso livello di governance e affidabilità che si aspettano per le loro API. Il [connettore MuleSoft A2A](https://docs.mulesoft.com/a2a-connector/latest/) consente agli sviluppatori di esporre facilmente qualsiasi agente come server A2A o di invocare qualsiasi agente compatibile con A2A da un'applicazione Mule. Ad esempio, un processo di richiesta di mutuo ipotecario può essere orchestrato in un "Agente controllo del credito", un "Agente firma documenti" e un "Agente conformità normativa", con ogni agente che scopre e invoca le capacità degli altri (in base alle esigenze) per far avanzare la richiesta.

Fornendo strumenti efficaci di livello aziendale per MCP e A2A, MuleSoft supporta la creazione di un ecosistema flessibile che consiste in interazioni dirette tra agenti e sistemi (tramite strumenti MCP) e interazioni tra agenti (A2A). Indipendentemente dall'evoluzione del panorama AI, questo approccio posiziona _MuleSoft_ come base sottostante che collega tutte le forme di comunicazione tra agenti.

## 3\. Tessuto agente MuleSoft: Il sistema nervoso centrale dell'impresa agente

Quando le aziende adottano l'intelligenza artificiale agente, devono inevitabilmente affrontare la sfida della proliferazione degli agenti. Per evitare che questo si trasformi in caos, è necessario un livello di orchestrazione dedicato. [MuleSoft Agent Fabric](https://docs.mulesoft.com/agent-fabric/) ([demo](https://www.youtube.com/watch?v=GAqwPie16ic)) è una soluzione architettonica completa progettata per affrontare questa sfida di petto. Fornisce un piano di gestione centralizzato per scoprire, governare, orchestrare e osservare l'intera rete di agenti AI, indipendentemente da dove vengono creati o da come operano. Funzionando come "controllore del traffico aereo" per la forza lavoro digitale dell'azienda, _MuleSoft Agent Fabric_ trasforma una raccolta di agenti frammentati e isolati in una rete di intelligence coerente, sicura e ad alte prestazioni.

_MuleSoft Agent Fabric_ è basato su quattro pilastri integrati che coprono la gestione completa del ciclo di vita degli agenti come asset aziendali di prima classe.

### **3.1 Registro agenti (Discover)**

La base di qualsiasi ecosistema gestito è la possibilità di individuazione. Il _Registro agenti_ funge da catalogo universale centralizzato per ogni asset agente all'interno dell'azienda. Ciò include agenti creati su misura, agenti incorporati in applicazioni SaaS, server MCP che espongono sistemi legacy ed endpoint A2A per la collaborazione tra agenti. Fornendo un'unica fonte di dati veritieri, il _Registro agenti_ risolve il problema critico dell'individuazione impedendo ai team di creare funzionalità ridondanti e consentendo agli sviluppatori umani e ad altri agenti AI di trovare e riutilizzare dinamicamente gli asset esistenti su larga scala.



<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/agent-registry.png" alt="Schermata Registro agenti">

Il _Registro agenti_ è basato su _Anypoint Exchange_ e aggiunge tre nuovi tipi di asset: Agenti, server MCP e LLM. Acquisisce informazioni su questi asset, inclusi strumenti MCP, protocolli di trasporto e schede agente, nonché le dipendenze tra gli agenti e i server MCP e gli strumenti che utilizzano. Gli sviluppatori possono creare e gestire gli asset direttamente nel registro. Possono anche scoprire e riutilizzare a livello di programmazione gli asset esistenti in MuleSoft Vibes (tramite lo strumento search_asset del _server MCP MuleSoft_) durante la creazione di nuove orchestrazioni. Questo fornisce agli sviluppatori tutte le informazioni necessarie per comprendere e utilizzare questi asset.

### **3.2 Agent Broker (orchestrazione)**

Una volta che gli asset sono individuabili, devono essere orchestrati per eseguire un lavoro utile. L'_agente broker_ è un servizio di orchestrazione che esegue processi aziendali in più fasi. Utilizza un LLM configurabile per interpretare operazioni di alto livello e generare flussi di lavoro corrispondenti. L'_agente broker_ rileva, sequenzia e invoca dinamicamente gli agenti e gli strumenti necessari per completare questi processi.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/agent-fabric-architecture.png" alt="Architettura di MuleSoft Agent Broker">

La connettività viene gestita tramite l'_MCP_ per gli strumenti e un protocollo _A2A_ per gli agenti. Ciò consente al sistema di organizzare gli agenti in domini specifici dell'azienda (ad esempio, Supply Chain o Finanza) e di instradare le operazioni in tutti i domini. Un singolo prompt in linguaggio naturale (ad esempio, "A bordo di un dipendente") viene scomposto in una sequenza di azioni discrete eseguite da agenti o strumenti diversi in più sistemi di backend. L'orchestrazione broker agente include:

- **Schema di orchestrazione dinamico:** Si tratta di uno schema Agent-Loop che determina le operazioni secondarie e le orchestra attraverso gli agenti e gli strumenti più adatti per raggiungere l'obiettivo generale. Sfruttando questo schema, è possibile creare [agenti collaborativi](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/agentic-patterns#15-agenti-collaborativi-intervento-collettivo-di-agenti) per risolvere casi d'uso complessi (ad esempio, [gestire un servizio](https://staging.architect.salesforce.com/docs/architect/it-it/fundamentals/guide/agentic-patterns#35-caso-duso-agente-collaborativo-inoltro-di-servizi-complessi-al-livello-superiore) inoltrato al livello superiore).
- **Ragionamento basato su LLM:** Utilizza un LLM per interpretare gli obiettivi del linguaggio naturale e generare piani di esecuzione, eliminando la necessità di una logica di flusso di lavoro rigida e codificata.
- **Modello LLM configurabile:** Consente agli sviluppatori di specificare il modello LLM da utilizzare, che offre il controllo su costi, prestazioni e funzionalità.
- **Sviluppo del linguaggio naturale:** La logica _di Agent Broker_ può essere definita utilizzando il linguaggio naturale tramite _MuleSoft Vibes_.
- **Osservabilità:** _Anypoint Monitoring_ fornisce registrazione e tracciamento al momento della distribuzione per aiutare gli utenti a capire e a eseguire il debug del ragionamento e delle interazioni dell'agente broker con gli strumenti _MCP_ e gli agenti _A2A_.
- **Distribuzione gestita:** _Agent Broker_ è un'applicazione containerizzata supportata da _Mule Runtime_, che gestisce la disponibilità e la scalabilità della distribuzione.

### **3.3 Gateway Flex per MCP e A2A (governativo)**

L'_Anypoint Flex Gateway_ è il meccanismo attraverso il quale vengono applicate tecnicamente determinate policy. _MuleSoft Agent Fabric_ sfrutta il _gateway Anypoint Flex_ per [proteggere, ispezionare e gestire ogni interazione](https://docs.mulesoft.com/gateway/latest/flex-agent-secure) tra agenti tramite i protocolli _MCP_ e _A2A_. Ciò consente alle organizzazioni di applicare una ricca [serie di policy](https://docs.mulesoft.com/gateway/latest/flex-agent-policies) a tutto il traffico degli agenti per garantire che ogni azione sia sicura, conforme e controllabile prima della sua esecuzione. Per scalare in modo sicuro e responsabile l'adozione dell'intelligenza artificiale, questi guardrail sono fondamentali.

| Nome polizza                                            | Protocollo(i) | Descrizione                                                                                                                                                                                   |
| :----------------------------------------------------- | :---------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Policy di convalida JWT/Policy di applicazione dell'ID client** | A2A, MCP    | La **JWT Validation Policy/Client ID Enforcement Policy** protegge gli agenti _A2A_ e i server _MCP_ limitando l'accesso solo ai chiamanti autenticati.                                        |
| **Convalida dello schema**                                  | A2A, MCP    | La **convalida dello schema** garantisce che le richieste degli agenti in entrata siano conformi alla specifica _A2A_ o _MCP_, impedendo il traffico non corretto.                                                     |
| **Rilevatore di informazioni personali A2A**                                   | A2A         | **A2A PII Detector** identifica le _informazioni personali_ nelle richieste e nelle risposte e abilita la registrazione o il blocco per soddisfare i requisiti di conformità.                       |
| **Decoratore prompt A2A**                               | A2A         | **A2A Prompt Decorator** inserisce contesto personalizzato o istruzioni nei prompt inviati agli agenti per guidare il loro comportamento e applicare i guardrail.                                          |
| **Controllo dell'accesso basato sugli attributi MCP**                 | MCP         | **MCP Attribute-Based Access Control** regola l'accesso a strumenti e risorse specifici esposti da un server _MCP in_ base agli attributi utente (ad esempio, attestazioni Tiers, IP o JWT). |
| **Registrazione SSE**                                        | A2A, MCP    | **SSE Logging** registra il contenuto degli stream _Server-Sent Events (SSE)_ utilizzati dai protocolli degli agenti per un controllo e una tracciabilità completi.                                     |
| **Limitazione della frequenza e controllo dei picchi**                    | A2A, MCP    | **Limitazione del tasso e controllo dei** picchi proteggono gli agenti e i sistemi di backend da picchi di traffico e attacchi Denial of Service imponendo limiti alle richieste.                                    |
| **Scheda agente A2A**                                     | A2A         | La **scheda agente A2A** riscrive l'URL della scheda agente per garantire che tutto il traffico venga proxy correttamente attraverso l'istanza Flex Gateway governata.                                                |

**Polizze di governance aziendale per i protocolli agenti**

Oltre a gestire le richieste in entrata, il _gateway Anypoint Flex_ gestisce anche tutte le connessioni e le richieste in uscita da un agente a servizi esterni (ad esempio, server e strumenti _MCP_ o altri agenti). Ciò include:

- **Registrazione:** Fornisce un punto di osservabilità centralizzato per monitorare e registrare tutte le richieste degli agenti in uscita per il controllo e la risoluzione dei problemi.
- **Sicurezza:** Impedisce la fuga di dati sensibili ispezionando il traffico in uscita.
- **Autenticazione:** Gestisce le credenziali per i sistemi esterni applicando meccanismi di autenticazione in uscita, tra cui chiavi API, OAuth e ClientId/ClientSecret da un unico punto.

Il _Kit Flex Gateway_ [**Policy Development Kit (**PDK)](https://docs.mulesoft.com/pdk/latest/policies-pdk-overview) consente agli utenti di creare policy personalizzate quando le policy pronte all'uso non soddisfano requisiti specifici. Utilizzando il _PDK_, gli sviluppatori possono scrivere la logica delle policy nel linguaggio di programmazione _Rust_ e compilarla in un modulo _WebAssembly (WASM)_. Il modulo autonomo viene quindi caricato in _Anypoint Flex Gateway_ per applicare regole di sicurezza univoche, trasformazioni dati personalizzate o logica di integrazione specializzata direttamente all'edge API. Questo offre un modo potente e ad alte prestazioni per estendere le funzionalità del gateway per casi d'uso unici o complessi.

Ecco i quattro componenti chiave della _PDK_:

- **Plugin Anypoint CLI PDK:** Questo plugin crea il progetto _PDK_ e carica la policy compilata in _Exchange_. Genera anche un _Makefile_ che semplifica il processo di sviluppo fornendo una serie chiara di comandi per creare e gestire la policy.
- **Modello di policy:** Quando viene creato un nuovo progetto, la _PDK_ genera un ponteggio o modello di base. Questa struttura include tutti i file e la configurazione necessari per compilare correttamente la policy, che offre agli sviluppatori un punto di partenza per la logica personalizzata.
- **Strumenti di creazione SDK:** Questi strumenti astraggono la complessa architettura basata sugli eventi del proxy _inviato_ sottostante. Utilizzando schemi di reattori ed esecutori, l'_SDK_ fornisce un metodo di codifica lineare semplice. Ciò consente di ridurre la complessità, migliorare il debug e ridurre la curva di apprendimento per gli sviluppatori.
- **Gestione delle policy:** Il [server MuleSoft MCP](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools) fornisce strumenti _MCP_ per aiutare gli utenti a gestire il ciclo di vita delle policy personalizzate. Esempi di questi strumenti sono:
  - get_flex_gateway_policy_example
  - manage_api_instance_policy
  - manage_flex_gateway_policy_project

### **3.4 Agent Visualizer (Osserva)**

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/agent-visualizer.png" alt="Schermata di MuleSoft Agent Visualizer">

Il _Visualizzatore agente_ fornisce una mappa dinamica in tempo reale dell'intera rete di agenti, trasformando quella che potrebbe essere una "scatola nera" di interazioni AI in un sistema completamente osservabile. Gli architetti e i team operativi possono utilizzare il _Visualizzatore agente_ per esaminare il modo in cui gli agenti sono connessi, tenere traccia dei flussi decisionali, monitorarne lo stato e le prestazioni e identificare le dipendenze. Questo livello di visibilità è fondamentale per ottimizzare le prestazioni, risolvere i problemi in modo efficiente, rilevare i colli di bottiglia e creare fiducia negli agenti distribuiti.

## **4\. Unificazione** di Salesforce Platform

### **4.1 Catalogo API e Centro argomenti**

Il _Catalogo API MuleSoft_ e il _Centro Argomenti_ sono progettati per migliorare il modo in cui le API vengono scoperte, utilizzate e gestite, in particolare in collaborazione con _Agenteforce_.

Tutte le API _MuleSoft_ progettate e pubblicate possono essere rese individuabili e consumabili tramite il [Catalogo API](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm&type=5) in _Salesforce Platform_. Il _Catalogo API_ funge da repository centralizzato e unifica tutte le API di un'organizzazione di _MuleSoft_, _Salesforce_, _Heroku_ e altri cloud in un'unica visualizzazione. Ciò semplifica la scoperta, la comprensione e il riutilizzo delle API esistenti da parte degli sviluppatori e degli amministratori, consentendone l'utilizzo nelle automazioni (ad esempio, _Agenteforce_, _Flusso_ e _Apex_).

La [MuleSoft per Agentforce: Il Centro argomenti](https://blogs.mulesoft.com/news/mulesoft-for-agentforce-topic-center/) consente agli sviluppatori di strutturare le API in base a casi d'uso aziendali specifici definendo i metadati **Argomenti** e **Azioni** Agentforce in fase di progettazione. Ciò include:

- **Le azioni**, ovvero le operazioni che un agente può eseguire
- **Istruzioni**, che guidano l'agente su come applicare determinate azioni

[Aggiungendo questo livello semantico](https://docs.mulesoft.com/anypoint-code-builder/ai-enabling-api-project-topic-center), il _Centro Argomenti_ rende le API comprensibili e utilizzabili da _Agenteforce_, il che garantisce che possa interagire efficacemente con i sistemi aziendali.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/salesforce-topic-center.png" alt="Architettura del Centro argomenti MuleSoft">

### **4.2 Gateway Agentforce**

L'_Agentforce Gateway_ è un livello di governance centralizzato progettato per gestire e proteggere le interazioni all'interno dell'ecosistema _Agenteforce_ in espansione. Poiché _Agenteforce_ si integra con API e strumenti di terze parti aggiuntivi tramite protocolli come _MCP_, la funzione principale dell'_Agentforce Gateway_ è quella di applicare policy (ad esempio, limiti di traffico e restrizioni degli strumenti) su tutto il traffico in uscita avviato da _Agenteforce_ e di controllare tutte le richieste in uscita.

L'_Agentforce Gateway_ sfrutta il motore di policy di governance dell'API _MuleSoft_ esistente, che è integrato in modo nativo in _Salesforce Platform_. Questo motore di policy basato su _Envoy_ intercetta il traffico degli agenti, applica policy configurate (ad esempio, controllo dell'accesso basato sugli attributi e limiti delle quote) e gestisce l'autenticazione e l'autorizzazione, il tutto senza richiedere ai clienti di installare un'infrastruttura gateway aggiuntiva.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/salesforce-agent-protection.png" alt="Architettura gateway Agentforce">

### **4.3 Intelligence sull'integrazione**

La distribuzione di una rete governata di agenti è un traguardo fondamentale. Introduce tuttavia nuove sfide operative "giorno 2". Richiede un livello avanzato di intelligence operativa per monitorare, misurare e risolvere i problemi di un sistema dinamico e distribuito di attori autonomi. La visione architettonica definitiva è un sistema in cui l'intelligenza artificiale non viene utilizzata solo per eseguire i processi aziendali, ma anche per monitorare, gestire e guarire l'infrastruttura su cui viene eseguita.

_La_ visione di MuleSoft per l'intelligenza dell'integrazione sfrutta la potenza del più ampio ecosistema _Salesforce_ per fornire approfondimenti profondi e personalizzabili sulle prestazioni del tessuto di integrazione e della rete di agenti. Acquisendo e archiviando i dati [conformi a OpenTelemetry (OTEL)](https://opentelemetry.io/), lo standard emergente per l'osservabilità, in **Salesforce Data 360**, le organizzazioni possono creare un repository unificato per registri, metriche e tracce in tutto il loro panorama. Questi dati possono essere visualizzati in **Tableau** tramite cruscotti digitali predefiniti e visualizzazioni personalizzate per ottenere informazioni dettagliate sulle prestazioni API, sugli schemi di interazione degli agenti e sullo stato generale del sistema.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/mulesoft-agentic-ent/integration-intelligence.jpeg" alt="Architettura Intelligence dell&apos;integrazione">

Questo sistema ha tre componenti chiave:

1. **Inserimento:** Il servizio di inserimento è il punto di ingresso centralizzato per la raccolta e l'elaborazione dei dati di telemetria da varie applicazioni _Mule_, _Agent Broker_ e _Flex Gateway_. Esegue la convalida dello schema, la normalizzazione dei dati e i filtri per mantenere la qualità e la coerenza dei dati in varie applicazioni. Inoltre, impone controlli (ad esempio, autenticazione, crittografia, equità del tenant e limitazione del tasso) nella pipeline di inserimento.
2. **Memoria:** In _Data 360_ viene eseguito un processo di streaming ad alta produttività che legge i dati degli argomenti _Kafka_ multi-tenant e li trasforma nel formato _OTEL_. I dati OTEL vengono quindi confermati nei _DMO Data 360_ del tenant nei _DMO TelemetryTraceSpan_, _TelemetryLogs_ e _TelemetryMetrics_ in _Lakehouse_.
3. **Visualizzazione/consumo:** Con i dati di telemetria disponibili in _Data 360_, i clienti possono esaminare lo stato del sistema e ottenere approfondimenti utilizzando cruscotti digitali predefiniti o personalizzati tramite _Tableau Next_. I clienti possono anche utilizzare [Tableau Concierge](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5), una competenza di analisi degli agenti predefinita in _Tableau Next_, che consente agli utenti di porre domande sui dati di telemetria in linguaggio naturale e di ricevere risposte affidabili e fruibili con visualizzazioni. I clienti possono anche esportare i dati in sistemi _APM (Application Performance Management)_ esistenti (ad esempio, _DynaTrace_, _Datadog_, _Splunk_ e così via).

## **Conclusione**

Il passaggio a un'organizzazione agente non è solo un aggiornamento IT; è un punto di flessione architetturale fondamentale. Una distribuzione frammentata e in silo degli agenti AI è un percorso diretto verso il caos operativo, l'IT ombra e un debito tecnico ingestibile. L’unica strada sostenibile da percorrere è attraverso un’architettura unificata e componibile. Basandosi sulla comprovata base della connettività basata su API, il _MuleSoft Agent Fabric_ offre il "sistema nervoso centrale" necessario per gestire questa nuova forza lavoro digitale. Offre le funzionalità essenziali per l'individuazione, l'orchestrazione, la governance di livello aziendale e l'osservabilità end-to-end. È così che andiamo oltre la sperimentazione dell'intelligenza artificiale e iniziamo a progettare un'azienda davvero intelligente, automatizzata e sicura, trasformando il potenziale autonomo in risultati aziendali tangibili e governati.

## **Guide tecniche e riferimenti**

- [Suggerimenti introduttivi su Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/start-acb)
- Guida [tecnica ad Einstein per il Generatore di codice Anypoint: Flussi generativi](https://blogs.mulesoft.com/dev-guides/einstein-for-acb/)
- Deep Dive della trasformazione generativa [DataWeave: Innovazione AI per una rapida trasformazione dei dati](https://blogs.mulesoft.com/dev-guides/dataweave-generative-transformation/)
- [Creazione di specifiche API con MuleSoft Dev Agent](https://docs.mulesoft.com/anypoint-code-builder/api-ai-create-spec)
- [Generazione di documentazione API con AI generativa Einstein](https://docs.mulesoft.com/exchange/generating-documentation-with-ai)
- [Panoramica di MuleSoft MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/)
- [Strumenti di MuleSoft MCP Server](https://docs.mulesoft.com/mulesoft-mcp-server/reference-mcp-tools)
- [Connettore MCP](https://docs.mulesoft.com/mcp-connector/latest/)
- [Connettore A2A](https://docs.mulesoft.com/a2a-connector/latest/)
- [Suggerimenti introduttivi su Agent Fabric](https://docs.mulesoft.com/agent-fabric/learning-map-agent-fabric)
- [Protezione delle interazioni degli agenti con Flex Gateway](https://docs.mulesoft.com/gateway/latest/flex-agent-secure)
- [Polizze Flex Gateway Agent](https://docs.mulesoft.com/gateway/latest/flex-agent-policies)
- [Panoramica del Flex Gateway Policy Development Kit (PDK)](https://docs.mulesoft.com/pdk/latest/policies-pdk-overview)
- [Catalogo API MuleSoft per Salesforce](https://help.salesforce.com/s/articleView?id=platform.api_catalog.htm&type=5)
- [Abilitazione di un progetto API per argomenti e azioni degli agenti](https://docs.mulesoft.com/anypoint-code-builder/ai-enabling-api-project-topic-center)
- [Lavoro con Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_consume.htm&type=5)
- [OpenTelemetry](https://opentelemetry.io/)
- [Protocollo contesto modello](https://modelcontextprotocol.io/docs/getting-started/intro)
- [Protocollo Agent2Agent (A2A)](https://a2a-protocol.org/latest/)

## Informazioni sull'autore

Nikhil Aggarwal è Principal Architect presso Salesforce, dove dirige l'architettura per MuleSoft e Salesforce Automation Clouds. Nikhil vanta oltre 18 anni di esperienza nella fornitura di prodotti su larga scala ed è appassionato di architettura scalabile, esperienze di sviluppo intuitive e creazione di team ad alte prestazioni. Prima di Salesforce, ha diretto diverse iniziative in Microsoft Power Platform, Dataverse e Office 365, dall'ideazione al lancio. Il suo lavoro continua a plasmare il modo in cui le aziende moderne connettono i sistemi, automatizzano i flussi di lavoro e sbloccano il valore aziendale nell'era dell'intelligenza artificiale.
