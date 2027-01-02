---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55d2bac44ce22d76f94d5cc50892d80fed57cd9ac83d0cd3f16f72ad45adb09e
title: Creare un istogramma
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e6e11a2d4f188cff19da07ec0152fdece4d2b96c23e02ddf59e2753f848578
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un istogramma

Un istogramma è un grafico che mostra la forma di una distribuzione. L’aspetto di un istogramma è simile a quello di un grafico a barre, dove però i valori vengono raggruppati per una misura continua in intervalli o contenitori.

Gli elementi fondamentali per la creazione di un istogramma sono i seguenti:

- **Tipo di indicatore**: Automatico
- **Spazio Righe**: Misura continua (aggregata per Conteggio o Conteggio valori univoci)
- **Spazio Colonne**: Contenitore (continuo o discreto)._**Nota**: questo contenitore deve essere creato dalla misura continua nello spazio Righe. Per maggiori informazioni su come creare un contenitore da una misura continua, consulta [Creare contenitori da una misura continua](https://help.tableau.com/current/public/desktop/it-it/calculations_bins.htm)._

In Tableau è possibile creare un istogramma con Mostra.

1. Connettiti all’origine dati **Esempio - Supermercato**. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina Quantità su Colonne.
3. Fai clic su Mostra sulla barra degli strumenti, quindi seleziona istogramma come tipo di grafico. Il tipo di grafico istogramma è disponibile in Mostra quando la vista contiene una singola misura e nessuna dimensione.
    
    ![Menu Mostra con un istogramma selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/histogram1.png)
    
    Dopo aver fatto clic sull’icona dell’istogramma in Mostra succedono tre cose:
    
    - La vista cambia e mostra le barre verticali, con un asse x continuo (1 - 14) e un asse y continuo (0 - 5.000).
    - La misura Quantità inserita nello spazio Colonne, che è stato aggregato come SUM, viene sostituita da una dimensione Quantità (contenitore) continua. Il colore verde del campo nello spazio Colonne indica che il campo è continuo.
    - La misura Quantità si sposta nello spazio Righe e l’aggregazione passa da SUM a CNT (Conteggio).
    
    ![Istogramma che mostra la distribuzione della quantità.](/tableau/current/it-it/public/desktop/it-it/Img/histogram3_10.0.png)

La misura Quantità acquisisce il numero di elementi in un determinato ordine. L’istogramma mostra che circa 4.800 ordini contengono due elementi (seconda barra), circa 2.400 ordini contengono 4 elementi (terza barra) e così via. La dimensione del contenitore è pari a 1,77, quindi le barre non sono allineate ai segni di graduazione degli assi. Per visualizzare o modificare la dimensione del contenitore, nel riquadro Dati fai clic con il pulsante destro del mouse sul contenitore e seleziona Modifica.

![Finestra di dialogo Modifica contenitori che mostra la dimensione del contenitore](/tableau/current/it-it/public/desktop/it-it/Img/histogram_binsize.png)

Porta la vista al passaggio successivo, aggiungendo Segmento a Colore per vedere se è possibile rilevare una relazione tra il segmento del cliente (consumatore, azienda o ufficio domestico) e la quantità di elementi per ordine.

1. Trascina Segmento su Colore.
    
    ![Istogramma in pila che mostra la distribuzione della quantità per segmento.](/tableau/current/it-it/public/desktop/it-it/Img/histogram4_10.0.png)
    
    I colori non mostrano una tendenza chiara. Visualizza la percentuale per ogni barra che appartiene a ogni segmento.
2. Tieni premuto il tasto Ctrl e trascina il campo CNT(Quantità) dallo spazio Righe a Etichetta.
    
    Tenendo premuto il tasto Ctrl, il campo viene copiato nella nuova posizione senza che venga rimosso dalla posizione originale.
3. Fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) sul campo CNT(Quantità) nella scheda Indicatori e seleziona Calcolo rapido tabella > Percentuale del totale.
    
    Ora ogni sezione colorata di ogni barra mostra la rispettiva percentuale della quantità totale:
    
    ![Istogramma in pila che mostra il conteggio della quantità per segmento e contenitore.](/tableau/current/it-it/public/desktop/it-it/Img/histogram6_10.0.png)
    
    L’obiettivo è di visualizzare le percentuali in base alle barre.
4. Fai nuovamente clic con il pulsante destro del mouse sul campo CNT(Quantità) nella scheda Indicatori e seleziona Modifica calcolo tabella.
5. Nella finestra di dialogo Calcolo tabella, modifica il valore del campo Calcola con in Cella.
    
    ![Finestra di calcolo della tabella che illustra il processo di calcolo della percentuale del conteggio della quantità totale.](/tableau/current/it-it/public/desktop/it-it/Img/histogram7_10.0.png)

Ora disponiamo della vista desiderata:

![Istogramma in pila che mostra il conteggio della quantità per segmento.](/tableau/current/it-it/public/desktop/it-it/Img/histogram8_10.0.png)

Ancora non vi è alcuna prova che le percentuali per segmento cliente mostrino una tendenza, dal momento che il numero di elementi in un ordine aumenta.