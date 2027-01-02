---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c74902a35d68b0383e42b84a13226afcd99a4bbc0f0e4fd770b99ea75edef0fc
title: Creare viste nelle informazioni (Vista in Informazioni)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/viz_in_tooltip.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/viz_in_tooltip.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dfadaac44cb3ae014ec053a6389789cb01db0be4e7ab3a1fad26d8ec6c6caa8
description: Embed a visualization within a tooltip using Viz in Tooltip.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Creare viste nelle informazioni (Vista in Informazioni)

Quando crei viste e cerchi modi per rivelare maggiori dettagli sui dati al pubblico, puoi incorporare visualizzazioni all’interno dei riquadri delle informazioni, grazie alla funzionalità "Vista in Informazioni".

![Una Vista in Informazioni mostra una tabella quando si passa il mouse su un indicatore in un grafico a barre.](/tableau/current/it-it/public/desktop/it-it/Img/ViT-basic.png)

Quando un utente passa il puntatore sopra a un indicatore, il riquadro delle informazioni mostra i dati e i dettagli pertinenti provenienti da un’altra visualizzazione filtrata in base a tale indicatore.

Puoi mostrare viste correlate nelle informazioni per aiutare il pubblico a interagire con i dati a un livello differente o più profondo, trattenendoli sul contenuto corrente e massimizzando al contempo lo spazio disponibile per la vista corrente.

**Guarda un video**: per suggerimenti avanzati, guarda [Next Level Viz in Tooltip](https://youtu.be/0V6PvROxv3s), una presentazione video gratuita di 55 minuti.  
  
Per informazioni su come modificare le normali informazioni, vedi [Formattare le informazioni](https://help.tableau.com/current/public/desktop/it-it/formatting_specific_titlecaption.htm#Format_tooltips).

## Passaggi generali per creare una Vista in Informazioni

1. Crea una visualizzazione nel foglio di lavoro di _origine_ in Tableau.
2. Crea una visualizzazione in una vista del foglio di lavoro di _destinazione_ da utilizzare come Vista in Informazioni. Assegna al foglio di lavoro un nome che consenta di identificarlo come Vista in Informazioni.
3. Nel foglio di lavoro di origine fai clic su Informazioni nella scheda Indicatori. Nell’editor delle informazioni, inserisci un riferimento al foglio di lavoro di destinazione Vista in Informazioni. Per i dettagli, consulta [Configurare una Vista in Informazioni](#ConfigureViT).
4. **Facoltativo**: nascondi il foglio di destinazione per la Vista in Informazioni. Per i dettagli, consulta [Creare viste nelle informazioni (Vista in Informazioni)](#hidesheet).
5. Testa la Vista in Informazioni ottenuta passando su indicatori diversi nella vista del foglio di lavoro di origine. Se la Vista in Informazioni è troppo grande per la finestra delle informazioni, regola l’altezza e la larghezza della visualizzazione del foglio di lavoro di destinazione. Puoi anche semplificare la struttura e i dettagli nella visualizzazione di destinazione. Per i dettagli, consulta [Modificare le dimensioni della Vista in Informazioni](#Size).

**Note**:

Per impostazione predefinita, la Vista in Informazioni è filtrata su _Tutti i campi_. Modifica il livello di dettaglio per la visualizzazione informazioni definendo un filtro su _Campi selezionati_. Per i dettagli, consulta [Modificare il filtro per la Vista in Informazioni](#Filters).

In Tableau 2023.3 e versioni successive, la visualizzazione informazioni non è disponibile per i totali e i totali complessivi.

**Note**: per impostazione predefinita, la Vsta in Informazioni è filtrata su _Tutti i campi_. Modifica il livello di dettaglio per la visualizzazione informazioni definendo un filtro su _Campi selezionati_. Per i dettagli, consulta [Modificare il filtro per la Vista in Informazioni](#Filters).  
  
In Tableau 2023.3 e versioni successive, la visualizzazione informazioni non è disponibile per i totali e i totali complessivi.

## Configurare una Vista in Informazioni

Per creare una Vista in Informazioni, devi disporre di una visualizzazione del foglio di lavoro di _origine_ e del foglio di lavoro di _destinazione_.

Questi passaggi utilizzano l’esempio di vista di origine sotto forma di mappa che mostra i ricavi delle vendite per stato e un foglio di destinazione con un grafico che mostra i profitti per sottocategoria di prodotto.

### Creare le visualizzazioni sorgente e destinazione in un foglio di lavoro

1. In Tableau, evidenzia il foglio di lavoro che desideri utilizzare come visualizzazione di origine. Oppure crea una nuova visualizzazione in un nuovo foglio di lavoro. Questa sarà la vista sorgente.
2. Crea un nuovo foglio di lavoro come visualizzazione di destinazione.
    
    Mantieni il numero di filtri utilizzati nella vista di destinazione al minimo.
3. Assegna un nome alla vista di destinazione in modo da poterla identificare all’interno di un elenco di altri fogli.

### Inserire un riferimento al foglio di lavoro di destinazione nelle informazioni del foglio di lavoro sorgente

1. Nel foglio sorgente, fai clic sul pulsante Informazioni nella scheda Indicatori per aprire l’editor delle informazioni.
    
    ![Finestra dell’editor delle informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/vit-tooltipeditor-novit.png)
2. Fai clic sul menu Inserisci nell’editor delle informazioni. Nel menu Inserisci, seleziona Fogli e quindi un foglio di destinazione.
    
    Ad esempio:
    
    ![Menu Inserisci con l’opzione Fogli per selezionare un foglio di destinazione.](/tableau/current/it-it/public/desktop/it-it/Img/vit-insert-targetsheet.png)
    
    Viene automaticamente aggiunto il markup per la Vista in Informazioni. (In questo esempio i campi del markup originale sono stati rimossi).
    
    ![Markup per una Vista in Informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/vit-targetsheetmarkup-default.png)
    
    _Esempio di markup generato automaticamente per una Vista in Informazioni_
    
    Di seguito il markup risultante per questo esempio:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="300" filter="<All Fields>">`
    
    Per impostazione predefinita, la Vista in Informazioni è filtrata su Tutti i campi (filtrata su tutti i campi e sul livello di dettaglio più specifico).
    
    Fai clic su OK.
3. Torna al foglio di origine e verifica la Vista in Informazioni. Passa il puntatore su diversi indicatori per visualizzare la Vista in Informazioni risultante. Apporta modifiche alla vista di destinazione in base alle necessità per migliorare la creazione di una Vista in Informazioni.
    
    ![Una Vista in Informazioni prima del ridimensionamento.](/tableau/current/it-it/public/desktop/it-it/Img/vit-sourcesheet-test.png)
    
    La Vista in Informazioni in questo esempio mostra un messaggio che indica che alcuni dati nella vista di destinazione non vengono visualizzati. Se visualizzi questo messaggio, puoi modificare le impostazioni relative all’altezza e alla larghezza nei parametri relativi alla Vista in Informazioni per ingrandire la vista.

## Modificare le dimensioni della Vista in Informazioni

Puoi modificare manualmente i valori `maxwidth` e `maxheight` in modo da ridimensionare la Vista in Informazioni. La dimensione predefinita è 300 x 300 pixel. Per modificare le dimensioni, sostituisci `"300"` manualmente con un altro valore. Se devi impostare un valore maggiore di 600 pixel, potrebbe essere opportuno verificare se la vista di destinazione è una buona candidata per la funzionalità Vista in Informazioni.

1. Nel foglio sorgente, fai clic sul pulsante Informazioni nella scheda Indicatori per aprire l’editor delle informazioni.
2. Seleziona il valore numerico per `maxwidth` e `maxheight` e digita un valore diverso per sostituirlo. Ad esempio:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="500" maxheight="500" filter="<All Fields>">`
3. Fai clic su OK
    
    ![Una Vista in Informazioni dopo il ridimensionamento.](/tableau/current/it-it/public/desktop/it-it/Img/vit-resized.png)
    
    Esempio di Vista in Informazioni impostata su 500 pixel per lunghezza e altezza. L’autore crea inoltre ulteriore spazio per il testo dell’intestazione nella vista del foglio di destinazione.

## Modificare il filtro per la Vista in Informazioni

Per impostazione predefinita, la Vista in Informazioni è filtrata su _Tutti i campi_. Ciò significa che la vista è filtrata su tutte le dimensioni della vista corrente (non compresi i campi dello spazio) al livello più specifico di dettaglio.

Puoi modificare il livello di dettaglio per la Vista in Informazioni definendo un filtro Campi selezionati, analogamente al filtro Campi selezionati in Azioni filtro.

1. Nel foglio sorgente, fai clic sul pulsante Informazioni nella scheda Indicatori per aprire l’editor delle informazioni.
2. Posiziona il cursore nel valore del filtro (`filter="<_place cursor here_>"`) e quindi fai clic sul menu Inserisci per selezionare un campo disponibile. In alternativa, sostituisci manualmente il valore di <_Tutti i campi_\> con il nome di un campo nella vista. Ad esempio:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<State>">`
    
    Puoi filtrare più di un campo selezionato separando i nomi dei campi con una virgola. Ad esempio:
    
    `<Sheet name="Tooltip: Profit by Sub-Category" maxwidth="300" maxheight="500" filter="<Country>,<State>">`
    
    Per applicare un filtro a livello di data, è necessario includere la stringa che specifica il livello di data con il nome del campo. Ad esempio:
    
    `<Sheet name="Tooltip: Profit by Month" maxwidth="300" maxheight="300" filter="<MONTH(Order Date)>">`
    
    **Nota**: il filtro data nello script della Vista in Informazioni deve corrispondere esattamente al livello di data del campo nella vista.

## Nascondere o visualizzare un foglio di lavoro Vista in Informazioni

Puoi nascondere e visualizzare un foglio di lavoro utilizzato per Vista in Informazioni con opzioni simili a quelle disponibili per le dashboard e le storie.

### Nascondere un foglio di lavoro Vista in Informazioni

**Nota**: se il foglio di origine è nascosto per una dashboard, sarà innanzitutto necessario scoprire il foglio di lavoro dalla dashboard per accedervi. Per i dettagli, consulta [Gestire i fogli nelle dashboard e nelle storie](https://help.tableau.com/current/public/desktop/it-it/environ_workbooksandsheets_sheets_hideshow.htm).

Per nascondere un foglio di lavoro Vista in Informazioni, nella scheda del foglio di lavoro di destinazione utilizzato come Vista in Informazioni, seleziona Nascondi.

![Nascondere il foglio di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/hide-vit-sheet.gif)

### Visualizzare un foglio di lavoro Vista in Informazioni

Per visualizzare un foglio di lavoro Vista in Informazioni, nella scheda del foglio di lavoro di origine seleziona Scopri tutti i fogli.

![Scoprire un foglio di lavoro.](/tableau/current/it-it/public/desktop/it-it/Img/show-vit-sheet.gif)

## Esempi di Vista in Informazioni

Quando crei una Vista in Informazioni, gli utenti possono passare il puntatore su un indicatore per esaminare i dettagli su richiesta all’interno del contesto della vista originale. Una Vista in Informazioni è un’immagine statica di dati da un’altra vista pertinente per un indicatore nella vista corrente. Passando il puntatore o selezionando l’indicatore, vengono mostrati dati da un altro foglio, filtrato per quell’indicatore, nelle relative informazioni.

**Guarda un video**: per altri esempi e concetti correlati, guarda [Next Level Viz in Tooltip](https://youtu.be/0V6PvROxv3s), una presentazione video gratuita di 55 minuti.  

Utilizza Vista in Informazioni per mostrare:

- Dati a un altro livello di dettaglio
    
    ![Una Vista in Informazioni mostra una tabella quando si passa il mouse su un indicatore in un grafico a barre.](/tableau/current/it-it/public/desktop/it-it/Img/ViT-basic.png)
- Dati diversi ma pertinenti
    
    ![Una Vista in Informazioni mostra un grafico diverso quando si passa il mouse su un indicatore in un grafico a barre.](/tableau/current/it-it/public/desktop/it-it/Img/vit-contextfilter.png)
- Modalità di modifica del valore di un indicatore nel tempo
    
    ![Una Vista in Informazioni mostra un grafico a linee quando si passa il mouse su un indicatore in un grafico a barre per mostrare le variazioni nel tempo.](/tableau/current/it-it/public/desktop/it-it/Img/vit-currentperiodtrendovertime.png)
- Più aree di autenticazione in un solo riquadro di informazioni
    
    ![Una Vista in Informazioni mostra un grafico a linee e un grafico a barre quando si passa il mouse su un indicatore in un grafico a barre.](/tableau/current/it-it/public/desktop/it-it/Img/vit-multipleviewsintooltip.png)
- Una legenda per la vista principale
    
    ![Una Vista in Informazioni mostra una legenda per la vista principale.](/tableau/current/it-it/public/desktop/it-it/Img/vit-legend.png)

Quando mostri viste correlate nelle informazioni, puoi aiutare il pubblico a interagire con i dati a un livello più profondo, massimizzando al contempo lo spazio disponibile per la vista corrente.

## Suggerimenti e note sull’utilizzo e la configurazione di Vista in Informazioni

- Puoi utilizzare i fogli di lavoro per creare una Vista in Informazioni, ma non dashboard o storie.
- Una Vista in Informazioni è un’immagine statica di una vista di destinazione, non un foglio interattivo. Una Vista in Informazioni non può avere una propria Vista in Informazioni.
- Per creare una Vista in Informazioni, devi disporre di una visualizzazione del foglio di lavoro di _origine_ e del foglio di lavoro di _destinazione_. Dovrai creare una vista di destinazione per renderla disponibile nell’editor delle informazioni.
- Utilizza uno schema di denominazione standard per i fogli di destinazione che desideri mostrare nel riquadro di informazioni, ad esempio Informazioni: _Nome della vista_. L’utilizzo di uno schema di denominazione standard consente di tenere traccia delle viste utilizzate nelle informazioni.
- Per la vista di destinazione, considera le dimensioni dei dati della vista e della modalità di visualizzazione della vista nel riquadro delle informazioni. Potrai specificare le dimensioni della Vista in Informazioni quando viene configurata, ma devi verificare la modalità di visualizzazione e apportare modifiche alla vista prima di pubblicarla.
    
    Tieni presente che la vista di destinazione viene mostrata nel contesto della vista di origine. Mantenere la vista di destinazione semplice può aiutare a migliorare le prestazioni e a ridurre il carico intermittente.
- Se fai clic su Mostra nel foglio di origine e modifichi la struttura della vista, tutte le modifiche apportate alle informazioni, inclusi i riferimenti della Vista in Informazioni, verranno reimpostate. Sarà necessario riconfigurare la Vista in Informazioni.
- Un foglio di destinazione può essere richiamato da una sola Vista in Informazioni in un foglio di origine alla volta, poiché i filtri vengono applicati direttamente al foglio di riferimento. Quando un foglio è già utilizzato come foglio di destinazione in un riquadro di informazioni, diventa non disponibile per la selezione nell’editor delle informazioni.
- Per impostazione predefinita, la Vista in Informazioni è filtrata su _Tutti i campi_, che considera tutti i campi nella vista (al livello più specifico di dettaglio) durante l’identificazione dei record corrispondenti. Puoi modificare il livello di dettaglio per la Vista in Informazioni definendo un filtro _Campi selezionati_, analogamente al filtro **Campi selezionati** in Azioni filtro. Per i dettagli, consulta [Creare azioni di evidenziazione avanzate](https://help.tableau.com/current/public/desktop/it-it/actions_highlight_advanced.htm).
    
    Il filtraggio su _Campi selezionati_ non funziona tra diverse origini dati. Se le viste di origine e di destinazione utilizzano origini dati diverse, il filtro in base a _Tutti i campi_ rileva automaticamente i campi in comune (se condividono lo stesso alias) e filtra in base a questi. Il filtraggio su _Campi selezionati_, tuttavia, non funzionerà.