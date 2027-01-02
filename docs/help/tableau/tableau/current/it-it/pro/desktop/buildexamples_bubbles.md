---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 548d684407867b04767f9e464aefb31c25d0a2b35265ce6af76d1117507b9f83
title: Creare un grafico a bolle in pacchetti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0fd670d3bcbcece6eecbb7891eef8b3a1d11754570d816bff59fb2a546b8fd7
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare un grafico a bolle in pacchetti

Utilizza i grafici a bolle in pacchetti per visualizzare dati in un cluster di cerchi. Le dimensioni definiscono le singole bolle e le misure definiscono le dimensioni e il colore dei singoli cerchi.

Gli elementi fondamentali per la creazione di un grafico a bolle in pacchetti sono i seguenti:

- **Tipo di indicatore**: Cerchio
- **Dettaglio**: Dimensione
- **Dimensione**: Misura
- **Colore**: Dimensione o Misura
- **Etichetta (facoltativo)**: Dimensione o Misura

Per creare un grafico di base a bolle in pacchetti che mostri le informazioni sulle vendite e i profitti per diverse categorie di prodotti, segui questi passaggi:

1. Connettiti all’origine dati Esempio - Supermercato. Se necessario, puoi scaricarla dalla [pagina Dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Categoria su Colonne. Un asse orizzontale mostra le categorie di prodotto.
3. Trascina la misura Vendite su Righe. La misura viene aggregata come una somma e viene visualizzato un asse verticale. Tableau genera un grafico a barre: il tipo di grafico predefinito quando è presente una dimensione nello spazio Colonne e una misura nello spazio Righe.
4. Fai clic su Mostra sulla barra degli strumenti, quindi seleziona grafico a bolle in pacchetti come tipo di grafico.
    
    ![Riquadro Mostra con diverse opzioni relative al tipo di visualizzazione. È stata selezionata l’opzione Diagramma a bolle e il testo che la illustra è “Per il diagramma a bolle, prova uno o più dimensioni, 1 o 2 misure”.](/tableau/current/it-it/pro/desktop/it-it/Img/bubbles_1.png)
    
    Tableau genera questo grafico a bolle raggruppate:
    
    ![Grafico a bolle con tre cerchi separati etichettati con le seguenti categorie: Arredamento, Forniture per ufficio e Tecnologia.](/tableau/current/it-it/pro/desktop/it-it/Img/bubbles_2_10.0.png)
5. Trascina Regione su Dettagli sulla scheda Indicatori per includere più bolle nella vista.
    
    ![Grafico a bolle con quattro cerchi separati per ciascuna delle seguenti categorie: Arredamento, Forniture per ufficio e Tecnologia.](/tableau/current/it-it/pro/desktop/it-it/Img/bubbles_3_10.0.png)

Aggiungeremo un altro livello di informazioni alla vista.

1. Trascina Profitto su Colore sulla scheda Indicatori.
    
    ![Grafico a bolle con cerchi separati ordinati nelle regioni Est, Centro, Sud e Ovest per ciascuna delle seguenti categorie: Arredamento, Forniture per ufficio e Tecnologia. I colori delle bolle variano per rispecchiare la misura Somma (Profitto).](/tableau/current/it-it/pro/desktop/it-it/Img/bubbles_4_10.0.png)
2. Trascina Regione su **Etichetta** sulla scheda Indicatori per precisare cosa rappresenta ogni bolla.
    
    ![Grafico a bolle con quattro cerchi separati per ciascuna delle seguenti categorie: Arredamento, Forniture per ufficio e Tecnologia. I colori delle bolle variano per rispecchiare la misura Somma (Profitto).](/tableau/current/it-it/pro/desktop/it-it/Img/bubbles_5_10.0.png)
    
    La dimensione delle bolle mostra le vendite per diverse combinazioni di regione e di categoria. Il colore delle bolle mostra il profitto (più scuro è il blu, maggiore è il profitto).
    
    Per informazioni sulla formattazione delle etichette degli indicatori, consulta [Mostrare, nascondere e formattare le etichette degli indicatori](https://help.tableau.com/current/pro/desktop/it-it/annotations_marklabels_showhideworksheet.htm).

Per sviluppare ulteriormente questa vista, puoi modificare i colori per Profitto in modo da mostrare il profitto negativo in un colore diverso. In alternativa, crea un campo calcolato per mostrare il profitto diviso per le vendite (ovvero il margine di profitto) e quindi rilascialo su Colore invece del profitto assoluto. Per maggiori informazioni, consulta [Tavolozze di colori ed effetti](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties_color.htm).