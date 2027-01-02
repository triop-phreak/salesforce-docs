---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75645fe3b8fbc44d09b6e7b390d399fd6e36e5f783c10aa7d1b2ccff23c97d0a
title: Ridimensionare tabelle e celle
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d51794cd028738ee1e3c740b80887b9e115f5794441bfe57eba51ee0a882e853
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Ridimensionare tabelle e celle

Puoi modificare le dimensioni di righe, colonne e celle che compongono una tabella. Il modo migliore per ridimensionare la tabella dipende dal tipo di vista e dai componenti della tabella che desideri ridimensionare.

## Utilizzare i comandi per ridimensionare righe e colonne

1. Da un foglio di lavoro in Tableau Desktop, seleziona Formato \> Dimensione cella.  
    Da un foglio di lavoro in Tableau Cloud o Tableau Server, espandi il menu Adatta e seleziona Dimensione cella.  
    ![Menu per le opzioni di Adatta per il Web.](https://help.tableau.com/current/public/desktop/it-it/Resources/Images/Formatting_web_fit_menu.png "Menu Adatta espanso con opzione per la dimensione della cella.")
2. Scegli il comando Più alta, Più bassa, Più larga o Più stretta. Per sapere come applicare rapidamente questi comandi, consulta [Tasti di scelta rapida per il ridimensionamento di righe e colonne (Tableau Desktop)](https://help.tableau.com/current/public/desktop/it-it/shortcut.htm#Shortcuts_rows_columns).

Nella vista seguente, ad esempio, abbiamo usato i comandi Più larga e Più alta per rendere la vista più leggibile.

![Tabella che mostra i dati sulle vendite suddivisi per regione e trimestre.](/tableau/current/it-it/public/desktop/it-it/Img/cellsize1.png)

**Nota:** per un dato campo, tutti i membri avranno la stessa larghezza e la stesso altezza. Non è possibile ridimensionare singoli membri del campo.

## Ridimensionare manualmente righe e colonne

Per ridimensionare manualmente la larghezza o l’altezza delle intestazioni o degli assi di righe e colonne:

1. Posiziona il cursore sul bordo verticale o orizzontale di un’intestazione o di un asse.
2. Quando visualizzi il cursore di ridimensionamento ![Icona di trascinamento orizzontale.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_horizdrag.png), fai clic e trascina il bordo a sinistra e a destra o in alto e in basso.

![Immagine che illustra come ridimensionare manualmente una colonna trascinando il bordo verso destra o sinistra.](/tableau/current/it-it/public/desktop/it-it/Img/format_manual1.png)

**Nota**: nella modifica Web le tabelle con troppi dati non mostrano il cursore di ridimensionamento. Per ovviare a questo problema e regolare le dimensioni delle colonne: filtra i dati (facendo clic con il pulsante destro del mouse e mantenendo solo un singolo valore), ridimensiona la colonna nel modo desiderato, quindi rimuovi il filtro.

## Ridimensionare un’intera tabella

Puoi aumentare o diminuire le dimensioni dell’intera tabella selezionando Più grande o Più piccola nel menu Dimensione cella. Ad esempio, per aumentare la larghezza delle colonne e l’altezza delle righe nella vista mostrata di seguito, puoi selezionare Dimensioni cella > Più grande. Questa opzione aumenta sia la larghezza che l’altezza dei riquadri in modo appropriato. Tieni presente che le dimensioni delle intestazioni delle righe aumentano in senso orizzontale quando ridimensioni la tabella.

## Ridimensionare le celle

Ogni tabella che puoi creare in Tableau ha come componente base la cella. Per una tabella di testo, la cella è quello che ti aspetti, ovvero l’intersezione di una riga e di una colonna, e il punto in cui viene visualizzato il testo.

Tuttavia, a seconda della vista creata, l’identificazione della cella non è sempre possibile o utile, ad esempio nel caso di un grafico a dispersione.

La modifica delle celle per migliorare la vista dei dati è utile quando le dimensioni sono i campi interni sugli spazi Righe e Colonne. In questo caso, hai la possibilità di selezionare due tasti di scelta rapida nel menu Formato > Dimensione cella:

- Cella quadrata: regola la vista in modo che la cella abbia proporzioni di 1:1. Il risultato è una cella quadrata, utile per le mappe termiche.
- Cella di testo: regola la vista in modo che la cella abbia proporzioni di 3:1, utile per le tabelle di testo.

Ad esempio, osserva la tabella di testo seguente con le opzioni Cella quadrata e Cella di testo applicate. Cella di testo applica proporzioni di 3:1 e produce una tabella compatta facile da leggere.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Cella quadrata</b></td><td><b>Cella di testo</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/cellsize4.png" alt="Tabella che mostra le vendite per segmento e anno dell'ordine."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/cellsize6.png" alt="Tabella che mostra i dati di vendita per vari segmenti e anni."></td></tr></tbody></table>

La mappa termica mostrata di seguito viene modificata selezionando Cella quadrata nel menu Formato > Dimensioni cella. In questo modo viene applicata una proporzione di 1:1 e viene creata una tabella compatta facile da analizzare. Puoi anche utilizzare il dispositivo di scorrimento Dimensioni sulla scheda Indicatori per regolare le dimensioni di ciascun indicatore.

![Mappa termica che mostra le vendite per segmenti e trimestri dal 2012 al 2015.](/tableau/current/it-it/public/desktop/it-it/Img/cellsize5.png)

Dopo aver modificato le dimensioni della cella, puoi usare Ctrl+B e Ctrl+Maiusc+B per diminuire o aumentare le dimensioni della tabella mantenendo le proporzioni della cella. Su Mac, la sequenza tasti è Command+B e Shift+Command+B.