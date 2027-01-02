---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7b099810aacb3b24237591560ce4d319e2f96f57042155b8c0c86723ec4233a
title: Creare un diagramma a scatola
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 042acb2ce453f6494a845f532ec52685c712e50954513f0c29c6038b7309f2e0
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un diagramma a scatola

Utilizza diagrammi a scatola, noti anche come diagrammi a scatola e baffi, per mostrare la distribuzione dei valori lungo un asse.

Le scatole indicano l’ampiezza interquartile dei dati (ovvero i due quartili centrali della distribuzione dei dati). Puoi configurare le linee, chiamate _baffi_, per visualizzare tutti i punti entro 1,5 volte lo scarto interquartile (ovvero, tutti i punti entro 1,5 volte la larghezza della scatola adiacente), o tutti i punti alla massima estensione dei dati, come mostrato nell’immagine seguente:

![Un diagramma a scatola che mostra il peso medio per genere.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot1.png)

Gli elementi fondamentali per la creazione di un diagramma a scatola e baffi sono i seguenti:

- **Tipo di indicatore**: Cerchio
- **Spazio Colonne**: Dimensione
- **Spazio Righe**: Misura
- **Dettaglio**: Dimensione
- **Linea di riferimento**: Diagramma a scatola. Per informazioni su come aggiungere una linea di riferimento, consulta [Linee di riferimento, bande, distribuzioni e caselle](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm).

Per creare un diagramma a scatola che mostri gli sconti per regione e segmento clienti, procedi come segue:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina Dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Segmento su Colonne.
3. Trascina la misura Sconto su Righe. Tableau crea un asse verticale e genera un grafico a barre, ossia il tipo di grafico predefinito quando è presente una dimensione nello spazio Colonne e una misura nello spazio Righe.
4. Fai clic sul campo Sconto nello spazio Righe e passa il puntatore del mouse su Misura (Somma), quindi cambia l’aggregazione in **Media**.
5. Trascina la dimensione Regione su Colonne e rilasciala a destra di Segmento. Ora nella vista avrai una gerarchia di dimensioni a due livelli da sinistra a destra, con le regioni (elencate nella parte inferiore) nidificate all’interno dei segmenti (elencati nella parte superiore).
6. Fai clic su Mostra nella barra degli strumenti, quindi seleziona il tipo di grafico a scatola e baffi.
    
    ![Griglia Mostra delle opzioni del grafico con l’opzione per la creazione di un diagramma a scatola selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_1.png)
    
    Tableau mostra il diagramma a scatola:
    
    ![Diagramma a scatola che mostra lo sconto medio per segmento.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_2_10.0.png)

Tieni presente che in ciascun diagramma a scatola sono presenti solo alcuni indicatori. Inoltre, Tableau ha riassegnato Regione dallo spazio Colonne alla scheda **Indicatori**. Quando hai modificato il tipo di grafico in un diagramma a scatola, Tableau ha determinato cosa rappresentano i singoli indicatori nel diagramma. Ha determinato che gli indicatori debbano rappresentare le regioni. Modificheremo questa scelta.

1. Trascina Regione dalla scheda **Indicatori** a Colonne, a destra di Segmento.
    
    ![Diagramma a scatola che illustra lo sconto medio per segmento e regione.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_3_10.0.png)
    
    Le linee orizzontali sono diagrammi a scatola bidimensionali, cosa che si verifica quando i diagrammi a scatola si basano su un singolo indicatore. Lo scopo dei diagrammi a scatola è di mostrare la distribuzione dei dati e questo può risultare difficoltoso quando i dati sono aggregati, come nella vista attuale.
2. Per disaggregare i dati, seleziona Analisi > Aggrega misure. In questo modo si attiva o si disattiva l’aggregazione. Poiché in Tableau i dati vengono aggregati per impostazione predefinita, la prima volta selezioni questo comando i dati si disaggregano. Per maggiori informazioni, consulta [Come disaggregare i dati](https://help.tableau.com/current/public/desktop/it-it/calculations_aggregation.htm#DisAggData).
    
    A questo punto, anziché un singolo indicatore per ogni colonna della vista, viene visualizzato un intervallo di indicatori per ogni riga dell’origine dati.
    
    ![Diagramma a scatola che mostra lo sconto per segmento e regione.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_4_10.0.png)
    
    Nella vista sono ora visualizzate le informazioni di nostro interesse. I passaggi rimanenti rendono la vista più leggibile e accattivante.
3. Fai clic sul pulsante Inverti ![Pulsante Scambia assi.](/tableau/current/it-it/public/desktop/it-it/Img/environ_swap.png) per scambiare gli assi. Il diagramma a scatola presenta ora un flusso da sinistra a destra:
    
    ![Diagramma a scatola che mostra lo sconto per segmento e regione.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_5_10.0.png)
4. Fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sull’asse inferiore e seleziona Modifica linea di riferimento.
5. Nella finestra di dialogo Modifica linea di riferimento, banda o riquadro, nell’elenco a discesa Riempi, seleziona uno schema di colori interessanti.
    
    ![Finestra di dialogo del diagramma a scatola.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_6_10.0.png)
    
    Per maggiori informazioni su queste opzioni, consulta [Aggiungere un diagramma a scatola](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm#Add_a_Box_Plot) nell’articolo **Linee di riferimento, bande, distribuzioni e riquadri**.

Ora la tua vista è completa:

![Un diagramma a scatola orizzontale mostra gli sconti per segmento e regione.](/tableau/current/it-it/public/desktop/it-it/Img/boxplot_7_10.0.png)

Per maggiori informazioni sui diagrammi a scatola, consulta [Linee di riferimento, bande, distribuzioni e caselle](https://help.tableau.com/current/public/desktop/it-it/reference_lines.htm).