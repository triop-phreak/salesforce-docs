---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce2d7852e1ab33f5590fe54e9c74c5367b576febd80eebd3a4fd7f0824c85873
title: Comprendere i termini di Salesforce e Data Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/it-it/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42c0054cee1d8c44f5c6e7b27c2ceca8b480939f150b8f1fc62f8f0ea78e5856
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Passa al contenuto principale](#main-content)

# Comprendere i termini di Salesforce e Data Cloud

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

Mentre [Tableau Next e Tableau](https://help.tableau.com/current/online/it-it/tableau_next_tableau_product_overview.htm) continuano a creare integrazioni sempre più solide, stiamo aggiungendo la possibilità di eseguire analisi ovunque desideri, indipendentemente da dove risiedono i tuoi dati. Ciò significa che la terminologia e la filosofia rispettivamente di Tableau e di Data 360 si stanno avvicinando sempre di più. Gli utenti che hanno familiarità con un ecosistema possono trovare l’altro ecosistema confuso o estraneo, ma alla fine si tratta solo di dati.

Questo argomento ha lo scopo di aiutare gli utenti a orientarsi indipendentemente dal sistema a cui sono abituati o in cui si trovano a lavorare.

## Termini e concetti essenziali relativi ai dati

Per descrivere i dati sono disponibili molti termini. Nel senso più generico, un **insieme di dati** è la raccolta di dati con cui stai lavorando.

- Un **database** è la piattaforma tecnologica che contiene effettivamente i dati, come Amazon Redshift, Firebird, Fogli Google o Oracle.
- I dati vengono spesso archiviati sotto forma di **tabella** di dati. In un database possono essere presenti più tabelle o viste. In Excel o Fogli Google, ogni scheda del foglio è una tabella. In un file CSV, l’intero file costituisce una tabella.
- Se i dati necessari sono distribuiti in più tabelle, devono essere collegati in un **modello di dati**. Un modello di dati è la rappresentazione astratta del modo in cui le tabelle sono collegate tra loro, ovvero degli oggetti dati e della loro correlazione reciproca.

## Dati in Salesforce

In Data 360 i dati sono suddivisi in concetti diversi.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th>Tipo di dati</th><th>Descrizione</th></tr></thead><tbody><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Flusso di dati</a></strong></td><td><p>Le informazioni di connessione, come l’origine originale (S3, Amazon, Google BigQuery e così via), nonché i campi introdotti, il campo chiave primaria, la frequenza con cui i dati vengono aggiornati e così via.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Oggetto data lake (DLO)</a></strong></td><td><p>I dati inseriti in Data 360 o a cui fa riferimento un sistema esterno come Snowflake vengono archiviati in un oggetto data lake (DLO). I dati archiviati in un DLO vengono puliti, trasformati e preparati per il calcolo e l’analisi.</p><p>Ogni tabella di dati è un DLO a sé stante.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Oggetto modello di dati (DMO)</a></strong></td><td><p>Oggetto Data 360 che descrive la struttura e lo schema dei dati archiviati in uno o più oggetti data lake. Un oggetto modello di dati (DMO) è una tabella di dati, ma può provenire da uno o più DLO. Il DMO prende i dati dei DLO e li mappa in un formato affidabile. Nel DMO vengono applicati insiemi di regole per la risoluzione identità e altri modelli di formattazione. Esistono DMO standard e personalizzati.</p><p>Il <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">mapping dei dati</a> da un DLO a un DMO e la natura di modello della maggior parte dei DMO sono alla base del potere armonizzante di Data 360.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Oggetto approfondimento calcolato (CIO)</a></strong></td><td>Oggetto modello di dati creato dopo l’elaborazione di un approfondimento calcolato. Gli approfondimenti calcolati facilitano la creazione di metriche nello stile di un cubo con misure e dimensioni per i dati di Data 360. Puoi connetterti a un CIO esistente in Data 360 e aggiungerlo come risorsa di dati nella tua area di lavoro.</td></tr><tr><td><strong>Valori separati da virgole (CSV)</strong></td><td><p>File di testo in cui sono archiviati dati in un formato simile a quello di una tabella. I file CSV vengono in genere utilizzati per spostare i dati tra applicazioni e programmi.</p><p><i>Per <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></i>: un file CSV può essere importato in un’area di lavoro di <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> e i dati possono essere caricati e archiviati in Data 360 come DLO.</p></td></tr></tbody></table>

### Digressione sugli oggetti dati Salesforce per il pubblico di Tableau

Il flusso di dati è costituito dalle informazioni di connessione.

Il DLO è il dump non elaborato dei dati del flusso di dati. Ogni DLO è una singola tabella.

In Tableau non esiste un oggetto direttamente corrispondente a un DMO. Un DMO può essere mappato a partire da più DLO (analogamente a una “vista” in un database) e ogni DMO è una singola tabella.

Non esiste un oggetto analogo a un CIO in Tableau, dove i calcoli sono campi dell’origine dati come tutti gli altri.

## Dati in Tableau

Un’[origine dati](https://help.tableau.com/current/pro/desktop/it-it/publish_datasources_about.htm) di Tableau è costituita dalle informazioni di connessione al database, dal modello di dati, dalle informazioni su come accedere ai dati (credenziali di accesso e così via) o su come aggiornarli, dalle informazioni semantiche e anche dai dati stessi. I due elementi principali dell’interfaccia utente per la creazione e la modifica di un’origine dati sono la scheda Origine dati e il riquadro Dati.

**Scheda Origine dati:** nella scheda Origine dati vengono stabilite le connessioni dati al database o ai file sottostanti e viene creato il modello di dati combinando le tabelle di uno o più database in un’unica origine dati utilizzando [relazioni, join e unificazioni](https://help.tableau.com/current/pro/desktop/it-it/datasource_plan.htm#methods-of-combining-data). Se i dati vengono lasciati nel database originale, viene stabilita una connessione live. È anche possibile inserire una copia dei dati in Tableau come estrazione, che può essere aggiornata se necessario.

**Riquadro Dati:** nel riquadro Dati vengono acquisite le informazioni semantiche, tra cui i nomi dei campi, gli alias dei membri, le gerarchie, i gruppi, gli insiemi, i calcoli, le aggregazioni e i colori predefiniti e le descrizioni dei campi.

**Origine dati**: tutte insieme, le modifiche apportate nella scheda Origine dati e nel riquadro Dati formano l’_origine dati_. Un’origine dati può essere una risorsa pubblicata o un file, oppure può trovarsi all’interno della cartella di lavoro in cui è stata creata.

- Un’origine dati pubblicata (PDS) è una risorsa autonoma in Tableau Cloud o Tableau Server.
- A livello locale, puoi anche trovare versioni di un’origine dati di Tableau basate su file:
    - `.tds` è l’estensione del file per un’origine dati di Tableau contenente le informazioni non relative ai dati (solo informazioni di connessione e semantiche).
    - `.tdsx` è l’estensione del file per un’origine dati di Tableau compressa contenente le informazioni non relative ai dati e i dati stessi.
    - `.hyper` è l’estensione del file per un’estrazione (in precedenza `.tde`) contenente una copia dei dati (i dati stessi).

**Nota**: un’origine dati pubblicata è l’equivalente più vicino in Tableau a un livello semantico o a un modello semantico.

### Digressione sui dati di Tableau per il pubblico di Salesforce

Tableau utilizza dati provenienti da un’ampia varietà di database e tecnologie, sia locali che basati su cloud. Poiché i dati non provengono da un cloud Salesforce e dagli oggetti dati specifici di questo, c’è molta flessibilità per quanto riguarda la modellazione e la formattazione dei dati e non esiste un concetto vero e proprio di formato di dati utilizzato come modello.

La standardizzazione e i modelli semantici vengono acquisiti principalmente con origini dati pubblicate (PDS).

![](/tableau/current/it-it/tableau-next/it-it/Img/tab_next_data_flow_500x708.png)

## Nozioni di base sulla semantica dei dati

- **I dati** sono i fatti grezzi (numeri, osservazioni e misurazioni).
- **Le informazioni** sono l’interpretazione di tali dati o la conoscenza che deriva dall’elaborazione e dalla comprensione dei dati.
- La **semantica** è il ponte tra i dati sottostanti e le informazioni che ne derivano.

Il termine deriva dal concetto linguistico di semantica contrapposto al concetto di sintassi. La sintassi è il modo di esprimere qualcosa, la semantica è il suo significato. Il concetto _semantica è il suo significato_ si estende alla semantica nel contesto dei dati. La semantica include elementi quali il modo in cui le tabelle vengono combinate all’interno del modello di dati, le informazioni relative ai campi, alle colonne di dati e alla loro interazione reciproca, informazioni aggiuntive come l’aggregazione predefinita e i calcoli eseguiti sui dati non elaborati.

Anche se un insieme di dati contiene tutte le informazioni necessarie, [se non riesci a capire come ricavarne un significato, è inutile](https://help.tableau.com/current/pro/desktop/it-it/find_good_datasets.htm#4-a-good-data-set-has-metadata-or-a-data-dictionary). Ha bisogno di semantica per essere utile.

Il caso dell’utilizzo aziendale non può essere separato dai dettagli della semantica. La semantica è la descrizione dei dati o del relativo contesto aziendale. La semantica può essere suddivisa in categorie, ad esempio modellazione dei dati, metadati e descrizioni dei campi, aggregazioni predefinite, gerarchie, gruppi, insiemi e calcoli.

Alcuni esempi:

- **Modellazione dei dati**
    - Il modo in cui le tabelle di dati possono essere collegate tra loro. Le quattro tabelle delle vendite trimestrali devono essere unificate? La tabella dei medici deve essere direttamente correlata alla tabella dei pazienti oppure entrambe devono essere correlate alla tabella degli appuntamenti?
- **Metadati dei campi** (nome campo, tipo di dati, alias dei membri)
    - _Nome_ è il nome di un account o di un contatto?
    - _Sconto_ è un campo booleano per l’applicazione o meno di uno sconto, un campo stringa del tipo di sconto o una misura discreta dell’importo dello sconto?
- **Descrizioni dei campi**
    - Ad esempio, un commento che indica che in questo insieme di dati _APR_ sta per Adjusted Pitching Runs, non per Annual Percent Return, e che questo valore è calcolato con la formula `APR = L * IP - R / pf(P)` dove L: numero medio di run per inning lanciati nel campionato, IP: inning lanciati, R: run consentiti, pf(P): fattore campo per partita in casa P del giocatore.
- **Aggregazioni predefinite**
    - Gli elenchi devono essere aggregati con COUNT (contando ogni istanza) o con COUNTD (contando solo i valori univoci)?
    - L’aggregazione predefinita di una misura deve essere eseguita con SUM o AVG?
- **Gerarchie, insiemi, gruppi**
    - In una raccolta di dipartimenti di un’università, il dipartimento di ingegneria può costituire un istituto a sé stante, mentre i dipartimenti di storia, letteratura, filosofia e scienze politiche insieme possono formare l’istituto di arti liberali.
- **Calcoli**
    - Campi derivati da campi presenti in modo nativo nei dati ma che è necessario modificare o combinare, ad esempio quando vengono definiti come inutilizzati i casi di assistenza aperti da 10 giorni per gli account standard e i casi aperti solo da 2 giorni per gli account Premium.

## Semantica in Tableau e Semantica Tableau

Senza un livello semantico riutilizzabile, i modelli di dati, le definizioni semantiche e i campi calcolati potrebbero venire creati una tantum più e più volte, introducendo inefficienze e potenziali errori o disallineamenti.

### Semantica in Tableau

La semantica non è una novità per il pubblico di Tableau, fa semplicemente parte dell’origine dati, in particolare nel caso di un’origine dati pubblicata (PDS). L'origine dati pubblicata è il punto in cui si controllano le definizioni semantiche dei dati.

Coerentemente con la filosofia del [ciclo dell’analisi visiva](https://help.tableau.com/current/blueprint/it-it/bp_cycle_of_visual_analysis.htm) di Tableau, storicamente la semantica non è stata isolata astrattamente in un livello distinto. L’ambiente di creazione è il luogo in cui vengono sviluppati insieme il modello di dati (scheda Origine dati) e la semantica (riquadro Dati).

### Semantica Tableau

[Semantica Tableau](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) adotta l’approccio di separare la semantica in un livello distinto dall’analisi, in modo che i modelli semantici possano essere creati una sola volta e utilizzati in un’ampia gamma di analisi o persino prodotti. Negli ambienti Data 360 e Tableau Next, Semantica Tableau rappresenta il passaggio tra dati e analisi. L’unità del livello semantico è un _modello semantico_. Il modello semantico contiene sia il modello di dati che le definizioni semantiche per i dati. In Tableau Semantics, il Generatore di modelli semantici è l’interfaccia utente per la creazione di modelli semantici. Questi modelli semantici possono essere generati in Data 360 o in Tableau Next.

## Interoperabilità

Con il [connettore Semantica Tableau](https://help.tableau.com/current/pro/desktop/it-it/examples_tableau_semantics.htm) per Tableau, puoi eseguire analisi in Tableau utilizzando un modello semantico di Tableau Next. In alternativa, creando un file [modello semantico da un’origine dati pubblicata (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5), puoi eseguire analisi in Tableau Next utilizzando un’origine dati di Tableau.