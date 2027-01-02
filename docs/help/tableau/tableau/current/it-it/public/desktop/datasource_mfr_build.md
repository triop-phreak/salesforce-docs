---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d55fbd6e3b14c0048a8c342bd96170abd162c476aa8d6d9ef8aba3a2162f79ab
title: Creare un modello di dati con relazioni multi-fatti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/datasource_mfr_build.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50ef4e6dbec643b784019333ed1050a79387db1abbe656bfc1d2e91fb9fba18a
description: Build a multi-fact relationship data model using multiple base tables connected by shared tables.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Creare un modello di dati con relazioni multi-fatti

Le analisi spesso comportano l’unione di tabelle di dati che non hanno una relazione diretta tra loro, ma che si riferiscono alle stesse informazioni comuni, come la data o la posizione. Questo tipo di analisi viene talvolta definita analisi multi-fatti con dimensioni condivise.

Per eseguire questo tipo di analisi in Tableau, crea un’origine dati che utilizzi più tabelle di base collegate da tabelle condivise.

- Le _tabelle di base_ sono le tabelle più a sinistra nel modello di dati nella scheda Origine dati. Per indicazioni su come determinare quali tabelle utilizzare come tabelle di base, consulta [Quando utilizzare un modello con relazioni multi-fatti](https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_when_to_use.htm).
- Le _tabelle condivise_ sono tabelle a valle con più relazioni in entrata. Queste tabelle contengono campi che possono congiungere campi non correlati durante l’analisi in una visualizzazione. Date e Location sono alcuni esempi di tabelle che vengono condivise di frequente.

## Creare il modello

La creazione di un modello di dati con relazioni multi-fatti equivale essenzialmente alla creazione di qualsiasi altra origine dati che utilizza relazioni, ma con due elementi in più: tabelle di base aggiuntive e più relazioni in entrata nelle tabelle condivise.

1. [Connettiti ai dati](https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm). Puoi utilizzare [più connessioni dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_plan.htm#tableau-data-sources) se non tutte le tabelle sono nello stesso database.
2. Trascina una tabella nel canvas per creare la prima tabella di base.
3. Trascina un’altra tabella dal riquadro sinistro nell’area di rilascio Nuova tabella di base.
    
    ![il canvas di modellazione dei dati con una tabella di base esistente e un’area di rilascio per la nuova tabella di base](/tableau/current/it-it/public/desktop/it-it/Img/mfr_new_base_table.png)
    
    Tableau visualizza un avviso che segnala che è in corso la creazione di un modello di dati con più tabelle di base. È consigliabile impostare un modello con più tabelle di base solo se i dati lo richiedono. In caso contrario, utilizza un modello con una singola tabella di base per evitare le complessità derivanti da un modello con più tabelle di base.
    
    ![un modello di dati con due tabelle di base, una con un avviso Più tabelle di base](/tableau/current/it-it/public/desktop/it-it/Img/mfr_multi_base_table_warning.png)
4. Trascina un altro campo nel canvas e correlalo a una delle tabelle di base. [Configura ciascuna relazione, se necessario](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm#create-and-define-relationships).
    
    ![una tabella a valle viene aggiunta al modello di dati](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_downstream.png)
5. Passa il puntatore del mouse sulla tabella di base non ancora correlata per visualizzare un segno più.
    
    ![la tabella di base Clubs con un cursore sopra di essa e il segno più visualizzato](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_meatball_base.png)
6. Trascina l’icona del segno più sulla tabella condivisa per creare una nuova relazione in entrata (nota anche come “noodle”).
    
    ![un segno più che trascina un nuovo noodle su una tabella a valle esistente](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_meatball.png)
7. _Facoltativo:_ continua ad aggiungere tabelle a valle e tabelle di base. Fai clic e trascina l’icona del segno più per creare tabelle condivise in base alle esigenze.

**Nota**: anziché iniziare con le tabelle di base, è anche possibile creare prima un modello con una singola tabella di base e aggiungere successivamente altre tabelle di base.

## Esplorare il modello

Un modello di dati con più tabelle di base viene creato attraverso le relazioni, ma non tutte le tabelle sono correlate tra loro allo stesso modo. Ciascuna tabella di base definisce un _albero_, che contiene ogni tabella correlata a tale tabella di base (direttamente correlata o a valle di una tabella correlata). Le tabelle condivise sono presenti in più alberi. Per maggiori informazioni sui livelli di correlazione, consulta [Informazioni sui modelli di dati con relazioni multi-fatti](https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_multiple_base_tables.htm).

Quando visualizzi un modello con più tabelle di base, sono disponibili varie opzioni per esplorare e gestire il modello di dati. Queste opzioni sono particolarmente utili quando un modello di dati è complesso.

![un modello di dati con quattro tabelle di base e più tabelle condivise, nonché tabelle a valle non condivise](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_complex_model.png)

Un esempio di modello di dati complesso con quattro tabelle di base, più tabelle condivise e tabelle a valle. Le tabelle a valle sono sia condivise che non condivise tra le tabelle di base.

Nella versione 2024.2 sono stati introdotti alcuni nuovi dettagli di layout per il modello di dati. In un modello di dati con relazioni multi-fatti, le relazioni vengono raggruppate per tenere traccia del numero di relazioni in entrata disponibili in una tabella. Le tabelle condivise (e le tabelle condivise a valle) sono contraddistinte da un bordo più marcato rispetto alle tabelle non condivise.

### Terminologia

Le tabelle in un modello di dati con più tabelle di base hanno ruoli specifici. Le uniche tabelle che devono esistere in un modello di dati con relazione multi-fatti sono le tabelle di base e le tabelle condivise. (Senza più di una tabella di base, non si tratta di un modello di dati con relazione multi-fatti. Senza una tabella condivisa che collega le tabelle di base, non si tratta di un modello di dati valido.)

Data la natura spesso complessa di questi modelli, è utile adottare una terminologia comune:

- Le _tabelle di base_ si trovano all'estrema sinistra e non hanno relazioni in entrata.
    - Nell'esempio, Inventory, Marketing, Sales e Support sono tabelle di base.
- Le _tabelle di sottobase_ si trovano tra una tabella base e una tabella condivisa.
    - Nell'esempio, Parts è una tabella di sottobase.
- Le _tabelle condivise_ hanno più di una relazione in entrata.
    - Nell'esempio, Products, Dates, Customer e Supplier sono tabelle condivise.
- Le _tabelle condivise a valle_ hanno esattamente una relazione in entrata e hanno una tabella condivisa da qualche parte a monte.
    - Nell'esempio, Subcategory e Category sono tabelle condivise a valle.
- Le _tabelle non condivise a valle_ hanno esattamente una relazione in entrata e non hanno tabelle condivise a monte.
    - Nell'esempio non ci sono tabelle non condivise a valle.

![Un modello di dati che definisce i termini tabella di base, tabella di sottobase, tabella non condivisa a valle, tabella condivisa e tabella condivisa a valle.](/tableau/current/it-it/public/desktop/it-it/Img/mfr_terminology.png)

Metti alla prova la tua comprensione: identifica i tipi di tabelle nell'origine dati di esempio

![un modello di dati con quattro tabelle di base e più tabelle condivise, nonché tabelle a valle non condivise](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_complex_model.png)

- **Tabelle di base**: Inventory, Marketing, Sales e Support
- **Tabella di sottobase:** Parts
- **Tabelle condivise:** Products, Dates, Customer e Supplier
- **Tabelle condivise a valle:** Subcategory e Category
- **Tabelle non condivise a valle:** nessuna

### Identificare un albero delle relazioni

Passa il puntatore del mouse su una tabella per evidenziare le tabelle a cui è correlata. Tableau evidenzia l’albero per tale tabella e mette in secondo piano le tabelle non correlate.

![il modello complesso, con l’albero di una tabella di base evidenziato e le altre tabelle in secondo piano](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_highlightedtree.png)

L’albero delle tabelle di base Marketing è costituito da due tabelle condivise (Dates e Products) e dalle tabelle Subcategory e Category condivise a valle.

### Visualizzare i dettagli della relazione

Passa il puntatore del mouse su una relazione o un gruppo di relazioni per visualizzare i dettagli in un riquadro delle informazioni.

![Un gruppo di tre noodle, con un riquadro delle informazioni che contiene una riga per i dettagli di ciascuna relazione](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_noodle_bundle.png)

Le relazioni in entrata nella tabella Products includono tre singole relazioni con le tabelle di base Inventory, Marketing e Sales.

### Selezionare una relazione

Quando una relazione è selezionata, viene evidenziata in blu nel canvas e i relativi dettagli vengono visualizzati nel riquadro Dettagli tabella. Nel riquadro Dettagli tabella puoi [controllare o modificare la clausola della relazione](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm#create-a-relationship).

Esistono diversi modi per selezionare una relazione:

- Fai clic sulla linea di una relazione (noodle) nel canvas. Ogni relazione ha una zona su cui è possibile fare clic per selezionare solo tale noodle.
- Fai clic con il pulsante destro del mouse o Control-clic su una tabella nel canvas per aprire il relativo menu. Seleziona l’opzione Seleziona relazione e scegli la relazione della tabella desiderata.
- Fai clic su un gruppo di relazioni nel canvas per visualizzare un riquadro delle informazioni persistente (passando il puntatore del mouse su un gruppo, viene visualizzato il riquadro delle informazioni: fai clic per renderlo persistente). Seleziona una riga nei dettagli delle informazioni per evidenziare la relazione corrispondente nel modello.
- Apri il menu nella barra degli strumenti del riquadro Dettagli tabella e seleziona la relazione desiderata. Puoi anche utilizzare questo menu per selezionare una tabella specifica in modo da visualizzarne l’anteprima nel riquadro.
    
    ![il menu nel riquadro Dettagli tabella](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_table_details_menu.png)

### Scambiare con la tabella di base

Le tabelle intermedie in una relazione tra una tabella di base e le tabelle condivise offrono la possibilità di scambiare la tabella a valle con la tabella di base. Si tratta di una modifica puramente visiva per facilitare la comprensione concettuale e non modifica la struttura del modello di dati.

Fai clic con il pulsante destro del mouse o Control-clic su una tabella a valle e seleziona Scambia con tabella base (nome tabella). L’opzione di scambio è anche presente solo per la tabella a valle e non per la tabella di base.

L’opzione di scambio non è disponibile per le tabelle che altererebbero il modello di dati se venissero scambiate, come le tabelle condivise o le tabelle condivise a valle. Solo le tabelle non condivise a valle o le tabelle di sottobase possono essere scambiate con le tabelle di base.

#### _Esempio_

In questo esempio, le tabelle **Parlor Info** e **Ice Cream Sales** possono essere scambiate senza modificare la struttura fondamentale del modello di dati. Non è possibile scambiare altre tabelle.

- Ice Cream Sales è correlata sia a Parlor Info che alla tabella condivisa Date.
- Parlor Info è correlata sia a Ice Cream Sales che alla tabella condivisa Location.
- Weather è correlata a entrambe le tabelle condivise Date e Location.

Questi due modelli sono concettualmente equivalenti:

![due versioni di modelli di dati equivalenti in cui una tabella di base e la relativa tabella a valle non condivisa vengono scambiate](/tableau/current/it-it/public/desktop/it-it/Img/mfr_swapbase_icecream.png)

### Comprimere una tabella di base

È inoltre possibile comprimere il percorso di una relazione (o albero) solo alla relativa tabella di base per semplificare temporaneamente la visualizzazione del modello di dati.

Fai clic sui pulsanti Comprimi ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_icon_collapse.png) o Espandi ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_icon_expand.png) per una tabella di base per comprimere o espandere l’intero albero. In alternativa, fai clic con il pulsante destro del mouse o Control-clic su una tabella a valle e seleziona Comprimi questo percorso o Comprimi gli altri percorsi. Questa opzione non è disponibile per le tabelle condivise o per le tabelle a valle delle tabelle condivise.

La compressione di un albero alla relativa tabella di base è puramente visiva e non genera l’avviso Tabelle non correlate. Un percorso compresso è indicato da una tabella di base con una tabella in pila e un pulsante Espandi. La compressione influisce su tutte le tabelle e le relazioni pertinenti solo per tale albero, pertanto le tabelle condivise con un percorso non compresso non vengono nascoste.

Utilizza il pulsante Espandi ![](/tableau/current/it-it/public/desktop/it-it/Img/mfr_icon_expand.png) per riaprire la tabella di base e tutti gli elementi nell’albero.

![l’albero della tabella Support Base compresso ed espanso](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_collapsetree_gif.gif)

## Risoluzione dei problemi

### Creare una singola origine dati

Tutte le tabelle devono essere correlate in qualche modo all’intera origine dati. Se sono presenti tabelle non correlate al modello di dati complessivo, viene visualizzato un avviso. L’avviso resta visualizzato finché nessuna tabella o nessun albero è completamente separato dal resto del modello di dati. Quando l’avviso è attivo, l’origine dati non può essere pubblicata e non è possibile utilizzarla in un’analisi.

Puoi aprire l’avviso e impostare Separa visivamente le tabelle non correlate per identificare quali tabelle hanno attivato l’avviso. Questa opzione è utile quando hai un modello complesso ed è necessario identificare quale tabella o quali tabelle non sono ancora correlate al resto del modello di dati.

#### _Esempio_

Nelle fasi elencate in [Creare il modello](https://help.tableau.com/current/pro/desktop/it-it/datasource_mfr_build.htm#Build), viene visualizzato un avviso nella fase 4 prima che venga aggiunta una relazione per connettere la seconda tabella di base.

![Un messaggio di avviso per una tabella non correlata](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_unrelated_alert.png)

L’attivazione dell’impostazione Separa visivamente le tabelle non correlate sposta la tabella **Clubs** sotto la linea Tabelle non correlate. La correlazione di **Clubs** a **Students** consente di risolvere l’avviso.

![Un modello di dati con una tabella non correlata sotto una linea rossa tratteggiata denominata Tabelle non correlate](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_visuallyseparate.png)

#### Risolvere un ciclo

Anche se alcune tabelle non sono direttamente correlate tra loro, l’intero modello di dati deve essere un insieme coeso. In questo esempio, ogni tabella di base definisce un albero ma non esiste alcuna tabella condivisa che le collega. Questo non è un modello valido per l’analisi.

![Un modello di dati con due tabelle di base i cui alberi distinti non si sovrappongono](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_unrelated1.png)

I due gruppi di tabelle correlate devono essere combinati tramite una tabella condivisa...

![Lo stesso modello di dati, ora connesso con una tabella condivisa](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_unrelated2.png)

...oppure il modello di dati deve essere creato come due origini dati distinte.

![Lo stesso modello di dati, suddiviso in due origini dati](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_unrelated3.png)

### Restrizioni per il modello di dati

Alcuni percorsi di relazione tra tabelle non sono supportati in un modello con più tabelle di base. Se non riesci a rilasciare l’icona del segno più quando tenti di creare una seconda relazione in entrata su una tabella, assicurati che la struttura che stai tentando di creare sia supportata in Tableau. Alcuni esempi di modelli non supportati sono:

#### Cicli

I cicli, in cui è presente più di un percorso di relazione da una tabella a monte alla stessa tabella a valle, non sono supportati. Questa struttura non supportata è talvolta chiamata bowtie. Per modellare questo tipo di relazione tra le tabelle in Tableau, utilizza più tabelle di base anziché un bowtie convertendo la tabella a valle in un’altra tabella di base.

![Un diagramma di un bowtie e un altro diagramma con la tabella a valle modificata in una tabella di base aggiuntiva](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_bowtie_tableauified.png)

Il modello di dati deve essere un _grafo aciclico diretto_. Ciò significa che ogni relazione in entrata in una tabella deve essere riconducibile a monte a una tabella di base diversa.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><b>Non supportato</b>. La tabella X ha due relazioni in entrata che provengono entrambe dalle tabelle a valle della tabella di base A</td><td><b>Supportato</b>. Le tabelle S e T hanno entrambe più relazioni in entrata, ma ciascuna proviene da una tabella di base diversa.</td><td><b>Supportato</b>. Anche se visivamente può sembrare che sia presente un ciclo, le relazioni in entrata sia per la tabella S che per la tabella T possono essere ricondotte a diverse tabelle di base.</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_build_cycle1.png" alt="modello di dati non supportato a causa di un ciclo"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_build_cycle2.png" alt="modello di dati supportato con un bowtie convertito in una seconda tabella di base"></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/mfr_build_cycle3.png" alt="un modello di dati supportato con relazioni in entrata su tabelle condivise riconducibili a diverse tabelle di base"></td></tr></tbody></table>

#### Tabelle condivise nidificate

Le tabelle condivise nidificate non sono supportate. Qualsiasi tabella a valle di una tabella condivisa (una tabella con più relazioni in entrata) può avere solo una relazione in entrata.

![modello non supportato con una tabella condivisa nidificata](/tableau/current/it-it/public/desktop/it-it/Img/mfr_build_nestedshared.png)

Non supportato. La tabella T è a valle di una tabella condivisa e non può ricevere un’ulteriore relazione in entrata.