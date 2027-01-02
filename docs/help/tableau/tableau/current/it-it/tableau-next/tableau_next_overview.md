---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a56e46afb407dda7d7b3abda19cde6a04e7d1b22201fe98499e7cf510fcdfac
title: Panoramica di Tableau Next
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97c038f3ae8c874364ad82e6932f765fbc957cb238b1b5439ac29bd587e52189
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Panoramica di Tableau Next

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Tableau Next è una piattaforma di analisi flessibile e incentrata sulle API realizzata con un livello dati unificato e semantica affidabile, che integra Salesforce con Agentforce. Ti interessa sapere in che modo Tableau Next si inserisce in Tableau? Consulta [Prodotti e funzionalità di Tableau](https://help.tableau.com/current/tableau-next/it-it/tableau_next_tableau_product_overview.htm).

**Suggerimento:** per informazioni dettagliate su Tableau Next, consulta la [documentazione di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5) nel Centro assistenza di Salesforce.

Tableau Next è strutturato attorno al concetto di [area di lavoro](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5) come unità organizzativa per le [risorse](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5). Le risorse sono i componenti utilizzati nell’analisi, a partire dai dati, che vengono arricchiti con la semantica, quindi analizzati con visualizzazioni e metriche e infine presentati nelle dashboard.

Tipi di risorse e posizione in cui vengono creati e posizionati:

- I **[dati](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)** costituiscono sempre un oggetto Data 360: un oggetto modello di dati (DMO), un oggetto data lake (DLO) o un oggetto approfondimento calcolato (CIO) oppure un file CSV archiviato sotto forma di DLO. Per maggiori informazioni, consulta [Termini e concetti essenziali relativi ai dati](https://help.tableau.com/current/tableau-next/it-it/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).
- I **[modelli semantici](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)** possono essere creati in Data 360 o in Tableau Next mediante il Generatore di modelli semantici.
- Le **[metriche](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)** vengono create da un modello semantico, in Data 360 o in Tableau Next.
- Le **[visualizzazioni](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)** vengono create in Tableau Next. mediante il Generatore di visualizzazioni.
- Le **[dashboard](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)** vengono create in Tableau Next. mediante il Generatore di dashboard.

![](/tableau/current/it-it/tableau-next/it-it/Img/tab_next_data.png)

L’analisi non è utile fino a quando non viene rilevata e messa in atto. [Condivisione e incorporamento](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) delle risorse di Tableau Next avvengono all’interno del flusso di lavoro, anche in [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm). E con l’integrazione di [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5), è sempre a portata di mano un agente in grado di aiutarti a creare o a utilizzare le analisi.

## Aree di lavoro per organizzare, creare e condividere le risorse di analisi

Le aree di lavoro possono contenere queste risorse direttamente o contenere riferimenti alle risorse. Le risorse possono trovarsi nell’area di lavoro stessa, in un’altra area di lavoro o in Data 360. Un riferimento a una risorsa è un collegamento a una risorsa che si trova all’esterno dell’area di lavoro. L’elenco delle risorse in un’area di lavoro è un elenco di componenti che possono essere utilizzati insieme per un’analisi.

![Area di lavoro che mostra i vari tipi di risorse](/tableau/current/it-it/tableau-next/it-it/Img/tableau_next_workspace.png)

Come regola generale, crea una nuova area di lavoro ogni volta che lavori a un progetto distinto che richiede una propria raccolta di risorse. Se per un’analisi correlata sono necessarie le stesse risorse, puoi utilizzare la stessa area di lavoro. Quando il problema di analisi è diverso, può essere utile creare un’altra area di lavoro anche se alcune delle risorse utilizzate per un’altra analisi possono essere pertinenti.

Le risorse devono trovarsi in un’unica area di lavoro. Possono essere utilizzate in più aree di lavoro aggiungendo un riferimento a una risorsa esistente. La risorsa non viene copiata nell’altra area di lavoro quando viene aggiunta come riferimento, ma viene semplicemente aggiunto un segnalibro ad essa per facilitarne l’accesso.

## Tipi di risorse nelle aree di lavoro

I **dati** possono trovarsi in Data 360 oppure possono essere esterni, con un oggetto Data 360 che vi fa riferimento. Un’area di lavoro di Tableau Next si limita a contenere le informazioni di connessione ai dati.

- Tableau Next può connettersi a oggetti modello di dati (DMO), a oggetti data lake (DLO) e a oggetti approfondimenti calcolati (CIO) da Data 360.
- Un file CSV può essere connesso a un’area di lavoro di Tableau Next e i dati possono essere caricati e archiviati in Data 360 sotto forma di DLO.

Per informazioni più approfondite sui dati nel contesto di Tableau e Tableau Next, consulta [Termini e concetti essenziali relativi ai dati](https://help.tableau.com/current/tableau-next/it-it/tableau_next_sf_datacloud_terms.htm#data-terms-essentials).

I **modelli semantici** rappresentano il livello semantico e sono costituiti da un modello di dati (oggetti DMO da utilizzare e tipo di relazione tra questi) e da definizioni aziendali sui dati (nomi di campo, aggregazioni, calcoli e così via). Fondamentalmente, la semantica aggiunge significato fornendo un contesto ai dati non elaborati. I modelli semantici vengono creati utilizzando il Generatore di modelli semantici, disponibile in Tableau Next e in Data 360. La tecnologia su cui si basano i modelli semantici è Semantica Tableau, che controlla anche le query necessarie per l’analisi.

Per uno sguardo più da vicino ai modelli semantici nel contesto di Tableau e Tableau Next, consulta [Nozioni di base sulla semantica dei dati](https://help.tableau.com/current/tableau-next/it-it/tableau_next_sf_datacloud_terms.htm#semantics-essentials).

Le **metriche**, basate su modelli semantici in Tableau Next o in [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5), semplificano il tracciamento delle modifiche apportate a una misura nel corso del tempo. Le metriche possono essere raggruppate e filtrate in base a dimensioni diverse. A differenza delle visualizzazioni, le metriche hanno un formato coerente per fornire informazioni dettagliate a colpo d’occhio sulle tendenze dei dati chiave.

Le **visualizzazioni** sono le unità di analisi. Una visualizzazione è un singolo grafico o diagramma, creato con il Generatore di visualizzazioni mediante trascinamento. Ad esempio, può trattarsi di un grafico a barre, a linee o a dispersione.

Le **dashboard** possono contenere metriche di Tableau Next o Data 360, visualizzazioni di Tableau Next e widget specifici delle dashboard, ad esempio testo, filtri e pulsanti. Le dashboard possono anche recuperare azioni guidate da Flussi Salesforce. Poiché puoi formattare una dashboard e aggiungere più contesto di quanto tu non possa fare con una visualizzazione, la maggior parte delle analisi utilizzate dagli utenti aziendali dovrebbero essere rappresentate da dashboard anziché da visualizzazioni.

## Utilizzare Tableau Next

### Dati e semantica ovunque ti trovi

Mentre [Tableau Next e Tableau](https://help.tableau.com/current/online/it-it/tableau_next_tableau_product_overview.htm) continuano a creare integrazioni sempre più solide, stiamo aggiungendo la possibilità di eseguire analisi ovunque desideri, indipendentemente da dove risiedono i tuoi dati.

Perché dovresti tenere i dati in una posizione ed eseguire l’analisi in un’altra? Potresti avere la necessità di eseguire l’analisi in un ambiente distinto da quello in cui si trovano i dati per una serie di motivi:

- Desideri lavorare in un ambiente più familiare.
- Devi utilizzare funzionalità disponibili solo in una piattaforma specifica.
- Vuoi eseguire l’analisi dove si trovano i tuoi utilizzatori.

### Interoperabilità

Tableau Cloud, Tableau Server e Tableau Desktop dispongono di un [connettore Semantica Tableau](https://help.tableau.com/current/pro/desktop/it-it/examples_tableau_semantics.htm) per l’accesso e l’utilizzo di modelli semantici da Semantica Tableau.

Tableau Next può creare un [modello semantico da un’origine dati pubblicata (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) in un sito Tableau Cloud.

- **Nota**: per creare un modello semantico da un'origine dati pubblicata, deve esistere un collegamento tra l'utente Salesforce e un utente Tableau Cloud. Per maggiori informazioni, consulta [Configurare l’attendibilità tra Salesforce e Tableau](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5) (in inglese) nella Guida di Salesforce.

### Agentforce per Analytics

Agentforce è parte integrante di Tableau Next. Con [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5), puoi trasformare i dati in informazioni dettagliate più rapidamente con Data Pro, Concierge e Inspector.

### Configurazione di Tableau Next per l’amministratore del sito

Tableau Next è profondamente integrato con Data 360. Introdurre analisti e utilizzatori di analisi in Tableau Next prevede diverse fasi:

1. Configurazione di Data 360 per Tableau Next
2. Configurazione di Semantica Tableau
3. Creazione dell’amministratore Tableau Next
4. Abilitazione di Tableau Next
5. Assegnazione a un utente dell’insieme di autorizzazioni Tableau Next

Per maggiori informazioni, consulta [Impostazione di Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5) nella Guida di Tableau Next o nella [Guida alla configurazione di Tableau Next](https://help.tableau.com/current/tableau-next/it-it/tableau_next_setup_guide.htm) nella Guida di Tableau.