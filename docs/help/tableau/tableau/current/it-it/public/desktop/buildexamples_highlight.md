---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e22e0e43e6095664e4dbb60ee0cddef215dc27a9dba333dadde3c719c99fe266
title: Creare una tabella in evidenza o una mappa termica
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cb11eeca8c1399894fb7e40c9e7da87c2f62c7e6e38c32e4d749979ef0e65cc
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare una tabella in evidenza o una mappa termica

Usa le tabelle in evidenza per confrontare i dati categorici usando il colore.

Per creare una tabella in evidenza In Tableau, inserisci una o più dimensioni nello spazio Colonne e una o più dimensioni nello spazio Righe. Quindi, seleziona Quadrato come tipo di indicatore e posiziona una misura di interesse nello spazio Colore.

Puoi migliorare questa tabella in evidenza di base impostando le dimensioni e la forma delle celle della tabella per creare una mappa termica.

Per creare una tabella in evidenza ed esaminare la variazione del profitto tra regioni diverse, sottocategorie del prodotto e segmenti clienti, esegui la procedura seguente:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Segmento su Colonne.
    
    Tableau crea le intestazioni con etichette derivate dai nomi dei membri della dimensione.
3. Trascina le dimensioni Regione e Sottocategoria su Righe, rilasciando Sottocategoria a destra di Regione.
    
    Adesso hai una tabella nidificata di dati categorici, ovvero la dimensione Sottocategoria è nidificata all’interno della dimensione Regione.
4. Trascina la misura Profitto su Colore nella scheda Indicatori.
    
    Tableau aggrega la misura come somma. La legenda dei colori riflette l’intervallo di dati continuo.
    
    ![Mappa termica che mostra il profitto nei vari segmenti, regioni e sottocategorie.](/tableau/current/it-it/public/desktop/it-it/Img/heat_6.png)
    
    In questa vista è possibile visualizzare i dati solo per la regione centrale. Scorri fino a visualizzare i dati per altre regioni.
    
    Nella regione centrale, le fotocopiatrici appaiono come la sottocategoria più redditizia (blu scuro), mentre rilegatrici ed elettrodomestici sono le meno redditizie (arancione scuro).
5. Fai clic su Colore nella scheda Indicatori per visualizzare le opzioni di configurazione. Nell’elenco a discesa Bordo, seleziona un colore grigio medio per i bordi delle celle. Ora è più facile visualizzare le singole celle della vista:
    
    ![Mappa termica aggiornata con il colore grigio medio per i bordi delle celle.](/tableau/current/it-it/public/desktop/it-it/Img/heat_8.png)
6. La tavolozza dei colori predefinita è Arancione-blu divergenti. La tavolozza Rosso-nero divergenti può essere più appropriata per il profitto. Per modificare la tavolozza dei colori e rendere i colori più distinti, esegui la seguente procedura:
    
    - Passa il puntatore del mouse sulla legenda dei colori SUM(Profit) , quindi fai clic sulla freccia a discesa visualizzata e seleziona Modifica colori.
    - Nella finestra di dialogo Modifica colori, nel campo Tavolozza, seleziona Rosso-nero divergenti dall’elenco a discesa.
    - Seleziona la casella di controllo Usa tutta la gamma di colori e fai clic su Applica, quindi su OK.
        
        ![Finestra della tavolozza con una scala di colori Rosso-nero divergenti. La scala dei colori è compresa tra -5.300 a 12.790. È selezionata l’opzione Usa tutta la gamma di colori.](/tableau/current/it-it/public/desktop/it-it/Img/heat_10.png)
        
        Quando selezioni questa opzione, Tableau assegna un’intensità completa al numero iniziale e al numero finale. Se l’intervallo è da -10 a 100, il colore che rappresenta i numeri negativi cambia di tonalità in modo molto più rapido rispetto al colore che rappresenta i numeri positivi.
        
        Quando non selezioni Usa tutta la gamma di colori, Tableau assegna l’intensità del colore come se l’intervallo fosse da -100 a 100, in modo che il cambio di tonalità sia uguale a sinistra e a destra dello zero. L’effetto consiste nel rendere più evidenti i contrasti di colore nella vista.
        
        Per maggiori informazioni sulle opzioni dei colori, consulta [Tavolozze di colori ed effetti](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties_color.htm).
    
    ![Vista aggiornata con la tavolozza Rosso-nero divergenti.](/tableau/current/it-it/public/desktop/it-it/Img/heat_11.png)

## Modificare le dimensioni per creare una mappa termica

1. Trascina la misura Vendite su Dimensioni nella scheda Indicatori per controllare le dimensioni delle caselle in base alla misura Vendite. Puoi confrontare i numeri delle vendite assolute (per dimensione delle caselle) e del profitto (per colore) in termini assoluti.
    
    Inizialmente, gli indicatori hanno un aspetto simile al seguente:
    
    ![Vista che mostra le dimensioni iniziali delle caselle.](/tableau/current/it-it/public/desktop/it-it/Img/heat_12.png)
2. Per ingrandire gli indicatori, fai clic su **Dimensioni** nella scheda Indicatori per visualizzare un cursore di dimensione:
    
    ![Menu con opzioni per colore, dimensione, etichetta, dettaglio e un dispositivo di scorrimento. Sono presenti due pulsanti denominati “SOMMA(Profitto)” e “SOMMA(Vendite)”.](/tableau/current/it-it/public/desktop/it-it/Img/heat_13.png)
3. Trascina il cursore verso destra finché le caselle della vista non raggiungono le dimensioni ottimali. Ora la tua vista è completa:
    
    ![Vista con caselle ridimensionate.](/tableau/current/it-it/public/desktop/it-it/Img/heat_14.png)