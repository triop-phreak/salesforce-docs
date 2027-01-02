---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37c42321ad4c52e34763f0ec59cd3c69cc22be07be18d2fa442b0463aa29305c
title: Creare un grafico ad albero
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e14cad88d20aea107ad8ad75c286e755626e218135a7a25063e58f62cee54141
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico ad albero

Usa i diagrammi ad albero per visualizzare i dati in rettangoli nidificati. Utilizza le dimensioni per definire la struttura dei diagrammi e le misure per definire le dimensioni o il colore dei singoli rettangoli. I diagrammi ad albero rappresentano una visualizzazione dei dati relativamente semplice, in grado di fornire informazioni in un formato accattivante dal punto di vista visivo.

Gli elementi fondamentali per la creazione di un diagramma ad albero sono i seguenti:

- **Tipo di indicatore**: Automatico o Quadrato
- **Colore**: Dimensione o Misura
- **Dimensione**: Misura
- **Etichetta** o Dettaglio: Dimensione/i

Per creare un diagramma ad albero che mostri i totali di vendita aggregati in un intervallo di categorie di prodotto, segui la procedura seguente.

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Sottocategoria su Colonne.
    
    Viene visualizzato un asse orizzontale che mostra le categorie di prodotto.
3. Trascina la misura Vendite su Righe.
    
    Tableau aggrega la misura come somma e crea un asse verticale, creando un grafico a barre, ossia il tipo di grafico predefinito quando è presente una dimensione nello spazio Colonne e una misura nello spazio Righe.
4. Fai clic su Mostra sulla barra degli strumenti, quindi seleziona diagramma ad albero come tipo di grafico.
    
    ![Strumento di selezione dei grafici che evidenzia il tipo di grafico diagramma ad albero.](/tableau/current/it-it/public/desktop/it-it/Img/tree_1.png)
    
    Tableau visualizza il seguente diagramma ad albero:
    
    ![Un diagramma ad albero illustra le vendite nelle varie sottocategorie di articoli per ufficio, evidenziando telefoni e sedie come prodotti più venduti.](/tableau/current/it-it/public/desktop/it-it/Img/tree_2_10.0.png)
    
    In questo diagramma ad albero, sia le dimensioni dei rettangoli che il loro colore sono determinati dal valore Vendite: maggiore è la somma delle vendite per ogni categoria, più scura e più grande è la sua casella.
5. Trascina la dimensione Modalità di spedizione su Colore nella scheda Indicatori. Nella vista risultante, la Modalità di Spedizione determina il colore dei rettangoli e li ordina in quattro aree separate di conseguenza. Vendite determina le dimensioni dei rettangoli:
    
    ![Grafico diagramma ad albero che mostra le vendite nelle varie sottocategorie di prodotti.](/tableau/current/it-it/public/desktop/it-it/Img/tree_3_10.0.png)
6. Prova un’altra opzione per modificare il diagramma ad albero: fai clic sul pulsante **Annulla** per rimuovere la Modalità di spedizione dalla vista.
7. Trascina la misura Profitto su Colore nella scheda Indicatori. Ora Profitto determina il colore dei rettangoli e Vendite determina le loro dimensioni:
    
    ![Grafico diagramma ad albero che mostra le sottocategorie di prodotti in base al relativo profitto totale.](/tableau/current/it-it/public/desktop/it-it/Img/tree_4_10.0.png)

Con i diagrammi ad albero, Dimensione e Colore sono gli elementi fondamentali. Puoi posizionare le misure su Dimensione e Colore, ma inserire una misura in qualsiasi altro punto non ha alcun effetto. Il diagramma ad albero può contenere qualsiasi numero di dimensioni, compreso uno o persino due campi di Colore. Ma al di là di questo, l’aggiunta di dimensioni non fa altro che spezzettare la mappa in un numero sempre maggiore di rettangoli più piccoli. Per informazioni su come posizionare due dimensioni su Colore in un diagramma ad albero, consulta [Esempio: campi multipli in Colore](https://help.tableau.com/current/public/desktop/it-it/viewparts_marks_markproperties_color_ex1.htm).