---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cfd81379cf2b7dc30620de7b77dd85db0dfe2162426675cdce8158fe3cbb140
title: Linee di riferimento, bande, distribuzioni e caselle
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1dc08d1d410e17988531c25cd8febc50666d4543a81603691e7e79b5b8f6c2fd
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Linee di riferimento, bande, distribuzioni e caselle

È possibile aggiungere una linea di riferimento, una banda, una distribuzione o un diagramma a scatola per identificare un valore specifico, un’area o un intervallo su un asse continuo.Ad esempio, se stai analizzando le vendite mensili per diversi prodotti, includi una linea di riferimento per le vendite medie per confrontarle.

Tableau consente di aggiungere a una vista tutte le linee di riferimento, le bande, le distribuzioni e i diagrammi a scatola che ritieni necessari.

## Tipi di linee di riferimento, bande, distribuzioni e diagrammi a scatola

È possibile aggiungere linee di riferimento, bande, distribuzioni o (in Tableau Desktop ma non sul Web) diagrammi a scatola a qualsiasi asse continuo della vista.

- **Linee di riferimento**: aggiungi una linea di riferimento a un valore costante o calcolato sull’asse.I valori calcolati possono essere basati su un campo specificato.È inoltre possibile includere intervalli di confidenza con una linea di riferimento.
    
    ![Grafico a barre che mostra le vendite per tre segmenti diversi con una linea di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/reflines1.png)
- **Bande di riferimento:** ombreggiano un’area dietro gli indicatori della vista tra due valori costanti o calcolati sull’asse.
    
    ![Grafico a barre che mostra le vendite per tre segmenti diversi con una linea di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/reflines2.png)
- **Distribuzioni di riferimento:** aggiungono una sfumatura di ombreggiatura per indicare la distribuzione dei valori lungo l’asse.La distribuzione può essere definita da percentuali, percentili, quantili (come in questa immagine) o deviazione standard.
    
    ![Grafico a barre che mostra le vendite per tre segmenti diversi con una linea di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/reflines3.png)
    
    È possibile utilizzare le distribuzioni di riferimento anche per creare grafici bullet.Per informazioni dettagliate, consulta [Aggiungere un grafico bullet](#Add_Bullet_Graphs) nella parte successiva dell’articolo.
- Diagrammi a scatola: noti anche come grafici a scatola e baffi, sono grafici standardizzati per descrivere la distribuzione dei valori lungo un asse.I diagrammi a scatola mostrano i quartili e i baffi.Tableau offre diversi stili di diagrammi a scatola con opzioni di configurazione per la posizione dei baffi ed altri dettagli.
    
    ![Diagramma a scatola che confronta due serie di dati.](/tableau/current/it-it/public/desktop/it-it/Img/refline_boxplot_modern.png)

## Aggiungere una linea di riferimento

È possibile aggiungere una linea di riferimento a qualsiasi asse continuo della vista.

**Per aggiungere una linea di riferimento:**

1. Trascina la Linea di riferimento dal riquadro Analisi alla vista.Tableau mostra le possibili destinazioni.La gamma delle scelte varia a seconda del tipo di voce e della vista corrente.
    
    In un caso semplice, l’area di destinazione di rilascio offre tre opzioni:
    
    ![Trascina una banda di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/reference_bands_simple_drop_web.png)
    
    Questa vista proviene da una sessione di modifica Web.In Tableau Desktop, il processo è lo stesso ma l’interfaccia utente ha un aspetto diverso.I termini Tabella, Riquadro e Cella definiscono lo scopo dell’elemento:
    
    ![Tre grafici a barre che confrontano le vendite per tre regioni nel 2009 e nel 2010, mostrando le vendite medie per l'intera tabella, per riquadro e per cella.](/tableau/current/it-it/public/desktop/it-it/Img/reflines_scope1.png)
    
    Per una vista più complicata, ad esempio una vista con assi doppi, Tableau mostra un’area di destinazione di rilascio espansa:
    
    ![Aggiungi un’opzione per banda di riferimento con i tipi Tabella, Riquadro e Cella.](/tableau/current/it-it/public/desktop/it-it/Img/reference_lines_notsimple_drop_web.png)
    
    Se rilasci l’elemento in una delle tre caselle più grandi dell’intestazione, viene aggiunta una linea di riferimento separata per ogni campo continuo nella vista:
    
    ![Grafico a linee dei profitti e delle vendite nel tempo.](/tableau/current/it-it/public/desktop/it-it/Img/reference_lines_we2.png)
    
    Se rilasci l’elemento in una casella inferiore allineata con un campo continuo specifico, la linea viene aggiunta a tale asse, con l’ambito specificato.
    
    Quando rilasci la linea nell’area di destinazione, Tableau mostra una finestra di dialogo:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Versione <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versione Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/addline2.png" style="text-align: center;" alt="Finestra di dialogo con opzioni per modificare linee di riferimento, bande o caselle."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/reference_lines_web3.png" alt="Finestra di dialogo Modifica linea per una linea, una banda o una linea di distribuzione."></p></td></tr></tbody></table>
2. L’opzione Linea è selezionata nella parte superiore della finestra di dialogo.
3. Seleziona un campo continuo dal campo Valore da utilizzare come base della tua linea di riferimento.È inoltre possibile selezionare un parametro.
    
    Non è possibile selezionare un campo continuo non attualmente presente nella vista come base per la linea di riferimento.Se desideri utilizzare un tale campo continuo, procedi come segue:
    
    1. Trascina il campo continuo dal riquadro Dati al target Dettagli sulla scheda Indicatori.
    2. Modifica l’aggregazione del campo continuo, se necessario.
        
        In questo modo non cambierà la vista, ma potrai utilizzare quel campo continuo come base per la banda di riferimento.
    3. Fai clic sulla linea di riferimento nella vista e seleziona Modifica per riaprire la finestra di dialogo Modifica linea.
4. Seleziona un’aggregazione.Le aggregazioni visualizzate dipendono dal campo continuo selezionato:
    
    - **Totale:** inserisce una linea in corrispondenza dell’aggregazione di tutti i valori della cella, del riquadro o dell’intera vista.Questa opzione è particolarmente utile quando si calcola una media ponderata anziché una media di medie.È utile anche quando si lavora con un calcolo con un’aggregazione personalizzata.Il totale viene calcolato utilizzando i dati sottostanti e si comporta come se si selezionasse una delle opzioni dei totali nel menu Analisi.
    - **Somma:** inserisce una linea in corrispondenza della somma di tutti i valori nella cella, nel riquadro o nell’intera vista.
    - **Costante**: inserisce una linea in corrispondenza del valore specificato sull’asse.
    - **Minimo:** inserisce una linea in corrispondenza del valore minimo.
    - **Massimo:** inserisce una linea in corrispondenza del valore massimo.
    - **Media:** inserisce una linea in corrispondenza del valore medio lungo l’asse.
    - **Mediana:** inserisce una linea in corrispondenza del valore mediano.
5. Seleziona come desideri etichettare la linea:
    
    - **Nessuno:** seleziona questa opzione se non desideri mostrare un’etichetta per la linea di riferimento.
    - **Valore:** seleziona questa opzione se desideri mostrare un’etichetta corrispondente al valore della linea sull’asse.
    - **Calcolo:** seleziona questa opzione se desideri mostrare il nome del campo su cui si basa la linea di riferimento ed eventuali calcoli eseguiti.
    - **Personalizzato:** seleziona questa opzione per creare un’etichetta personalizzata nella casella di testo.Puoi utilizzare il menu a destra della casella di testo per inserire valori come il calcolo o il valore.Puoi anche digitare il testo direttamente nella casella, in modo da poter creare un valore come `<Field Name> = <Value>`.
6. Seleziona la modalità preferita di visualizzazione delle informazioni.
    - **Nessuno**: seleziona questa opzione se non desideri mostrare le informazioni per la linea di riferimento.
    - **Automatico:** seleziona questa opzione se desideri mostrare le informazioni predefinite per la linea di riferimento.
    - **Personalizzato:** seleziona questa opzione per creare un’etichetta personalizzata nelle informazioni.Puoi utilizzare il menu a destra della casella di testo per inserire valori come il calcolo o il valore.Puoi anche digitare il testo direttamente nella casella, in modo da poter creare un valore come `<Field Name> = <Value>`.
7. Specifica se mostrare la linea con un intervallo di confidenza, solo la linea o solo l’intervallo di confidenza.
    
    Le bande di distribuzione dell’intervallo di confidenza ombreggiano l’area in cui il valore medio della popolazione rientra l’_n%_ delle volte. _n_ è il valore selezionato nel menu a discesa a destra.È possibile scegliere uno dei valori numerici elencati oppure selezionare un parametro:
    
    ![Menu a discesa con varie opzioni per la media, tra cui 95.](/tableau/current/it-it/public/desktop/it-it/Img/reference_lines_web4.png)
    
    Più alto è il valore selezionato, più saranno ampie le bande.
8. In Tableau Desktop è inoltre possibile specificare le opzioni di formattazione per la linea.
    
    ![Finestra di dialogo con opzioni per la formattazione di una linea, tra cui tipo di linea, colore e spessore.](/tableau/current/it-it/public/desktop/it-it/Img/addline5.png)
9. Facoltativamente, aggiungi un colore di riempimento sopra e sotto la linea.
    
    ![Finestra di dialogo Formato linee che mostra le opzioni per riempire sopra e sotto le linee con una tavolozza di 18 tonalità, dal nero intenso al celeste.](/tableau/current/it-it/public/desktop/it-it/Img/addline6.png)
    
    Quando mostri una linea e un intervallo di confidenza, l’ombreggiatura sarà più scura nell’intervallo di confidenza e più chiara oltre tale intervallo:
    
    ![Diagramma a scatola che illustra l'utilizzo medio di Internet per regione e linee aggiunte in base ai livelli di confidenza.](/tableau/current/it-it/public/desktop/it-it/Img/addline8.png)
    
    Quando mostri un intervallo di confidenza senza una linea, i colori di riempimento vengono ignorati.Le impostazioni vengono applicate se decidi successivamente di mostrare una linea.
10. Specifica se mostrare la linea ricalcolata per i punti dati evidenziati o selezionati.Per maggiori informazioni, consulta [Confrontare i dati degli indicatori con le righe ricalcolate](https://help.tableau.com/current/public/desktop/it-it/data_explore_analyze_interact.htm#RecalcLines).

## Aggiungere bande di riferimento

Le bande di riferimento sono aree ombreggiate dietro gli indicatori della vista tra due valori costanti o calcolati sull’asse.È possibile aggiungere bande di riferimento a qualsiasi asse continuo della vista.

**Per aggiungere una banda di riferimento:**

1. Trascina Banda di riferimento dal riquadro Analisi alla vista.Tableau mostra le possibili destinazioni.La gamma delle scelte varia a seconda del tipo di voce e della vista corrente.
    
    In un caso semplice, l’area di destinazione di rilascio offrirebbe solo tre opzioni:
    
    ![Trascina una banda di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/reference_bands_simple_drop_web.png)
    
    I termini Tabella, Riquadro e Cella definiscono lo scopo dell’elemento:
    
    ![Tre grafici a barre che confrontano le vendite per tre regioni nel 2009 e nel 2010, mostrando le vendite medie per l'intera tabella, per riquadro e per cella.](/tableau/current/it-it/public/desktop/it-it/Img/reflines_scope1.png)
    
    Per una vista più complicata, ad esempio una vista con assi doppi, Tableau mostra un’area di destinazione di rilascio espansa simile alla seguente:
    
    ![Aggiungi un’opzione per banda di riferimento con i tipi Tabella, Riquadro e Cella.](/tableau/current/it-it/public/desktop/it-it/Img/reference_bands_notsimple_drop_web.png)
    
    Se rilasci l’elemento in una delle tre caselle più grandi dell’intestazione, viene aggiunto un insieme separato di bande per ogni campo continuo nella vista:
    
    ![Previsioni di vendita per Consumer, Corporate e Home Office per mese.](/tableau/current/it-it/public/desktop/it-it/Img/reference_bands_web2.png)
    
    Ma se rilasci l’elemento in una qualsiasi delle caselle inferiori allineate con un campo specifico, la banda viene aggiunta sul relativo asse, con l’ambito specificato.
    
    Quando rilasci la banda nell’area di destinazione, Tableau mostra una finestra di dialogo:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Versione <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versione Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/addband2.png" style="text-align: center;" alt="Finestra di dialogo per modificare linee di riferimento, bande o caselle in un grafico."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/reference_bands_web3.png" alt="Modulo per modificare una banda, con opzioni per i valori minimo e massimo e la possibilità di ricalcolare la banda per i dati selezionati."></p></td></tr></tbody></table>
2. L’area Banda è già selezionata nella parte superiore della finestra di dialogo.
3. Seleziona due campi continui da utilizzare come base per la banda di riferimento in ciascun campo Valore.È inoltre possibile selezionare un parametro dagli elenchi a discesa.Non selezionare lo stesso campo continuo e la stessa aggregazione in entrambe le aree.
    
    Non è possibile selezionare un campo continuo non attualmente presente nella vista come base per la banda di riferimento.Se desideri utilizzare un tale campo continuo, procedi come segue:
    
    1. Trascina il campo continuo dal riquadro Dati al target Dettagli sulla scheda Indicatori.
    2. Modifica l’aggregazione del campo continuo, se necessario.
        
        In questo modo non cambierà la vista, ma potrai utilizzare quel campo continuo come base per la banda di riferimento.
    3. Fai clic sul segmento di riferimento nella vista e seleziona Modifica per riaprire la finestra di dialogo Modifica banda, quindi seleziona il campo continuo nell’area Valore (Da) e quello nell’area Valore (A).
4. Seleziona un calcolo per ogni valore.Le aggregazioni visualizzate dipendono dal campo continuo selezionato:
    
    - **Totale:** estende la banda a un valore corrispondente all’aggregazione di tutti i valori nella cella, nel riquadro o nell’intera vista.Questa opzione è particolarmente utile quando si calcola una media ponderata anziché una media di medie.È utile anche quando si lavora con un calcolo con un’aggregazione personalizzata.Il totale viene calcolato utilizzando i dati sottostanti e si comporta come se si selezionasse una delle opzioni dei totali nel menu Analisi.
    - **Somma:** estende la banda a un valore corrispondente alla somma di tutti i valori nella cella, nel riquadro o nell’intera vista.
    - **Costante:** estende la banda a un valore corrispondente a quello specificato sull’asse.
    - **Minimo:** estende la banda a un valore corrispondente a quello minimo.
    - **Massimo:** estende la banda a un valore corrispondente a quello massimo.
    - **Media:** estende la banda a un valore corrispondente a quello medio lungo l’asse.
    - **Mediana:** estende la banda a un valore corrispondente a quello mediano.
5. Seleziona come desideri etichettare le bande.
    
    - **Nessuno:** seleziona questa opzione se non desideri mostrare un’etichetta per la banda di riferimento.
    - **Valore:** seleziona questa opzione se desideri mostrare un’etichetta corrispondente al valore della banda sull’asse.
    - **Calcolo:** seleziona questa opzione se desideri mostrare il nome del campo continuo che costituisce la base per la banda di riferimento e per qualsiasi calcolo eseguito.
    - **Personalizzato:** seleziona questa opzione per creare un’etichetta personalizzata nella casella di testo.Puoi utilizzare il menu a destra della casella di testo per inserire valori come il calcolo o il valore.Puoi anche digitare il testo direttamente nella casella, in modo da poter creare un valore come `<Field Name> = <Value>`.
6. Seleziona la modalità preferita di visualizzazione delle informazioni.
    
    - **Nessuno:** seleziona questa opzione se non desideri mostrare le informazioni per la banda di riferimento.
    - **Automatico:** seleziona questa opzione se desideri mostrare le informazioni predefinite per la banda di riferimento.
    - **Personalizzato:** seleziona questa opzione per creare un’etichetta personalizzata nelle informazioni.Puoi utilizzare il menu a destra della casella di testo per inserire valori come il calcolo o il valore.Puoi anche digitare il testo direttamente nella casella, in modo da poter creare un valore come `<Field Name> = <Value>`.

1. In Tableau Desktop è inoltre possibile specificare le opzioni di formattazione per le bande.Puoi contrassegnare i due valori con una linea o selezionare un colore di ombreggiatura per la banda.
    
    ![Finestra di dialogo per modificare le bande con opzioni di colore di linea e di sfondo.](/tableau/current/it-it/public/desktop/it-it/Img/addband8.png)
2. Specifica se mostrare la linea ricalcolata per i punti dati evidenziati o selezionati.Per maggiori informazioni, consulta [Confrontare i dati degli indicatori con le righe ricalcolate](https://help.tableau.com/current/public/desktop/it-it/data_explore_analyze_interact.htm#RecalcLines).

## Aggiungere distribuzioni di riferimento

Quando si aggiunge una distribuzione di riferimento, si specificano uno, due o più valori.Con un valore, il risultato è una linea; con due o più valori il risultato è un insieme di una, due o più bande.

**Per aggiungere una distribuzione di riferimento:**

1. Trascina Banda di distribuzione dal riquadro Analisi alla vista.Tableau mostra le possibili destinazioni.La gamma delle scelte varia a seconda del tipo di voce e della vista corrente.
2. Seleziona un ambito per la distribuzione.I termini Tabella, Riquadro e Cella definiscono lo scopo dell’elemento:
    
    ![Tre grafici a barre che confrontano le vendite per tre regioni nel 2009 e nel 2010, mostrando le vendite medie per l'intera tabella, per riquadro e per cella.](/tableau/current/it-it/public/desktop/it-it/Img/reflines_scope1.png)
3. Seleziona il calcolo che verrà utilizzato per creare la distribuzione:
    
    - **Percentuali:** ombreggia l’intervallo tra i valori percentuali specificati.Utilizza una virgola per separare due o più valori percentuale (ad esempio `60, 80`,) e specificare quale misurazione e aggregazione utilizzare per le percentuali.
        
        ![Finestra di dialogo che mostra percentuali di calcolo del 60%, 80%](/tableau/current/it-it/public/desktop/it-it/Img/distribution6.png)
    - **Percentili:** ombreggia gli intervalli in corrispondenza dei percentili specificati.Seleziona _Immetti un valore_ dalla casella di riepilogo a discesa Valore, quindi immetti due o più valori numerici, delimitati da virgole (ad esempio `60,80` o `25, 50, 75`).
    - **Quantili:** suddivide la vista nel numero specifico di sezioni usando ombreggiatura e linee.Quando selezioni questo calcolo, è necessario specificare anche il numero di sezioni (da 3 a 10, inclusi).Ad esempio, se selezioni 3, Tableau calcola i confini tra il primo, il secondo e il terzo terzile chiamando la funzione quantile generale e richiedendo i quantili 33.33 e 66.66.Poi ombreggerà i tre terzili in modo diverso.
        
        Tableau utilizza il tipo di stima 7 nello standard R per calcolare i quantili e i percentili.
    - **Deviazione standard:** posiziona linee e ombreggiatura per indicare il numero specificato di deviazioni standard sopra e sotto la media.Quando selezioni questa opzione è necessario specificare il fattore, ovvero il numero di deviazioni standard e se il calcolo è basato su un campione o sull’intera popolazione.
4. Specifica la modalità di assegnazione delle etichette alle bande di distribuzione:
    
    - **Nessuno:** seleziona questa opzione se non desideri mostrare un’etichetta per le bande di distribuzione.
    - **Valore:** seleziona questa opzione se desideri mostrare un’etichetta corrispondente al valore di ogni banda di distribuzione sull’asse.
    - **Calcolo:** seleziona questa opzione se desideri mostrare il nome del campo continuo che costituisce la base per le bande di distribuzione e per qualsiasi calcolo eseguito.
    - **Personalizzato:** seleziona questa opzione per creare un’etichetta personalizzata nella casella di testo.Puoi utilizzare il menu a destra della casella di testo per inserire valori come il calcolo o il valore.Puoi anche digitare il testo direttamente nella casella, in modo da poter creare un valore come `<Field Name> = <Value>`.
5. Specifica se Mostra la banda ricalcolata per i punti dati evidenziati o selezionati.Per maggiori informazioni, consulta [Confrontare i dati degli indicatori con le righe ricalcolate](https://help.tableau.com/current/public/desktop/it-it/data_explore_analyze_interact.htm#RecalcLines) nella Guida online di Tableau Desktop.

## Aggiungere un grafico bullet

È possibile utilizzare le distribuzioni di riferimento anche per creare grafici bullet.Un grafico bullet è una variazione di un grafico a barre sviluppato per sostituire gli indicatori e i contatori della dashboard.Il grafico bullet viene in genere utilizzato per confrontare una misura primaria a una o più altre misurazioni nel contesto degli intervalli qualitativi delle prestazioni, ad esempio prestazioni scarse, soddisfacenti e buone.È possibile creare un grafico bullet aggiungendo una distribuzione per indicare gli intervalli qualitativi delle prestazioni e una linea per indicare la destinazione.La procedura seguente utilizza Mostra per semplificare questo processo.

1. Seleziona una o più dimensioni e due misurazioni nel riquadro Dati.Il grafico bullet confronterà i Valori misure.Ad esempio, budget vs. effettivo, effettivo vs. destinazione e così via. Seleziona più campi nel riquadro Dati tenendo premuto CTRL mentre fai clic sui campi.Se utilizzi la cartella di lavoro di esempio Supermercato, puoi selezionare i campi seguenti:
    
    ![Elenco di dimensioni e misure dall’insieme di dati Supermercato, con la categoria e la sottocategoria di prodotto selezionate, nonché misure di profitti e vendite.](/tableau/current/it-it/public/desktop/it-it/Img/bulletgraph1web.png)
2. Fai clic sul pulsante **Mostra** nella barra degli strumenti.
    
    ![Riquadro Dati con la dimensione Data ordine e la misura Profitto evidenziate.](/tableau/current/it-it/public/desktop/it-it/Img/example6b_10.0.png)
3. Seleziona **Grafico bullet** nel riquadro Mostra.
    
    ![Riquadro Mostra con diverse opzioni di visualizzazione disponibili.È selezionato Grafici bullet e il testo indica "Per i grafici bullet prova 0 o più dimensioni, oppure 2 misure".](/tableau/current/it-it/public/desktop/it-it/Img/bulletgraph3_10.0.png)

Tableau aggiunge una distribuzione di riferimento definita al 60% e all’80% della Media della misurazione in Dettaglio.Viene inoltre aggiunta una linea di riferimento che segna la Media di quella stessa misurazione.L’altra misurazione viene inserita nello spazio Righe.

![Visualizzazione di un grafico bullet che mostra i profitti per categoria e sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/bulletgraph4.png)

È possibile modificare una di queste opzioni per cambiarne la definizione.Ad esempio, è possibile aggiungere 100% al gruppo di valori della fascia di distribuzione oppure disegnare una linea in un valore costante.Fai clic sul bordo esterno o su una banda di distribuzione oppure sulla linea e seleziona Modifica.

## Aggiungere un diagramma a scatola

In Tableau Desktop, ma non sul Web, è possibile aggiungere i diagrammi a scatola a un asse continuo.

Utilizza diagrammi a scatola, noti anche come diagrammi a scatola e baffi, per mostrare la distribuzione dei valori lungo un asse.

Le scatole indicano l’ampiezza interquartile dei dati (ovvero i due quartili centrali della distribuzione dei dati). Puoi configurare le linee, chiamate _baffi_, per visualizzare tutti i punti entro 1,5 volte lo scarto interquartile (ovvero, tutti i punti entro 1,5 volte la larghezza della scatola adiacente), o tutti i punti alla massima estensione dei dati, come mostrato nell’immagine seguente:

![Un diagramma a scatola che mostra il peso medio per genere.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot1.png)

I diagrammi a scatola sono disponibili anche nel riquadro Mostra, quando è presente almeno una misura nella vista:

![Griglia Mostra delle opzioni del grafico con l’opzione per la creazione di un diagramma a scatola selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot2.png)

Per informazioni su Mostra, consulta [Utilizzare Mostra per avviare una vista](https://help.tableau.com/current/public/desktop/it-it/buildauto_showme.htm).

**Per aggiungere un diagramma a scatola:**

1. Fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sull’asse quantitativo e seleziona Aggiungi linea di riferimento.
    
    ![Menu contestuale per un asse del grafico, con opzioni per modificare l'intervallo di assi, selezionare gli indicatori, sincronizzare l'asse, formattare l'asse, visualizzare l'intestazione e aggiungere una linea di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/addline1.png)
2. Nella finestra di dialogo Aggiungi linea di riferimento, banda o casella seleziona Diagramma a scatola.
    
    ![Finestra di dialogo con opzioni per aggiungere una linea, una banda, una distribuzione o un diagramma a scatola.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot3.png)
3. Sotto Opzioni plot, specifica il posizionamento per i baffi:
    
    - Dati entro 1,5 volte l’IQR: colloca i baffi in una posizione che è 1,5 volte l’intervallo interquartile, ovvero 1,5 volte maggiore rispetto alla larghezza della casella adiacente.Questa operazione è nota anche come diagramma a scatola schematico.
    - Estensione massima dei dati: posiziona i baffi in corrispondenza del punto dati (indicatore) più lontano nella distribuzione.Questa operazione è nota anche come diagramma a scatola scheletrico.
4. Nascondi gli indicatori sottostanti (tranne i valori anomali): ovvero se desideri nascondere tutti gli indicatori tranne quelli che esulano dai baffi.
5. Configura l’aspetto del plot selezionando uno Stile , un Riempimento, un Bordoe i Baffi.

### Alternative ai diagrammi a scatola: Mostra oppure Aggiungi linea di riferimento, banda o casella

La differenza tra l’aggiunta di un diagramma a scatola e di Mostra tramite Aggiungi linea di riferimento è che con Mostra, il diagramma a scatola è la tua visualizzazione, mentre con Aggiungi linea di riferimento, banda o casella si aggiunge un diagramma a scatola a una visualizzazione esistente.Ad esempio, crea la seguente vista selezionando una vista circolare in Mostra e quindi aggiungendo un diagramma a scatola da Aggiungi linea di riferimento:

![Diagramma a scatola con cerchi arancioni.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot4.png)

## Modificare linee di riferimento, bande e distribuzioni esistenti

È possibile modificare linee, bande o distribuzioni esistenti.A tale scopo, fai clic su una linea o sul bordo esterno di una banda e seleziona Modifica per riaprire la finestra di dialogo di modifica per quell’oggetto.

![Grafico a linee delle previsioni di vendita ai consumatori, con un menu a discesa per modificare o rimuovere il valore massimo.](/tableau/current/it-it/public/desktop/it-it/Img/reference_lines_web5.png)

## Rimuovere linee di riferimento, bande o distribuzioni

Per rimuovere una linea di riferimento, una banda o una distribuzione, fai clic su una linea o sul margine esterno di una banda e seleziona Rimuovi.È inoltre possibile trascinare una linea o una banda all’esterno della vista.