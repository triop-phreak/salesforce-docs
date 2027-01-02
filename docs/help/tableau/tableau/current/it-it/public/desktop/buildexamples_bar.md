---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40ea0110d7de6d31845be336e689dd7de304dd35fdbf7edb4d432318fa9445a9
title: Creare un grafico a barre
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8846e3a0718edc3158ced2201757682531e45df8e29e15ad9d30b6b5625e450
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Passa al contenuto principale](#main-content)

# Creare un grafico a barre

Utilizza i grafici a barre per confrontare i dati tra le categorie. Crea un grafico a barre inserendo una dimensione nello spazio Righe e una misura nello spazio Colonne o viceversa.

Un grafico a barre utilizza il tipo di indicatore Barra . Tableau seleziona questo tipo di indicatore quando la vista dati corrisponde a uno dei due campi mostrati più avanti. Puoi aggiungere ulteriori campi a questi spazi. Per maggiori informazioni sul tipo di indicatore della Bar, vedi [Indicatore a barre](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crea barre verticali</b></td><td><b>Crea barre orizzontali</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dataview_examples_bar1a.png" alt="Misura della categoria nello spazio Colonne e misura della somma dei profitti nello spazio Righe."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dataview_examples_bar1b.png" alt="Misura della somma dei profitti nello spazio Colonne e misura della categoria dei profitti nello spazio Righe."></td></tr></tbody></table>

Per creare un grafico a barre che mostri le vendite totali su un periodo di 12 anni, procedi come segue:

**Nota**: alla fine della procedura, puoi eseguire un passaggio aggiuntivo per mostrare i totali delle barre.

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina Dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Data ordine su Colonne e la misura Vendite su Righe.

Puoi notare che i dati vengono aggregati in base all’anno e che vengono visualizzate le intestazioni di colonna. La misura Vendite viene aggregata come somma e viene creato un asse, mentre le intestazioni di colonna si spostano nella parte inferiore della vista. Tableau utilizza la riga come tipo di indicatore perché è stata aggiunta la dimensione della data.

![Un grafico lineare mostra la tendenza crescente delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/bar_1.png)

5. Nella scheda **Indicatori**, seleziona Barra dall’elenco a discesa.

![Opzione dell’elenco a discesa relativa al grafico a barre nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/bar_2.png)

La vista viene modificata in un grafico a barre.

![Grafico a barre che mostra i dati sulle vendite annuali dal 2011 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/bar_3.png)

I segni (che sono barre in questo caso) sono verticali perché l’asse è verticale. La lunghezza di ogni indicatore rappresenta la somma delle vendite per quell’anno. I numeri effettivi visualizzati potrebbero non corrispondere ai numeri visualizzati, ovvero i dati di esempio vengono modificati dal tempo.

![Informazioni che mostrano l’anno e le vendite totali per la barra selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/bar_4.png)

11. Trascina la dimensione Modalità di spedizione su Colore nella scheda **Indicatori**.

La vista mostra come le diverse modalità di spedizione hanno contribuito al totale delle vendite nel tempo. Le proporzioni sembrano coerenti dall’anno all’anno.

![Grafico a barre in pila che mostra le vendite in base alla modalità di spedizione e all’anno.](/tableau/current/it-it/public/desktop/it-it/Img/bar_21.png)

14. Trascina la dimensione Regione su Righee rilasciala a sinistra di Vendite per ottenere più assi per le vendite per regione.

![Grafico a barre in pila che mostra le vendite per regione e anno.](/tableau/current/it-it/public/desktop/it-it/Img/bar_22.png)

16. Per visualizzare i dati solo nell’area Ovest, è possibile filtrare le altre regioni. A tale scopo, trascina nuovamente la dimensione Regione , questa volta dal riquadro Dati allo spazio Filtri .

![Riquadro Dati, spazio Pagine, spazio Filtri e scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/bar_23.png)

18. Nella finestra di dialogo Filtro \[Regione\], deseleziona le caselle di controllo Centrale, Est e Sud, quindi fai clic su OK.

![Grafico a barre in pila che mostra le vendite per modalità di spedizione e anno per la regione Ovest.](/tableau/current/it-it/public/desktop/it-it/Img/bar_25.png)

Questa vista consente di approfondire i dati, ad esempio la modalità di spedizione modificata nella regione occidentale.

## Un ulteriore passaggio: aggiungere i totali alle barre in pila

Aggiungendo i totali in cima alle barre in un grafico equivale a cliccare sull’icona Mostra etichette indicatori nella barra degli strumenti. Tuttavia, quando le barre vengono suddivise in base a colore o dimensione, ogni segmento singolo sarebbe etichettato, anziché il totale per la barra. Eseguendo alcuni passaggi, puoi aggiungere un’etichetta del totale nella parte superiore di ogni barra anche quando le barre vengono divise. Nella procedura successiva verrà aggiunta una linea di riferimento. Tuttavia, configurando tale “linea” in un determinato modo, puoi arrivare alle etichette desiderate.

1. Nel riquadro Analisi, trascina una linea di riferimento nella vista e rilasciala su Cella.
    
    ![Riquadro Analisi che mostra l’opzione per aggiungere una linea di riferimento personalizzata.](/tableau/current/it-it/public/desktop/it-it/Img/bar_26.png)
2. Nella finestra di dialogo, imposta l’aggregazione per SUM(Vendite) su Somma, imposta Etichetta su Valore e imposta Linea nella sezione Formattazione su Nessuna:
    
    ![Finestra di dialogo per modificare la linea di riferimento, la banda o la casella di un grafico.](/tableau/current/it-it/public/desktop/it-it/Img/bar_27.png)
    
    Fai clic su OK per chiudere la finestra di dialogo Modifica linea di riferimento, banda o casella.

La vista ora ha i totali di valuta nella parte superiore di ogni barra.

![Un grafico a barre in pila mostra le vendite nella regione Ovest per anno.](/tableau/current/it-it/public/desktop/it-it/Img/bar_28.png)

Potresti dover modificare la vista per darle un aspetto corretto. Se le barre sono troppo strette, i numeri vengono troncati; per correggere questo problema, premi Ctrl + Destra sulla tastiera per ingrandire le barre. Se invece desideri centrare i totali sulle barre, che per impostazione predefinita sono allineati a sinistra, procedi come segue:

6. Fai clic con il pulsante destro del mouse su uno dei totali del grafico a barre e seleziona Formato.
7. Nella finestra Formato, nell’area Etichetta della linea di riferimento, apri il controllo Allineamento e seleziona l’opzione centrale per l’allineamento orizzontale:
    
    ![Finestra di dialogo per formattare una linea di riferimento e impostare l’allineamento personalizzato per le etichette delle linee di riferimento.](/tableau/current/it-it/public/desktop/it-it/Img/bar_29.png)

## Altre risorse

[Creazione di un grafico a barre raggruppato](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=it-it): un articolo della Knowledge Base con video incorporati che descrive come creare grafici a barre raggruppati, anche noti come grafici a barre affiancate.