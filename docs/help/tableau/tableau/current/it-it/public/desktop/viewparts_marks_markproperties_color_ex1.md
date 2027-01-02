---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5e588dc7149b4172dc50ea972cf2d40ae01039ad567b576bf143889f161b12b
title: "Esempio: campi multipli in Colore"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 079522c47240a16db3178012253865a4b55fe4b7a5f8e38132e46328c6d89f04
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esempio: campi multipli in Colore

Se trascini un campo in Colore e quindi ne trascini uno diverso sempre in Colore, il secondo campo sostituisce il primo campo. A seconda del tipo di grafico, ad esempio ad albero e bullet, puoi inserire più campi nel colore. Puoi usare un campo per impostare la sfumatura e l’altro per mostrare le gradazioni in quella sfumatura.

Segui questi passaggi, usando l’origine dati Esempio - Supermercato per creare un grafico ad albero con due campi in Colore.

1. Trascina Categoria e Sottocategoria su Colonne.
2. Trascina Vendite su Dimensione nella scheda Indicatori.
3. Fai clic su Mostra nella barra degli strumenti, quindi seleziona il tipo di grafico ad albero.
    
    ![Mostrami l'anteprima con un diagramma ad albero evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/showme_treemap.png)
    
    Tableau sposta tutti i campi nella scheda Indicatori, posizionando SUM(Sales) su Dimensione e Colore e Categoria e Sottocategoria su Etichetta:
    
    ![Un diagramma ad albero mostra le vendite totali per categoria e sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap_10.0.png)
4. Fai clic sull’icona dell’etichetta a sinistra di Categoria nella scheda Indicatori e seleziona Colore:
    
    ![Scheda Indicatori con il menu a discesa Categoria espanso e l'opzione Colore selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap2_10.0.png)
    
    Categoria sostituisce SUM(Sales) in Colore. Gli indicatori sono ancora ridimensionati dalla somma delle Vendite, ma ora sono colorati per Categoria:
    
    ![Un diagramma ad albero con tre colori che rappresenta le vendite in tre categorie e le relative sottocategorie.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap3_10.0.png)
5. Fai clic sull’icona dell’etichetta a sinistra della Sottocategoria nella scheda Indicatori e seleziona Colore.
    
    Tableau utilizza colori distinti e categorici per il primo campo, Categoria, e un intervallo di tonalità sequenziali per distinguere i valori per il secondo campo, Sottocategoria:
    
    ![Un diagramma ad albero con colori diversi selezionati per rappresentare le vendite in tre categorie e le relative sottocategorie.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap4_10.0.png)
    
    La dimensione dei singoli rettangoli è ancora determinata dalle Vendite, per Categoria e Sottocategoria.
    
    I due campi in Colore (Categoria e Sottocategoria) sono collegati all’interno di una gerarchia, se ne inverti le posizioni nella scheda Indicatori, spostando Sottocategoria sopra a Categoria, ottieni lo stesso effetto che puoi avere rimuovendo Categoria dalla stessa vista. Il grafico ad albero cambia per mostrare un rettangolo monocromatico per ciascuna Sottocategoria:
    
    ![Un diagramma ad albero con rettangoli colorati in modo univoco per ogni sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap5_10.0.png)
    
    Quando i due campi in Colore non sono collegati all’interno di una gerarchia, puoi cambiare l’ordine dei campi nella scheda Indicatori in modo che il campo utilizzato per i colori categorici sia stato usato per le tonalità sequenziali e viceversa.
    
    Se non sei soddisfatto dei colori utilizzati da Tableau, puoi modificarli. Per aprire la finestra di dialogo Modifica colori, esegui una delle seguenti operazioni:
    
    - In Tableau Desktop, fai doppio clic sulla legenda dei colori.
    - In Tableau Server o Tableau Cloud, fai clic sulla freccia del menu a discesa nell’angolo superiore destro della legenda.
6. Rendi più chiara la vista aggiungendo Categoria, Sottocategoria e Vendite a Etichetta. Gli utenti possono passare il puntatore per visualizzare le informazioni per qualsiasi rettangolo troppo piccolo per visualizzare il testo per impostazione predefinita.
    
    ![Un diagramma ad albero con rettangoli colorati in modo univoco per ogni sottocategoria e informazioni per ogni rettangolo.](/tableau/current/it-it/public/desktop/it-it/Img/twocolor_treemap6_10.0.png)