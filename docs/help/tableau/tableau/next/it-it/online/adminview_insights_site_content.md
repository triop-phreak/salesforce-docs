---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4fc93290514703450313d228b1fe046733de56fb8dd884096e14fca69533d0e
title: Origine dati Contenuto del sito
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce4e1a95edd40bc64dec0bbc8d17d4db9ef3c2a27d4c54fe9e81341156b9cb5c
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[Passa al contenuto principale](#main-content)

# Origine dati Contenuto del sito

L’origine dati Contenuto del sito fornisce informazioni di governance essenziali su progetti, origini dati, flussi, cartelle di lavoro e viste in un sito. I dati forniti su un elemento di contenuto possono essere univoci per il tipo di elemento. I tipi di elementi con campi univoci si trovano in cartelle con titoli che corrispondono al relativo tipo di elemento.

A partire da dicembre 2023, l’origine dati Contenuto del sito include le informazioni di Tableau Pulse per il sito. Puoi trovare i campi relativi a Tableau Pulse all’interno della cartella “Metrica” durante la creazione delle viste.

**Nota:** gli utenti che si connettono all’origine dati Contenuto del sito vedono i dati su tutti gli elementi di contenuto del sito, indipendentemente dalle autorizzazioni impostate per ciascun elemento. Tienilo presente se prevedi di eseguire la distribuzione a utenti non amministrativi.

## Creazione di viste personalizzate

Se sei amministratore del sito o hai accesso al progetto Admin Insights, puoi accedere alle origini dati di Admin Insights direttamente da Tableau Cloud utilizzando Web authoring o tramite Tableau Desktop per creare viste personalizzate. Per maggiori informazioni sulla connessione alle origini dati di Admin Insights, consulta [Utilizzare Admin Insights per creare viste personalizzate](https://help.tableau.com/v0.0/online/it-it/adminview_insights.htm).

### Esempio: quale percentuale delle origini dati pubblicate del sito è certificata?

Utilizza la procedura seguente per creare una vista che mostri la percentuale di origini dati certificate pubblicate sul sito.

1. Connettiti all’origine dati Contenuto del sito.
2. Nel riquadro Dati trascina Dati migrati (Conteggio) nello spazio Colonne.
3. Nel riquadro Dati trascina Tipo di contenuto origine dati nello spazio Filtri, deseleziona la casella di controllo Tutti e seleziona la casella di controllo Pubblicata.
4. Nel riquadro Dati trascina Origine dati certificata su Colore nella scheda Indicatori.
5. Fai clic con il tasto destro del mouse sul campo CNT (Dati migrati) nello spazio Colonne e seleziona Calcolo rapido tabella > Percentuale del totale.

### Esempio: come posso esaminare i contenuti per tag?

Utilizza la procedura seguente per creare una vista che mostri i contenuti con tag sul sito.

1. Connettiti all’origine dati Contenuto del sito.
2. Crea un parametro contenente i valori dei tag che stai cercando. Il parametro verrà utilizzato nel campo calcolato. Per maggiori informazioni su come creare un parametro, consulta [Creare parametri](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm) in Guida di Tableau Desktop e Web authoring.
3. Dalla barra degli strumenti fai clic su Analisi > Crea campo calcolato.
    
    1. Utilizza questo calcolo per restituire solo i contenuti in cui il valore del parametro corrisponde a un intero tag.
        
        1. Nome:
            
            Tag Filter (Exact)
        2. Calcolo:
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **Nota:** tutti i tag sono combinati in un’unica stringa e delimitati dal carattere di doppia barra verticale (||).
    2. Utilizza questo calcolo per restituire i contenuti in cui il valore del parametro appare in qualsiasi punto della stringa \[Tag\].
        
        1. Nome:
            
            Tag Filter (Wildcard)
        2. Calcolo:
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. Dal riquadro Dati trascina il calcolo nello spazio Filtri.

## Utilizzare i dati in modo più efficace

Utilizzando Tableau Prep, puoi creare un join tra Contenuto del sito ed altre origini dati di Admin Insights nei seguenti campi per ottenere maggiore visibilità sul tuo sito. Se stai analizzando i dati di più siti di Tableau Cloud, devi anche creare un join in base a “LUID sito = LUID sito”.

- Crea un join di Contenuto del sito con Eventi TS in base a “ID elemento = ID elemento” e “Tipo di elemento = Tipo di elemento”
- Crea un join di Contenuto del sito con Utenti TS in base a “E-mail del proprietario = E-mail dell’utente” o “E-mail del proprietario = E-mail del proprietario del progetto padre dell’elemento”

Per maggiori informazioni, consulta [Aggregare, creare un join o unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm) nella Guida di Tableau Prep.

## Schema dei dati

Nella tabella seguente sono elencati i campi inclusi nell’origine dati Contenuto del sito. Ogni riga di dati corrisponde a un elemento di contenuto univoco, con LUID elemento utilizzato come identificatore univoco per il contenuto in un sito Tableau Cloud.

**Nota:** l’origine dati Contenuto del sito non include informazioni di connessione virtuale.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Cartella</th><th>Nome del campo</th><th>Tipo</th><th>Descrizione</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>Stringa</td><td>Indica se l’origine dati è pubblicata o incorporata. Sarà NULL per tutti gli elementi che non sono origini dati.</td></tr><tr><td>Data Source Database Type</td><td>Stringa</td><td>Tipo di connessione al database, ad esempio mysql, postgres, sqlproxy e così via. Sarà NULL per tutti gli elementi che non sono origini dati.</td></tr><tr><td>Data Source Is Certified</td><td>Booleano</td><td>Indica se l’origine dati è o meno certificata. Sarà NULL per tutti gli elementi che non sono origini dati.</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>Data/ora</td><td>Data e ora di creazione dell’elemento, in formato UTC.</td></tr><tr><td>Created At (Local)</td><td>Data/ora</td><td>Data e ora di creazione dell’elemento, regolate in base al parametro Fuso orario.</td></tr><tr><td>Extracts Incremented At</td><td>Data/ora</td><td>Data e ora dell’aggiornamento incrementale dell’origine dati in formato UTC. Solo per aggiornamenti incrementali.</td></tr><tr><td>Extracts Incremented At (Local)</td><td>Data/ora</td><td>Data e ora dell’aggiornamento incrementale dell’origine dati, regolate in base al parametro Fuso orario.</td></tr><tr><td>Extracts Refreshed At</td><td>Data/ora</td><td>Data e ora dell’ultimo aggiornamento dell’origine dati in formato UTC. Solo per aggiornamenti completi delle estrazioni.</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>Data/ora</td><td>Data e ora dell’ultimo aggiornamento dell’origine dati, regolate in base al parametro Fuso orario.</td></tr><tr><td>First Published At</td><td>Data/ora</td><td>Data e ora della prima pubblicazione dell’elemento in formato UTC.</td></tr><tr><td>First Published At (Local)</td><td>Data/ora</td><td>Data e ora della prima pubblicazione dell’elemento, regolate in base al parametro Fuso orario impostato.</td></tr><tr><td>Last Accessed At</td><td>Data/ora</td><td>Data e ora dell’ultimo accesso all’elemento, tramite una vista o una connessione a un’origine dati, in formato UTC.</td></tr><tr><td>Last Accessed At (Local)</td><td>Data/ora</td><td>Data e ora dell’ultimo accesso all’elemento, tramite una vista o una connessione a un’origine dati, regolate in base al parametro Fuso orario impostato.</td></tr><tr><td>Last Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’elemento in formato UTC.</td></tr><tr><td>Last Published At (Local)</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’elemento, regolate in base al parametro Fuso orario.</td></tr><tr><td>Updated At</td><td>Data/ora</td><td>Data e ora dell’ultimo aggiornamento dell’elemento in formato UTC.</td></tr><tr><td>Updated At (Local)</td><td>Data/ora</td><td>Data e ora dell’ultimo aggiornamento dell’elemento, regolate in base al parametro Fuso orario impostato.</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>Stringa</td><td>URL completo dell’elemento sul sito. Utile per creare collegamenti ipertestuali all’elemento.</td></tr><tr><td>Site Hyperlink</td><td>Stringa</td><td>URL radice del sito Tableau Cloud</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>Stringa</td><td>Descrizione testuale dell’elemento. Sarà NULL per gli elementi Vista.</td></tr><tr><td>Has Incremental Extract</td><td>Booleano</td><td>Indica se è possibile o meno eseguire un’estrazione incrementale per questa cartella di lavoro o origine dati.</td></tr><tr><td>Has Refresh Scheduled</td><td>Booleano</td><td>Indica se la cartella di lavoro o l’origine dati contiene o meno estrazioni aggiornate in base a una pianificazione.</td></tr><tr><td>Has Refreshable Extract</td><td>Booleano</td><td><p>Indica se sono disponibili o meno estrazioni aggiornabili per la cartella di lavoro o l’origine dati.</p><p>Ad esempio: i file .hyper pubblicati tramite l’API REST non sono aggiornabili da Tableau Cloud, quindi tali estrazioni saranno etichettate come False.</p></td></tr><tr><td>Is Data Extract</td><td>Booleano</td><td>Indica se la cartella di lavoro o l’origine dati contiene o meno un’estrazione.</td></tr><tr><td>Item ID</td><td>Numero</td><td>ID dell’elemento. L’ID è univoco per ogni tipo di elemento e sito.</td></tr><tr><td>Item LUID</td><td>Stringa</td><td>LUID dell’elemento. Il LUID è univoco per ogni tipo di elemento e sito. Utilizzato principalmente per fare riferimento al contenuto tramite l’API REST.</td></tr><tr><td>Item Name</td><td>Stringa</td><td>Nome visualizzato dell’elemento</td></tr><tr><td>Item Parent Project ID</td><td>Numero</td><td>ID elemento del progetto padre che contiene l’elemento, ad esempio una cartella di lavoro o un’origine dati. ID elemento del progetto padre di questo elemento. Esempio: ID elemento del progetto in cui risiede una cartella di lavoro.</td></tr><tr><td>Item Parent Project Level</td><td>Stringa</td><td>Livello del progetto padre di questo elemento. Ad esempio: il livello del progetto in cui risiede una cartella di lavoro.</td></tr><tr><td>Item Parent Project Name</td><td>Stringa</td><td>Nome del progetto padre dell’elemento. Ad esempio, il nome dell’elemento del progetto in cui risiede una cartella di lavoro.</td></tr><tr><td>Item Parent Project Owner Email</td><td>Stringa</td><td>Indirizzo e-mail del proprietario del progetto padre</td></tr><tr><td>Item Revision</td><td>Numero</td><td>Numero di revisione dell’elemento</td></tr><tr><td>Item Type</td><td>Stringa</td><td>Tipo di elemento di questo contenuto specifico. Origine dati, flusso, progetto, vista o cartella di lavoro.</td></tr><tr><td>Owner Email</td><td>Stringa</td><td>Indirizzo e-mail del proprietario dell’elemento</td></tr><tr><td>Tag</td><td>Stringa</td><td>Elenco dei tag applicati all’elemento. Tutti i tag sono combinati in un’unica stringa e delimitati dal carattere di doppia barra verticale (||).</td></tr><tr><td>Top Parent Project Name</td><td>Stringa</td><td><p>Nome del progetto padre di primo livello dell’elemento. Ad esempio, nome dell’elemento del progetto al livello 0 della gerarchia di progetto di questo elemento. Sarà NULL per progetti di primo livello.</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>Numero</td><td>Dimensione dell’elemento in byte (÷1.000.000.000 per GB)</td></tr><tr><td>Size (MB)</td><td>Numero</td><td>Dimensione dell’elemento in MB (÷1.000 per GB)</td></tr><tr><td>Total Size (bytes)</td><td>Numero</td><td>Dimensione totale dell’elemento in byte (÷1.000.000.000 per GB)</td></tr><tr><td>Total Size (MB)</td><td>Numero</td><td>Dimensione totale dell’elemento in MB (÷1.000 per GB)</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>Stringa</td><td>Campi aggiunti come opzioni di filtro regolabili a una definizione di metrica oppure opzioni di filtro selezionate per una metrica.</td></tr><tr><td>Has Definition Filters</td><td>Stringa</td><td>Indica se sono applicati o meno filtri di definizione.</td></tr><tr><td>Metric Definition Aggregation</td><td>Stringa</td><td>Aggregazione per la misura monitorata.</td></tr><tr><td>Metric Definition Data Source ID</td><td>Stringa</td><td>Origine dati a cui è collegata la definizione di metrica</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>Stringa</td><td>Definizione a cui è correlata la metrica</td></tr><tr><td>Metric Definition Number Format</td><td>Stringa</td><td>Formato per il valore della metrica</td></tr><tr><td>Metric Time Granularity</td><td>Stringa</td><td>Livello di dettaglio per l’aggregazione dei dati</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>Booleano</td><td>Impostazione delle autorizzazioni delle risorse per i progetti. Se è True, le autorizzazioni di progetto sono bloccate e le risorse ereditano le regole di autorizzazione del progetto.</td></tr><tr><td>Controlling Permissions Project LUID</td><td>Stringa</td><td>LUID del progetto che controlla le autorizzazioni per il progetto nidificato</td></tr><tr><td>Controlling Permissions Project Name</td><td>Stringa</td><td>Nome del progetto che controlla le autorizzazioni per il progetto nidificato</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>Booleano</td><td>Impostazione delle autorizzazioni delle risorse per i progetti nidificati. Se è True, le autorizzazioni di progetti nidificati sono bloccate e le risorse ereditano le regole di autorizzazione dal progetto padre.</td></tr><tr><td>Project Level</td><td>Numero</td><td>Livello del progetto all’interno della relativa gerarchia. Il valore aumenta di 1 per ogni livello: 0 = Progetto di primo livello, 1 = Progetto il cui elemento padre è un progetto di primo livello, 2 = Progetto il cui elemento padre dell’elemento padre è un progetto di primo livello e così via. Il valore è NULL per tutti gli elementi che non sono progetti.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Stringa</td><td>LUID del sito associato all’utente. Utilizzato principalmente per fare riferimento a un sito nell’API REST.</td></tr><tr><td>Site Name</td><td>Stringa</td><td>Nome del sito Tableau Cloud</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>Numero</td><td>Capacità di archiviazione del sito Tableau Cloud in byte.</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>Stringa</td><td>Titolo della vista. Il valore è NULL per gli elementi che non sono viste.</td></tr><tr><td>View Type</td><td>Stringa</td><td>Tipo di vista. Storia, dashboard o foglio. Il valore è NULL per gli elementi che non sono viste.</td></tr><tr><td>View Workbook ID</td><td>Numero</td><td>ID della cartella di lavoro padre della vista. Utilizzato principalmente per i collegamenti ipertestuali e l’API REST. Il valore è NULL per gli elementi che non sono viste.</td></tr><tr><td>View Workbook Name</td><td>Stringa</td><td>Nome visualizzato della cartella di lavoro padre della vista. Il valore è NULL per gli elementi che non sono viste.</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>Booleano</td><td>Indica se i fogli della cartella di lavoro vengono visualizzati o meno come schede. Il valore è NULL per gli elementi che non sono cartelle di lavoro.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Data/ora</td><td>Data e ora dell’ultima pubblicazione dell’origine dati Admin Insights in formato UTC</td></tr><tr><td>Timezone</td><td>Stringa</td><td>Specifica il fuso orario per la visualizzazione delle date. Questo campo rappresenta un valore intero utilizzato per determinare il numero di ore di offset rispetto all’ora UTC. Non tiene conto delle modifiche dovute all’ora legale.</td></tr></tbody></table>