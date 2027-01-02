---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ddb8cf0f85aa062cf6874f94f1d1828a59488c9f87f8ed13d849d969ea6a364
title: Origine dati Tempi di caricamento delle visualizzazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/it-it/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d4565ae3b38718ca1f94bbf5c5c0ac9e27be8596c2feaa9be9f1d2357645492
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Passa al contenuto principale](#main-content)

# Origine dati Tempi di caricamento delle visualizzazioni

Tempi di caricamento delle visualizzazioni contiene le informazioni sul tempo di caricamento per le viste sul tuo sito, in modo da aiutare gli autori di contenuti a comprendere meglio l’esperienza utente durante il caricamento delle viste.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/current/online/it-it/adminview_insights.htm).

### Ad esempio: quali viste richiedono più tempo per essere caricate?

Utilizza la procedura seguente per creare una vista che mostri i tempi di caricamento e consenta in tal modo di identificare le viste che richiedono un tempo di caricamento prolungato.

1. Connettiti all’origine dati Tempi di caricamento delle visualizzazioni.
2. Nel riquadro Dati trascina Nome elemento nello spazio Righe e Durata nello spazio Colonne.
3. Nel riquadro Dati trascina Tipo di codice di stato nello spazio Filtri e seleziona la casella di controllo Operazione riuscita.
4. Nello spazio Colonne fai clic con il tasto destro del mouse su Dimensioni e seleziona Misura (conteggio) > Mediana.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Tempi di caricamento delle visualizzazioni ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Tempi di caricamento delle visualizzazioni con Eventi TS e Contenuto del sito in base a “URL del repository elementi = URL del repository elementi”.
- Crea un join di Tempi di caricamento delle visualizzazioni con Eventi TS e Contenuto del sito in base a “Tipo di elemento = Tipo di elemento”.

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Tempi di caricamento delle visualizzazioni. Ogni riga di dati corrisponde a una richiesta di un elemento di contenuto e alla durata del caricamento, misurata in secondi.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Stringa</td><td>URL completo dell’elemento sul sito</td></tr><tr><td>Item Luid</td><td>Stringa</td><td>LUID dell’elemento (origine dati o vista) che è stato richiesto.</td></tr><tr><td>Item Name</td><td>Stringa</td><td>Nome visualizzato dell’elemento</td></tr><tr><td>Item Owner Email</td><td>Stringa</td><td>Indirizzo e-mail del proprietario dell’elemento</td></tr><tr><td>Item Repository URL</td><td>Stringa</td><td>Nome univoco per l’elemento (origine dati o vista) a cui è correlata la richiesta, derivato dai caratteri ASCII del nome che può essere utilizzato negli URL per farvi riferimento.</td></tr><tr><td>Item Type</td><td>Stringa</td><td>Tipo di elemento, ad esempio origine dati o vista.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Stringa</td><td><p>Nome del progetto che contiene l’elemento</p></td></tr><tr><td>Project Owner User Name</td><td>Stringa</td><td>Indirizzo e-mail del proprietario del progetto</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Stringa</td><td>URI della richiesta</td></tr><tr><td>HTTP User Agent</td><td>Stringa</td><td>Stringa agente fornita dal client</td></tr><tr><td>Request ID</td><td>Stringa</td><td>Chiave primaria per la richiesta</td></tr><tr><td>Request Time</td><td>Data/ora</td><td>Data e ora di avvio della richiesta in formato UTC.</td></tr><tr><td>Request Time (local)</td><td>Data/ora</td><td>Data e ora di avvio della richiesta, regolate in base al parametro Fuso orario.</td></tr><tr><td>Status Code</td><td>Numero</td><td>Stato restituito al client</td></tr><tr><td>Status Code Type</td><td>Stringa</td><td>Tipo di codice stato. Valori: 1 = Risposta informativa, 2 = Operazione riuscita, 3 = Reindirizzamento, 4 = Errore del client e 5 = Errore del server.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Stringa</td><td>Per le viste, nome della cartella di lavoro padre che contiene l’elemento richiesto.</td></tr><tr><td>Workbook Owner User Name</td><td>Stringa</td><td>Per le viste, indirizzo e-mail del proprietario della cartella di lavoro padre che contiene l’elemento richiesto.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC</td></tr><tr><td>Timezone</td><td>Stringa</td><td>Specifica il fuso orario per la visualizzazione delle date. Questo campo rappresenta un valore intero utilizzato per determinare il numero di ore di offset rispetto all’ora UTC. Non tiene conto delle modifiche dovute all’ora legale.</td></tr></tbody></table>