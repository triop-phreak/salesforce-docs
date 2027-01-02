---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8a7e2f7f09cb3c60ad48fe59ce09ea3c301f8ad19b741c4ece26ee1222f897b
title: Creare un grafico a dispersione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1715f4bafde93599d5fd355a2800b95d43ae062f2574934446c421dfa70b32e4
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico a dispersione

Utilizza i grafici a dispersione per visualizzare le relazioni tra le variabili numeriche.

In Tableau, puoi creare un grafico a dispersione inserendo almeno una misura nello spazio Colonne e minimo una misura nello spazio Righe . Se questi spazi contengono sia dimensioni che misure, Tableau posiziona le misure come i campi più interni, ciò significa che le misure sono sempre alla destra di qualsiasi dimensione inserita in questi spazi. In questo caso, la parola "più interno" si riferisce alla struttura della tabella.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crea un semplice grafico a dispersione</b></td><td><b>Crea una matrice di grafici a dispersione</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dataview_examples_scatter1a.png" alt="Misura della somma delle vendite nello spazio Colonne e misura della somma dei profitti nello spazio Righe."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dataview_examples_scatter1b.png" alt="Misure della regione e della somma delle vendite nello spazio Colonne e misura della categoria e della somma profitti nello spazio Righe."></td></tr></tbody></table>

Un grafico a dispersione può utilizzare diversi tipi di indicatori. Per impostazione predefinita, Tableau utilizza il tipo di indicatore di forma. A seconda dei dati, puoi usare un altro tipo di indicatore, ad esempio un cerchio o un quadrato. Per maggiori informazioni, consulta [Modificare il tipo di indicatore nella vista](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_marktypes.htm).

Per utilizzare i grafici a dispersione e le linee di tendenza per confrontare le vendite rispetto al profitto, esegui la procedura seguente:

1. Apri l’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la misura Vendite su Colonne.
    
    In Tableau la misura viene aggregata come somma e viene creato un asse orizzontale.
3. Trascina la misura Profitto su Righe.
    
    In Tableau la misura viene aggregata come somma e viene creato un asse verticale.
    
    Le misure possono essere costituite da dati numerici continui. Quando tracci un numero rispetto a un altro, stai mettendo a confronto due numeri. Il grafico risultante è analogo a un grafico cartesiano, con coordinate x e y.
    
    Ora disponi di un grafico a dispersione con un indicatore:
    
    ![Grafico a dispersione che mostra la somma delle vendite e del profitto con un unico indicatore.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_16.png)
4. Trascina la dimensione Categoria su Colore sulla scheda Indicatori.
    
    In questo modo i dati vengono separati in tre indicatori: uno per ogni membro di dimensione, mentre gli indicatori vengono codificati usando i colori.
    
    ![Grafico a dispersione che mostra la somma delle vendite e del profitto con tre indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_18.png)
5. Trascina la dimensione Regione su Dettaglio nella scheda Indicatori.
    
    Ora nella vista sono presenti molti più indicatori. Il numero di indicatori è uguale al numero di regioni distinte nell’origine dati moltiplicato per il numero di categorie. Se intendi approfondire, utilizza il pulsante Annulla sulla barra degli strumenti per vedere cosa succede se rilasci la dimensione Regione su **Forma** anziché su Dettaglio.
    
    ![Grafico a dispersione delle vendite e del profitto per categoria di prodotto.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_19.png)
6. Per aggiungere linee di tendenza, dal riquadro Analisi, trascina il modello Linea di tendenza nella vista, quindi rilascialo sul tipo di modello.
    
    ![Processo di aggiunta di una linea di tendenza lineare su un grafico a dispersione.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_22.png)
    
    Una linea di tendenza può fornire una definizione statistica della relazione tra due valori numerici. Per aggiungere linee di tendenza a una vista, entrambi gli assi devono contenere un campo che può essere interpretato come numero. Per definizione, è sempre il caso di un grafico a dispersione.
    
    Al fine di distinguere le tre categorie, Tableau aggiunge tre linee di tendenza lineari, una per ogni colore in uso.
    
    ![Grafico a dispersione delle vendite e del profitto per categoria di prodotto con linee di tendenza.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_20.png)
7. Posiziona il cursore sulle linee di tendenza per visualizzare informazioni statistiche sul modello utilizzato per creare la linea:
    
    ![Informazioni su un grafico a dispersione con linee di tendenza.](/tableau/current/it-it/public/desktop/it-it/Img/scatter_21.png)
    
    Per maggiori informazioni, consulta [Valutare la significatività delle linee di tendenza](https://help.tableau.com/current/public/desktop/it-it/trendlines_add.htm#significance). Puoi anche personalizzare la linea di tendenza per utilizzare un tipo di modello diverso o per includere bande di attendibilità. Per maggiori informazioni, consulta [Aggiungere linee di tendenza a una visualizzazione](https://help.tableau.com/current/public/desktop/it-it/trendlines_add.htm).
    
    ### Vedi anche
    
    [Esempio: grafici a dispersione, aggregazione e granularità](https://help.tableau.com/current/public/desktop/it-it/calculations_aggregation.htm#ExampleScatter)