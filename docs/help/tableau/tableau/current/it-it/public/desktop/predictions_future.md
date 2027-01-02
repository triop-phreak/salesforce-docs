---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec4d9ea5a5c506552d1631e647cd7a1201629bf182aa415811739be60651789a
title: Funzioni di modellazione predittiva nelle visualizzazioni di serie temporali
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/predictions_future.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/predictions_future.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd467358c1dc19dc2972b1dab69fc008bb4cbd52d30b4a2fd738d1bf78b88a16
description: Use predictive modeling functions to make predictions for future dates in time series.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Funzioni di modellazione predittiva nelle visualizzazioni di serie temporali

In questo documento vengono descritti i passaggi necessari per estendere un asse temporale in futuro, in modo da poter eseguire previsioni per date future utilizzando le funzioni di modellazione predittiva.

Per scoprire come fare, segui l’esempio seguente.

## Fase 1: creare una visualizzazione

1. In Tableau Desktop, connettiti all’origine dati salvata Esempio - Supermercato, fornita con Tableau.
2. Passa al foglio di lavoro Foglio 1.
3. Nel riquadro Dati, trascina la dimensione Data ordine nello spazio Colonne.
4. Apri il menu di scelta rapida della misura per modificarne il livello dell’elenco in Mese e Anno:
    
    ![menu di scelta rapida della misura](/tableau/current/it-it/public/desktop/it-it/Img/predict-pill-list-level.png)
5. Trascina Profitto nello spazio Righe.

## Fase 2: creare un calcolo di previsione

1. Fai clic per aprire il menu Analisi nella parte superiore, quindi seleziona Crea campo calcolato.
2. Nell’editor di calcolo, esegui le seguenti operazioni:
    
    - Assegna al calcolo il nome: **Quantile Predict Median Profit**.
    - Immetti la seguente formula:
    
    `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DATETRUNC('month', [Order Date])))`
    
    La funzione MODEL\_QUANTILE accetta un determinato quantile e prevede i valori in base ai predittori immessi. In questo caso, il quantile è 0,5, che prevede la mediana. Vogliamo prevedere il profitto, pertanto l’espressione di destinazione è SUM(\[Profit\]). Inoltre, poiché desideriamo basare la previsione sulle prestazioni precedenti, dobbiamo includere la data come predittore.
    
    **Nota:** con le funzioni di modellazione predittiva, non è possibile combinare argomenti aggregati e non aggregati. Poiché l’espressione di destinazione deve essere un’aggregazione, anche il predittore deve esserlo. In questo caso, abbiamo utilizzato ATTR(DATETRUNC('month', \[Order Date\])). Per maggiori informazioni sull’utilizzo delle funzioni ATTR, consulta [Quando usare una funzione attributo (ATTR)](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=it-it).
3. Al termine, fai clic su OK.
    
    Il calcolo di previsione verrà aggiunto come campo calcolato nel riquadro Dati.

## Fase 3: aggiungere il calcolo di previsione alla vista

1. Trascina il calcolo di previsione nello spazio Righe, a destra di SUM(Profit).
2. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sulla misura e seleziona Doppio asse.
3. Per allineare i due assi di un grafico a doppi assi al fine di usare la stessa scala, fai clic con il pulsante destro del mouse (Control-clic su Mac) sull’asse secondario, in questo caso **Quantile Predict Median Profit**, quindi seleziona Sincronizza asse. In questo modo viene allineata la scala dei due assi.
    
    ![grafico a linee con la linea del profitto e la curva della previsione](/tableau/current/it-it/public/desktop/it-it/Img/predict-future-rev1.png)

## Fase 4: estendere l’intervallo di date ed eseguire la densificazione dei dati

Il passaggio finale consiste nell’estendere l’asse orizzontale nel futuro, in modo da poter aggiungere indicatori oltre l’intervallo di date corrente.

1. A tale scopo, apri il menu di scelta rapida della pillola MONTH(Data ordine) e seleziona Estendi intervallo di date.
2. Nella finestra di dialogo Estendi intervallo di date estendi l’asse di 16 mesi:
    
    ![Finestra di dialogo Estendi intervallo di date](/tableau/current/it-it/public/desktop/it-it/Img/predict-future-rev2.png)
    
    Tableau aggiorna automaticamente la vista estendendo l’asse orizzontale e include previsioni in queste date future:
    
    ![grafico a linee con l’asse della data esteso nel futuro](/tableau/current/it-it/public/desktop/it-it/Img/predict-future-rev3.png)
    
    Puoi notare che la linea blu Profitto non si estende fino alla fine del grafico. Tuttavia, la linea arancione che rappresenta il calcolo della previsione, Quantile Predict Median Profit, si estende fino alla fine del grafico. Il calcolo del profitto previsto in date future è un esempio di densificazione dei dati, che si verifica quando Tableau crea indicatori aggiuntivi nella vista per compensare i [valori mancanti](https://help.tableau.com/current/pro/desktop/it-it/missing_values.htm). Non vengono aggiunti dati all’origine dati sottostante: vengono semplicemente generati indicatori, che sono quindi aggiunti alla vista.

**Nota:** quando estendi un intervallo di date nel futuro, Tableau abilita automaticamente l’opzione Deduci le proprietà dai valori mancanti nel menu Analisi. Questo assicura il funzionamento del calcolo di previsione sui valori mancanti. Per maggiori informazioni su questa opzione di menu, consulta [Modellazione predittiva con indicatori generati](https://help.tableau.com/current/public/desktop/it-it/predictions_generated_marks.htm).  
  
Per ulteriori informazioni sulla densificazione dei dati, consulta questo [post sulla densificazione dei dati](https://www.dataplusscience.com/DataDensification.html) di [Data Plus Science](https://www.dataplusscience.com/index.html).