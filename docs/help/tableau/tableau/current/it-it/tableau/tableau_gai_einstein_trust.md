---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21213b626736f5c0f1d7fa4cf90ed92f09afd225f75bcfbdce8b39dce0932c70
title: IA in Tableau e fiducia
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/it-it/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3146dd159f323216ea90b0b58fc02eb9e43d389d7aefebe226ff57f5387cbf4d
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Passa al contenuto principale](#main-content)

# IA in Tableau e fiducia

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

È importante che i tuoi dati rimangano al sicuro mentre introduci innovazioni con le nuove tecnologie.Con IA in Tableau, manteniamo la fiducia come valore principale. Ci impegniamo a garantire che i tuoi dati siano protetti creando al tempo stesso esperienze accurate e sicure.

A partire dalla versione 2025.3, potrai utilizzare Tableau Agent in Tableau Server.Tableau Agent in Tableau Server richiede la connessione al proprio provider LLM (Large Language Model), come OpenAI o Azure OpenAI (disponibile a partire dalla versione 2026.2).Quando utilizzi il tuo provider LLM, le tue richieste non passeranno attraverso Einstein Trust Layer o utilizzeranno i contratti con i fornitori LLM (Large Language Model) di Salesforce.Tutta la gestione dei dati, compresa la protezione delle informazioni di identificazione personale (PII), è regolata dal tuo fornitore e da qualsiasi disposizione da te impostata.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

Il contenuto di questo argomento si concentra principalmente sull'utilizzo delle funzionalità di IA in Tableau in Tableau Cloud.Qualsiasi contenuto relativo all'utilizzo delle funzionalità di IA in Tableau in Tableau Server è menzionato in modo specifico.

## IA in Tableau e i tuoi dati

In Tableau Cloud, per mantenere i tuoi dati al sicuro, Salesforce ha stipulato accordi con fornitori LLM (Large Language Model), come Azure OpenAI.Le organizzazioni possono sfruttare le capacità di intelligenza artificiale generativa senza che i loro dati privati vengano utilizzati per addestrare il modello LLM.

In Tableau Server puoi connetterti direttamente al tuo provider LLM utilizzando la tua chiave API o tramite un gateway personalizzato (versione 2026.3 e successive).Assicurati che il tuo provider LLM e le relative impostazioni siano conformi alle politiche di sicurezza dei dati della tua organizzazione.Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

## IA generativa affidabile

_Si applica solo a Tableau Cloud_

Le soluzioni di intelligenza artificiale generativa Einstein di Salesforce sono progettate, sviluppate e fornite sulla base di cinque principi per un’intelligenza artificiale generativa affidabile.

- **Precisione**: diamo la priorità all’accuratezza, alla precisione e al richiamo nei nostri modelli e, quando possibile, supportiamo i risultati del modello con spiegazioni e fonti.È consigliabile verificare l’output del modello prima di condividerlo con gli utenti finali.
- **Sicurezza**: lavoriamo per rilevare e mitigare pregiudizi, tossicità e risultati dannosi generati dai modelli utilizzati nei nostri prodotti attraverso tecniche di rilevamento e mitigazione leader del settore.
- **Trasparenza**: ci assicuriamo che i nostri modelli e le nostre funzionalità rispettino la provenienza dei dati e siano radicati nei tuoi dati quando possibile.
- **Potenziamento**: crediamo che i nostri prodotti debbano aumentare le capacità delle persone e renderle più efficienti e propositive nel loro lavoro.
- **Sostenibilità**: ci impegniamo a creare modelli delle giuste dimensioni, che diano priorità alla precisione e riducano le nostre emissioni di CO2.

Per maggiori informazioni sull’IA affidabile, consulta [Salesforce Research: intelligenza artificiale affidabile](https://www.salesforceairesearch.com/trusted-ai) (in inglese)

## Lingue e impostazioni locali supportate da IA in Tableau

Le funzionalità di IA in Tableau supportano la lingua inglese (en\_US).A partire dalla versione 2025.1 (rilascio di febbraio), Tableau Agent e Tableau Pulse supportano un sottoinsieme di lingue aggiuntive nelle aree di funzionalità elencate in questa sezione.Attualmente, l’intelligenza artificiale generativa in Tableau Catalog e la funzionalità Domande e risposte sulla dashboard di Tableau Agent nelle dashboard supportano solo la lingua inglese (en\_US).

- Riepiloghi delle informazioni dettagliate in Tableau Pulse e corrispondenza semantica migliore per Domande e risposte della funzione Chiedi
- Tableau Agent in Pulse (2025.2 e versioni successive)
- Tableau Agent nel Web authoring di Tableau Prep
- Tableau Agent in Tableau Prep Builder (2025.2 e versioni successive)
- Tableau Agent nell’ambiente di creazione di visualizzazioni
- Tableau Agent nelle dashboard - Panoramica e informazioni dettagliate (Tableau Cloud versione 2026.2.4 e successive)
- Tableau Agent in Tableau Desktop

### Informazioni di identificazione personale (PII), sicurezza dei dati e supporto multilingue

Il supporto per le informazioni di identificazione personale (PII) può variare a seconda che si utilizzi Tableau Agent in Tableau Cloud o Tableau Server.

#### Tableau Cloud

Einstein Trust Layer è stato progettato tenendo conto dei modelli di informazioni di identificazione personale (PII) specifici per area geografica e lingua.Le funzionalità di IA in Tableau, quando connesse a Tableau Cloud, ereditano Einstein Trust Layer e i controlli di sicurezza per le lingue supportate.Alcune lingue potrebbero non supportare completamente il mascheramento dei dati basato su modello, il rilevamento della tossicità o i dati di audit e feedback.

Per maggiori informazioni sui tipi di dati supportati e sul rilevamento della tossicità disponibili per lingua, nonché sui tipi di dati di audit raccolti per l’intelligenza artificiale generativa, consulta [Regione Einstein Trust Layer e supporto della lingua](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Controllo dell’intelligenza artificiale generativa e dati di feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) e [Mascheramento dei dati agli LLM](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) nella guida di Salesforce.

#### Tableau Server (versione 2025.3 e successive)

Le funzionalità di IA in Tableau quando sono connesse a Tableau Server non passano attraverso Einstein Trust Layer.Le tue richieste, invece, vengono inviate al tuo provider LLM, direttamente o tramite un gateway personalizzato.Questo include il mascheramento delle PII per le diverse lingue.È tua responsabilità assicurarti che il servizio e il tuo accordo siano in grado di rilevare e proteggere efficacemente le informazioni personali nelle lingue supportate da Tableau Agent.

La sicurezza a livello di riga con i filtri dell’origine dati viene rispettata.

Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

### Lingua e impostazioni locali per area di funzionalità

Quando si utilizza Tableau Agent in Tableau Cloud o Tableau Server (versione 2025.3 e successive), la lingua utilizzata nella risposta dell’intelligenza artificiale generativa si basa sulla Lingua impostata nelle tue Impostazioni account.Se nelle tue Impostazioni account la lingua è impostata su Non specificata, viene invece utilizzata l'impostazione della lingua del browser.

Quando utilizzi Tableau Agent in Tableau Desktop e Tableau Prep Builder, la lingua utilizzata nella risposta dell’IA generativa si basa sulla lingua selezionata nel menu Guida > Scegli lingua.

Attualmente sono supportate le seguenti lingue.

#### Riepiloghi delle informazioni dettagliate di Tableau Pulse e Tableau Agent in Pulse

**Nota**: il mascheramento dei dati di Einstein Trust Layer supporta sei lingue principali; in altre la qualità delle risposte potrebbe essere inferiore.I nomi delle metriche rimangono nella rispettiva lingua originale.Il rilevamento della lingua di input può variare per le impostazioni locali non supportate.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Lingua</b></td><td><b>Codice</b></td></tr><tr><td>Cinese (semplificato)</td><td>zh_CN</td></tr><tr><td>Cinese (tradizionale)</td><td>zh_TW</td></tr><tr><td>Olandese</td><td>nl_NL</td></tr><tr><td>Inglese (Regno Unito)</td><td>en_GB</td></tr><tr><td>Inglese (Stati Uniti)</td><td>en_US</td></tr><tr><td>Francese (Canada)</td><td>fr_CA</td></tr><tr><td>Francese (Francia)</td><td>fr_FR</td></tr><tr><td>Tedesco</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Giapponese</td><td>ja_JP</td></tr><tr><td>Coreano</td><td>ko_KR</td></tr><tr><td>Portoghese (Brasile)</td><td>pt_BR</td></tr><tr><td>Spagnolo</td><td>es_ES</td></tr><tr><td>Svedese</td><td>sv_SE</td></tr><tr><td>Tailandese</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent nel Web authoring di Tableau Prep

**Nota**: il mascheramento dei dati basato su modello e il rilevamento della tossicità non sono attualmente supportati per il francese (Canada), il coreano e il portoghese.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Lingua</b></td><td><b>Codice</b></td></tr><tr><td>Cinese (Semplificato) Disponibile a partire dalla versione 2025.3</td><td>zh_CN</td></tr><tr><td>Cinese (Tradizionale) Disponibile a partire dalla versione 2025.3</td><td>zh_TW</td></tr><tr><td>Olandese (disponibile a partire dalla versione 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglese (Regno Unito)</td><td>en_GB</td></tr><tr><td>Inglese (Stati Uniti)</td><td>en_US</td></tr><tr><td>Francese (Canada) Disponibile a partire dalla versione 2025.2</td><td>fr_CA</td></tr><tr><td>Francese (Francia)</td><td>fr_FR</td></tr><tr><td>Tedesco</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Giapponese</td><td>ja_JP</td></tr><tr><td>Coreano (disponibile a partire dalla versione 2025.2)</td><td>ko_KR</td></tr><tr><td>Portoghese (Brasile)</td><td>pt_BR</td></tr><tr><td>Spagnolo</td><td>es_ES</td></tr><tr><td>Svedese (disponibile a partire dalla versione 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandese (disponibile a partire dalla versione 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep Builder

Tableau Agent in Tableau Prep Builder è disponibile a partire dalla versione 2025.2

**Nota**: il mascheramento dei dati basato su modello e il rilevamento della tossicità non sono attualmente supportati per il francese (Canada), il coreano e il portoghese.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Lingua</b></td><td><b>Codice</b></td></tr><tr><td>Cinese (Semplificato) Disponibile a partire dalla versione 2025.3</td><td>zh_CN</td></tr><tr><td>Cinese (Tradizionale) Disponibile a partire dalla versione 2025.3</td><td>zh_TW</td></tr><tr><td>Olandese (disponibile a partire dalla versione 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglese (Regno Unito)</td><td>en_GB</td></tr><tr><td>Inglese (Stati Uniti)</td><td>en_US</td></tr><tr><td>Francese (Canada) Disponibile a partire dalla versione 2025.2</td><td>fr_CA</td></tr><tr><td>Francese (Francia)</td><td>fr_FR</td></tr><tr><td>Tedesco</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Giapponese</td><td>ja_JP</td></tr><tr><td>Coreano (disponibile a partire dalla versione 2025.2)</td><td>ko_KR</td></tr><tr><td>Portoghese (Brasile)</td><td>pt_BR</td></tr><tr><td>Spagnolo</td><td>es_ES</td></tr><tr><td>Svedese (disponibile a partire dalla versione 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandese (disponibile a partire dalla versione 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Web authoring, panoramica e informazioni dettagliate sulla dashboard

**Nota**: il mascheramento dei dati basato su modello e il rilevamento della tossicità non sono attualmente supportati per il francese (Canada), il coreano e il portoghese.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Lingua</b></td><td><b>Codice</b></td></tr><tr><td>Cinese (Semplificato) Disponibile a partire dalla versione 2025.3</td><td>zh_CN</td></tr><tr><td>Cinese (Tradizionale) Disponibile a partire dalla versione 2025.3</td><td>zh_TW</td></tr><tr><td>Olandese (disponibile a partire dalla versione 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglese (Regno Unito)</td><td>en_GB</td></tr><tr><td>Inglese (Stati Uniti)</td><td>en_US</td></tr><tr><td>Francese (Canada) Disponibile a partire dalla versione 2025.2</td><td>fr_CA</td></tr><tr><td>Francese (Francia)</td><td>fr_FR</td></tr><tr><td>Tedesco</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Giapponese</td><td>ja_JP</td></tr><tr><td>Coreano (disponibile a partire dalla versione 2025.2)</td><td>ko_KR</td></tr><tr><td>Portoghese (Brasile)</td><td>pt_BR</td></tr><tr><td>Spagnolo</td><td>es_ES</td></tr><tr><td>Svedese (disponibile a partire dalla versione 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandese (disponibile a partire dalla versione 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Desktop

**Nota**: il mascheramento dei dati basato su modello e il rilevamento della tossicità non sono attualmente supportati per il francese (Canada), il coreano e il portoghese.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Lingua</b></td><td><b>Codice</b></td></tr><tr><td>Cinese (Semplificato) Disponibile a partire dalla versione 2025.3</td><td>zh_CN</td></tr><tr><td>Cinese (Tradizionale) Disponibile a partire dalla versione 2025.3</td><td>zh_TW</td></tr><tr><td>Olandese (disponibile a partire dalla versione 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglese (Regno Unito)</td><td>en_GB</td></tr><tr><td>Inglese (Stati Uniti)</td><td>en_US</td></tr><tr><td>Francese (Canada) Disponibile a partire dalla versione 2025.2</td><td>fr_CA</td></tr><tr><td>Francese (Francia)</td><td>fr_FR</td></tr><tr><td>Tedesco</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Giapponese</td><td>ja_JP</td></tr><tr><td>Coreano (disponibile a partire dalla versione 2025.2)</td><td>ko_KR</td></tr><tr><td>Portoghese (Brasile)</td><td>pt_BR</td></tr><tr><td>Spagnolo</td><td>es_ES</td></tr><tr><td>Svedese (disponibile a partire dalla versione 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandese (disponibile a partire dalla versione 2025.3)</td><td>th_TH</td></tr></tbody></table>

## Selezione LLM e routing delle richieste al LLM con geolocalizzazione

_Si applica solo a Tableau Cloud_

Tableau Agent non supporta la selezione di un modello linguistico di grandi dimensioni (LLM) gestito da Salesforce.Tableau, invece, testa e seleziona il modello più efficiente da utilizzare, in base a prestazioni, accuratezza e costi.

I modelli utilizzati da Tableau Agent supportano il routing con geolocalizzazione tramite la piattaforma di intelligenza artificiale generativa Einstein.La vicinanza all'istanza Azure OpenAI più vicina è determinata dalla regione Data Cloud per l'organizzazione Salesforce connessa.Se un modello non è disponibile nella tua regione Data Cloud o se non è disponibile capacità sufficiente, le richieste vengono instradate alla regione degli Stati Uniti.

Per informazioni su quali modelli LLM specifici sono attualmente utilizzati nella tua versione di Tableau Agent, consulta [IA in Tableau e utilizzo dei dati](https://help.tableau.com/current/tableau/it-it/tableau_gai_data.htm).Per ulteriori informazioni sul routing delle richieste LLM basate su geolocalizzazione, consulta [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) e [Routing for Geo Aware models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) nella Guida di Salesforce.

## Einstein Trust Layer in azione

_Si applica solo a Tableau Cloud_

IA in Tableau in Tableau Cloud: si basa sull’intelligenza artificiale di Einstein ed eredita Einstein Trust Layer e i controlli di sicurezza.

### Tableau Pulse

I riepiloghi delle informazioni dettagliate si basano su approfondimenti basati su modelli e valori calcolati tramite modelli statistici deterministici.Tableau Pulse si basa anche su un livello di metrica che fornisce uno spazio delimitato e sicuro per il rilevamento delle informazioni dettagliate.Tableau Pulse utilizza l’intelligenza artificiale generativa per migliorare e sintetizzare il linguaggio delle informazioni dettagliate generate da Tableau.Il risultato sono informazioni dettagliate riepilogate in un linguaggio facilmente comprensibile, con cui l’utente può interagire rapidamente.

Una corrispondenza semantica migliore per Domande e risposte della funzione Chiedi accresce la corrispondenza semantica per qualsiasi lingua.Il testo delle domande e delle informazioni dettagliate viene inviato a OpenAI come parte del processo di calcolo della corrispondenza semantica.Tutte le chiamate a OpenAI passano attraverso Einstein Trust Layer.

Tableau Agent in Pulse utilizza algoritmi statistici per esaminare le metriche raggruppate e trovare informazioni dettagliate pertinenti, interessanti e adatte per l’analisi.Tableau Agent in Pulse utilizza l’intelligenza artificiale generativa per generare informazioni chiave intuitive, visualizzazioni pertinenti, riferimenti di origine e domande di follow-up suggerite.Poiché si basa sull’IA in Tableau, puoi porre domande con parole tue per ottenere risposte in linguaggio naturale sui tuoi dati.

Tableau Agent in Pulse supporta domande e risposte multilingue, in linea con le lingue supportate da Tableau Cloud.Le domande suggerite, le domande di follow-up e i riepiloghi delle informazioni dettagliate si adattano all’impostazione della lingua del sito.Tableau Agent in Pulse rileva la lingua di input quando gli utenti pongono domande e restituisce in modo fluido le risposte del modello LLM in quella lingua, anche se è diversa dalla lingua del sito o dei dati.I nomi e i filtri delle metriche rimangono sempre nella lingua originale in cui sono stati creati per maggiore chiarezza e coerenza.

**Nota**: il mascheramento dei dati di Einstein Trust Layer supporta sei lingue principali; in altre la qualità delle risposte potrebbe essere inferiore.I nomi delle metriche rimangono nella lingua originale.Il rilevamento della lingua di input può variare per le impostazioni locali non supportate.

Attraverso Einstein Trust Layer, Tableau Agent in Pulse utilizza tecniche avanzate di corrispondenza dei modelli e di apprendimento automatico per rilevare i dati sensibili nei prompt.Le informazioni di identificazione personale (PII), come nomi e indirizzi e-mail, vengono mascherate automaticamente utilizzando l’apprendimento automatico.Per ottenere risultati ottimali, prendi in considerazione la possibilità di strutturare i tuoi dati con identificatori di entità chiari ed etichette di campo coerenti per ridurre al minimo le ambiguità e garantire risultati accurati quando viene applicato il mascheramento.

### Tableau Agent

**Nota**: quando si tratta di gestire i dati, esistono alcune differenze a seconda che si utilizzi Tableau Agent con Tableau Cloud o con Tableau Server.Per maggiori informazioni, consulta [Tableau Agent in azione in Tableau Server (versione 2025.3 e successive)](#Tableau)Qualunque sia la connessione utilizzata, il risultato ottenuto dal modello LLM è una visualizzazione, un calcolo, un flusso di Prep o una descrizione della risorsa pronta per la revisione.

Per consentire a Tableau Agent di restituire una visualizzazione, analizzare una dashboard, creare o spiegare un calcolo, pulire e trasformare o fornire suggerimenti di pulizia per un flusso o suggerire la descrizione di una risorsa, dobbiamo prima integrare Tableau Agent nei tuoi dati.

Quando avvii Tableau Agent, interroghiamo l’origine dati a cui sei connesso e creiamo un riepilogo che include metadati dei campi, ad esempio didascalie, descrizioni provenienti da commenti (primi 150 caratteri) in Tableau Desktop o da Tableau Catalog, ruoli dati e tipi di dati.Inoltre, campiona fino a 1000 valori di campo univoci se il tipo di dati è stringa (testo).Questo riepilogo viene inviato al modello linguistico di grandi dimensioni (LLM) per creare incorporamenti di vettori in modo che Tableau Agent possa comprendere il contesto dei tuoi dati.La creazione del riepilogo avviene in Tableau e i dati di contesto del riepilogo vengono rimossi dal modello linguistico di grandi dimensioni non appena vengono creati gli incorporamenti dei vettori.

A partire dalla versione 2026.3.1, per migliorare le risposte di Domande e risposte sulla dashboard Tableau Agent crea automaticamente campioni dei tuoi dati quando lo avvii.Per maggiori informazioni, consulta [Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#dashboard-qa).

Quando digiti una domanda o una richiesta nel riquadro della conversazione, viene visualizzato un prompt combinato costituito dall’input dell’utente, dai metadati che descrivono lo stato corrente della visualizzazione (Web authoring) o del flusso Tableau Prep, e dal contesto cronologico del riquadro delle conversazioni, che vengono trasferiti al modello linguistico di grandi dimensioni tramite Einstein Trust Layer.

Se utilizzi Tableau Agent in Tableau Cloud, il prompt passa attraverso Einstein Trust Layer al modello LLM.

Einstein Trust Layer può essere utilizzato per mascherare le informazioni di identificazione personale (PII) tramite mascheramento dei dati basato su modello prima che vengano inviate al modello linguistico di grandi dimensioni (LLM).Utilizzando tecniche di apprendimento automatico e di corrispondenza di modelli, le informazioni di identificazione personale (PII) nei prompt vengono sostituite con token generici e poi smascherate con i valori originali nella risposta.Per maggiori informazioni sul mascheramento PII, consulta [Supporto linguistico per la regione Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) nella guida di Salesforce.

La risposta passa di nuovo attraverso Einstein Trust Layer per verificare la tossicità e smascherare eventuali dati mascherati.A causa dei nostri criteri di nessuna conservazione dei dati in atto predisposti con i nostri fornitori di modelli linguistici di grandi dimensioni (LLM) di terze parti, tutti i dati inviati al modello LLM non vengono conservati e vengono eliminati dopo la restituzione di una risposta.

Tecniche come questa garantiscono che i nostri prodotti adottino l’intelligenza artificiale generativa in modo affidabile.Allo stesso tempo, i dati dei clienti non vengono utilizzati per addestrare alcun modello globale.

Vuoi saperne di più su Einstein Trust Layer?Consulta [Einstein Trust Layer: progettato per la fiducia](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) nella guida di Salesforce oppure compila il modulo [Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) su Salesforce Trailhead.

## Tableau Agent in azione in Tableau Server (versione 2025.3 e successive)

**Nota**: Tableau Agent in Tableau Server è disponibile per l’ambiente di creazione di visualizzazioni e per le funzionalità di preparazione dei dati di Tableau Prep.A partire dalla versione 2026.3, Tableau Agent nelle dashboard è disponibile in versione beta con Tableau Server+.

Se utilizzi Tableau Agent in Tableau Server, utilizzerai il provider LLM della tua organizzazione, ad esempio OpenAI o Azure OpenAI (disponibile in Tableau Server a partire dalla versione 2026.2).A partire dalla versione 2026.3, inoltre, puoi utilizzare qualsiasi modello connettendoti a un gateway personalizzato.

Quando digiti una domanda o chiedi qualcosa nel riquadro della conversazione, il prompt non utilizza Einstein Trust Layer.Questo significa che le funzionalità integrate in Tableau per nascondere le informazioni personali e gestire i dati non funzioneranno.Invece, Tableau invia la tua domanda utente e un piccolo campione casuale di valori per campo al tuo account LLM.

Sei responsabile di qualsiasi protezione dei dati o mascheramento delle PII che si verifica da parte del tuo provider.Assicurati che il tuo contratto con il provider LLM e le relative impostazioni siano conformi ai criteri di sicurezza dei dati della tua organizzazione.

Per maggiori informazioni, consulta [Attivare l’intelligenza artificiale per il tuo sito Tableau Server](https://help.tableau.com/current/server/it-it/sites_gai_server.htm).

## Tableau Agent in azione in Tableau Studio

**Nota**: Tableau Agent in Tableau Studio richiede Tableau Desktop versione 2026.3.1 o successiva, autorizzazioni per il sito di livello Creator o superiori e l’accesso a un sito Tableau con una licenza idonea.Per maggiori informazioni, consulta [Utilizzare Tableau Agent per Tableau Studio](https://help.tableau.com/current/pro/desktop/it-it/tableau-studio-agent.htm).  
La modalità di gestione dei tuoi dati varia a seconda che tu acceda a un sito Tableau Cloud o Tableau Server.In entrambi i casi, il risultato generato dal modello LLM è un elemento che devi rivedere, ad esempio una visualizzazione, un calcolo o un’estensione.

### Integrare Tableau Agent nei tuoi dati

Quando ti connetti a un’origine dati e apri Tableau Agent, Tableau Studio esegue una query sull’origine dati e crea un riepilogo.Il riepilogo viene inviato al modello LLM per creare incorporamenti di vettori in modo che Tableau Agent possa comprendere il contesto dei tuoi dati.Non appena gli incorporamenti vengono creati, il modello LLM dimentica il riepilogo.

### Inviare una richiesta

Quando immetti una richiesta nella finestra di Tableau Agent, Tableau Studio riunisce in un unico prompt il tuo input, i metadati relativi allo stato corrente della cartella di lavoro e i messaggi precedenti della conversazione.

- **Tableau Cloud:** il prompt passa al modello LLM attraverso Einstein Trust Layer.Se sei connesso a un’organizzazione Salesforce configurata, prima dell’invio del prompt Einstein Trust Layer applica il mascheramento dei dati basato su modello alle informazioni di identificazione personale (PII) e lo rimuove nella risposta.Il modello LLM non conserva i tuoi dati e questi non vengono utilizzati per addestrare modelli globali.
- Tableau Server: il prompt non utilizza Einstein Trust Layer.Tableau Studio invia la tua richiesta e un piccolo campione casuale di valori per campo direttamente al provider del modello LLM della tua organizzazione.La protezione delle informazioni PII, la conservazione dei dati e la sicurezza sono gestite in base al contratto che hai stipulato con tale provider.

Se utilizzi la configurazione predefinita di Tableau Agent senza connettere un’organizzazione Salesforce personalizzata, viene effettuata la connessione a un’organizzazione Salesforce condivisa con Einstein Trust Layer pre-abilitato.

### Informazioni memorizzate sul tuo computer

Tableau Agent salva la cronologia delle chat e memorizza alcuni dettagli, ad esempio le tue preferenze.I dettagli memorizzati vengono salvati in My Tableau Repository/Tableau Agent/.memories.

### Rivedere i risultati

Rivedi tutto ciò che è stato creato da Tableau Agent prima di utilizzarlo o condividerlo.La modifica di un messaggio nella chat non annulla le modifiche apportate alla cartella di lavoro.Per annullarle, usa Annulla.

## Revisione degli output dell’intelligenza artificiale generativa

IA in Tableau è uno strumento che può aiutarti a ottenere rapidamente informazioni dettagliate, prendere decisioni aziendali più intelligenti ed essere più produttivo.Questa tecnologia non sostituisce il giudizio umano.In ultima analisi, sei responsabile di tutti gli output generati da LLM che incorpori nell’analisi dei dati e condividi con i tuoi utenti.

Che si tratti di suggerire fasi o generare calcoli da utilizzare in un flusso di Tableau Prep, riepilogare informazioni dettagliate per le metriche che segui, creare visualizzazioni dai tuoi dati o creare bozze di descrizioni per le tue risorse di dati, è importante verificare sempre che l’output del modello LLM sia accurato e appropriato.

Concentrati sull’accuratezza e sulla sicurezza del contenuto prima di incorporarlo nei flussi, nelle visualizzazioni e nelle analisi.

- **Precisione**: l’intelligenza artificiale generativa talvolta può produrre “allucinazioni”, ovvero risultati che non sono fondati sui fatti o su fonti esistenti.Prima di incorporare qualsiasi suggerimento, controlla che i dettagli principali siano corretti.Ad esempio, la sintassi proposta per un calcolo è supportata da Tableau?
- **Pregiudizi e tossicità**: poiché l’intelligenza artificiale è creata da esseri umani e addestrata su dati creati da esseri umani, può anche contenere pregiudizi nei confronti di gruppi storicamente emarginati.In rari casi, alcuni output possono contenere un linguaggio dannoso.Controlla i tuoi output per assicurarti che siano appropriati per gli utenti.
- **Preparazione dei dati**: ottieni il massimo da Tableau Agent ottimizzando i dati per l’IA.Applica queste [procedure consigliate](https://help.tableau.com/current/online/it-it/web_author_einstein_best_practice.htm). In alternativa, per favorire la comprensione della tua attività da parte di Tableau Agent nelle dashboard, puoi caricare preferenze di business nelle tue cartelle di lavoro.Se utilizzi Tableau Knowledge, per elaborare e rispondere alle richieste degli utenti Tableau Agent nelle dashboard può anche utilizzare preferenze di business globali.Per maggiori informazioni, consulta [Migliorare la qualità delle risposte per Domande e risposte sulla dashboard](https://help.tableau.com/current/pro/desktop/it-it/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) e [Informazioni su Tableau Knowledge](https://help.tableau.com/current/online/it-it/tableau_knowledge_about.htm).

Se l’output non soddisfa i tuoi standard o le tue esigenze aziendali, non sei obbligato a utilizzarlo.Alcune funzionalità ti consentono di modificare direttamente la risposta prima di applicarla ai dati e puoi anche provare a ricominciare da capo per generare un altro output.Per aiutarci a migliorare il risultato, facci sapere cosa c’era di sbagliato utilizzando i pulsanti Pollice su e Pollice giù ove disponibili e fornisci feedback.