---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a886ccafc692f5f38d03564cf7024b65891d3c8244e5c3a8bf3b5342652362c
title: Organizzare e personalizzare i campi nel riquadro Dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/datafields_dwfeatures.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/datafields_dwfeatures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94d0c0198c032c1d584e8230408a20d80339613c8a297cb1c2e06bedf77e78fa
description: Organize and customize fields in the Data pane using folders, sorting, and search.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Organizzare e personalizzare i campi nel riquadro Dati

Il riquadro Dati include molte funzionalità per organizzare e personalizzare la semantica delle origini dati.

Le opzioni di raggruppamento e ordinamento sono disponibili solo per le origini dati relazionali, non per i cubi (origini dati multidimensionali).

## Organizzare il riquadro Dati

Per impostazione predefinita, le origini dati a tabella singola utilizzano il raggruppamento per cartella. Per impostazione predefinita, le origini dati a più tabelle raggruppano i campi in base alla tabella da cui provengono.

Il raggruppamento per cartella ti consente di decidere manualmente come organizzare i campi.

Il raggruppamento per tabella riunisce le dimensioni e le misure sotto la rispettiva tabella. Questa struttura è utile quando campi con nomi simili sono presenti in più tabelle.

Indipendentemente dall’impostazione predefinita, puoi passare dal raggruppamento per tabella dell’origine dati al raggruppamento per cartella.

> [!TIP]
> 
> **Suggerimento**: puoi passare dal raggruppamento per cartella al raggruppamento per tabella in qualsiasi momento. Tutte le informazioni sulle cartelle vengono mantenute.

### Raggruppare per cartella

Gli elementi nel riquadro Dati come campi, parametri e insiemi possono essere raggruppati manualmente in cartelle.

- Apri il menu del riquadro Dati (sotto le origini dati) e seleziona **Raggruppa per cartella**.

![Menu del riquadro Dati con le opzioni di raggruppamento e ordinamento](/tableau/current/it-it/pro/desktop/it-it/Img/dw_data_pane_menu.png)

- In alternativa, fai clic con il pulsante destro del mouse su un campo nel riquadro Dati e seleziona **Raggruppa per** > **Cartella**.

![Menu del campo con l’opzione di raggruppamento](/tableau/current/it-it/pro/desktop/it-it/Img/dw_group_by_folder.png)

**Nota**: molti dei menu di scelta rapida nel riquadro Dati cambiano a seconda del modo in cui vengono aperti. Se il menu non contiene l’elemento che stai cercando, prova ad aprirlo da un’altra posizione. È accessibile facendo clic con il pulsante destro del mouse su un campo, facendo clic con il pulsante destro del mouse su uno spazio vuoto nel riquadro Dati o utilizzando il menu a discesa accanto alla barra di ricerca.  
  
Alcune opzioni vengono visualizzate o risultano non disponibili in base ad altre impostazioni (come Crea cartella).

Prima che vengano impostate le cartelle, tutti i campi sono elencati insieme alle dimensioni in alto e alle misure in basso.

### Creare cartelle

Dopo aver impostato l’opzione Raggruppa per su Cartella, crea le cartelle.

1. Nel riquadro Dati, seleziona i campi che desideri raggruppare e fai clic con il pulsante destro del mouse (o fai clic con il pulsante destro del mouse su un’area vuota nel riquadro Dati).
2. Seleziona Cartelle > **Crea cartella**.
3. Quando richiesto, assegna un nome alla nuova cartella.

Le cartelle vengono ordinate alfabeticamente nel riquadro Dati. È possibile anteporre un numero al nome di una cartella per fare in modo che venga elencata in un ordine specifico.

### Aggiungere campi alle cartelle

Dopo aver creato la struttura delle cartelle, è il momento di inserire i campi nelle cartelle.

- Trascina un campo sul nome della cartella. Se la cartella viene espansa, puoi trascinare il campo nell’area generale della cartella.

![Una cartella evidenziata e i relativi campi, nel riquadro Dati](/tableau/current/it-it/pro/desktop/it-it/Img/dw_drag_to_folder.png)

- In alternativa, fai clic con il pulsante destro del mouse su un campo, seleziona **Cartella** > **Aggiungi a cartella**, quindi scegli la cartella desiderata.

![Menu contestuale espanso da un campo, con evidenziata l’opzione per l’aggiunta alla cartella.](/tableau/current/it-it/pro/desktop/it-it/Img/dw_add_to_folder.png)

I campi possono essere presenti in una sola cartella, ma puoi duplicare (fai clic con il pulsante destro del mouse > Duplica) un campo che vuoi rendere disponibile in più di una cartella.

## Ordinare i campi nel riquadro Dati

Indipendentemente dal fatto che siano raggruppati per tabella o per cartella, puoi configurare l’ordinamento dei campi. Queste opzioni **Ordina per** sono disponibili anche nel menu del riquadro Dati.

![Menu del riquadro Dati con le opzioni di raggruppamento e ordinamento](/tableau/current/it-it/pro/desktop/it-it/Img/dw_data_pane_menu.png)

Puoi eseguire l’ordinamento secondo una delle seguenti opzioni:

- Ordina per nome. Elenca le dimensioni e le misure in ordine alfabetico in base ai relativi alias dei campi.
- Ordina per ordine origine dati. Elenca le dimensioni e le misure nell’ordine in cui sono elencate nell’origine dati sottostante.

## Trovare i campi

Puoi filtrare il riquadro Dati in modo che mostri solo determinati tipi di campi. Seleziona l’icona Filtra per accanto alla casella di ricerca per visualizzare l’elenco di opzioni selezionabili: dimensioni, misure, calcoli o campi con commenti. Cancella il filtro utilizzando la X nella casella di ricerca.

![Menu Filtra per con le quattro opzioni](/tableau/current/it-it/pro/desktop/it-it/Img/dw_filter_by.png)

### Cercare un campo

Puoi cercare elementi come campi, cartelle o gerarchie nel riquadro Dati.

1. Fai clic nella barra di ricerca nella parte superiore del riquadro Dati sotto le origini dati.
2. Mentre digiti nella casella di ricerca, il contenuto del riquadro Dati viene filtrato per mostrare gli elementi che contengono la stringa digitata.

![Riquadro Dati con testo immesso nel campo di ricerca del filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/dw_field_type_search.png)

4. Usa i prefissi in **Filtra per** per limitare la ricerca a tipi specifici di campi: ad esempio, digita "D:" prima di cercare "nome" per restituire solo le dimensioni che contengono la stringa "nome".

- **C:** per i calcoli
- **D:** per le dimensioni
- **M:** per le misure
- **F:** per i campi con commenti

## Trovare un campo nel riquadro Dati

Da un campo nella vista, puoi facilmente individuare lo stesso campo nel riquadro Dati. Può risultare utile quando devi lavorare su un campo specifico in un lungo elenco di campi o quando i campi hanno nomi simili.

Per trovare un campo nel riquadro Dati:

1. Fai clic con il pulsante destro del mouse sul campo nella vista per aprire il menu a discesa
2. Seleziona **Trova nel riquadro Dati**

Il campo nel riquadro Dati viene evidenziato così com'è quando si fa clic su di esso.

![Il menu a discesa per il campo Genere e lo stesso campo evidenziato nel riquadro Dati](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_find-in-data-pane.png)

## Rinominare campi

Puoi rinominare i campi nel riquadro Dati. Ad esempio, rinomina un campo dell’origine dati denominato Segmento cliente in Segmento business in Tableau. La ridenominazione di un campo non implica la modifica del nome del campo nell’origine dati sottostante, ma solo di quanto visualizzato in Tableau. Il nome del campo modificato viene salvato con la cartella di lavoro e quando si esporta l’origine dati. Puoi rinominare qualsiasi tipo di campo: dimensioni, misure, insiemi o parametri.

### Rinominare un campo

1. Fai clic sul nome del campo nel riquadro Dati e tieni premuto il pulsante del mouse finché il nome del campo non viene visualizzato in una casella di modifica:
    
    ![Rinominare un campo.](/tableau/current/it-it/pro/desktop/it-it/Img/field_rename.gif)
    
    Puoi inoltre premere F2 o Ctrl + Invio per rendere modificabile il nome del campo.
2. Digita il nuovo nome per il campo e premi Invio.

Il campo viene visualizzato con il nuovo nome nel riquadro Dati.

### Ripristinare il nome campo predefinito

Per ripristinare il nome di un campo, fai clic sul nome del campo nel riquadro Dati e tieni premuto il pulsante del mouse finché il nome non viene visualizzato nella casella. A destra del campo di modifica è presente una piccola freccia circolare su cui puoi fare clic per ripristinare il nome del campo dell’origine dati originale:

![Rinominare un campo.](/tableau/current/it-it/pro/desktop/it-it/Img/field_rename2.gif)

Per ripristinare i nomi di più campi presenti nell’origine dati originale, selezionali tutti, fai clic con il pulsante destro del mouse e quindi seleziona Reimposta nomi.

## Combinare i campi

Combinando i campi puoi creare un prodotto incrociato di elementi di dimensioni diverse. Puoi combinare le dimensioni se desideri codificare una vista dati utilizzando più dimensioni.

Per combinare i campi, seleziona più dimensioni nel riquadro Dati e quindi fai clic con il tasto destro del mouse (Ctrl+clic su Mac) sui campi e selezionare Crea > Campo combinato.

**Nota:** per le origini dati (multidimensionali) del cubo, devi selezionare livelli da diverse gerarchie. In Tableau, le origini dati cubo sono supportate solo per Windows.

Le selezioni riportate nell’esempio creeranno un nuovo campo formato dalle dimensioni Categoria e Sottocategoria.

![Menu a discesa con l’opzione per creare un campo combinato selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/Combine_fields_menu.png)

Le due dimensioni vengono combinate in una nuova dimensione. Il nome del campo viene creato automaticamente dai nomi dei campi originali. Fai clic con il tasto destro del mouse (Ctrl+clic su Mac) sul nuovo campo e seleziona Rinomina per modificare il nome.

Quando utilizzi il nuovo campo in una vista, viene creata un’intestazione per ogni combinazione delle due dimensioni originali. Ad esempio, la vista seguente mostra gli elementi dei campi Categoria e Sottocategoria combinati.

![Foglio che mostra i dati di vendita per regione e categoria di prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/groups16.png)

**Nota:** per le origini dati cubo, per mostrare il nome completo, fai clic con il pulsante destro del mouse nel campo combinato nel riquadro Dati e seleziona Qualifica nomi dei membri.

## Nascondere o mostrare i campi

Puoi nascondere o mostrare in modo selettivo i campi nel riquadro Dati.

- **Per nascondere un campo**: fai clic con il pulsante destro del mouse (Ctrl+clic su un Mac) sul campo e seleziona Nascondi.
- **Per mostrare i campi nascosti**: seleziona Mostra campi nascosti nel menu del riquadro Dati. I campi nascosti vengono quindi visualizzati nel riquadro Dati con un'icona nascosta ![](/tableau/current/it-it/pro/desktop/it-it/Img/mfr_icon_hidden.png "icona nascosta").
- **Per mostrare un campo**: mostra i campi nascosti, quindi fai clic sull'icona per mostrare il campo.
- **Per nascondere tutti i campi inutilizzati**: seleziona Nascondi tutti i campi inutilizzati nel menu del riquadro Dati per nascondere rapidamente tutti i campi non utilizzati nella cartella di lavoro.

![freccia di elenco a discesa evidenziata accanto al campo di ricerca nel riquadro Dati, con il menu espanso e l’opzione Mostra campi nascosti evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/dw_unhide.png)

**Nota:** nascondere i campi può essere un buon modo per ridurre le dimensioni di un file di estrazione dati in quanto i campi nascosti vengono esclusi automaticamente dall’estrazione.

## Aggiungere campi calcolati al riquadro Dati

Puoi creare campi calcolati che verranno visualizzati nel riquadro Dati. Questi nuovi campi calcolati possono essere utilizzati come qualsiasi altro campo. Seleziona Crea campo calcolato nel menu del riquadro Dati. In alternativa, seleziona Analisi > Crea campo calcolato.

![Creare un campo calcolato.](/tableau/current/it-it/pro/desktop/it-it/Img/field_createcalcfield.gif)

## Altri articoli in questa sezione