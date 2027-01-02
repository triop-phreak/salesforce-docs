---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 030d5189883ccce263d15443df4601e79a27ae56706dd33165482b1c8cacec1c
title: Creazione di grafici a linee
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aa8a6322567b817b8da6c8c25fdf9d9031deb1126a93fec99c66f35289480c36
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creazione di grafici a linee

I grafici a linee connettono singoli punti dati in una vista. Forniscono un modo semplice per visualizzare una sequenza di valori e sono utili quando si desidera monitorare le tendenze nel tempo o prevedere i valori futuri. Per maggiori informazioni sul tipo di indicatore di linea, consulta [Indicatore di linea](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_marktypes.htm#LineMark).

**Nota:** nelle viste che utilizzano il tipo di indicatore di linea, puoi utilizzare la proprietà Percorso nella scheda Indicatori per modificare il tipo di indicatore di linea (lineare, passo o salto) o per codificare i dati collegando gli indicatori utilizzando un particolare ordine di disegno. Per i dettagli, consulta [Proprietà percorso](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties.htm#PathProp) nel [Controllare l’aspetto degli indicatori nella vista](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties.htm).

Per creare una vista che mostri la somma delle vendite e la somma dei profitti per tutti gli anni e che utilizzi la previsione per determinare una tendenza, segui la procedura indicata di seguito:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Data spedizione su Colonne. Tableau aggrega la data in base all’anno e crea le intestazioni di colonna.
3. Trascina la misura Vendite su Righe. Tableau aggrega Vendite come SUM e visualizza un semplice grafico a linee.
4. Trascina la misura Profitto su Righe e rilasciala a destra della misura Vendite. Tableau crea assi separati lungo il margine sinistro per Vendite e Profitto.
    
    ![Grafico a linee con assi separati lungo il margine sinistro per Vendite e Profitto.](/tableau/current/it-it/public/desktop/it-it/Img/line_1.png)

Tieni presente che la scala dei due assi è diversa: l’asse delle Vendite va da $ 0 a $ 700.000, mentre l’asse dei Profitti da $ 0 a $ 100.000. Questo rende difficoltoso vedere che i valori delle vendite sono decisamente superiori ai valori dei profitti.

È possibile creare un grafico a linee con dimensioni distinte o continue.

- _Le dimensioni continue_ visualizzano i dati con un asse lineare e continuo. Questi grafici sono utili per visualizzare tendenze e modifiche proporzionali, soprattutto quando i punti dati non sono equidistanti.
- _Le dimensioni distinte_ visualizzano i dati con intestazioni categoriche distinte. Questi grafici sono utili per mostrare i dati incrementali, come i periodi fiscali.

Per maggiori informazioni sui tipi di dati distinti e continui, consulta [Dimensioni e misure, blu e verde.](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm)

Quando si visualizzano più misure in un grafico a linee, puoi allineare o unire gli assi per facilitare il confronto dei valori.

- Per ulteriori informazioni sull’allineamento degli assi, vedi [Confrontare due misure utilizzando doppi assi](https://help.tableau.com/current/public/desktop/it-it/multiple_measures.htm#Dual).
- Per maggiori informazioni sull’imposizione di un singolo asse su più misure, consulta [Unire gli assi per più misure in un singolo asse](https://help.tableau.com/current/public/desktop/it-it/multiple_measures.htm#Blended).

Con una di queste opzioni è possibile creare un grafico combinato per modificare il tipo di indicatore per una delle misure. Per maggiori informazioni, consulta [Creare un grafico combinato (assegnare diversi tipi di indicatori alle misure)](https://help.tableau.com/current/public/desktop/it-it/multiple_measures.htm#Combo).

1. Trascina il campo SUM(Profit) da Righe all’asse Vendite per creare un asse unito. Le due barre parallele di colore verde chiaro indicano che Profitto e Vendite utilizzeranno un asse unito quando rilascerai il pulsante del mouse.
    
    ![Due barre parallele di colore verde chiaro che indicano che Profitto e Vendite utilizzeranno un asse unito nella visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/line_8.png)
    
    La vista viene aggiornata per apparire in questo modo:
    
    ![Grafico lineare con Profitto e Vendite utilizzando un asse unito.](/tableau/current/it-it/public/desktop/it-it/Img/line_9.png)
    
    La visualizzazione è piuttosto rada in quanto stiamo osservando una somma di valori su base annuale. Inoltre, la tendenza sembra rallentare verso la fine perché i dati per il 2025 sono limitati.
2. Fai clic sulla freccia del menu a discesa nel campo ANNO(Data spedizione) sullo spazio Colonne e seleziona Mese nella parte inferiore del menu di scelta rapida per visualizzare un intervallo continuo di valori nel periodo di quattro anni.
    
    ![Menu contestuale per la misura ANNO(Data spedizione) con l’opzione del mese evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/line_10.png)
    
    La vista risultante è molto più dettagliata rispetto alla vista originale:
    
    ![Grafico lineare che mostra un intervallo continuo di valori per un periodo di quattro anni relativamente ai profitti e alle vendite degli ordini.](/tableau/current/it-it/public/desktop/it-it/Img/line_11.png)
    
    Osserva come i valori sembrano molto più alti proprio prima della fine di ogni anno. Un modello di questo tipo è noto come _stagionalità_. Attivando la funzionalità di previsione nella vista, possiamo prevedere se la tendenza stagionale apparente continuerà in futuro.
3. Per aggiungere una previsione, nel riquadro Analisi trascina il modello di Previsione nella vista e rilascialo su Previsione.
    
    ![Modello di previsione trascinato dal riquadro Analisi a una vista.](/tableau/current/it-it/public/desktop/it-it/Img/line_13.png)
    
    Quindi, in base alle previsioni di Tableau, è possibile vedere che la tendenza stagionale continuerà nel futuro:
    
    ![Grafico lineare che mostra un intervallo continuo di valori per un periodo di quattro anni relativamente ai profitti e alle vendite degli ordini, con previsioni applicate per mostrare una tendenza stagionale nel futuro.](/tableau/current/it-it/public/desktop/it-it/Img/line_12.png)