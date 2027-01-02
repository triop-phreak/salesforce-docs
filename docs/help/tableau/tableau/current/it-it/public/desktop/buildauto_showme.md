---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1115e013f45dd98eba9ae5997e1aa729eb20b8e3e2c9a1fe0c011c4be742d3f
title: Utilizzare Mostra per avviare una vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05e59443ca9f1d98568d4b87cb36aebf86a8ad716409f645e096b5080bcb205b
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Utilizzare Mostra per avviare una vista

Mostra crea una vista basata sui campi già usati nella vista e tutti i campi selezionati nel riquadro Dati. Apri Mostra facendo clic su Mostra sulla barra degli strumenti ![Pulsante Mostra sulla barra degli strumenti.](/tableau/current/it-it/public/desktop/it-it/Img/environ_showmebutton.png).

## Avviare una vista basata sui campi selezionati

Per utilizzare Mostra, seleziona i campi da analizzare nel riquadro Dati, quindi seleziona il tipo di visualizzazione che desideri creare nel riquadro Mostra. Tableau valuta automaticamente i campi selezionati e consente di scegliere diversi tipi di viste appropriate per tali campi.

1. Nel riquadro Dati seleziona i campi che desideri analizzare. Tieni premuto il tasto Ctrl (tasto Command su Mac) per effettuare più selezioni.
    
    ![Riquadro Dati con un elenco di dimensioni e misure.](/tableau/current/it-it/public/desktop/it-it/Img/showme1_10.0.png)
2. Fai clic su Mostra sulla barra degli strumenti, quindi seleziona il tipo di vista che desideri creare.
    
    ![Menu anteprima di Mostra con diversi tipi di grafico.](/tableau/current/it-it/public/desktop/it-it/Img/showme3.png)
    
    Quando passi il puntatore del mouse sui singoli tipi di visualizzazione, vedrai una descrizione che mostra i requisiti minimi per ciascun tipo. In questo esempio abbiamo selezionato quello con barre in pila.
3. Tableau crea automaticamente una vista dei dati.
    
    ![Grafici a barre in pila che illustrano le vendite e il profitto nelle diverse regioni dal 2011 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/showme2.png)

## Avviare una vista basata sui campi dell’origine dati

A partire dalla versione 25.2, Tableau può aiutarti a creare la visualizzazione utilizzando i campi dell’origine dati, anche se nel foglio di lavoro sono presenti pochi dati o non sono presenti dati. Assicurati solo che l’origine dati sia selezionata nel riquadro Dati.

Seleziona il tipo di visualizzazione che desideri creare, quindi seleziona Scegli per me.  
  
![](/tableau/current/it-it/public/desktop/it-it/Img/showme_chooseforme.png)

Tableau crea automaticamente una visualizzazione utilizzando i campi della tua origine dati. Puoi trascinare i campi sulla visualizzazione per perfezionare ulteriormente la vista.

## Creare un grafico a linee con Mostra

In questo esempio viene utilizzata la funzione Mostra per creare un grafico a linee che visualizza il profitto come funzione di tempo.

1. Nel riquadro Dati seleziona **\[Data ordine\]** e **Profitto**. Tieni premuto il tasto Ctrl (o il tasto Comando su Mac) mentre selezioni i campi.
2. Fai clic su Mostra nella barra degli strumenti per visualizzare la scheda Mostra, se non è già visualizzata.
3. Nel riquadro Mostra verifica il tipo di visualizzazione con bordo arancione che è quello suggerito da Tableau.
    
    ![Riquadro Mostra con un tipo di grafico a linee selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/example6c.png)
    
    Poiché vengono selezionate una dimensione di data e una misura, Tableau suggerisce di creare una vista linea. Una linea è spesso il modo ottimale per osservare come cambiano i valori di misura nel tempo.

La vista seguente mostra il grafico risultante. Ogni punto della linea rappresenta la somma del profitto per l’anno corrispondente.

![Grafico a linee che illustra l’aumento dei profitti nel tempo.](/tableau/current/it-it/public/desktop/it-it/Img/example6d_10.0.png)

È possibile vedere più facilmente i punti facendo clic sul pulsante Mostra etichette dell’indicatore nella barra degli strumenti.

![Grafico a linee che illustra l’incremento del profitto nel tempo, con punti dati etichettati con profitti in dollari.](/tableau/current/it-it/public/desktop/it-it/Img/example6e_10.0.png)

## Creare un grafico a dispersione con Mostra

In questo esempio utilizza Mostra per creare un grafico a dispersione che mostri le vendite rispetto al profitto per ogni prodotto e cliente.

1. Nel riquadro Dati seleziona i campi delle dimensioni **Nome cliente** e **Nome prodotto** e i campi delle misure **Profitto** e **Vendite**. Per selezionare più campi, tieni premuto CTRL (o il tasto command su un Mac) mentre fai clic sui campi.
2. Fai clic su Mostra nella barra degli strumenti.
3. Seleziona il tipo di grafico a dispersione da Mostra.
    
    ![Riquadro Mostra con un tipo di grafico a dispersione selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/example7c.png)

Tableau crea un grafico a dispersione utilizzando i campi selezionati. Puoi trascinare i campi sulla visualizzazione per perfezionare ulteriormente la vista.

![Grafico a dispersione che illustra la correlazione tra profitto e vendite.](/tableau/current/it-it/public/desktop/it-it/Img/example7d_10.0.png)