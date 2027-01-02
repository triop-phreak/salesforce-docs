---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e56436c9962be5593c3bfd696a189cbca45cddcde7e46ffcabfc835d6f1aa8b8
title: Creare una tabella di testo
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38c404519583abfb77d13a657fa79c9ccea2e22e03daa05a14b8e57b0acc3b34
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare una tabella di testo

In Tableau, in genere, crei tabelle di testo (denominate anche tabelle a doppia entrata o pivot) inserendo una dimensione nello spazio Righe e un’altra dimensione nello spazio Colonne. Devi quindi completare la vista trascinando una o più misure su Testo nella scheda Indicatori.

Una tabella di testo utilizza il tipo di indicatore di testo. Tableau utilizza questo tipo di indicatore automaticamente se la vista viene realizzata utilizzando solo le dimensioni (supponendo che il tipo di indicatore sia impostato su Automatico). Per maggiori informazioni sul tipo di indicatore di testo, consulta [Indicatore di testo](https://help.tableau.com/v0.0/public/desktop/it-it/viewparts_marks_marktypes.htm#TextMark).

## Creare una tabella di testo con valori non elaborati

Per creare una tabella di testo in cui sono visualizzati i totali delle vendite per anno e categoria, segui questi passaggi:

1. Connettiti all’origine dati **Esempio - Supermercato**. Se necessario, puoi scaricarla dalla [pagina dei dati di esempio di Tableau Public](https://public.tableau.com/app/learn/sample-data).
2. Trascina la dimensione Data ordine su Colonne.
    
    Tableau aggrega la data in base all’anno e crea le intestazioni di colonna.
3. Trascina la dimensione Sottocategoria su Colonne.
    
    Tableau crea intestazioni di riga. Colonne con intestazioni e righe con intestazioni indicano la presenza di una struttura tabellare valida. Per maggiori informazioni sulla modifica del layout per le intestazioni di riga e di colonna, consulta [Definire la struttura della tabella](https://help.tableau.com/v0.0/public/desktop/it-it/formatting_tableoptions.htm).
    
    Ora puoi aggiungere una misura alla vista per visualizzare i dati effettivi.
4. Trascina la misura Vendite su Testo sulla scheda Indicatori.
    
    Tableau aggrega la misura come somma.
    
    ![Tabella delle vendite per ogni sottocategoria dal 2011 al 2014.](/tableau/next/it-it/public/desktop/it-it/Img/text_3.png)
    
    Tableau utilizza il testo come tipo di indicatore. Ogni cella della tabella visualizza la somma delle vendite per un anno e una sottocategoria particolari. Possiamo vedere che le sottocategorie sedie e telefoni registravano le vendite più elevate ogni anno.
5. Trascina la dimensione Regione su Righe e rilasciala a sinistra della Sottocategoria. Apparirà un piccolo triangolo per indicare che il nuovo campo sarà inserito a sinistra del campo esistente.
    
    ![La tabella riporta i dettagli delle vendite per sottocategoria per il 2011 e il 2012.](/tableau/next/it-it/public/desktop/it-it/Img/text_8.png)
    
    La vista suddivide ora le vendite per regione, oltre che per anno e sottocategoria. Le regioni sono elencate in ordine alfabetico.
    
    ![Tabella che illustra i dati di vendita per regione e sottocategoria dal 2011 al 2014.](/tableau/next/it-it/public/desktop/it-it/Img/text_9.png)
    
    È possibile trascinare la Regione a destra della Sottocategoria per organizzare la vista per sottocategoria, e quindi poi per regione.
    
    ![Tabella delle vendite di forniture per ufficio per sottocategoria e regione dal 2011 al 2014.](/tableau/next/it-it/public/desktop/it-it/Img/text_12.png)

## Cambiare i valori in percentuali

1. Per creare un calcolo di tabella che mostri le percentuali, fai clic con il pulsante destro del mouse (Control-clic su Mac) sul campo SUM(Sales) nella scheda Indicatori e quindi seleziona Aggiungi calcolo tabella.
    
    ![Menu a discesa con opzioni per formattare, filtrare o modificare un calcolo tabella.](/tableau/next/it-it/public/desktop/it-it/Img/text_11.png)
2. Nella finestra di dialogo Calcolo tabella, imposta il tipo di calcolo su Percentuale del totale.
    
    Le opzioni della finestra di dialogo cambiano a seconda del tipo di calcolo scelto. Per maggiori informazioni sull’utilizzo dei calcoli in tabella, consulta [Trasformare i valori con i calcoli tabella](https://help.tableau.com/v0.0/public/desktop/it-it/calculations_tablecalculations.htm).
    
    ![Menu di calcolo tabella per calcolare la percentuale delle vendite totali.](/tableau/next/it-it/public/desktop/it-it/Img/text_13.png)
3. Per la definizione del calcolo, seleziona Riquadro (Giù), e quindi chiudi la finestra di dialogo Calcolo tabella.
    
    Ora vediamo le percentuali calcolate all’interno di ogni regione, per ogni anno in ciascuna sottocategoria. I numeri all’interno di ogni riquadro (area evidenziata) si sommano fino al 100%.
    
    ![Tabella che mostra la somma delle vendite per sottocategoria per ogni anno dal 2020 al 2022.](/tableau/next/it-it/public/desktop/it-it/Img/text_14.png)
    
    La scelta più appropriata è Riquadro (verticale) perché specifica che il calcolo deve essere eseguito verticalmente in ogni riquadro della tabella oppure per anno.
    
    La tabella ha due dimensioni verticali, quindi con l’opzione Tabella (verticale) la percentuale del totale verrebbe calcolata dall’alto verso il basso per l’intera tabella, ignorando la dimensione Sottocategoria.
    
    ![](/tableau/next/it-it/public/desktop/it-it/Img/text_14_tabledown.png "Calcolo tabella con opzione Tabella (verticale)")
    
    Con l’opzione Riquadro il calcolo verrebbe eseguito nel riquadro, tenendo conto dei vari anni:
    
    ![](/tableau/next/it-it/public/desktop/it-it/Img/text_14_pane.png "Calcolo tabella con opzione Riquadro")