---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5cf7a1752c13a6851fd7db941c31a8a74ad646d23b182dae1f432a4a709ab16
title: "Guida introduttiva: Grafici ad area"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b06759b0ffc9ee588ce46dab9030af983ef2ecbabffd0c335e274ffd89457e4
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico ad area

Un grafico area è un grafico a linee in cui l’area tra la linea e l’asse è ombreggiata con un colore. Questi grafici vengono in genere utilizzati per rappresentare i totali accumulati nel tempo e costituiscono il modo convenzionale per visualizzare le linee in pila.

Gli elementi fondamentali per la creazione di un grafico ad area sono i seguenti:

- **Tipo di indicatore**: Area
- **Spazio Colonne**: Dimensione
- **Spazio Righe**: Misura
- **Colore**: Dimensione

Puoi creare un grafico ad area con dimensioni distinte o continue.

- _Le dimensioni continue_ visualizzano i dati con un asse lineare e continuo. Questi grafici sono utili per visualizzare tendenze e modifiche proporzionali, soprattutto quando i punti dati non sono equidistanti.
- _Le dimensioni distinte_ visualizzano i dati con intestazioni categoriche distinte. Questi grafici sono utili per mostrare i dati incrementali, come i periodi fiscali.

Per maggiori informazioni sui tipi di dati distinti e continui, consulta [Dimensioni e misure, blu e verde.](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm)

Per creare un grafico ad area, esegui questa procedura:

1. Connettiti all’origine dati **Esempio - Supermercato**. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Passa a un nuovo foglio di lavoro.
3. Nel riquadro **Dati**, trascina Data ordine nello spazio Colonne.
4. Nello spazio Colonne, fai clic con il tasto destro del mouse su ANNO (data di ordinamento) e seleziona Mese
    
    ![Menu Filtro con l’opzione Mese selezionata ed evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/area_charts1.2.png)
5. Nel riquadro **Dati**, trascina Quantità nello spazio Righe.
6. Nel riquadro **Dati**, trascina Modalità di spedizione su Colore nella scheda Indicatori.
7. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Area.
    
    ![Tipi di grafici ad area mostrati nel menu Indicatori con il tipo Area selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/area_charts2.png)

La visualizzazione si aggiorna come segue:

![Un grafico ad area in pila mostra il numero di ordini nel tempo, suddivisi in base al metodo di spedizione.](/tableau/current/it-it/public/desktop/it-it/Img/area_charts1.png)

È possibile aggiungere la formattazione a un grafico ad area. Ad esempio, puoi modificare la legenda del colore e attivare le etichette e i bordi degli indicatori. Per maggiori informazioni, consulta [Formattare a livello di foglio di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_worksheet.htm).

È inoltre possibile utilizzare azioni di evidenziazione con i grafici ad area. Ad esempio, selezionando un colore nella legenda o attivando l’evidenziatore, verrà evidenziata l’intera area anziché solo la linea. Per maggiori informazioni, consulta [Azioni di evidenziazione](https://help.tableau.com/current/public/desktop/it-it/actions_highlight.htm).