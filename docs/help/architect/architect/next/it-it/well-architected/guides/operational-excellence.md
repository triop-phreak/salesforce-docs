---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7803c3a4dab7d9d22ea474f03a4234aa0b3318a63fe5705aa4fd85f39629c4bc
title: Eccellenza operativa
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/well-architected/guides/operational-excellence.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6731ba5055a84b6afa4889d794b02979377c9180884da25b78df088e3d391eff
products:
  - Framework ben progettato
  - Architect Site Content Repo
---
# Eccellenza operativa

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/operational-excellence-banner.png" alt="Eccellenza operativa">

## Panoramica

Le grandi soluzioni Salesforce non si creano una volta sola, ma si perfezionano continuamente. Integrare l'eccellenza operativa nei propri sistemi monitorando le prestazioni delle soluzioni e perfezionandone il funzionamento, in modo che forniscano valore aziendale in modo prevedibile e si riprendano rapidamente quando qualcosa si rompe.

Trascurare l'eccellenza operativa ha conseguenze prevedibili sulle soluzioni. I processi di distribuzione manuali diventano colli di bottiglia che rallentano la consegna delle funzioni e aumentano il rischio di errori. Un monitoraggio inadeguato ritarda il rilevamento degli incidenti fino a quando gli utenti non segnalano i problemi, estendendo la durata dell'impatto ed erodendo Trust. La mancanza di automazione richiede che i team operativi crescano in proporzione alla complessità delle soluzioni, creando traiettorie di costo insostenibili. Un processo batch mal monitorato che non riesce può danneggiare i dati o i processi a valle prima che qualcuno se ne accorga.

Le soluzioni progettate per l'eccellenza operativa consentono ai team di osservare il comportamento del sistema attraverso un monitoraggio completo, distribuire le modifiche in modo sicuro utilizzando opportunità in corso di realizzazione automatiche, rispondere efficacemente agli incidenti con procedure predefinite e imparare dall'esperienza operativa attraverso revisioni senza colpe. Queste funzionalità si aggiungono nel tempo. I team che investono precocemente nelle basi operative offrono le funzionalità in modo più rapido e affidabile rispetto ai team che rinviano le preoccupazioni operative fino a quando problemi di produzione costringono a investire in modo reattivo.

L'eccellenza operativa si collega direttamente ad altri pilastri architettonici. L'[affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.html) dipende dal monitoraggio che rileva gli errori e dall'automazione che consente un ripristino rapido. [Trust](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/trust.html) richiede procedure sicure per il ciclo di vita dello sviluppo e percorsi di controllo per le modifiche operative. L'ottimizzazione delle risorse beneficia di un miglioramento continuo informato dalla telemetria operativa. L'ottimizzazione dei costi richiede efficienza di distribuzione e un'automazione che impedisce l'aumento delle spese operative. Insieme, questi pilastri creano soluzioni che offrono un valore aziendale costante con investimenti operativi sostenibili.

Salesforce gestisce l'infrastruttura: i server, il database, il runtime e la rete. Quello che si opera è tutto ciò che si basa su di esso: i metadati che definiscono la soluzione, la configurazione che ne regola il comportamento, i dati che vi fluiscono, le integrazioni che la connettono e gli agenti che agiscono al suo interno.

Questa divisione di responsabilità definisce ogni decisione operativa che si prende. Salesforce garantisce che la piattaforma sia disponibile, performante e sicura, ma è necessario progettare soluzioni osservabili, distribuibili, automatizzabili e recuperabili. L'architettura multi-tenant della piattaforma indica che i problemi operativi nella soluzione possono attivare limiti del governor che non superano le singole transazioni e blocchi delle righe o contese delle risorse che si verificano in tutta l'organizzazione. Non è possibile eseguire operazioni successive sull'osservabilità, la sicurezza della distribuzione o la preparazione agli incidenti senza ulteriore impegno o rielaborazione.

Questa guida spiega come progettare e implementare le procedure operative (monitoraggio, automazione della distribuzione, risposta agli incidenti e miglioramento continuo) che trasformano le soluzioni Salesforce in sistemi affidabili e sostenibili.

## Principi di progettazione

Utilizzare questi principi per guidare le decisioni relative all'architettura per l'eccellenza operativa sulla piattaforma.

- **Evolvere con osservabilità.** Progettare un'osservabilità completa dalla versione iniziale anziché adattare la strumentazione in modo reattivo quando emergono problemi. I sistemi osservabili rivelano come si comportano effettivamente in condizioni reali, consentendo miglioramenti dell'architettura basati sui dati e una diagnosi rapida dei problemi. L'osservabilità è una preoccupazione architettonica che definisce la progettazione delle soluzioni fin dall'inizio: le decisioni relative a strumentazione, monitoraggio e raccolta telemetrica influiscono su modelli di dati, schemi di integrazione e confini dei componenti.

- **Standardizzare le procedure operative.** Configurazione della versione e procedure operative nel controllo sorgente insieme al codice dell'applicazione. Le operazioni codificate abilitano le distribuzioni automatiche di Salesforce DX, l'automazione degli aggiornamenti Sandbox e le distribuzioni di metadati che vengono eseguite in modo coerente in tutti gli ambienti. Tribal Knowledge sulla configurazione dell'organizzazione si trasforma in script eseguibili che possono essere eseguiti da qualsiasi membro del team. Quando le procedure sono attive nel controllo di versione, evolvono attraverso gli stessi cicli di revisione e miglioramento delle funzioni dell'applicazione, creando schemi operativi riproducibili che riducono in modo significativo la fluttuazione della configurazione. Implementare un centro di eccellenza.

- **Abbracciare una cultura DevOps.** Suddividere i silos organizzativi tra team di sviluppo, operativi e aziendali. La condivisione delle responsabilità per i risultati delle soluzioni sostituisce il gettare il lavoro oltre i muri. La cultura DevOps riduce gli attriti, accelera i cicli di feedback e crea responsabilità per l'impatto operativo. Gli architetti abilitano DevOps attraverso scelte tecnologiche che supportano la collaborazione e attraverso la promozione organizzativa che rimuove le barriere strutturali alla condivisione delle responsabilità.

- **Automatizzare per l'efficienza.** Automatizzare le operazioni operative ripetitive per eliminare il lavoro manuale, ridurre gli errori umani e consentire la scalabilità delle operazioni ottimizzando i costi e l'utilizzo delle risorse. Le operazioni manuali ripetute di frequente sono buone candidate per l'automazione. Misurare il valore dell'automazione in base alle ore risparmiate, alla riduzione degli errori e alla capacità operativa creata.

- **Impara da tutti gli eventi operativi.** Estrarre l'apprendimento organizzativo da incidenti, anomalie delle prestazioni, quasi mancanze e operazioni riuscite. Le automazioni post mortem senza colpa si concentrano sui miglioramenti del sistema piuttosto che sulla colpa individuale, creando sicurezza psicologica per una valutazione onesta. La telemetria operativa rivela gli schemi tra gli incidenti consentendo una prevenzione proattiva. La cultura dell'apprendimento trasforma l'esperienza operativa in capacità organizzativa che aumenta nel tempo.

## Operazioni piattaforma: Funzioni gestite da Salesforce

Capire che cosa funziona Salesforce aiuta a concentrare le attività di progettazione operativa sugli elementi che si controllano. La piattaforma gestisce i problemi infrastrutturali che richiederebbero team dedicati negli ambienti IT tradizionali:

- **Affidabilità e prestazioni dell'infrastruttura:** Salesforce monitora e gestisce la capacità del server, le prestazioni del database, la disponibilità della rete e i sistemi di archiviazione in tutte le istanze. Lo stato della piattaforma viene visualizzato all'indirizzo [status.salesforce.com](http://status.salesforce.com) con aggiornamenti degli incidenti in tempo reale e finestre di manutenzione pianificata.
- **Aggiornamenti e patch della piattaforma:** Tre rilasci principali all'anno (primavera, estate, inverno) offrono nuove funzioni, patch di sicurezza e miglioramenti delle prestazioni. Salesforce gestisce i tempi di rilascio, il supporto e la deprecazione delle versioni API e la gestione delle modifiche per le modifiche a livello di piattaforma. Testare la soluzione in base ai rilasci negli ambienti Sandbox prima della distribuzione in produzione.
- **Gestione delle risorse multi-tenant:** Esistono limiti del governor per mantenere equa l'infrastruttura condivisa: poiché si utilizzano le stesse risorse degli altri clienti, Salesforce impone limiti a elementi come il tempo CPU, le dimensioni dell'heap, le query SOQL (Salesforce Object Query Language), le istruzioni DML (Data Manipulation Language) e le chiamate API in modo che nessun tenant singolo possa consumare eccessivamente la capacità. Mentre Salesforce tiene traccia dell'utilizzo complessivo e consente ai clienti di richiedere allocazioni più elevate per alcuni limiti (ad esempio le chiamate API) tramite i livelli di licenza, i limiti del governor Apex per transazione vengono fissati e applicati allo stesso modo per tutti.
- **Operazioni di sicurezza della piattaforma principali:** I team di sicurezza Salesforce monitorano le minacce, gestiscono la divulgazione delle vulnerabilità e le patch, gestiscono le certificazioni di sicurezza e rispondono agli incidenti di sicurezza a livello di piattaforma. Questa protezione di base crea la base di riferimento su cui creare controlli di sicurezza specifici della soluzione.
- **Ripristino di emergenza e continuità operativa:** Salesforce gestisce data center distribuiti geograficamente, testa le procedure di ripristino di emergenza e gestisce sistemi ridondanti che abilitano il failover senza intervento del cliente. Il ripristino a livello di piattaforma avviene in modo trasparente durante i guasti dell'infrastruttura.

Queste operazioni della piattaforma creano le basi su cui costruire. Non eseguire il provisioning di server, patchare database o progettare il ripristino di emergenza per l'infrastruttura. Tuttavia, si rimane responsabili di tutto ciò che si crea e si configura sulla base di questa base.

## Operazioni di soluzione: Elementi progettati e gestiti

Il modello di responsabilità condivisa significa che si possiede l'eccellenza operativa per tutto ciò che si crea in Salesforce. Le operazioni piattaforma consentono il lavoro ma non lo sostituiscono. Le responsabilità operative riguardano cinque aree interconnesse:

### Osservabilità e monitoraggio

L'osservabilità è la capacità di comprendere lo stato del sistema interno dagli output esterni. Le soluzioni Salesforce osservabili consentono agli operatori di rispondere a domande sul comportamento del sistema, diagnosticare errori e convalidare ipotesi senza distribuire nuova strumentazione per ogni indagine. La distinzione tra monitoraggio (rispondere a domande note con cruscotti digitali predefiniti) e osservabilità (rispondere a domande arbitrarie con telemetria completa) è importante perché i sistemi di produzione generano comportamenti imprevisti che superano quelli previsti durante la progettazione.

#### Framework completo di osservabilità

Per le soluzioni Salesforce, l'osservabilità si estende su tre tipi di segnali complementari adattati al modello multi-tenant della piattaforma:

- **Registri:** acquisire eventi discreti con informazioni contestuali complete. Monitoraggio evento fornisce file registro eventi che acquisiscono chiamate API, eventi di accesso, esecuzione Apex, query SOQL, pagine Visualforce, pagine Lightning ed esecuzioni di rapporti con contesto della richiesta che include identità utente, indicazione oraria, durata ed esito. I registri rispondono a domande come "Quali utenti hanno riscontrato questo errore?" e "Cosa è cambiato tra esecuzioni riuscite e non riuscite?"
- **Metriche -** Misure numeriche aggregate nel tempo che rivelano tendenze e schemi. Le metriche includono le percentuali di consumo API, le distribuzioni del tempo CPU Apex, le percentuali di successo dei processi batch, i percentili di latenza di integrazione e le percentuali di completamento dei flussi utente. Le metriche rispondono a domande come "Le prestazioni peggiorano nel tempo?" e "Ci stiamo avvicinando ai limiti imposti dai governatori?"
- **Tracce:** mostra i percorsi delle richieste attraverso i sistemi distribuiti che rivelano le fonti di latenza e i punti di errore. Per le soluzioni Salesforce, le tracce possono connettere chiamate API sincrone a catene di elaborazione asincrone, eventi piattaforma a esecuzioni abbonato e richieste di integrazione a risposte di sistema esterne. Le tracce rispondono a domande come "Dove si accumula la latenza in questo flusso?" e "Quale componente non è riuscito in questo processo a più fasi?"

Progettazione per l'osservabilità dall'architettura iniziale. Le decisioni sui tipi di evento di Monitoraggio evento da abilitare, su come strutturare i payload Evento piattaforma per la visibilità operativa, su dove posizionare i checkpoint di integrazione e su quale registrazione personalizzata implementare determinano l'operatività a lungo termine della soluzione. Il retrofitting dell'osservabilità nelle soluzioni esistenti richiede modifiche della strumentazione che riguardano la maggior parte dei componenti e rischiano di introdurre bug durante il lavoro di miglioramento operativo.

| Fase | Aspetto | Scambi |
| :---- | :---- | :---- |
| **Ottimizzata**: velocità di consegna elevata con zero sovraccarico di impostazione | Registri di Monitoraggio evento piattaforma standard e registri errori nativi | Si adatta alle implementazioni standard. Man mano che la complessità aumenta, ad esempio le operazioni asincrone o le transazioni in più oggetti, viene impiegato più impegno per unire le informazioni disconnesse. |
| **Ottimizzazione su scala**: riconoscimento dello schema, isolamento della soglia ed esecuzione tracciabile | Framework di registrazione personalizzati, inserimento del registro eventi standardizzato nelle visualizzazioni centralizzate e impostazione univoca del meccanismo di correlazione tra eventi piattaforma, payload di integrazione e catene asincrone | Mette in evidenza le tendenze delle prestazioni sistemiche e limita i rischi del governor in modo proattivo e individua il nodo di errore nell'esecuzione in più fasi. Man mano che l'impronta si espande, richiede una disciplina coerente da parte degli sviluppatori per incorporare questi hook in ogni nuovo asset, spostando la larghezza di banda dalla distribuzione delle funzioni. |
| **Ottimizzazione della governance**: osservabilità dimostrabile e affidabile oltre i confini | La telemetria viene mantenuta in base a un obbligo definito, controllato dall'accesso e non alterabile, con la residenza dei dati di registro e la correlazione tra organizzazioni preservate oltre i limiti del team e della conformità | Produce una cronologia di grado di controllo e risponde chi ha fatto cosa, quando e chi l'ha visto. Richiede un'orchestrazione continua tra team di progettazione distinti per preservare le chiavi e la conservazione, introducendo un sovraccarico di governance significativo. |

#### Funzionalità di monitoraggio piattaforma

Salesforce offre funzionalità di monitoraggio appositamente create che gli architetti dovrebbero progettare fin dall'inizio.

**Monitoraggio evento** acquisisce dati operativi dettagliati in tutta l'organizzazione. I tipi di evento includono l'utilizzo dell'API, l'attività di accesso, gli eventi di disconnessione, l'esecuzione Apex, le query SOQL, i caricamenti di pagine Visualforce, le visualizzazioni di pagina Lightning, le esecuzioni di rapporti, gli allegati di documenti, i trasferimenti di contenuto e gli eventi personalizzati definiti dall'utente. Monitoraggio evento offre le basi per l'analisi della sicurezza, l'ottimizzazione delle prestazioni, la pianificazione della capacità e la generazione di rapporti sulla conformità.

Abilitare Monitoraggio evento per gli ambienti di produzione e stabilire l'esportazione automatica dei file registro eventi in piattaforme di aggregazione esterne. La conservazione nativa è limitata per la maggior parte dei tipi di eventi, insufficiente per l'analisi delle tendenze, la pianificazione della capacità e i requisiti di conformità. L'aggregazione esterna consente l'analisi storica, la correlazione con la telemetria aziendale da altri sistemi, analisi avanzate e periodi di conservazione corrispondenti ai requisiti normativi.

**Proactive Monitoring** valuta continuamente i rischi per le prestazioni e la scalabilità dell'organizzazione, avvisando su segnali predefiniti prima che diventino incidenti visibili agli utenti. Proactive Monitoring rileva schemi tra cui picchi di limite delle richieste API che si avvicinano all'allocazione giornaliera, errori di esecuzione Apex simultanei che indicano una disputa sulle risorse condivise, limiti delle righe SOQL che si avvicinano alle soglie del governor e contesa sui blocchi delle righe che suggeriscono miglioramenti della progettazione.

Proactive Monitoring utilizza una serie di soglie di avviso e avviso predefinite gestite da Salesforce. Per le organizzazioni che necessitano di una visibilità più approfondita delle prestazioni e desiderano analizzare i valori di riferimento e le tendenze, Scale Center offre analisi dettagliate in fase di esecuzione che coprono i timeout della CPU, la concomitanza e i blocchi delle righe, gli errori dei limiti del governor e le prestazioni del database.

**Data Detect** (richiede Salesforce Shield) analizza i campi degli oggetti standard e personalizzati per identificare, classificare e correggere i dati sensibili, ad esempio le informazioni personali, nei campi di testo, RTF e crittografati. Utilizza l'elaborazione nativa della piattaforma con la corrispondenza degli schemi e la regolarità personalizzata per ridurre al minimo i falsi positivi. Eseguire analisi ricorrenti (settimanali o mensili) mirate ai record nuovi o modificati, con l'esclusione dei campi già classificati o deprecati.

Utilizzare i risultati per favorire la governance a valle per aggiornare le classificazioni di conformità, applicare Shield Platform Encryption, attivare policy di sicurezza di Monitoraggio evento o applicare il mascheramento dei dati Sandbox.

**Scale Center** offre visibilità a livello di transazione sulle operazioni di lunga durata, sugli schemi di produzione, sugli hotspot delle eccezioni e sul consumo limite del governor. Scale Center rivela quali operazioni consumano la maggior parte delle risorse, quali transazioni si avvicinano alle soglie di timeout e dove l'investimento in ottimizzazione produrrebbe il maggiore impatto operativo.

Stabilire i valori di riferimento del Centro scala durante la stabilizzazione della soluzione e rivedere i valori di riferimento dopo ogni rilascio principale. Le prestazioni senza contesto sono difficili da interpretare. Il confronto di base rivela se le modifiche hanno migliorato o peggiorato le prestazioni, guidando ulteriori decisioni di ottimizzazione.

- **Setup Audit Trail:** tiene traccia delle modifiche alla configurazione, incluse le modifiche delle autorizzazioni, le distribuzioni dei metadati, le azioni amministrative e gli aggiornamenti delle impostazioni di sicurezza con conservazione fino a 180 giorni in modo nativo. L'itinerario di controllo delle impostazioni supporta le indagini di sicurezza, la convalida della conformità e le automazioni post-mortem degli incidenti rivelando chi ha modificato quale configurazione e quando. Esportare le voci dell'itinerario di controllo impostazioni per conservarle oltre i 180 giorni quando i requisiti di conformità o contrattuali richiedono finestre storiche più lunghe.
- **Field Audit Trail:** (richiede Salesforce Shield) tiene traccia delle variazioni storiche dei valori dei campi. Abilitare l'itinerario di controllo campi in modo selettivo per i campi contenenti dati sensibili, i dati regolamentati che richiedono la cronologia delle modifiche o i dati aziendali critici in cui la comprensione dei valori storici facilita le operazioni e la generazione di rapporti sulla conformità.
- **Controllo dello stato:** fornisce una valutazione automatica della configurazione di sicurezza confrontando le impostazioni correnti con i consigli di base sulla sicurezza di Salesforce. Pianificare revisioni trimestrali del controllo dello stato e rimediare ai risultati in base alla priorità dei rischi per l'ambiente. Non tutti i risultati richiedono una riparazione se esistono controlli compensativi o tolleranze del rischio diverse rispetto alle raccomandazioni predefinite, ma ogni risultato merita una revisione deliberata.

#### Monitoraggio delle applicazioni e dell'integrazione

Il monitoraggio della piattaforma rivela lo stato a livello di organizzazione ma ignora i problemi specifici dell'applicazione. Monitorare lo stato delle applicazioni dal punto di vista dell'utente strumentando i journey aziendali critici:

Definire i processi utente critici in base all'impatto sul business e monitorare le percentuali di successo end-to-end, il tempo di completamento, i punti di abbandono e le percentuali di errore. I flussi critici includono in genere attività generanti reddito (invio di ordini, esecuzione di contratti, chiusura di opportunità), attività a volume elevato (accesso degli utenti, operazioni di ricerca, creazione di record) e attività richieste per la conformità (acquisizione del consenso, evasione dei diritti degli interessati, flussi di lavoro sensibili al controllo).

Processi strumentali con indicatori di punti salienti che indicano inizio, completamento, abbandono e fallimento in ogni fase significativa. Avvisa quando le percentuali di successo dei flussi scendono al di sotto delle soglie accettabili o la durata supera gli obiettivi di latenza. Il monitoraggio a livello di processo rivela problemi invisibili nel monitoraggio a livello di componente poiché un journey utente che tocca più classi Apex, diversi flussi, tre eventi piattaforma e due integrazioni esterne può non riuscire in qualsiasi punto di transizione.

Monitorare l'integrità dell'integrazione in modo bidirezionale. Tenere traccia delle chiamate in uscita ai sistemi esterni per le percentuali di successo, la latenza, gli schemi di tentativo e i tipi di errore. Tenere traccia delle chiamate in entrata da sistemi esterni per rilevare schemi di volume, errori di autenticazione, errori di convalida dei dati e durata dell'elaborazione. Il monitoraggio dell'integrazione spesso rivela i problemi del sistema esterno prima che gli operatori li rilevino, abilitando l'inoltro al livello superiore proattivo.

Stabilire SLA di integrazione con partner esterni e monitorare le prestazioni effettive rispetto agli obiettivi prefissati. Quando si verificano violazioni del contratto sul livello di servizio (SLA), la telemetria distingue se i problemi hanno origine in Salesforce, nel livello di integrazione, nel percorso di rete o nel sistema esterno. Questa distinzione è importante durante l'inoltro degli incidenti al livello superiore e le trattative sui contratti.

#### Indicatori e obiettivi del livello di servizio

Gli indicatori del livello di servizio (SLI) sono metriche accuratamente selezionate che rappresentano la qualità percepita dagli utenti. Gli obiettivi del livello di servizio (SLO) sono valori target per gli SLI che bilanciano le aspettative degli utenti con gli investimenti operativi. Per le soluzioni Salesforce, gli SLI efficaci includono:

- **Disponibilità:** Percentuale di tempo in cui la soluzione risponde correttamente alle richieste degli utenti. Misurare la disponibilità dal punto di vista dell'utente, non dal punto di vista dell'infrastruttura. Una soluzione in cui la piattaforma è disponibile ma gli utenti non possono accedere a causa di una configurazione errata del Single Sign-On (SSO) non è disponibile indipendentemente dal tempo di attività della piattaforma.
- **Latenza:** Tempo dall'avvio dell'azione utente alla risposta visibile. Definire obiettivi di latenza a percentili specifici (p50, p90, p99) anziché alle medie, poiché le medie oscurano le esperienze terribili subite dalle richieste più lente. Una latenza p99 di 8 secondi indica che 1 richiesta su 100 richiede più di 8 secondi, il che potrebbe rappresentare migliaia di esperienze negative giornaliere in soluzioni a traffico elevato.
- **Percentuale di successo:** Percentuale di operazioni completate senza errori visibili agli utenti. Distinguere tra errori causati dall'utente (input non valido, autorizzazioni insufficienti) ed errori causati dal sistema (errori del limite del governor, timeout di integrazione, eccezioni non gestite). Solo gli errori causati dal sistema vengono conteggiati nei SLO delle percentuali di successo.
- **Portata:** Volume di operazioni completate per unità di tempo. La produttività è importante per l'elaborazione batch, le importazioni di dati, i processi pianificati e le operazioni in blocco in cui il rispetto delle scadenze aziendali dipende dalla capacità di elaborazione.

Impostare gli SLO in base ai requisiti degli utenti, non alle capacità tecniche. La domanda non è: "Quanto velocemente possiamo farlo?" ma piuttosto: "Quanto velocemente deve essere necessario affinché gli utenti raggiungano i loro obiettivi?" Una destinazione di caricamento pagina di 200 ms è priva di significato se gli utenti possono tollerare due secondi. Al contrario, un target di due secondi non ha senso se gli utenti abbandonano dopo 500ms. La ricerca degli utenti, l'analisi delle sessioni e i requisiti aziendali sono alla base di target SLO realistici.

Monitorare la frequenza di combustione SLI per rilevare quando vengono accumulati i budget degli errori di scarico delle violazioni SLO. I budget per gli errori rappresentano percentuali di errore accettabili che bilanciano l'esperienza degli utenti con gli investimenti operativi. Quando la frequenza di combustione supera i livelli sostenibili, interrompere il lavoro delle funzioni e concentrarsi sui miglioramenti dell'affidabilità fino al recupero degli SLO. Questa disciplina evita lo schema comune in cui i team ignorano l'affidabilità degradante mentre inseguono le scadenze delle funzioni fino a quando guasti catastrofici costringono a intervenire in caso di emergenza.

#### Architettura di avviso

Gli avvisi notificano alle persone quando i sistemi automatici rilevano problemi che richiedono giudizio o azione da parte delle persone. Un avviso efficace bilancia la copertura (rilevando problemi reali) con precisione (evitando falsi allarmi). Un avviso inadeguato può far mancare gli incidenti (pochi avvisi, soglie troppo alte) o creare stanchezza (troppi avvisi, soglie troppo basse) in cui gli operatori imparano a ignorare le notifiche.

Progettare avvisi sull'agibilità. Ogni avviso deve rispondere a tre domande:

1. Cosa c'è che non va?
2. Perche' importa?
3. Cosa devo fare?

Gli avvisi privi di risposte chiare addestrano gli operatori a ignorarli. Ad esempio, un avviso che indica "Le chiamate API hanno superato l'80% del limite" senza contesto su quale API, quale integrazione o quale azione intraprendere fornisce informazioni insufficienti per la risposta.

Implementare livelli di gravità degli avvisi corrispondenti alle procedure di inoltro al livello superiore operativo:

- **Avvisi critici:** indicano il degrado del servizio rivolto agli utenti che richiede una risposta immediata indipendentemente dall'ora del giorno. Pagina di avvisi critici tecnici su chiamata. Gli esempi includono errori di accesso che superano la soglia impostata, flussi che generano reddito al di sotto dello SLO di disponibilità o rilevamento di perdite di dati.
- **Avvisi di avvertenza:** indicano problemi che diventeranno critici senza intervento ma non interessano ancora gli utenti. Gli avvisi generano ticket per le indagini sull'orario di ufficio. Ad esempio, il consumo API tende verso i limiti giornalieri, i processi batch completati ma mancanti degli obiettivi SLA o gli errori di integrazione in aumento ma ancora al di sotto della soglia di errore.
- **Avvisi informativi:** consentono di essere consapevoli delle modifiche operative senza necessità di intervento. Gli avvisi sulle informazioni vengono visualizzati nei cruscotti digitali di monitoraggio ma non generano notifiche. Gli esempi includono distribuzioni riuscite, completamento della manutenzione pianificata o modifiche della configurazione.

Stabilire la cadenza di revisione degli avvisi per valutare la qualità degli avvisi e modificare le soglie in base agli schemi di incidente effettivi. Tenere traccia delle metriche degli avvisi, tra cui il tasso di veri positivi (avvisi che indicano problemi effettivi), il tasso di falsi positivi (avvisi in cui non esisteva alcun problema) e il tempo necessario per la risoluzione (la velocità con cui gli avvisi hanno portato alla risoluzione dell'incidente). I tassi di falsi positivi elevati indicano soglie eccessivamente sensibili che richiedono una rettifica per ripristinare il Trust operatore.

### Procedure DevOps

La cultura DevOps combina le responsabilità di sviluppo e operative in team unificati che sono titolari dei risultati delle soluzioni dalla conferma iniziale del codice fino al funzionamento di produzione. DevOps consente una consegna più rapida, una qualità superiore e risultati operativi migliori rispetto alle organizzazioni tradizionali in silo in cui gli sviluppatori affidano il lavoro ai team operativi che non hanno il contesto per eseguirlo in modo efficace.

| Fase | Aspetto | Scambi |
| :---- | :---- | :---- |
| **Ottimizzato**: spedizione rapida con costi di pipeline minimi | Metadati controllati dalla fonte distribuiti manualmente tramite l'interfaccia della riga di comando (CLI) o un ambiente/strumento di sviluppo integrato gestito (IDE). La convalida e il ritiro sono manuali, poiché il ritiro è l'annullamento manuale delle modifiche e la ridistribuzione della versione precedente. | Minimo sovraccarico della pipeline e percorso più veloce per la produzione per una piccola superficie. Man mano che il numero di team e componenti aumenta, la distribuzione manuale diventa il collo di bottiglia e la qualità dipende interamente dalla disciplina individuale anziché da un cancello imposto. |
| **Ottimizzazione della scala**: modifica ripetibile chiusa a cadenza sicura | Integrazione/distribuzione continua automatizzata. Ogni conferma viene creata e testata in un ambiente fresco, un branch principale protetto blocca l'unione finché non vengono superati i controlli e le modifiche promosse attraverso i livelli Sandbox con convalida prima della produzione. | Modifiche ripetibili con gate a una cadenza di sicurezza più rapida, con regressioni rilevate prima dell'unione. Richiede all'ingegneria di creare e gestire la pipeline, di mantenere le suite di test da cui dipende e di mantenere aggiornati i livelli Sandbox. |
| **Ottimizzazione della governance**: rilascio dimostrabile e controllato in tutta l'azienda | Rilascio controllato. Cancelli di approvazione e esposizione progressiva in corso di realizzazione, il cambiamento è regolato in modo coerente in più organizzazioni e sistemi, con ogni distribuzione controllabile e reversibile rispetto a uno standard definito. | Cambiamento dimostrabile, affidabile e reversibile su scala aziendale. Contro l'approvazione e il peso del controllo che rallenta ogni modifica e l'orchestrazione per mantenere coerente la governance del rilascio nelle organizzazioni. |

#### Sviluppo basato sulla fonte

Lo sviluppo basato sul sorgente considera tutti gli elementi della soluzione (metadati, configurazione, codice, documentazione) come file sorgente controllati dalla versione anziché come impostazione "point-and-click" che si verifica solo nelle organizzazioni. Il controllo sorgente consente build riproducibili, sviluppo collaborativo, tracciamento delle modifiche e opportunità di distribuzione automatizzate.

Salesforce DX fornisce la toolchain per lo sviluppo basato sulla fonte. L'API dei metadati espone la configurazione dell'organizzazione come file XML. Le organizzazioni vuote offrono ambienti di sviluppo non riutilizzabili creati a partire dal controllo sorgente. Gli strumenti CLI abilitano la distribuzione con script e la manipolazione dell'organizzazione. I sistemi di controllo delle versioni, incluso Git, tengono traccia delle modifiche e abilitano flussi di lavoro collaborativi.

Strutturare deliberatamente i metadati per consentire la collaborazione in team. Le strutture modulari dei pacchetti consentono ai team di lavorare in modo indipendente senza conflitti di unione. Separare i componenti condivisi (layout di pagina, insiemi di autorizzazioni e campi personalizzati) dai componenti specifici delle funzioni (classi Apex, flussi e componenti Lightning). Chiari confini di proprietà evitano il caos di tutti che cambiano tutto.

#### Revisione codice

La revisione del codice offre controllo della qualità, condivisione Knowledge e opportunità di apprendimento prima che le modifiche raggiungano la produzione. Revisioni efficaci del codice bilanciano precisione e velocità, fornendo feedback significativi senza creare colli di bottiglia nella distribuzione.

Stabilire criteri di riesame chiari. I revisori controllano:

- Correttezza: il codice fa ciò che dichiara?
- Manutenibilità - Gli sviluppatori futuri possono comprenderlo e modificarlo?
- Prestazioni - Questo approccio è scalabile in modo appropriato?
- Sicurezza - Esistono rischi di iniezioni o bypass di autorizzazioni?
- Coerenza: corrisponde agli schemi e agli standard del progetto?

Senza criteri espliciti, le recensioni diventano soggettive o superficiali.

Richiedere due approvazioni per le modifiche legate alla produzione. L'approvazione da parte di un revisore singolo crea silos Knowledge e non rileva i problemi che potrebbero emergere da prospettive alternative. Il requisito di due revisori distribuisce Knowledge, mantiene il fattore bus superiore a uno e rileva più difetti. Bilanciare i requisiti di approvazione con le dimensioni del team: la necessità di tre approvazioni in un team di cinque persone crea colli di bottiglia.

Mantenere piccole le richieste di estrazione. Le pubbliche relazioni con centinaia di righe modificate ricevono un esame rapido perché i revisori affrontano un carico cognitivo schiacciante. Le pubbliche relazioni che modificano una funzione in 200-400 righe ricevono una revisione approfondita che rileva problemi sottili. Suddividere le funzionalità di grandi dimensioni in blocchi rivedibili che offrono risultati incrementali.

Automatizzare i controlli meccanici. La formattazione del codice, la conformità alla convenzione di denominazione, i requisiti di copertura dei test e i controlli dell'analisi statica dovrebbero essere eseguiti automaticamente anziché richiedere l'attenzione del revisore. I revisori dovrebbero concentrarsi su questioni di logica, progettazione e manutenibilità che richiedono un giudizio umano.

#### Strategia di test

I test offrono la certezza che le soluzioni funzionino correttamente e continuino a funzionare man mano che le modifiche si accumulano. I test efficaci bilanciano la copertura (la quantità di esercizio dei test di codice e funzionalità) con la velocità di esecuzione (la velocità con cui vengono completate le suite di test) e il carico di manutenzione (la quantità di impegno richiesto per il mantenimento dei test).

- **Test di unità:** convalidare i singoli componenti isolatamente. I test di unità Apex convalidano i metodi e le classi in modo isolato dai dati dell'organizzazione e dalle dipendenze esterne esistenti. I test dei componenti Web Lightning convalidano la logica dei componenti e il rendering senza API di backend. Test di unità ben progettati vengono eseguiti in pochi secondi, fornendo un feedback immediato durante lo sviluppo. Obiettivo di copertura del codice requisito minimo superiore al 75% solo dai test di unità, considerando la copertura come minimo e non come massimo.
- **Test integrazione:** convalidare le interazioni tra i componenti. I test di integrazione eseguono operazioni di database effettive, chiamate reali a sistemi esterni fittizi e comportamento limite governor autentico. I test di integrazione individuano i presupposti che i test di unità non tengono presenti: stati dei dati imprevisti, problemi di autorizzazioni, limiti di operazioni in blocco e dipendenze degli ordini di attivazione. I test di integrazione vengono eseguiti da secondi a minuti per test.
- **Test end-to-end (E2E):** convalidare i journey utente completi dall'accesso al completamento dell'operazione. I test E2E vengono eseguiti in ambienti Sandbox Completi, esercitando interazioni dell'interfaccia utente, processi di backend, operazioni asincrone e punti di contatto di integrazione. I test E2E rilevano i problemi che emergono solo quando viene eseguito il sistema completo: condizioni di gara, flussi di lavoro utente imprevisti, problemi di configurazione dell'ambiente. I test E2E vengono eseguiti da minuti a ore per le suite complete.
- **Test prestazioni:** convalidare il comportamento della soluzione sotto carico. I test delle prestazioni misurano i tempi di risposta, la produttività, il consumo di risorse e la prossimità limite del governor in base a schemi di traffico realistici. I test delle prestazioni impediscono il rilascio di modifiche che peggiorano le prestazioni, rilevano gli schemi di query N+1 prima della produzione e convalidano lo spazio di attesa della capacità prima dei periodi di punta. I test delle prestazioni richiedono volumi di dati simili a quelli di produzione e vengono eseguiti in ambienti di test dedicati.

Implementare la strategia della piramide di test: molti test di unità veloci, meno test di integrazione, test E2E selettivi e test delle prestazioni convalidati separatamente sotto carico. Questo bilanciamento consente un'iterazione rapida (test di unità rapidi forniscono un feedback immediato) assicurando al contempo che i punti di integrazione funzionino correttamente (i test di integrazione rilevano problemi tra i componenti) e che l'esperienza utente rimanga accettabile (i test E2E convalidano i journey completi).

Automatizzare l'esecuzione dei test nelle pipeline CI. Non eseguire manualmente le suite di test prima delle conferme, ma lasciare che CI esegua automaticamente le suite di test prima di ogni conferma. I test automatici rilevano immediatamente le regressioni, applicano gli standard di qualità in modo coerente e impediscono il graduale decadimento della qualità che si verifica quando i test manuali diventano facoltativi durante la pressione delle scadenze.

#### Pipeline CI/CD

Le pipeline di integrazione continua (CI) e distribuzione continua (CD) automatizzano il percorso dalla conferma del codice alla distribuzione in produzione. CI/CD riduce gli errori umani, accelera il feedback, offre controlli di qualità coerenti e abilita la cadenza di rilascio rapida.

- L'**integrazione continua** crea, testa e convalida automaticamente ogni conferma del codice. Quando gli sviluppatori inviano tramite push le conferme per il controllo delle versioni, i sistemi CI eseguono l'esecuzione di nuove organizzazioni, distribuiscono le modifiche, eseguono suite di test automatiche, eseguono analisi del codice statico, controllano i requisiti di copertura dei test e riportano i risultati in pochi minuti. Un feedback rapido consente agli sviluppatori di risolvere i problemi mentre il contesto è aggiornato anziché scoprire i problemi giorni dopo durante i test manuali di integrazione.

Richiedere l'esito positivo del CI prima di consentire le unioni con il branch principale. Questa disciplina (spesso chiamata "protect main") impedisce l'accumulo di codice interrotto nei branch condivisi in cui blocca altri sviluppatori. Le filiali protette con gate CI mantengono il branch principale sempre distribuibile, abilitando il rilascio su richiesta anziché il rilascio quando-principale-accade-al-lavoro.

- La **distribuzione continua** distribuisce automaticamente le modifiche convalidate attraverso gli ambienti verso la produzione. Quando CI convalida le modifiche in ambienti isolati, le pipeline CD vengono distribuite ai Sandbox di integrazione, eseguono ulteriori test, vengono distribuite alla gestione temporanea, eseguono la convalida finale e, se si desidera, vengono distribuite alla produzione automaticamente o dopo le autorizzazioni manuali.

Implementare strategie di distribuzione progressiva che limitino il raggio di esplosione durante le distribuzioni di produzione:

- **Distribuzione blu-verde:** mantiene due ambienti di produzione identici. Il traffico viene instradato all'ambiente blu mentre l'ambiente verde riceve una nuova distribuzione. Dopo la convalida, il traffico passa all'ambiente verde. L'ambiente blu rimane in esecuzione come destinazione di ritiro immediato.
- **Distribuzione Canary:** rilascia le modifiche a un piccolo sottoinsieme di utenti prima della distribuzione completa. Il canarino iniziale riceve una piccola percentuale del traffico durante il monitoraggio dei tassi di errore, della latenza e del comportamento degli utenti. Il canarino riuscito si espande progressivamente (ad esempio, dal 5% al 25%, quindi al 50% e quindi al 100%). I problemi rilevati durante la distribuzione di Canary interrompono il rilascio prima di interessare tutti gli utenti. La distribuzione Canary funziona bene per le soluzioni Salesforce con livelli di instradamento esterni o flag di funzioni che abilitano l'esposizione selettiva delle funzioni.
- **Feature flag:** abilitare il controllo in fase di esecuzione della visibilità delle funzioni indipendentemente dai tempi di distribuzione. Le nuove funzioni vengono distribuite all'ambiente di produzione ma rimangono nascoste dietro i flag finché non vengono abilitate esplicitamente. I flag delle funzioni supportano la distribuzione canary, i test A/B, l'implementazione graduale e il ritiro immediato attivando i flag anziché distribuire il codice.

*Nota*: Gli schemi di distribuzione canarino e blu-verde si applicano alle applicazioni personalizzate ospitate su Heroku o MuleSoft distribuite su CloudHub 2.0 tramite l'allocazione delle risorse e i controlli di distribuzione del traffico. Le distribuzioni di metadati principali della piattaforma Salesforce sono transazioni "tutto o niente".

#### Infrastruttura come codice

Infrastructure as code (IaC) considera la definizione di un ambiente (forma dell'organizzazione, metadati, dipendenze e dati di configurazione e seed che lo rendono funzionale) come un'origine controllata dalla versione anziché come un'impostazione eseguita manualmente in ogni organizzazione. In Salesforce non sono presenti server di cui eseguire il provisioning, quindi IaC determina come viene assemblato un ambiente, non l'hardware sottostante. Gli ambienti codificati sono riproducibili, confrontabili e non riutilizzabili, ed è esattamente questo che li impedisce di andare alla deriva.

Gli ambienti sono definiti in base all'origine anziché alla configurazione manuale. Un file di definizione organizzazione vuota specifica la versione, le funzioni abilitate e le impostazioni, in modo che chiunque, o una pipeline, possa avviare un'organizzazione identica e non riutilizzabile su richiesta. I Sandbox seguono un percorso diverso: vengono forniti a partire da una definizione che assegna un nome al tipo di copia e al modello, quindi ereditano la configurazione dall'organizzazione di produzione che clonano, offrendo ambienti a maggiore fedeltà per l'integrazione e la gestione temporanea. Le definizioni dei pacchetti dichiarano i componenti e le dipendenze di una soluzione, rendendo le build riproducibili dall'origine anziché dipendenti dallo stato accumulato di un'organizzazione longeva.

Anche la base di riferimento che ogni ambiente presuppone è stata modificata. I metadati personalizzati, la configurazione delle credenziali denominate e le definizioni delle impostazioni personalizzate vengono distribuiti come metadati, mentre i valori di impostazione e i record di riferimento vengono caricati dai dati seed con versione. Mantenere entrambi il controllo sorgente insieme al codice significa che ogni ambiente inizia da una base di riferimento nota e coerente anziché configurata manualmente.

Codificando gli ambienti in questo modo si attacca la fluttuazione della configurazione all'origine. Quando la definizione di un ambiente risiede nel controllo di versione, le differenze tra gli ambienti emergono come differenze visibili anziché come divergenze silenziose e la creazione di un ambiente pulito è più rapida del debug di un ambiente che è andato in fluttuazione. Il reprovisioning dall'origine abbrevia il ripristino quando un ambiente viene danneggiato e consente alle opportunità in corso di realizzazione di supportare gli ambienti usa e getta per ogni modifica senza impostazione manuale.

#### Strategia Sandbox

I Sandbox offrono ambienti isolati per lo sviluppo, il test e la formazione senza rischi per i dati di produzione o la configurazione. Una strategia Sandbox efficace bilancia la fedeltà dell'ambiente (la corrispondenza dei Sandbox con la produzione) con il costo e la frequenza di aggiornamento.

- **I Developer Sandbox** offrono ambienti isolati leggeri per lo sviluppo di singole funzioni. Gli sviluppatori creano organizzazioni vuote dal controllo sorgente per il lavoro quotidiano, utilizzando Sandbox per sviluppatori per il test di integrazione con dipendenze condivise. I Developer Sandbox e le organizzazioni vuote si aggiornano spesso mantenendo la configurazione sincronizzata con l'ambiente di produzione.
- I **Sandbox di integrazione** (developer pro o copia parziale) offrono ambienti condivisi in cui più funzioni si integrano e interagiscono. I Sandbox di integrazione includono dati di produzione sufficienti per testare flussi di lavoro realistici senza il costo e la complessità delle copie complete dei dati. I test di integrazione vengono eseguiti sui Sandbox di integrazione prima della promozione a gestione temporanea.
- **I Sandbox di** gestione temporanea (copia completa) riproducono la configurazione e i dati di produzione, fornendo la convalida finale prima della distribuzione in produzione. I Sandbox di gestione temporanea ricevono i rilasci prima della produzione, abilitando test di produzione delle procedure di distribuzione, delle caratteristiche delle prestazioni e degli script di migrazione dei dati. I Sandbox di gestione temporanea si aggiornano trimestralmente o prima dei rilasci principali.
- I **Sandbox di formazione** offrono ambienti realistici per la formazione e la demo degli utenti senza esporre dati reali dei clienti. I Sandbox di addestramento possono contenere dati sintetizzati o dati di produzione anonimizzati. Gli ambienti di formazione rimangono stabili per periodi prolungati per supportare materiali di formazione e processi di certificazione coerenti.

Automatizzare l'aggiornamento del Sandbox e il caricamento dei dati. L'aggiornamento manuale del Sandbox diventa un collo di bottiglia che impedisce test frequenti con dati simili a quelli di produzione. Le procedure di aggiornamento automatico combinate con script di caricamento dati abilitano la reimpostazione dell'ambiente on-demand, supportando sia le opportunità di integrazione continua che le esigenze di test manuali.

Nota: "Sandbox" ha due significati distinti in un'azienda agente. I Sandbox sopra sono ambienti: copie isolate di un'organizzazione in cui i team creano e testano prima che le modifiche raggiungano la produzione. Il Sandboxing delle azioni di un agente è diverso. È il confine in fase di esecuzione che limita dove e come viene eseguita un'azione autonoma, tramite autorizzazioni limitate, accesso limitato a oggetti e integrazione ed esecuzione controllata, in modo che l'agente non possa andare oltre l'ambito previsto. I due elementi sono complementari: uno Developer Sandbox è il luogo in cui si convalidano le azioni di un agente rispetto ai dati non di produzione e il Sandboxing azioni è ciò che contiene tali azioni nell'ambiente di produzione.

#### Procedure di distribuzione sicura

Anche con le opportunità in corso di realizzazione automatiche, le distribuzioni comportano dei rischi. Le procedure di distribuzione sicura riducono il rischio attraverso la convalida, il monitoraggio e l'esecuzione controllata:

- **Convalida distribuzione:** esegue la distribuzione come esecuzione a secco senza confermare le modifiche. La convalida rileva errori di distribuzione (dipendenze mancanti, conflitti tra i componenti, riferimenti non validi) prima della distribuzione effettiva. Salesforce supporta le distribuzioni di convalida sia tramite l'interfaccia utente che tramite CLI, abilitando la convalida in produzione durante l'orario di ufficio anche quando la distribuzione effettiva attende le finestre di manutenzione.
- **Monitoraggio distribuzione:** controlla le metriche chiave durante e dopo la distribuzione. Monitorare le percentuali di errore, le metriche delle prestazioni, le percentuali di successo dei flussi utente e il consumo dell'API. Modifiche improvvise dopo la distribuzione indicano una regressione che richiede un'analisi e un possibile ritiro. Il monitoraggio automatico confronta le metriche pre-distribuzione e post-distribuzione, avvisando quando la deviazione statistica supera le soglie.
- **Runbook di distribuzione:** procedure di distribuzione dei documenti che includono prerequisiti, fasi di esecuzione, controlli di convalida, procedure di ritiro e piano di comunicazione. I Runbook trasformano le distribuzioni da stressanti cerimonie tribali di Knowledge in procedure di routine che chiunque può eseguire. I Runbook si evolvono attraverso retrospettive di distribuzione che acquisiscono le lezioni apprese e prevengono problemi ricorrenti.
- **Funzionalità di rollback:** fornisce un percorso di escape quando le distribuzioni non riescono. Il ritiro dei metadati Salesforce richiede la ridistribuzione della versione precedente anziché dei comandi di ritiro nativi, rendendo il controllo delle versioni fondamentale. Gestire i pacchetti di distribuzione per ogni versione di produzione abilitando la distribuzione rapida. Per le modifiche dei dati, gestire backup pre-distribuzione che abilitano il ripristino. Per le modifiche alla configurazione, tenere traccia dei valori precedenti in Itinerario di controllo impostazioni.

Pianificare le distribuzioni durante i periodi di traffico basso in cui l'impatto della distribuzione riguarda meno utenti. Le distribuzioni del fine settimana e della sera riducono al minimo i rischi aziendali ma aumentano il carico operativo. Bilanciare l'impatto degli utenti con la sostenibilità del team. Le soluzioni con procedure di distribuzione efficaci e un monitoraggio completo possono essere distribuite in modo sicuro durante l'orario di ufficio, ma le soluzioni non dimostrate traggono vantaggio dalla distribuzione fuori orario fino a quando non aumenta la fiducia.

#### Gestione della configurazione

La configurazione è un metadati che regola il comportamento delle soluzioni: impostazioni, funzioni, autorizzazioni, integrazioni e personalizzazione dell'organizzazione. Le modifiche alla configurazione influiscono immediatamente sulle soluzioni in esecuzione senza distribuzione di codice, rendendo la gestione della configurazione fondamentale per la stabilità operativa.

Configurazione della versione nel controllo sorgente insieme al codice. Le definizioni dei profili, le assegnazioni degli insiemi di autorizzazioni, le impostazioni personalizzate, le definizioni degli eventi piattaforma, le credenziali denominate e le impostazioni dei siti remoti appartengono tutte al controllo delle versioni. La configurazione con versione abilita l'automazione della distribuzione, il tracciamento delle modifiche, la coerenza dell'ambiente e la funzionalità di ritiro.

Rilevamento e correzione della fluttuazione della configurazione. Nel tempo, le organizzazioni di produzione si allontanano dalla configurazione documentata poiché gli amministratori apportano modifiche dirette, gli hot-fix ignorano i normali processi di distribuzione e si accumulano soluzioni non documentate. Il confronto automatico tra la configurazione di produzione e il controllo di versione rivela la fluttuazione. Pianificare il rilevamento e la correzione trimestrali delle fluttuazioni per evitare che il debito di configurazione si accumuli fino al punto in cui le distribuzioni diventano imprevedibili.

Decisioni di configurazione dei documenti e relative motivazioni. I futuri manutentori devono capire non solo che cosa è configurato ma perché. L'impostazione delle impostazioni predefinite dell'organizzazione su Privato per account ma Pubblico per referente richiede la documentazione che spiega il requisito aziendale che ha determinato questa decisione. Senza una logica documentata, i cambiamenti futuri rischiano di rompere i presupposti sepolti nei processi aziendali.

### Automazione ed efficienza

L'automazione elimina il lavoro manuale ripetitivo, riduce gli errori umani e consente di scalare le operazioni senza aumentare il personale in modo proporzionale. Per le soluzioni Salesforce, le opportunità di automazione riguardano le funzioni dichiarative della piattaforma, l'automazione programmatica e le procedure operative.

#### Automazione dichiarativa al primo posto

Gli strumenti di automazione dichiarativa di Salesforce Flow Builder, Campi formula, Regole di convalida, Processi di approvazione consentono ai non sviluppatori di implementare logica aziendale complessa senza codice. L'automazione dichiarativa offre vantaggi di governance (gli amministratori possono modificare senza distribuzioni), trasparenza (i documenti di progettazione visivi) e ottimizzazione della piattaforma (le operazioni dichiarative spesso vengono eseguite in modo più efficiente rispetto al codice equivalente).

- **Flow Builder:** automatizza i processi complessi combinando interazione degli utenti, manipolazione dei dati, logica aziendale e integrazione. I flussi gestiscono schemi comuni, tra cui la creazione di record con ricerche dipendenti, l'instradamento condizionale dell'approvazione, le importazioni di dati in più fasi, i processi di pulitura pianificati e i flussi di lavoro di notifica degli errori. I flussi AutoLaunched vengono eseguiti in caso di modifiche dei record, intervalli pianificati o chiamata esplicita dal codice. I flussi schermata guidano gli utenti nei processi in più fasi con una logica di ramificazione basata sull'input dell'utente.

Progettare i flussi per riutilizzarli e mantenerli. I sottoflussi incapsulano schemi comuni (come la gestione degli errori o la logica di blocco dei record) che più flussi controllanti riutilizzano. Variabili di flusso ben denominate e descrizioni esplicite creano una logica di autodocumentazione comprensibile per i futuri manutentori. La progettazione modulare del flusso consente di testare i singoli componenti prima dell'integrazione.

- **Campi formula:** calcolare i valori dinamicamente da altri campi senza aggiornare il codice o il database. Le formule supportano calcoli complessi, logica condizionale, aritmetica delle date e manipolazione del testo. I campi formula funzionano in rapporti, visualizzazioni elenco, regole di convalida e flussi, offrendo calcoli coerenti in contesti diversi. Le formule vengono eseguite in modo efficiente perché non consumano memoria di database e calcolano al volo durante l'accesso ai record.
- **Regole di convalida:** applicare la qualità dei dati per risparmiare tempo. Le regole di convalida rilevano gli errori di immissione dei dati, applicano le regole aziendali e impediscono le transizioni tra stati non validi. Posizionare le regole di convalida sugli oggetti standard e personalizzati per individuare gli errori indipendentemente dalla fonte di dati (interfaccia utente, API, Data Loader, integrazione). I messaggi di errore delle regole di convalida ben organizzati guidano gli utenti nella correzione dei problemi anziché frustrarli con messaggi tecnici criptici.
- **Processi di approvazione:** instradare i record attraverso le approvazioni richieste prima dell'avanzamento di stato. I processi di approvazione implementano le gerarchie delle autorità di firma, i riesami della conformità, le approvazioni legali e i flussi di lavoro di consenso multiparte. I processi di approvazione forniscono automaticamente gli itinerari di controllo, registrando chi ha approvato cosa e quando senza sviluppo personalizzato.

#### Schemi di automazione programmatica

Mentre l'automazione dichiarativa gestisce molti scenari, requisiti complessi o vincoli di prestazioni a volte richiedono l'automazione a livello di programmazione in Apex. Un'efficace automazione Apex bilancia potenza e flessibilità rispetto alle sfide di manutenibilità e governance.

- **I framework trigger** offrono una struttura coerente per la logica dei trigger di database. Framework di trigger ben progettati separano le preoccupazioni (quando viene eseguita la logica, quale logica viene eseguita, come vengono ordinate le dipendenze), abilitano/disabilitano i singoli handler senza modifiche del codice e impediscono problemi di ricorsione tramite il tracciamento del contesto. I framework di trigger rendono l'automazione Apex più manutenibile impedendo l'antipattern "one big trigger" in cui la logica non correlata si accumula in monoliti non manutenibili.
- **Batch Apex** elabora grandi volumi di dati in modo asincrono a blocchi, rispettando i limiti del governor durante l'esecuzione di operazioni che andrebbero in timeout nell'esecuzione sincrona. I processi batch gestiscono la pulitura dei dati, gli aggiornamenti in blocco che superano i confini degli oggetti, i calcoli complessi che richiedono più query per record e le operazioni di migrazione dei dati. Progettare processi batch per l'impotenza: l'esecuzione dello stesso processo due volte dovrebbe produrre lo stesso risultato senza lavoro duplicato o danneggiamento.
- Le catene **Apex inseribili in** area di attesa funzionano in modo asincrono tramite sequenze di processi esplicite. Quando i metodi futuri vengono attivati e dimenticati, Queueable Apex abilita sequenze strutturate in cui il completamento di un processo attiva quello successivo. I processi in area di attesa supportano un'orchestrazione complessa che include chiamate API seguite da elaborazione dei dati, trasformazioni dei dati a più fasi e logica di tentativo con backoff esponenziale.
- **Apex pianificato** esegue processi a intervalli fissi. I processi pianificati gestiscono la pulitura periodica, la sincronizzazione notturna dei dati, i sondaggi di integrazione orari e l'elaborazione di fine giornata. Pianificare i processi durante i periodi di traffico basso e implementare il monitoraggio per rilevare le esecuzioni mancate. Valutare se gli intervalli pianificati soddisfano realmente le esigenze aziendali o se l'attivazione basata sugli eventi risponderebbe più rapidamente.

Progettare l'automazione programmatica per la visibilità operativa. Registrare gli orari di inizio/fine, i conteggi dei record elaborati, gli errori riscontrati e le metriche delle prestazioni. Quando i processi batch falliscono silenziosamente, spesso passano inosservati finché gli utenti non notano problemi di dati giorni dopo. La registrazione e gli avvisi proattivi trasformano gli errori silenziosi in incidenti diagnosticabili.

#### Eventi piattaforma per l'architettura basata sugli eventi

Gli eventi piattaforma abilitano un'architettura basata sugli eventi in cui i produttori pubblicano eventi senza conoscere i consumatori e i consumatori si abbonano agli eventi senza dipendere dai produttori. L'architettura basata sugli eventi disaccoppia i componenti, abilita l'elaborazione asincrona e supporta schemi di integrazione multilingue.

- **Pubblicazione evento piattaforma:** notifica agli abbonati interessati eventi aziendali significativi. L'inserimento degli ordini, l'elaborazione dei pagamenti, il completamento dell'evasione, la violazione degli SLA e le condizioni di errore rappresentano tutti eventi che meritano di essere pubblicati. I payload degli eventi includono un contesto sufficiente per consentire agli abbonati di reagire in modo appropriato senza ulteriori query. Pubblicare eventi da trigger, flussi, chiamate Apex o API, offrendo flessibilità nell'approvvigionamento degli eventi.
- **Abbonamenti evento piattaforma:** reagire agli eventi pubblicati tramite trigger Apex, flussi o piattaforme di integrazione esterne. Gli abbonati elaborano gli eventi in modo asincrono, ovvero i publisher non attendono il completamento dell'abbonato. L'elaborazione basata sugli eventi rispetta i limiti del governor distribuendo il lavoro in contesti di esecuzione separati anziché consumare limiti in transazioni sincrone globali.
- **Event replay:** consente agli abbonati di elaborare eventi storici. Utilizzare Platform Event Replay ID per riprodurre gli eventi da un punto specifico. Gli abbonati esterni devono gestire il proprio stato Replay ID. Poiché la consegna avviene almeno una volta, l'elaborazione dei duplicati è possibile: gestirla nella logica dell'abbonato. Configurare la conservazione degli eventi in base ai requisiti di ripristino dell'abbonato: 72 ore per gli eventi piattaforma a volume elevato e 24 ore per gli eventi standard legacy sono sufficienti per un ripristino rapido, una conservazione più lunga supporta gli scenari di ripristino di emergenza.

Progettare eventi per la stabilità. Gli schemi degli eventi diventano contratti tra produttori e consumatori. Le modifiche dello schema richiedono il coordinamento tra più team e sistemi. Aggiungere nuovi campi anziché modificare i campi esistenti quando si estendono gli eventi. Gli eventi di versione diventano esplicitamente inevitabili quando si interrompono le modifiche.

| Fase | Aspetto | Scambi |
| :---- | :---- | :---- |
| **Ottimizzato Lean**: logica standard con automazione senza codice | Automazione dichiarativa per la logica aziendale. I flussi, i campi formula, le regole di convalida e i processi di approvazione gestiscono gli schemi standard. Gli esseri umani gestiscono manualmente le eccezioni durante le esecuzioni. | Più veloce da creare e modificabile senza distribuzione. Man mano che il volume e la complessità aumentano, l'automazione solo dichiarativa raggiunge i limiti di prestazioni e manutenibilità e la logica non documentata si accumula più velocemente di quanto possa essere gestita. |
| **Ottimizzazione su scala**: eseguire lavori complessi a volume elevato senza sforzo manuale | Automazione a livello di programmazione e basata sugli eventi per ciò che non può essere dichiarato. I framework di attivazione, i processi batch e di area di attesa in blocco sicuri e gli eventi piattaforma separano i produttori dai consumatori, ciascuno creato in modo idempotente e strumentato. | Gestisce il lavoro asincrono, a volume elevato, a più fasi che altrimenti richiederebbe limiti o errori su larga scala. Richiede che l'ingegneria lo costruisca in modo sicuro e idempotente, e la strumentazione per evitare errori silenziosi che si nascondano nell'esecuzione asincrona. |
| **Ottimizzazione della governance**: consente di gestire l'automazione in modo affidabile in tutta l'azienda | Automazione orchestrata e governata. Contratti evento stabili con versione, abilitazione controllata degli elementi eseguiti e standard di automazione coerenti applicati in un'azienda, tutti controllabili. | Autonomia affidabile su scala aziendale con controllo comprovato su ciò che viene eseguito. Contro il coordinamento per mantenere i contratti degli eventi tra i team e il peso della governance che rallenta il cambiamento di qualsiasi automazione condivisa. |

### Gestione incidenti

Gli incidenti sono interruzioni non pianificate o peggioramenti del servizio che richiedono una risposta per ripristinare le normali operazioni. Una gestione efficace degli incidenti rileva rapidamente i problemi, li instrada ai soccorritori qualificati, li risolve in modo efficiente ed estrae l'apprendimento per evitare che si ripetano.

#### Rilevamento e risposta agli incidenti

- **Velocità di rilevamento:** determina la durata dell'impatto dell'incidente. Più velocemente si rilevano i problemi, meno danni si accumulano prima che inizi la risposta. I meccanismi di rilevamento includono avvisi di monitoraggio automatico (dai sistemi di osservabilità), rapporti utente (ticket di assistenza e inoltro diretto al livello superiore) e monitoraggio esterno (transazioni sintetiche e servizi di controllo del tempo di attività dall'esterno della rete).

Assegnare priorità agli incidenti in base all'impatto sull'utente anziché alla gravità tecnica. Ad esempio, un errore API che influisce sui processi batch interni ha un'urgenza diversa rispetto agli errori di accesso che impediscono l'accesso a tutti gli utenti.

La gravità dell'incidente guida i tempi di risposta e i percorsi di inoltro al livello superiore:

| Livello di gravità | Descrizione | Esempio |
| :---- | :---- | :---- |
| Gravità 1 | Incidenti che impediscono funzioni aziendali critiche, interessano tutti o la maggior parte degli utenti, causano perdite di dati o presentano emergenze di sicurezza. Gli incidenti di gravità 1 attivano una risposta immediata che include la notifica esecutiva, il coordinamento delle sale di guerra e la risposta globale fino alla risoluzione. | Errore di accesso completo, rilevamento di violazioni dei dati o interruzione del sistema del reddito |
| Gravità 2 | Incidenti che degradano funzioni critiche o interessano popolazioni significative di utenti. Gli incidenti di gravità 2 richiedono una risposta rapida ma non giustificano l'interruzione del sonno o l'annullamento di qualsiasi altro lavoro. | Ricerca che restituisce risultati parziali, timeout dei rapporti o errori di integrazione con soluzioni alternative. |
| Gravità 3 | Incidenti che influiscono su funzionalità limitate o popolazioni di utenti limitate. Gli incidenti di gravità 3 ricevono attenzione in orario di ufficio. | Singolo utente che riscontra problemi, problemi estetici dell'interfaccia utente o lievi incoerenze dei dati. |

Stabilire procedure chiare di risposta agli incidenti che includano chi risponde, come inoltrare al livello superiore, quale cadenza di comunicazione mantenere e come coordinare i vari team. Documentare le procedure in runbook che i tecnici su chiamata possono seguire durante gli incidenti con stress elevato. Knowledge tribale non documentato crea ritardi di risposta mentre le persone capiscono chi chiamare e quali passaggi eseguire.

#### On-Call e Inoltro al livello superiore

- **Rotazione su chiamata:** distribuisce il carico operativo tra i membri del team anziché bruciare pochi eroi che rispondono a ogni incidente. Le rotazioni su chiamata bilanciano i requisiti di copertura (sempre qualcuno disponibile), l'equità (tutti condividono l'onere) e la sostenibilità (le persone hanno bisogno di tempo di recupero dopo incidenti intensi).

Strutturare le rotazioni su chiamata con trasferimenti chiari e responsabilità documentate. La chiamata principale gestisce la risposta iniziale, la chiamata secondaria fornisce l'inoltro al livello superiore quando la chiamata principale necessita di assistenza o se la chiamata principale non è disponibile. I turni su chiamata dovrebbero essere di dimensioni giuste. Ad esempio, iniziare con una settimana e non superare le due settimane: i turni più brevi creano un cambiamento di contesto costante, mentre i turni più lunghi aumentano il rischio di burnout. Pianificare le rotazioni consentendo la pianificazione anticipata degli obblighi personali.

- **Percorsi di inoltro** al livello superiore definiscono quando e come coinvolgere risorse aggiuntive. Chiari criteri di inoltro al livello superiore evitano due modalità di insuccesso: l'inoltro al livello superiore prematuro, che fa perdere tempo all'ingegnere senior per i problemi che i giovani possono gestire, e l'inoltro al livello superiore ritardato, in cui i giovani lottano con problemi che vanno oltre la loro esperienza mentre l'assistenza degli esperti è inattiva. I criteri di inoltro al livello superiore rientrano in genere in tre categorie: trigger basati sul tempo, ad esempio 30 minuti senza avanzamento; trigger di complessità, ad esempio un problema che richiede una competenza non attualmente disponibile; trigger di gravità, ad esempio gli incidenti di gravità 1, che vengono sempre inoltrati al livello superiore.

Fornire ai tecnici su chiamata l'accesso, gli strumenti e le informazioni necessarie. Lo stato su chiamata senza accesso in produzione crea frustrazione e prolunga la durata dell'incidente mentre le persone attendono l'accesso. I toolkit su chiamata includono le credenziali di accesso in produzione, l'accesso ai runbook, i link ai cruscotti digitali di monitoraggio, i referenti per l'inoltro al livello superiore, le procedure di assistenza del fornitore e i modelli di comunicazione.

Compensare equamente il servizio su chiamata. Il lavoro su chiamata interrompe il tempo personale e crea stress. Gli approcci retributivi includono retribuzione aggiuntiva, permessi sostitutivi o crediti di rotazione che riducono altre responsabilità. Senza un equo compenso, le rotazioni su chiamata creano risentimento e gli ingegneri di qualità lasciano le organizzazioni rispettando l'equilibrio tra vita lavorativa e vita privata.

#### Revisioni post-incidente

- **Automa post mortem senza colpa:** estrarre il massimo apprendimento dagli incidenti senza creare paura che impedisce una discussione onesta. La cultura Blameless riconosce che le persone commettono errori in sistemi complessi e si concentra sui miglioramenti del sistema che impediscono incidenti futuri anziché punire le persone per incidenti passati.

Eseguire automazioni post-mortem per tutti gli incidenti di Gravità-1 e Gravità-2 e per tutti gli incidenti che rivelano nuovi schemi o problemi sistemici. La tempistica post mortem è fondamentale: condurre la revisione troppo presto rischia di rendere incomplete le informazioni, mentre condurre la revisione troppo tardi rischia di sbiadire i ricordi. Pianificare le autopsie post mortem entro un periodo di tempo ragionevole (24-48 ore) dopo la risoluzione dell'incidente, lasciando tempo per la raccolta dei dati mentre i dettagli rimangono aggiornati.

Acquisizione post mortem del documento in formato coerente:

- **Tempistica:** Sequenza cronologica degli eventi dal rilevamento iniziale alla risoluzione. Includere indicazioni orarie, azioni intraprese, risultati osservati e decisioni prese. La ricostruzione della sequenza temporale rivela l'efficacia della risposta e identifica i ritardi.
- **Causa principale:** Debolezza del sistema sottostante che ha consentito il verificarsi di incidenti. Passare dalla causa prossima (il trigger immediato) alla causa sistemica (la lacuna di progettazione o processo che ha reso il trigger consequenziale). "L'ingegnere ha distribuito codice non valido" è la causa prossima. "La pipeline di distribuzione non dispone di test automatici per individuare questa classe di errore" è la causa sistemica.
- **Impatto:** Durata dell'impatto utente, conteggio utenti interessati, impatto sul reddito, problemi di integrità dei dati e danni alla reputazione. L'impatto quantificato guida l'assegnazione delle priorità al lavoro di prevenzione: prevenire gli incidenti con impatto di 100.000 dollari merita più investimenti che prevenire gli incidenti con impatto di 1.000 dollari.
- **Prevenzione:** Voci azioni specifiche che impediscono la ricorrenza. Gli elementi di prevenzione efficaci sono concreti e includono azione, assegnatario e completamento pianificato. Ad esempio, aggiungere il test di fumo integrazione alla pipeline CI, titolare: Jane, e completa per: prossimo sprint. Voci di prevenzione vaghe, come "migliora i test", vengono ignorate perché nessuno sa quale azione intraprendere.
- **Miglioramento del rilevamento:** Come rilevare più rapidamente incidenti simili. Gli incidenti rilevati tramite i rapporti utente indicano lacune nel monitoraggio. Gli elementi migliorativi possono includere nuovi avvisi, una migliore strumentazione o un monitoraggio sintetico per i percorsi critici.

Condividere ampiamente i risultati post mortem. L'apprendimento organizzativo richiede la condivisione oltre il team diretto. Gli esami post mortem condivisi a livello aziendale distribuiscono Knowledge sul comportamento del sistema, sugli schemi di errore comuni e sulle procedure di risposta efficaci. Le autopsie post mortem pubbliche (pubblicate esternamente) dimostrano trasparenza e aiutano i clienti a comprendere l'impegno per la qualità del servizio.

| Fase | Aspetto | Scambi |
| :---- | :---- | :---- |
| **Ottimizzato**: risolvere gli incidenti tramite una chiara proprietà. | Una persona è titolare della risposta agli incidenti, che lavora dai runbook per le principali modalità di errore. Il rilevamento è vigile e guidato dall'utente, l'inoltro al livello superiore passa attraverso il supporto della piattaforma. | Minor carico operativo, nessuna rotazione al personale. Il ripristino dipende dalla disponibilità e Knowledge di una persona, il che crea un singolo punto di errore. |
| **Ottimizzazione della scala**: rispondere in modo prevedibile indipendentemente da chi è disponibile. | Una rotazione su chiamata condivisa con livelli di gravità definiti, obiettivi di tempo di risposta per livello, trigger di inoltro al livello superiore documentati e accesso su chiamata e strumenti forniti in anticipo. | Risposta prevedibile disaccoppiata da qualsiasi individuo, con meccanismi di inoltro al livello superiore. Richiede che il personale sostenga la rotazione e la disciplina per mantenere aggiornati i runbook e l'accesso. |
| **Ottimizzazione della governance**: raggiungere gli obiettivi di ripristino confermati ed esercitarli. | Ripristino misurato rispetto agli oggetti tempo di ripristino confermati (RTO), gestione degli incidenti e comunicazione registrati e controllabili, risposta coordinata in tutta l'azienda e notifica normativa o contrattuale integrata nella procedura. | Recupero dimostrabile a fronte di impegni e obblighi soddisfatti nel corso dell’audit. Contro il sovraccarico di coordinamento della risposta a livello aziendale e il peso del processo che la governance formale degli incidenti aggiunge a ogni evento. |

### Miglioramento continuo

L'eccellenza operativa è una pratica continua che richiede continui investimenti in misurazione, apprendimento e miglioramento. I team che trattano le operazioni come impostazione singola si degradano nel tempo man mano che i sistemi diventano complessi e Knowledge operativo si diffonde. I team che abbracciano il miglioramento continuo combinano la capacità operativa, offrendo un valore crescente con uno sforzo sostenibile.

#### Metriche operative e DORA

 Le metriche DORA, del programma DevOps Research and Assessment (DORA), basato sul Rapporto sullo sviluppo software assistito da AI 2025, forniscono misure convalidate dalla ricerca della fornitura del software e delle prestazioni operative. I team con prestazioni di consegna elevate mostrano risultati misurabilmente migliori nelle cinque metriche chiave seguenti:

DORA suddivide queste cinque metriche in due fattori: produttività e instabilità. **Il throughput** è costituito da lead time per le modifiche, frequenza di distribuzione e tempo di ripristino della distribuzione non riuscito: misura la quantità di modifiche che passano alla produzione. **L'instabilità** ha la percentuale di errori di modifica e le metriche della percentuale di rielaborazione rimanenti: misura il grado di efficacia di queste distribuzioni.

- **Frequenza di distribuzione:** misura la frequenza con cui viene rilasciata alla produzione. I team che si muovono più velocemente vengono distribuiti su richiesta, spesso più volte al giorno. La distribuzione frequente consente un feedback rapido, riduce il rischio di distribuzione attraverso modifiche più piccole e si correla a una consegna più rapida delle funzioni. Una bassa frequenza di distribuzione indica un dolore che i team evitano, creando un circolo vizioso in cui una distribuzione poco frequente rende ogni distribuzione più rischiosa.
- **Lead time per modifiche:** misura il tempo dalla conferma del codice alla distribuzione in produzione. Il lead time sub-giornaliero è un segnale forte di consegna ad alte prestazioni e il lead time sub-orario indica una capacità di consegna eccezionale. Lead time brevi consentono di rispondere rapidamente alle esigenze degli utenti, alle minacce competitive e alle vulnerabilità della sicurezza. Lead time lunghi indicano un sovraccarico di processo eccessivo, un'automazione insufficiente o un disfunzionamento organizzativo.
- **Change failure rate:** misura la percentuale di distribuzioni che causano incidenti di produzione che richiedono una riparazione. I team più affidabili mantengono questo tasso costantemente basso, una piccola frazione di tutte le distribuzioni. Un tasso elevato di errori nelle modifiche indica test insufficienti, convalida della distribuzione inadeguata o modifiche affrettate senza controlli di qualità adeguati.
- **Failed deployment recovery time (FDRT):** misura la velocità con cui si esegue il ripristino da una distribuzione non riuscita che richiede un intervento immediato. Il recupero sotto un'ora è un forte segnale di maturità della consegna. Tempi di ripristino brevi indicano una risposta agli incidenti matura, funzionalità di ritiro efficaci e runbook ben collaudati. Tempi di ripristino lunghi indicano una convalida della distribuzione insufficiente, la mancanza di un ritiro automatico o la non chiara proprietà degli incidenti di produzione.
- **Deployment Rework Rate:** misura la frequenza con cui si verificano distribuzioni non pianificate a causa di un incidente di produzione. Una bassa percentuale di rielaborazione indica rilasci stabili e ben testati che non generano interventi di ripristino a valle. Un'alta percentuale di rielaborazione indica che gli incidenti di produzione determinano regolarmente distribuzioni di emergenza, segnalando lacune nei test di pre-produzione, nella convalida dei rilasci o nelle pratiche di gestione del cambiamento.

Misurare le metriche DORA in modo continuo e con trend nel tempo. Le traiettorie di miglioramento contano più dei valori assoluti. Un team che migliora le distribuzioni da mensili a settimana mantenendo la qualità dimostra i progressi. Tenere traccia delle metriche nei cruscotti digitali operativi visibili a tutta l'organizzazione, creando trasparenza sulle prestazioni operative e sull'avanzamento verso gli obiettivi di miglioramento.

#### Retrospettive e recensioni

- **Sprint retrospettive:** estrarre l'apprendimento dal lavoro recente, inclusi incidenti operativi, sfide di distribuzione, attrito dei processi e dinamiche del team. Le retrospettive dovrebbero avvenire regolarmente (ogni sprint o ogni mese) creando un ritmo di riflessione continua piuttosto che attendere le crisi.

Eseguire retrospettive utilizzando formati strutturati che incoraggiano la partecipazione e risultati fruibili. I formati comuni includono:

- Start/Stop/Continue - cosa dovremmo iniziare a fare, smettere di fare, continuare a fare?
- Mad/Sad/Glad - riflessione emotiva sulle esperienze recenti
- Sequenza temporale: ricostruire gli eventi sprint e identificare gli schemi).

Convertire gli approfondimenti retrospettivi in voci azioni concrete con titolari e date di completamento. Retrospettive che generano lunghe discussioni ma nessuna azione fanno perdere tempo e alimentano cinismo. Le retrospettive efficaci producono 2-3 miglioramenti fruibili per sessione. Tenere traccia del completamento degli elementi azione in tutte le retrospettive in cui i team sono responsabili del follow-through. Assicurarsi di ruotare i facilitatori evitando che una sola persona domini la discussione.

- **Revisioni operative:** valutare lo stato operativo aggregato attraverso revisioni aziendali trimestrali o mensili. I riesami operativi esaminano i dati delle tendenze, confrontano gli obiettivi, identificano le opportunità di miglioramento e allocano gli investimenti per il miglioramento. Queste revisioni coinvolgono anche la dirigenza, assicurando risorse per il lavoro di miglioramento operativo che compete con lo sviluppo delle funzioni.

Includere le metriche operative nelle revisioni:

- **Disponibilità:** Effettivo rispetto al target, per user journey e nel complesso
- **Prestazioni:** Tendenze della latenza, per percentile e flussi critici
- **Incidenti:** Conteggio per gravità, tempo medio di rilevamento, tempo medio di risoluzione
- **Stato della distribuzione:** Frequenza, percentuale di successo, frequenza di ritiro
- **Carico operativo:** Pagine su chiamata, interventi manuali, ore di fatica

I riesami creano responsabilità per l'eccellenza operativa anziché considerare le operazioni come lavoro in background invisibile che riceve attenzione solo durante le crisi. Esami operativi periodici segnalano l'impegno dell'organizzazione per operazioni sostenibili.

#### Revisioni ingegneristiche

Le retrospettive analizzano come è andato il lavoro recente e le revisioni operative segnalano lo stato aggregato alla dirigenza. Le revisioni tecniche sono la cadenza ricorrente in cui il team trasforma i segnali operativi in decisioni di consegna. Questi elementi interagiscono, collegando i cruscotti digitali, le tendenze degli incidenti e i budget degli errori prodotti dal sistema ai piani di rilascio e alle priorità degli arretrati che il team si impegna a rispettare. L'esecuzione di questa revisione mantiene la salute operativa di proprietà delle persone che eseguono il lavoro, rendendola parte integrante della pianificazione anziché un ripensamento.

- **Pianificazione dei rilasci:** Considerare la preparazione operativa come un input di prima classe insieme all'ambito delle funzioni, alle modifiche della sequenza per limitare il raggio di esplosione e ai rilasci in attesa quando si esaurisce il budget degli errori. In questo modo, la disciplina di distribuzione e le priorità aziendali vengono conciliate deliberatamente, non sotto la pressione delle scadenze.
- **Triage backlog:** Collocare il lavoro operativo (ad esempio, voci azione incidente, operazioni di prevenzione, indebitamento tecnico, lacune di monitoraggio) nello stesso backlog del lavoro sulle funzioni in modo che sia competitivo per la capacità. Il triage regolare assegna i titolari e la priorità, chiudendo il ciclo dalle autopsie al lavoro impegnato.

#### Revisioni della preparazione operativa

- I **riesami della preparazione** valutano se le nuove funzioni o i nuovi sistemi soddisfano i requisiti operativi prima del lancio in produzione. Gli ORR prevengono i disastri operativi individuando lacune operative durante lo sviluppo quando le correzioni sono più economiche rispetto alla riparazione post-lancio.

Eseguire ORR prima del lancio in produzione di nuove soluzioni, funzionalità principali o modifiche architettoniche con implicazioni operative. I tempi delle ORR sono importanti: troppo presto e l'implementazione rimane incompleta, troppo tardi e le preoccupazioni operative sembrano bloccare la distribuzione causando pressioni per ignorare le correzioni.

Di seguito sono riportate le preoccupazioni e le domande da tenere presenti durante l'esecuzione di un ORR:

- **Monitoraggio e avvisi:** Vengono strumentate metriche sufficienti? Esistono avvisi per gli scenari di errore? I cruscotti digitali configurati mostrano lo stato di salute?
- **Documentazione:** Esistono runbook per le operazioni comuni? L'architettura è documentata e consente ai soccorritori di comprendere il sistema? Le procedure di inoltro al livello superiore sono chiare?
- **Distribuzione e ritiro:** La distribuzione può essere eseguita in modo affidabile? Esiste una procedura di ritiro? La distribuzione è stata convalidata nella gestione temporanea?
- **Prestazioni e scalabilità:** Gli obiettivi prestazionali sono stati convalidati sotto carico realistico? C'è spazio per la crescita? Ci sono rischi di limite del governor?
- **Sicurezza e conformità:** I controlli di sicurezza sono stati completati? I requisiti di controllo sono soddisfatti? Il controllo dell'accesso soddisfa i requisiti?
- **Dipendenze:** Vengono identificate le dipendenze esterne? I partner integrazione hanno SLA? Esiste un comportamento di fallback per gli errori di dipendenza?

Lancio della produzione del cancello al completamento dell'ORR. I team prendono sul serio le preoccupazioni operative quando diventano requisiti di distribuzione anziché essere utili. I gate ORR impediscono l'accumulo di debito operativo che rende sempre più difficile l'eccellenza operativa futura.

#### Loop di feedback e cultura dell'apprendimento

Le organizzazioni di apprendimento acquisiscono sistematicamente l'esperienza operativa e la convertono in procedure migliorate. La cultura dell'apprendimento dipende da: sicurezza psicologica, in modo che le persone possano segnalare problemi senza paura; misurazione, in modo che i dati possano rivelare schemi; e impegno, in modo che la dirigenza dedichi tempo al miglioramento.

- **Sicurezza psicologica:** consente una discussione onesta di problemi, errori e quasi mancanze senza paura di essere puniti. I team privi di sicurezza psicologica nascondono i problemi fino a renderli catastrofici, impedendo un intervento precoce. Costruire la sicurezza psicologica attraverso autopsie senza colpe, celebrare la scoperta dei problemi e modellare la vulnerabilità della leadership discutendo dei propri errori.
- **Misurazione:** rende visibile lo stato operativo. Le metriche operative, le tendenze degli incidenti, gli indicatori DORA e i punteggi di soddisfazione degli utenti rivelano le prestazioni effettive rispetto alle prestazioni desiderate. La misurazione consente di stabilire in modo obiettivo la priorità del lavoro di miglioramento in base all'impatto anziché ai reclami più frequenti o agli incidenti più recenti.
- **Tempo di miglioramento:** riconosce che l'eccellenza operativa richiede investimenti. I team che investono il 100% della capacità nelle funzioni non hanno tempo per migliorare le attività operative, creando indebitamento tecnico e operativo che alla fine costringe a reagire alla crisi. Riservare deliberatamente la capacità ingegneristica per il miglioramento operativo, la riduzione del debito tecnico, gli investimenti in attrezzature e automazione. Questa disciplina previene il degrado a lungo termine abilitando una velocità delle funzioni sostenibile.

Creare loop di feedback che collegano l'esperienza operativa alle decisioni di progettazione. Quando gli incidenti rivelano debolezze architettoniche, assegnare la priorità ai miglioramenti architettonici per evitare incidenti simili. Quando il monitoraggio rileva un peggioramento delle prestazioni, assegnare la priorità al lavoro di ottimizzazione. Quando gli errori di distribuzione rivelano lacune nei test, assegnare la priorità ai miglioramenti della copertura dei test. I loop di feedback creano cicli virtuosi in cui le operazioni migliorano continuamente anziché degradarsi gradualmente.

| Fase | Aspetto | Scambi |
| :---- | :---- | :---- |
| **Ottimizzato -** Migliora dall'esperienza operativa diretta. | Revisione informale. Retrospettive dopo incidenti e rilasci, miglioramenti tracciati come backlog, stato operativo giudicato in base ai segnali nativi e osservazione diretta. | Il costo minimo, l'apprendimento avviene vicino al lavoro. Il miglioramento è reattivo e non uniforme, dipende da chi ricorda cosa e il degrado è invisibile fino a quando non emerge come incidente. |
| **Ottimizzazione scala -** Migliorare rispetto alle tendenze misurate. | Miglioramento misurato. DORA e le metriche operative hanno mostrato un trend nel tempo, revisioni operative pianificate rispetto agli obiettivi e un ORR che raccoglie i nuovi lanci. | Assegnazione di priorità agli obiettivi dai dati di trend e dai gap operativi rilevati prima del lancio. Richiede la strumentazione per calcolare le metriche e il tempo di permanenza per esaminarle e intervenire. |
| **Ottimizzazione della governance -** Miglioramento a uno standard impegnato in tutta l'azienda. | Miglioramento gestito. Metriche operative riportate alla dirigenza in base a obiettivi impegnati, allocazione di capacità protetta per il lavoro operativo e standard di miglioramento applicati in modo coerente in tutta l'azienda. | Un miglioramento sostenibile e responsabile richiede investimenti e impegno continui. |

## Elenco di controllo riepilogo

L'eccellenza operativa richiede la progettazione di soluzioni per l'osservabilità, la distribuzione tramite opportunità in corso di realizzazione automatiche, la risposta efficace agli incidenti e l'apprendimento continuo dall'esperienza operativa. Esaminare questo elenco di controllo per valutare la maturità operativa:

**Osservabilità e monitoraggio**

- La soluzione include l'acquisizione completa degli ID di correlazione per il tracciamento distribuito
- Monitoraggio evento abilitato e File registro eventi esportati su piattaforma esterna per la conservazione oltre i limiti nativi
- Proactive Monitoring configurato con soglie sintonizzate sulla base di riferimento dell'organizzazione
- Basi di riferimento del Centro scala stabilite e riviste dopo ogni rilascio
- Imposta Itinerario di controllo esportazioni per la conservazione oltre 180 giorni
- Itinerario di controllo campi abilitato per i campi di dati sensibili e regolamentati ]
- Le analisi di Data Detect identificano e classificano i dati sensibili nei campi, con risultati che determinano la classificazione e la correzione della conformità
- Controllo dello stato rivisto trimestralmente rispetto alla base di riferimento per la sicurezza con i risultati corretti in base alla priorità del rischio
- Processi utente critici con indicatori di punti salienti e monitoraggio della percentuale di successo
- Monitoraggio integrazione tiene traccia dello stato bidirezionale di tutte le dipendenze esterne
- Obiettivi dei livelli di servizio definiti per disponibilità, latenza, percentuale di successo e produttività
- L'architettura di avviso include livelli di gravità, contesto fruibile e chiaro inoltro al livello superiore

**Pratiche di sviluppo**

- Controllata da tutte le versioni dei metadati che abilitano build riproducibili dall'origine
- Le organizzazioni vuote o i Developer Sandbox supportano lo sviluppo isolato
- Le modifiche della configurazione seguono lo stesso processo di revisione delle modifiche del codice
- Il rilevamento della fluttuazione della configurazione viene eseguito ogni trimestre con correzione documentata
- La strategia Sandbox include ambienti di sviluppo, integrazione, gestione temporanea e formazione
- Aggiornamento Sandbox e caricamento dati automatico
- La pipeline CI convalida ogni conferma con test automatici
- Il branch principale protetto richiede il successo dell'IC prima dell'unione
- La pipeline CD viene distribuita attraverso gli ambienti con convalida progressiva
- La convalida della distribuzione viene eseguita prima della distribuzione in produzione
- Monitoraggio della distribuzione tiene traccia delle metriche chiave durante e dopo le distribuzioni
- I runbook di distribuzione documentano le procedure, la convalida e il ritiro
- La piramide di test include test di unità, test di integrazione e test end-to-end
- Esecuzione di test automatizzata in pipeline CI
- La revisione del codice richiede due approvazioni con criteri di revisione espliciti
- Richieste di estrazione mantenute piccole (200-400 righe) per una revisione approfondita

**Automazione ed efficienza**

- Automazione dichiarativa utilizzata ove applicabile (flusso, formula, convalida, approvazioni)
- Flussi progettati in modo modulare con sottoflussi riutilizzabili
- Il framework trigger offre una struttura coerente per l'automazione Apex
- I processi batch implementano l'impotenza e la registrazione completa
- Processi pianificati eseguiti durante periodi di traffico basso con monitoraggio
- Gli eventi piattaforma abilitano l'architettura basata sugli eventi per l'elaborazione asincrona
- Schemi degli eventi progettati per la stabilità con la strategia di controllo delle versioni
- La visibilità operativa dell'automazione include registrazione, monitoraggio e avviso

**Gestione incidenti**

- Il monitoraggio automatico fornisce il rilevamento principale degli incidenti
- Livelli di gravità degli incidenti definiti con chiari requisiti di tempistica di risposta
- Procedure di risposta agli incidenti documentate nei runbook
- La rotazione su chiamata distribuisce equamente l'onere operativo in tutto il team
- Cancellazione dei percorsi di inoltro al livello superiore con trigger basati sul tempo e sulla complessità
- I tecnici su chiamata dispongono dell'accesso, degli strumenti e delle informazioni necessari
- Diritto su chiamata compensato equamente
- Automazioni post mortem senza colpa condotte per tutti gli incidenti di gravità 1 e 2
- L'autopsia documenta tempistica, causa principale, impatto, miglioramento del rilevamento e azioni di prevenzione specifiche
- Risultati post mortem ampiamente condivisi per l'apprendimento organizzativo

**Miglioramento continuo**

- Metriche DORA monitorate continuamente (frequenza di distribuzione, lead time, percentuale di errori di modifica, tempo di ripristino, percentuale di rielaborazione)
- Le retrospettive Sprint si svolgono regolarmente con formato strutturato e risultati fruibili
- I riesami operativi valutano lo stato aggregato trimestralmente o mensilmente
- Lancio di nuove funzioni in produzione per il cancello di controllo
- La sicurezza psicologica consente una discussione onesta dei problemi e degli errori
- Capacità ingegneristica deliberatamente riservata al miglioramento operativo
- I cicli di feedback collegano l'esperienza operativa per progettare miglioramenti
- L'eccellenza operativa vista come responsabilità di tutti, non solo del team operativo


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Condividere i propri commenti sul framework ben progettato.</a></p>
