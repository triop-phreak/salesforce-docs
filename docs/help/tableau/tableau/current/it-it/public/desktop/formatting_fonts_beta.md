---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c48e0ece23e381ab99c8dfb53e23ced5aa49e9cb249fd1c8ee7aeaede9989c8
title: Formattare un testo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_fonts_beta.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_fonts_beta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e918faff954e5d7cdd21fd296b9a7901d1ec13554702b8bbbe1f10ceab73921
description: Format text including fonts, alignment, tooltips, titles, and captions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Formattare un testo

La scelta corretta del carattere può migliorare considerevolmente l’aspetto della tua visualizzazione. Sia che tu scelga di modificare le dimensioni, la posizione, il colore o la direzione del carattere, Tableau offre un’ampia gamma di opzioni di personalizzazione per il testo.

Quando apporti modifiche alla formattazione a questo livello, queste si applicano solo alla vista su cui stai lavorando. Consulta [Formattare a livello di cartella di lavoro](https://help.tableau.com/current/public/desktop/it-it/formatting_workbook.htm) per sapere come apportare le modifiche che si applicano a tutte le viste della cartella di lavoro.

Per accedere alle impostazioni formato a livello di foglio di lavoro, seleziona il menu Formato, quindi scegli la parte della vista, ad esempio Carattere, o Bordo, che desideri formattare.

> [!TIP]
> 
> **Suggerimento**: questo contenuto si applica solo alla formattazione del testo. Se devi modificare il contenuto del testo, consulta [Funzioni stringa](https://help.tableau.com//current/pro/desktop/it-it/functions_functions_string.htm "Collegamento a Funzioni stringa nella Guida di Tableau").

## Formattare i caratteri

Se lavori in Tableau Server o Tableau Cloud, seleziona Formato e scegli l’elemento da formattare nel menu. Puoi scegliere di formattare singoli titoli, didascalie, legende, filtri e insiemi, evidenziatori e parametri. Nel menu Formato, puoi anche scegliere Cancella formattazione del foglio di lavoro.

Se lavori in Tableau Desktop, seleziona Formato \> Carattere. Si aprirà il pannello di controllo Formato font. Questo pannello di controllo ti consente di personalizzare il testo nella vista.

Foglio di lavoro

La modifica del carattere a livello di foglio di lavoro applica le modifiche apportate a tutti i campi di testo nella vista ad eccezione dei campi Intestazione e Informazioni.

Nota: Tableau considera la formattazione del foglio di lavoro come un nuovo parametro predefinito e qualsiasi modifica apportata a qualsiasi altro campo (come Titolo, Riquadro o Intestazione) sovrascriverà la formattazione del foglio di lavoro.

![Formattare i caratteri per un foglio di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_worksheet.gif)

Riquadro

La modifica del carattere avrà effetto sulla vista del riquadro, ossia il luogo dove Tableau visualizza i risultati delle visualizzazioni.  
![Formattare i caratteri per un riquadro.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_pane-.gif)  

Intestazione

Seleziona questa opzione per modificare il carattere delle intestazioni nella vista. Le intestazioni mostrano le dimensioni utilizzate nella visualizzazione.

![Formattare i caratteri per un’intestazione.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_header.gif)

Informazioni

La modifica del carattere applica le modifiche a tutto il testo delle informazioni, il campo che viene visualizzato quando un utente passa il puntatore del mouse su un indicatore nella vista. Se desideri un maggiore controllo sui campi delle informazioni, consulta [Formattare un testo](#Format_tooltips)

![Formattare i caratteri per informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_tooltip.gif)

Titolo

Seleziona questa opzione di formattazione per modificare rapidamente l’aspetto del titolo. Per maggiori informazioni, consulta [Formattare un testo](#Format_titles,_captions,_and_legend_titles)

![Formattare i caratteri per un titolo.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_title.gif)

Riquadro Totale

La modifica del carattere per i totali a livello di riquadro modificherà sia i subtotali che i totali complessivi. Per informazioni sulla configurazione dei totali, consulta [Mostra totali in una visualizzazione](https://help.tableau.com/current/public/desktop/it-it/calculations_totals_grandtotal_turnon.htm).

![Formattare i caratteri per il riquadro Totale.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_Total_pane.gif)

Intestazione Totale

La modifica del carattere per i totali a livello di intestazione modificherà l’aspetto delle etichette Totale e Totale complessivo nella vista.

![Formattare i caratteri per l’intestazione del totale.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_total_header.gif)

Riquadro Totale complessivo

Seleziona questa opzione per modificare il carattere del risultato totale complessivo nella vista.

![Formattare i caratteri per il riquadro del totale complessivo.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_grandtotal_pane.gif)

Intestazione Totale complessivo

Seleziona questa opzione per modificare il carattere dell’etichetta Totale complessivo nella vista.

![Formattare i caratteri per l’intestazione del totale complessivo.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_grandtotal_header.gif)

Formattazione di testo, riga e colonna

Se in entrambi gli spazi righe e colonne sono presenti dimensioni, puoi formattare in modo indipendente i caratteri tramite le schede Righe e Colonne del riquadro Formattazione.

![Finestra di dialogo di formattazione dei caratteri con opzioni per formattare i caratteri di righe e colonne.](/tableau/current/it-it/public/desktop/it-it/Img/format_fonts_rows_columns.png)

Le opzioni per formattare i caratteri si limitano alle selezioni di Intestazione, Totale e Totale complessivo.

## Formattare l’allineamento del testo

Tableau utilizza le procedure consigliate visive per determinare l’allineamento del testo in una vista, ma puoi anche personalizzare l’allineamento del testo. Ad esempio, puoi modificare la direzione del testo dell’intestazione in modo che sia orizzontale (impostazione predefinita) anziché verticale (in alto).

Per formattare l’allineamento del testo, seleziona Formato \> Allineamento per aprire il riquadro di allineamento del testo.

![Formattare l’allineamento dei font.](/tableau/current/it-it/public/desktop/it-it/Img/formatting_alignment2.gif)  

Per ogni area di testo, puoi specificare le seguenti opzioni di allineamento:

**Orizzontale:** controlla se il testo si allinea a sinistra, a destra o al centro.

**Allineamento verticale:** controlla se il testo si allinea nella parte superiore, centrale o inferiore.

**Direzione:** ruota il testo in modo che venga visualizzato in orizzontale (impostazione predefinita), dall’alto verso il basso (in alto) o dal basso verso l’alto (in basso).

**A capo automatico**: controlla se le intestazioni lunghe ritornano a capo automaticamente o sono abbreviate. Non controlla gli indicatori di testo nella vista.

Nota: se le celle non sono abbastanza grandi da mostrare più di una riga di testo, attivare l’a capo non avrà alcun effetto visibile. In tal caso, passa il puntatore su una cella fino a quando non appare una doppia freccia, quindi fai clic e trascina verso il basso per espandere le dimensioni della cella.

Tableau segue le norme della relativa area geografica per determinare l’inizio o la fine delle interruzioni di riga.

## Formattare le informazioni

Le informazioni sono dettagli che appaiono quando passi il puntatore su uno o più indicatori nella vista. Le informazioni offrono anche comodi strumenti per filtrare o rimuovere rapidamente una selezione, selezionare indicatori con lo stesso valore o visualizzare i dati sottostanti. Puoi modificare le informazioni perché includano testo sia statico che dinamico. Inoltre, puoi modificare quali campi includere nelle informazioni automatiche.

**Per modificare un riquadro delle informazioni:**

1. Seleziona Foglio di lavoro > Informazioni. Le informazioni sono specificate per ogni foglio e possono essere formattate utilizzando gli strumenti appositi nella parte superiore della finestra di dialogo Modifica informazioni. Utilizza il menu Inserisci nella parte superiore della finestra di dialogo per aggiungere testo dinamico come i valori dei campi, le proprietà del foglio e altro ancora.
    
    ![Finestra di dialogo Modifica informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/richtext2.png)
2. Utilizza gli strumenti di formattazione nella parte superiore della finestra di dialogo Modifica informazioni.
3. (Facoltativo) Utilizza l’elenco a discesa Inserisci nella parte superiore della finestra di dialogo per aggiungere testo dinamico come i valori dei campi, le proprietà del foglio e altro ancora.
    
    L’opzione Tutti i campi nel menu Inserisci aggiunge tutti i nomi e i valori dei campi utilizzati nella vista. L’inserimento del parametro Tutti i campi aggiorna le informazioni man mano che si cambia la vista. Utilizza l’opzione Tutti i campi anche per escludere i campi.
4. (Facoltativo) Seleziona l’opzione Includi pulsanti di comando per mostrare le opzioni di filtraggio e visualizzazione dei dati nelle informazioni. Ad esempio, l’inclusione dei pulsanti di comando aggiungerà i pulsanti Mantieni solo, Escludi e Visualizza dati alla parte inferiore del riquadro delle informazioni. Questi pulsanti di comando sono disponibili sia in Tableau Desktop che quando la vista è pubblicata sul Web o visualizzata su un dispositivo mobile.
5. (Facoltativo) Seleziona la casella di controllo Consenti selezione per categoria per selezionare gli indicatori in una vista che hanno lo stesso valore facendo clic su un campo distinto in un riquadro delle informazioni. Per maggiori informazioni, consulta [Informazioni](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Tooltips).

## Modificare titoli, didascalie e titoli delle legende dei fogli di lavoro

1. Esegui una di queste operazioni:
    
    - In Tableau Server o Tableau Cloud fai doppio clic sull’elemento che desideri modificare.
    - In Tableau Desktop, fai clic con il pulsante destro del mouse (Control-clic su Mac) sull’elemento che desideri modificare e seleziona Modifica <elemento>, ad esempio Modifica titolo.
    - Su un foglio di lavoro, passa il puntatore del mouse sul titolo, fai clic sulla freccia a discesa sul lato destro e seleziona Modifica titolo o Modifica didascalia dal menu contestuale.
2. Nella finestra di dialogo Modifica, modifica il testo e formatta il carattere, le dimensioni, lo stile, il colore e l’allineamento. Utilizza il menu Inserisci per aggiungere testo dinamico come le proprietà del foglio e i valori dei campi. Fai clic su **OK**.
    
    ![Finestra di dialogo etichettata “Modifica titolo” con un campo di testo modificabile per il nome del foglio.](/tableau/current/it-it/public/desktop/it-it/Img/title3.png)
    
    Per ripristinare il titolo al valore predefinito, fai clic su Ripristina.