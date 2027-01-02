---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bedf06d9c1bcf1008eddbc38caf132d3ad7ee123ac95ba8cadbc928273449d97
title: Domande frequenti su Tableau Agent
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/it-it/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c37bf2e70967761da40e9ed6638a690d28faa4e7829410c20d8b96870ff4a2e8
description: Frequently asked questions about using Tableau Agent.
---
[Passa al contenuto principale](#main-content)

# Domande frequenti su Tableau Agent

Trova le risposte alle domande più comuni sull’utilizzo di Tableau Agent nel Web authoring di Tableau Desktop, Tableau Cloud e Tableau Server.Per ulteriori informazioni su Tableau Agent in Tableau Prep o Tableau Catalog, consulta [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm) e [Descrivere progetti, cartelle di lavoro e origini dati](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm#gen-ai-description).

## Informazioni generali

### Che cos’è Tableau Agent?

Tableau Agent è una funzionalità di IA generativa di Tableau che può aiutarti a esplorare dati, creare visualizzazioni e acquisire informazioni dettagliate utilizzando un assistente conversazionale.Questa funzionalità ti consente di interagire con i tuoi dati attraverso il linguaggio naturale in Tableau Desktop e Tableau Prep, e, quando utilizzi il Web authoring, in Tableau Cloud e Tableau Server.

### Esiste una versione di prova gratuita?

Sì.Puoi iscriverti per una versione di prova gratuita di Tableau Cloud, che ora include le funzionalità di Tableau Agent.Basta compilare questo [modulo](https://www.tableau.com/it-it/products/trial) oppure contatta il tuo Account Executive.Al momento puoi provare Tableau Agent in Tableau Desktop (a partire dalla versione 2025.1), nel Web authoring di Tableau Cloud, in Tableau Prep Builder (a partire dalla versione 2025.2) e in Tableau Prep sul Web nell’ambito di una versione di prova limitata.

A partire da luglio 2026, puoi provare anche Tableau Agent nelle dashboard.Questa funzionalità ti consente di ottenere una panoramica della dashboard e un riepilogo delle informazioni dettagliate visualizzazione per visualizzazione e di porre domande sui dati utilizzando il linguaggio naturale.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/online/it-it/dashboard_narratives_overview.htm).

La versione di prova offre accesso completo alle funzionalità di Tableau Agent, ma l’esperienza complessiva presenta alcune limitazioni.

- Puoi effettuare una prova solo in un nuovo sito, non puoi aggiungere una versione di prova di Tableau Agent al tuo sito di produzione esistente.
- Tableau Agent in Tableau Catalog non è incluso nella versione di prova.
- In Tableau Desktop, Tableau Agent è supportato per l’ambiente di creazione di visualizzazioni o per la configurazione delle impostazioni di Tableau Agent nelle dashboard.
- L’utilizzo di Tableau Agent è gratuito durante l’uso della versione di prova, ma potrebbero essere previsti dei limiti al numero di richieste che è possibile effettuare all’ora.

### Esistono altri modi per provare Tableau Agent gratuitamente?

Sì. Se disponi di un sito Tableau Cloud esistente ma non di Tableau+, puoi attivare una versione di prova gratuita di 60 giorni per Tableau Agent in Pulse (noto in precedenza come Domande e risposte avanzate (Scopri)) e Tableau Agent in Tableau Prep.Per provare altre funzionalità di Tableau Agent, registrati per una nuova versione di prova gratuita di Tableau Cloud.Per maggiori informazioni, consulta [Provare Tableau Agent in un sito esistente](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site).

### Come è possibile accedere a Tableau Agent?

Per accedere a Tableau Agent, fai clic sull’icona di Tableau Agent sulla barra degli strumenti accanto a Mostra o nella parte superiore della barra degli strumenti durante la connessione a un’origine dati.La disponibilità dipende dall’applicazione, dal tipo di connessione al sito, dalle impostazioni della funzionalità e dalle autorizzazioni:

![Foglio di lavoro vuoto con l’icona Einstein evidenziata](/tableau/current/it-it/online/it-it/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop**: disponibile nei fogli di lavoro dopo aver effettuato l’accesso a:
    
    - Un sito Tableau Cloud con Tableau+ o Tableau Cloud+ (o con la versione di prova gratuita di Tableau Cloud) con IA in Tableau attivato per il Web authoring.
    - Un sito Tableau Server con IA in Tableau attivato per il Web authoring.
- **Tableau Prep**: disponibile nei flussi di Prep (Web o Prep Builder) dopo aver effettuato l’accesso a:
    
    - Un sito Tableau Cloud con Tableau+ o Tableau Cloud+ (o con la versione di prova gratuita di Tableau Cloud) con IA in Tableau attivato per Tableau Prep.
    - Un sito Tableau Server con IA in Tableau attivato per Tableau Prep.
- **Web authoring di Tableau**: disponibile quando IA in Tableau è attivato per il tuo sito e ti è stato assegnato il ruolo Creator o Explorer:
    
    - Schede di fogli di lavoro: supportate sia in Tableau Cloud che in Tableau Server.È richiesto Tableau+ o Tableau Cloud+ (o una versione di prova gratuita di Tableau Cloud).
    - Schede di dashboard: supportate sia in Tableau Cloud che in Tableau Server versione 2026.3 e successive. In Tableau Server sono attualmente in beta. È richiesto Tableau Server+
        
        **Nota**: se Tableau Server si connette tramite un gateway personalizzato utilizzando l’autenticazione OAuth, Tableau Agent nelle dashboard non è supportato.
- **Viewer di dashboard (Web)**: i Viewer possono accedere a Tableau Agent nelle dashboard (Tableau Cloud versione 2026.2.4 e successive e Tableau Server versione 2026.3 e successive).Tableau Agent nelle dashboard deve essere attivato nelle impostazioni del sito, le funzionalità devono essere attivate per la dashboard e l’utente deve disporre di entrambe le autorizzazioni Accesso all’IA e Query sui dati completi.

**Maggiori informazioni**:

- [Esplorare i dati con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm)
- [Creare flussi di Tableau Prep con Tableau Agent](https://help.tableau.com/current/prep/it-it/prep_einstein.htm)
- [Creare viste ed esplorare i dati con Tableau Agent](https://help.tableau.com/current/pro/desktop/it-it/desktop_einstein.htm)
- [Tableau Agent nelle dashboard](https://help.tableau.com/current/online/it-it/dashboard_narratives_overview.htm)

- [Attivare l’intelligenza artificiale nel tuo sito Tableau Cloud](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm)
- [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm)

### È possibile limitare l’accesso degli utenti a Tableau Agent?

Sì.Puoi attivare le funzionalità di IA in Tableau per un singolo gruppo di utenti o per tutti gli utenti del sito.Attualmente questa opzione è disponibile solo quando configuri IA in Tableau in Tableau Cloud per l’ambiente di creazione di visualizzazioni e in Tableau Prep.Questa opzione non è attualmente disponibile quando attivi IA in Tableau in Tableau Server.Per maggiori informazioni, consulta [Configurare IA in Tableau](https://help.tableau.com/current/online/it-it/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Per Tableau Agent nelle dashboard, puoi controllare l’accesso utilizzando le impostazioni in Autorizzazioni.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm#DashboardAgent).

### Perché il pulsante Tableau Agent non è disponibile?

**Nota**: Tableau Agent non è supportato se utilizzi un’organizzazione Salesforce Government Cloud.

Per utilizzare Tableau Agent, è necessario che:

- Tu sia connesso a un sito Tableau Cloud con Tableau Cloud+ o Tableau+ e IA in Tableau attivati o a un sito Tableau Server (versione 2025.3 o successiva) con IA in Tableau attivato.
- Se utilizzi Tableau Desktop, devi aver effettuato l’accesso a un sito Tableau Cloud o Tableau Server.In Tableau Desktop è disponibile solo Tableau Agent nell’ambiente di creazione.
- Tu sia in un foglio di lavoro o in una dashboard.
    
    - Per Tableau Agent nelle dashboard, devi essere connesso a un sito Tableau Cloud e aver attivato Tableau Agent nelle dashboard.Se sei un utente Viewer, devi anche disporre delle autorizzazioni Accesso all’IA e Query sui dati completi.
    - A partire dalla versione 2026.3, Tableau Agent nelle dashboard è disponibile in versione beta anche in Tableau Server nel Web authoring.Se sei un amministratore, devi aderire alla versione beta e attivare la funzionalità.Gli utenti Viewer devono disporre delle autorizzazioni Accesso all’IA e Query sui dati completi.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).
- Tu sia connesso a un’origine dati.
    
    - Tableau Agent nelle dashboard supporta la connessione sia a origini dati pubblicate che a origini dati incorporate.
- IA in Tableau sia abilitato per il sito e, per l’uso in un browser, l’opzione per il Web authoring di Tableau sia attivata.

## Utilizzo e funzionalità

### È possibile utilizzare Tableau Agent su qualsiasi tipo di dati?

Tableau Agent è consigliato per l’uso su estrazioni dati o dati basati su file per migliorare le prestazioni, ma Tableau Agent per l’ambiente di creazione di visualizzazioni funziona anche con connessioni live o file caricati con tipi di file .hyper, .csv, .txt e .xlsx.

Tableau Agent nelle dashboard funziona sia con origini dati pubblicate che con origini dati incorporate.Nella versione 2026.3 e precedenti, le funzionalità Panoramica e Informazioni dettagliate di Tableau Agent nelle dashboard funzionavano solo con le origini dati pubblicate.

I cubi non sono supportati.Inoltre, se utilizzi la combinazione dei dati, Tableau Agent può essere utilizzato solo con l’origine dati primaria.

### Posso usare Tableau Agent nella mia lingua?

A partire dalla versione 2025.1, Tableau Agent supporta la lingua inglese (en\_US) e un sottoinsieme di altre lingue.La funzionalità Domande e risposte di Tableau Agent nelle dashboard supporta solo la lingua inglese (en\_US).Se il tuo sito Tableau Cloud, il tuo sito Tableau Server o l’applicazione Tableau Desktop sono impostati su una lingua non supportata, le risposte di Tableau Agent saranno in inglese (en\_US).Per ulteriori informazioni sulle lingue supportate, consulta [Lingue e impostazioni locali supportate da IA in Tableau](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm#supported_lingual).

**Nota**: se i nomi e i valori dei campi delle origini dati non sono nella stessa lingua delle impostazioni della lingua utente o non sono nella stessa lingua in cui interagisci con Agent, utilizza il nome e i valori esatti del campo nelle richieste.

### Posso scegliere quale modello linguistico di grandi dimensioni (LLM) utilizzare in Tableau Cloud?

No. Attualmente con Tableau Agent non è supportata la scelta di un modello linguistico di grandi dimensioni (LLM) gestito da Salesforce.Tableau, invece, testa e seleziona il modello più efficiente da utilizzare, in base a prestazioni, accuratezza e costi.Per ulteriori informazioni, consulta [Routing delle richieste al LLM con geolocalizzazione](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing).

### Posso scegliere quale modello linguistico di grandi dimensioni (LLM) utilizzare in Tableau Server?

Sì, a partire da Tableau Server versione 2026.2 puoi selezionare OpenAI o Azure OpenAI.A partire dalla versione 2026.3, puoi anche utilizzare Gateway personalizzato (beta) per connetterti al provider LLM di tua scelta.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

### Cosa è possibile chiedere di fare a Tableau Agent?

Tableau Agent dispone di diverse funzionalità.Può creare visualizzazioni e aiutarti a creare e comprendere i calcoli.Tableau Agent nelle dashboard è in grado di analizzare le dashboard e creare panoramiche e riepiloghi di informazioni dettagliate per gli utenti.Gli utenti della dashboard possono anche analizzare i propri dati in modo più approfondito e porre domande utilizzando il linguaggio naturale.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard_narratives_overview.htm).

Tableau Agent può aiutarti a creare visualizzazioni, scegliere i migliori tipi di grafici per i tuoi dati, eseguire analisi basate sulla data e gestire il filtraggio e l’ordinamento dei dati.Ad esempio, puoi chiedergli di “mostrare i dati di vendita per una regione specifica” o “confrontare le vendite con il profitto”.Per maggiori informazioni, consulta [Creare e modificare una visualizzazione](https://help.tableau.com/current/online/it-it/web_author_einstein.htm#build_viz).

Tableau Agent può anche creare calcoli dal linguaggio naturale.Utilizzando lo stesso riquadro di conversazione che utilizzi per generare una visualizzazione, puoi chiedere a Tableau Agent di creare, aggiornare o spiegare un calcolo.Per maggiori informazioni, consulta [Creare calcoli](https://help.tableau.com/current/online/it-it/web_author_einstein.htm#create_calcs).

### Come posso aggiungere contesto per i miei campi per ottenere le risposte migliori da Tableau Agent?

Aggiungi descrizioni ai tuoi campi.Tableau Agent indicizza le descrizioni dei campi in base ai commenti in Tableau Desktop o Tableau Catalog.Attualmente esiste un limite per cui Tableau Agent indicizza solo i primi 150 caratteri di ogni descrizione, con un limite complessivo di 4000 caratteri.Se hai molti campi, come procedura consigliata, utilizza descrizioni brevi e concise per ottenere i risultati migliori.Per ulteriori suggerimenti, consulta [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm).

A partire dalla versione 2026.3, Tableau Agent nelle dashboard crea automaticamente campioni di un massimo di 50 dimensioni categoriche o di testo e di un massimo di 100 valori distinti per campo di testo per origine dati.Il campionamento, eseguito in background ogni volta che apri il riquadro di Tableau Agent,può contribuire a migliorare le risposte di Tableau Agent.Per ulteriori informazioni, consulta “Campionamento dei valori dati” in [Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#dashboard-qa).

### Posso insegnare a Tableau Agent regole aziendali specifiche o formule personalizzate per la mia organizzazione?

Sì.Per aiutare Tableau Agent a fornire risposte accurate e specifiche dell’organizzazione basate sulla logica di business dell’organizzazione stessa (come la definizione degli anni fiscali, delle soglie per le scorte o della terminologia di dominio), puoi definire preferenze di business a due livelli:

- **Preferenze di business globali** (Tableau Knowledge): i siti Tableau Cloud che utilizzano Tableau Knowledge possono impostare preferenze di business globali per un intero grafico delle conoscenze.Tableau Agent utilizza queste preferenze globali quando risponde agli enunciati dell’utente instradati attraverso le sue funzionalità.
    
    **Nota**: le preferenze globali vengono applicate durante l’elaborazione delle query, ma non vengono visualizzate nell’elenco delle preferenze a livello di cartella di lavoro.
- **Preferenze di business della cartella di lavoro**: gli autori delle dashboard possono caricare o gestire un file di preferenze di business (.txt o .md) direttamente in una cartella di lavoro in Configura impostazioni > Configura preferenze di business nel riquadro di Tableau Agent.Queste preferenze vengono applicate alle dashboard della cartella di lavoro e sono visibili nelle impostazioni di questa.Se Tableau Knowledge è abilitato e la cartella di lavoro è presente come nodo nel grafico delle conoscenze, le preferenze a livello della cartella di lavoro vengono acquisite automaticamente nel grafico quando la cartella di lavoro viene pubblicata.

Per maggiori informazioni, consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm#create-business-preferences) e [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

### Che cos’è Tableau Knowledge e come viene utilizzato da Tableau Agent?

Tableau Knowledge (richiede Tableau Cloud+ o Tableau+) crea grafici delle conoscenze connessi che combinano contenuti attendibili di Tableau Cloud (cartelle di lavoro, origini dati, fogli) con il contesto e le preferenze di business dell’organizzazione.

Quando un utente pone domande, Tableau Agent esegue una query sul grafico delle conoscenze (o sul grafico delle conoscenze predefinito) per recuperare metadati, relazioni tra risorse e regole aziendali globali pertinenti.

Questo consente a Tableau Agent di fornire risposte più accurate, fondate e spiegabili che rispecchiano la terminologia e la logica di business dell’organizzazione.

Per maggiori informazioni, consulta [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

### Ci sono limitazioni a ciò che Tableau Agent può fare?

Sì, Tableau Agent presenta alcune limitazioni.Ad esempio, non può scegliere un’origine dati per te, eseguire la modellazione dei dati, creare dashboard, suggerire contenuti pertinenti o rispondere a domande sulla derivazione dei dati, rispondere a domande di consulenza (ad esempio “Come dovrei analizzare i miei dati?”) o creare interattività con elementi come controlli e parametri filtro.Ha soprattutto lo scopo di aiutare gli utenti inesperti e coloro che esplorano domande sui dati ad hoc.Per ulteriori informazioni, consulta [Limitazioni di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm#einstein_limitations).

### Qual è il modo migliore per utilizzare Tableau Agent in modo efficace?

Inizia lavorando con dati ordinati

- Ottimizza la cartella di lavoro e l’origine dati utilizzando le [procedure consigliate di Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm)
- Assicurati che i nomi dei campi siano descrittivi e univoci
- Per Domande e risposte sulla dashboard, carica [Preferenze di business](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm#create-business-preferences) per aiutare Tableau Agent a comprendere meglio la tua attività
- Quando avvii una sessione Tableau Agent, se vedi campi con nomi simili in un’origine dati, nascondi quelli che non sono rilevanti.Tableau Agent non utilizza i campi nascosti per formulare le sue risposte
- Se sai cosa desideri, specifica la funzione di aggregazione per una misura
- Assicurati che i campi abbiano il ruolo corretto (misura o dimensione) e il tipo di dati (posizione, stringa, booleano, ecc.)
- Come Tableau tradizionale, Tableau Agent offre prestazioni migliori con le estrazioni.Quando utilizzi origini dati live, potrebbe essere necessario più tempo per avviare la sessione Tableau Agent e il tempo di caricamento potrebbe essere più lento

Chiedi solo di analizzare i tuoi dati.Tableau Agent non è un chatbot generico. Quando arriva il momento di porre domande, avvia ciascuna richiesta come se Tableau Agent fosse a conoscenza solo dello stato attuale della visualizzazione.Fai domande su ciò che vuoi vedere.Ad esempio, “Quali sono le mie vendite nel corso del tempo in California?”.

Sii specifico e descrittivo nelle tue richieste per aiutare Tableau Agent a comprendere e rispondere meglio alle tue esigenze di analisi dei dati.Suddividi la tua richiesta in attività discrete.Ad esempio, richiedi prima un calcolo e quindi una visualizzazione che utilizzi quel nuovo campo, invece di richiedere contemporaneamente una visualizzazione e un nuovo campo calcolato.Per maggiori informazioni, consulta [Suggerimenti per ottenere risultati migliori con Tableau Agent](https://help.tableau.com/current/online/it-it/web_author_einstein.htm#tips).

### È possibile utilizzare Tableau Agent per dashboard o storie?

Tableau Agent non è ancora disponibile per le storie, ma è disponibile per le dashboard in Tableau Cloud e sul sito della versione di prova di Tableau Cloud.A partire dalla versione 2026.3, Tableau Agent nelle dashboard è disponibile in versione beta anche in Tableau Server.Per maggiori informazioni, consulta [Tableau Agent nelle dashboard (beta)](https://help.tableau.com/current/pro/it-it/dashboard_narratives_overview.htm).

## Dettagli tecnici

### In che modo Tableau Agent gestisce la privacy e la sicurezza dei dati?

#### Tableau Cloud

Tableau Agent in Tableau Cloud garantisce la privacy e la sicurezza dei dati aderendo a criteri di nessuna conservazione dei dati con fornitori LLM di terze parti.Rispetta tutte le autorizzazioni e i criteri sui dati esistenti all’interno di Tableau Cloud, garantendo l’accesso solo agli utenti autorizzati.Inoltre, può inoltre utilizzare tecniche di mascheramento basate su modelli per proteggere le informazioni di identificazione personale (PII) prima che vengano elaborate dai modelli linguistici di grandi dimensioni (LLM).

Per maggiori informazioni, consulta [Tableau AI e Einstein Trust Layer](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust_layer.htm) e [Selezionare quali dati mascherare](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) nella guida di Salesforce.

#### Tableau Server (versione 2025.3 e successive)

Quando utilizzi Tableau Agent in Tableau Server, devi connetterti al tuo provider LLM.Le tue richieste non utilizzano Einstein Trust Layer e le funzionalità di governance dei dati associate, tra cui il mascheramento integrato delle informazioni di identificazione personale (PII).Per proteggere i dati sensibili, ti affiderai invece alle misure di sicurezza del provider LLM.

### Tableau Agent in Tableau Server utilizza Einstein Trust Layer quando mi connetto al mio provider LLM?

No. Quando ti connetti al tuo provider LLM in Tableau Server, tutte le richieste di Tableau Agent vengono inviate direttamente al provider LLM.Questo processo non utilizza le funzionalità di sicurezza e mascheramento PII di Einstein Trust Layer.Per proteggere i dati sensibili, ti affidi alle misure di sicurezza del provider LLM.Per maggiori informazioni, consulta [IA in Tableau e fiducia](https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm).

### Che cos’è un gateway personalizzato per Tableau Server e perché dovrei utilizzarne uno?

Un gateway personalizzato è un proxy, situato tra Tableau Server e il tuo provider LLM, che ti consente di utilizzare i modelli di tua scelta.Ti consente inoltre di aggiungere criteri per il traffico di IA in Tableau, ad esempio per:

- Stabilire rigidi perimetri di sicurezza della rete, ad esempio mantenendo il traffico all’interno di una VPC o VPN privata.
- Evitare di distribuire chiavi API di lunga durata del fornitore agli amministratori di Tableau Server mediante una gestione centralizzata dell’autenticazione.
- Controllare, registrare e monitorare l’utilizzo e i costi dell’IA e limitare il numero di richieste in tutta l’organizzazione.
- Supportare i protocolli di autenticazione aziendali, come l’elenco di indirizzi IP consentiti.

Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

### Quali modalità di autenticazione sono supportate per la connessione tramite un gateway personalizzato?

Quando configuri un gateway personalizzato in Tableau Server, puoi scegliere tra tre modalità di autenticazione:

- Nessuna autenticazione: utilizzata quando il gateway è già protetto all’interno di un perimetro di rete “zero trust” (ad esempio una VPC o una VPN interna con un elenco di indirizzi IP consentiti).
- Chiave API: Tableau esegue l’autenticazione con il gateway API interno utilizzando un token API generato dal sistema di gestione proxy.
- OAuth: Tableau esegue l’autenticazione con un provider di identità (IdP) utilizzando le credenziali client (ID client e segreto client) per emettere token di accesso di breve durata.

Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

### Quale esperienza utente finale devo aspettarmi quando OAuth è configurato per un gateway personalizzato?

Se un gateway personalizzato è configurato per l’utilizzo dell’autenticazione OAuth, quando gli utenti finali avviano Tableau Agent viene loro richiesto di effettuare l’accesso.Nel riquadro di Tableau Agent viene visualizzato il pulsante Accedi al gateway LLM.Quando fai clic sul pulsante, in una finestra del browser si apre la schermata di accesso del provider di identità (IdP) dell’organizzazione.Dopo l’autenticazione gli utenti possono iniziare a usare Tableau Agent.

**Nota**: in Tableau Prep (versione 2026.3) gli utenti devono prima aprire una cartella di lavoro in Web authoring per effettuare l’autenticazione, quindi devono tornare a Tableau Prep per iniziare a usare Tableau Agent.

### Quali funzionalità di Tableau Agent sono supportate quando si utilizza un gateway personalizzato?

La configurazione e l’utilizzo di un gateway personalizzato sono attualmente disponibili solo in Tableau Server.Tableau Server attualmente supporta le seguenti funzionalità di Tableau Agent:

- Tableau Agent nell’ambiente di creazione per la creazione di visualizzazioni
- Tableau Agent in Tableau Prep per la creazione di flussi con cui pulire e trasformare i dati
- Tableau Agent nelle dashboard (beta) per ottenere panoramiche e informazioni dettagliate e porre domande sui dati

Se si utilizza un gateway personalizzato, Tableau Agent nell’ambiente di creazione e Tableau Agent in Prep sono supportati per tutti i metodi di autenticazione.Tableau Agent nelle dashboard (beta) non è disponibile se si utilizza il metodo di autenticazione OAuth.

### In che modo Tableau Agent capisce cosa c’è nei miei dati?

Tableau Agent indicizza la tua origine dati all’inizio di ogni sessione per capire quali dati sono presenti.L’indicizzazione include il tipo di dati e il nome del campo e campiona 1000 valori univoci per un campo.Ciò garantisce che le risposte siano basate sui tuoi dati.Tieni presente che Tableau Agent rispetta il mascheramento dei dati, se abilitato, e potrebbe non essere in grado di rispondere a richieste che coinvolgono dati mascherati.

Se disponi di campi con cardinalità elevata (molti valori distinti per un singolo campo), Tableau Agent potrebbe non aver indicizzato tutti i valori.Se provi a filtrare un campo con cardinalità elevata, Tableau Agent crea un filtro per il campo ma potrebbe chiederti di selezionare i valori che desideri includere o escludere.

### Cosa accade se la visualizzazione creata da Tableau Agent non è corretta?

Come accade per tutta l’intelligenza artificiale, è importante esaminare i risultati ottenuti quando si utilizza Tableau Agent.Sebbene Tableau Agent possa scansionare la tua origine dati per cercare i nomi dei campi e i dati in quei campi, non è in grado di comprendere veramente i dati come può fare un essere umano.Esamina sempre i risultati di Tableau Agent.Se una visualizzazione non soddisfa le tue aspettative, prova a chiarire la tua richiesta o a chiedere a Tableau Agent di ricrearla.Puoi anche interagire direttamente con la visualizzazione per adattare l’analisi alle tue esigenze.Pensa alla visualizzazione creata da Tableau Agent come a un punto di partenza per avviare rapidamente la tua analisi.

Puoi anche fornire feedback utilizzando l’icona pollice su e pollice giù nel riquadro della conversazione.

### Tableau Agent ricorda le interazioni precedenti?

Tableau Agent è un’esperienza per singolo foglio, ovvero non conserva la cronologia delle conversazioni su fogli diversi.Ha una memoria limitata basata sulle informazioni nel riquadro di conversazione del foglio corrente.Se chiudi e riapri il riquadro della conversazione mentre sei ancora nella stessa sessione, la cronologia delle conversazioni viene mantenuta.Se chiudi la cartella di lavoro, la conversazione con Tableau Agent verrà cancellata.La cronologia delle conversazioni non viene salvata e non viene visualizzata all’apertura successiva della cartella di lavoro pubblicata o salvata.