---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6e1ee291a29b11743aef0cdabd753bd83f3ad51a0b6fdeb7011175c845c3ee2
title: Personalizzare i calcoli tabella
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_tablecalculations_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b44a54d3a5411299f8249dbbd48e921f631d4045dcd60c78eed41e1031cec1cb
description: Customize table calculations with the Compute Using dropdown and build nested table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Personalizzare i calcoli tabella

Puoi sempre personalizzare un calcolo di tabella modificandolo nella finestra di dialogo Calcoli di tabella, ma ci sono altri modi più specifici per personalizzarlo.

## Personalizza un Calcolo di tabella utilizzando il relativo menu contestuale

Fai clic su un campo nella vista per visualizzare un menu di scelta rapida che elenca i modi per personalizzare il campo. Puoi modificare l’opzione Calcola utilizzando per un campo della vista che ha un calcolo di tabella, ovvero l’opzione che determina la direzione e l’ambito del calcolo relativi alla struttura visiva della vista. A tale scopo, fai clic sul campo e scegli quindi un’opzione dall’elenco Calcola utilizzando.

Per i calcoli tabella Differenza da, Differenza percentuale da, e Percentuale da, puoi anche specificare un campo diverso da cui calcolare la differenza. A tale scopo, fai clic sul campo e scegli quindi un’opzione dall’elenco Relativo a. Le opzioni sono Precedente, Successivo, Primo e Ultimo.

## Personalizza un calcolo di tabella utilizzando l’editor di calcolo

Puoi personalizzare un calcolo di tabella trascinandolo nell’editor di calcolo:

![Editor di calcolo che mostra il calcolo sottostante per un calcolo tabella](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_customize1.png)

Quando modifichi un calcolo di tabella nell’editor di calcolo, puoi fare clic su Calcolo di tabella predefinito nell’angolo inferiore destro dell’editor per aprire il calcolo nella finestra di dialogo Calcolo di tabella. Ciò ti consentirà di creare un nuovo campo calcolato denominato che utilizza lo stesso calcolo di tabella su cui stai basando il calcolo.

## Calcoli di tabella annidati

Un calcolo di tabella annidato può essere costituito da uno dei due tipi di campi calcolati:

- Un campo calcolato che include più campi calcolati con un calcolo di tabella (come nell’esempio seguente), oppure
- Un campo calcolato che ha un calcolo di tabella e include almeno un campo calcolato con un calcolo di tabella.

Con i calcoli tabella annidati, puoi impostare le configurazioni Calcola utilizzando per i singoli calcoli in modo indipendente.

Ecco uno scenario che puoi provare utilizzando l’origine dati di Esempio - Supermercato inclusa in Tableau Desktop, che genera un calcolo di tabella annidato.

1. Trascina Sottocategoria su Colonne e Regione su Righe.
2. Crea un campo calcolato, _1-nido_, con la definizione `TOTAL(SUM([Sales]))`.
    
    TOTALE è una funzione di calcolo della tabella, quindi questo campo calcolato ha automaticamente un calcolo della tabella: quando lo si utilizza nella vista, il campo avrà il triangolo della tabella di direzione, che indica un calcolo di tabella:
    
    ![Un campo di misura con l’icona del triangolo che indica un calcolo tabella](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_indicator.png)
    
    Per informazioni sulle funzioni di calcolo di tabelle, vedi [Funzioni di calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/functions_functions_tablecalculation.htm).
3. Crea un secondo campo calcolato, _2-nido_, con la definizione `TOTAL(SUM([Profit]))`.
4. Crea un terzo campo calcolato, _3-nido_, con la definizione `[1-nest] + [2-nest]`.
5. Trascina _il 3-nido_ e rilascialo a destra delle Colonne `Sub-Category`.
6. Fai clic su _3-nido_ su Colonne e scegli Modifica calcolo di tabella.
    
    Nella finestra di dialogo Calcoli tabella, ora è possibile configurare separatamente i calcoli della tabella sottostanti:
    
    ![Menu di opzioni di Calcolo tabella con l’elenco a discesa Calcoli nidificati](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_nest.png)