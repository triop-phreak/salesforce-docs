---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebcb868c50ee362c6931c802e3c8f2cb822c8c87619aa64c6edb27f72a0b3fe9
title: Authoring delle viste per l’accessibilità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/accessibility_create_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3349e0e5baac84cb00b4f27de07307e8c0e8361639e109f9b046c8115167ecb5
description: Author and publish WCAG-compliant accessible views in Tableau, including descriptive alt text and titles.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Authoring delle viste per l’accessibilità

In questo articolo vengono fornite ulteriori informazioni sulle linee guida per la progettazione illustrate nelle [Best practice per la progettazione di viste accessibili](https://help.tableau.com/current/pro/desktop/it-it/accessibility_best_practice.htm) e sui passaggi su come crearle in Tableau Desktop.

## Passaggi generali

In qualità di autore del contenuto, puoi creare viste in linea con le Linee guida per l’accessibilità dei contenuti Web (WCAG) eseguendo le seguenti operazioni generali:

**Fase 1:** crea le viste seguendo le procedure consigliate per l’accessibilità.

**Fase 2:** pubblica le viste in Tableau Server o Tableau Cloud (versione 10.2 e successive).

**Fase 3:** condividi il collegamento per consentire agli utenti di accedere ai contenuti in Tableau Cloud o Tableau Server oppure incorpora le viste in una pagina Web.

La creazione di viste in base alle linee guida previste delle procedure consigliate può renderle maggiormente accessibili: vengono gestite dalle utilità per la lettura dello schermo come immagini con un titolo e una descrizione.Gli utenti potranno utilizzare la navigazione tramite tastiera per aprire il riquadro Visualizza dati e accedere ai dati sottostanti per la vista.

## Crea le viste

Molti dei principi che si applicano alla creazione di viste efficaci in Tableau valgono anche per la creazione di viste accessibili.La differenza principale nella creazione di viste accessibili consiste nel fatto che devi fornire sempre altri tipi di codifica degli indicatori quando utilizzi il colore nella vista.Inoltre, devi utilizzare il testo più diffusamente per fornire contesto per la vista e i relativi indicatori.

### Resta sul semplice

Rimani sul semplice quando crei viste accessibili.La semplicità consente di vedere più facilmente le relazioni e le intersezioni nei dati.

Come puoi rendere una vista più semplice?Evidenzia solo i dati più importanti e rilevanti.Riduci il numero di indicatori nella vista in modo da mostrare solo quelli necessari.Limita il livello di dettaglio e la granularità nella vista per prevenire il sovraccarico cognitivo.

Quando progetti le viste, tieni presente che gli utenti accederanno ai dati sottostanti nella vista.I dati inclusi nella vista vengono letti delle utilità per la lettura dello schermo nella scheda Riepilogo del riquadro Dati della vista.

Linee guida che supportano la semplicità:

- [Limita il numero di indicatori nella vista](#LimitMarks)
- [Orienta le viste per la leggibilità](#OrientForLegibility)
- [Limita il numero di colori e forme in una singola vista](#LimitColorsShapes)
- [Utilizza filtri per ridurre il numero di indicatori nella vista in un determinato momento](#UseFiltersInViews)

#### Limita il numero di indicatori nella vista

Mantieni il numero degli indicatori al di sotto di 1.000 per garantire che il rendering venga eseguito nel browser e non sul server.

**Nota**: le viste con rendering sul lato client possono essere più accessibili di quelle con rendering sul lato server.Per garantire che il rendering della vista incorporata venga eseguito nel browser, verifica che la vista contenga meno di 1.000 indicatori, inclusi gli elementi nelle legende e i filtri.

Puoi visualizzare il numero di indicatori in una vista durante la creazione della vista in Tableau Desktop (angolo inferiore sinistro della finestra).

Esempio di vista con troppi indicatori

Questo esempio mostra una vista con oltre 20.000 indicatori.La vista mostra un livello di dettaglio più granulare nei dati (rispetto all’aggregato).Sono state aggiunte alla vista più dimensioni (Regione, Categoria, Sottocategoria) e misure (Vendite, Profitti, Profitti per ordine e Rapporto profitti).Il nome del prodotto è nel Dettaglio, che aggiunge un indicatore per ogni prodotto incluso nell’insieme di dati.

![Visualizzazione con più di 2.000 indicatori](/tableau/current/it-it/pro/desktop/it-it/Img/access_toomanymarks.png)

**Esempio di vista con meno indicatori**

L’esempio seguente mostra una vista più accessibile (meno di 100 indicatori).I dati sono aggregati e mostrano un livello di dettaglio meno granulare nei dati.Nella vista vengono utilizzate due dimensioni (Regione e Categoria prodotto) e una misura (Vendite).

Per maggiori dettagli su questi concetti, consulta [Aggregazione di dati in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm) e [In che modo le dimensioni influenzano il livello di dettaglio nella vista](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm#DimLOD).

![Visualizzazione con meno di 100 indicatori](/tableau/current/it-it/pro/desktop/it-it/Img/access_fewermarks.png)

Esistono diversi modi per limitare il numero di indicatori:

- Crea viste di dati aggregati anziché mostrare livelli di dettaglio più granulari nella vista.Non inserire dimensioni contenenti migliaia di valori nello spazio **Dettaglio** della scheda Indicatori.
- Se desideri utilizzare una dimensione in una gerarchia senza includerla nella vista, utilizza una copia di tale particolare dimensione.Copia il campo da utilizzare e crea la vista con la versione copiata della dimensione.
    
    In questo modo, gli utenti non potranno espandere la gerarchia nella vista incorporata, in modo da aumentare il numero degli indicatori nella vista incorporata e far eseguire la resa della vista sul server anziché dal browser.
    
    ![Processo del menu per duplicare una dimensione](/tableau/current/it-it/pro/desktop/it-it/Img/access_nonhierarch_dimension.png)
    
    1. Fai clic con il pulsante destro del mouse su una dimensione nella gerarchia, quindi seleziona Duplica.Verrà visualizzata una copia della dimensione.
    2. Fai clic con il pulsante destro del mouse sulla dimensione copiata, quindi seleziona Rinomina.Assegna alla dimensione copiata un nome univoco e significativo.Ora utilizza tale dimensione per creare la vista.
- Limita il numero di misure e dimensioni utilizzate per creare la vista.
    
    **Meno accessibile**: tre misure su Righe e quattro dimensioni su Colonne.Più campi creano una vista più complessa.
    
    ![Una vista complessa con quattro misure su Righe e tre dimensioni su Colonne](/tableau/current/it-it/pro/desktop/it-it/Img/access_toomanyfields.png)
    
    **Più accessibile**: due dimensioni su Colonne e una misura su Righe.Meno campi nella struttura della vista riducono il consumo cognitivo.
    
    ![Una vista semplificata con due dimensioni su Colonne e una misura su Righe](/tableau/current/it-it/pro/desktop/it-it/Img/access_fewerfields_cbpalette.png)

#### Orienta le viste per la leggibilità

Le etichette e le intestazioni orizzontali sono più facili da leggere rispetto alle etichette verticali.

**Meno accessibile**: in questo esempio il testo è visualizzato verticalmente.

![Un grafico a colonne con etichette verticali](/tableau/current/it-it/pro/desktop/it-it/Img/access_verticalmarklabels.png)

**Più accessibile**: in questo esempio è stato aggiunto spazio alla vista per consentire la visualizzazione orizzontale del testo.

![Un grafico a colonne con etichette orizzontali](/tableau/current/it-it/pro/desktop/it-it/Img/access_horizontalmarklabels.png)

Per modificare l’orientamento della vista e delle relative intestazioni e delle etichette, puoi fare clic sul pulsante **Scambia** sulla barra degli strumenti oppure ridimensionare la vista per consentire più spazio per le etichette orizzontali.In questo esempio, la tabella è stata ridimensionata.Per informazioni dettagliate, vedi [Ridimensionare tabelle e celle](https://help.tableau.com/current/pro/desktop/it-it/formatting_resizetable.htm).

![Un grafico a colonne con l’icona di ridimensionamento visualizzata e ingrandita.](/tableau/current/it-it/pro/desktop/it-it/Img/access_resizeview.png)

#### Limita il numero di colori e forme in una vista

Se desideri visualizzare una dimensione in Colore o Forma, non utilizzare più di 10 colori e forme in una vista in modo che gli utenti possano distinguere ogni colore e forma e visualizzare gli schemi importanti.

**Non eseguire questa operazione**: nell’esempio seguente i colori della riga sono stati ripetuti dopo che il decimo indicatore è stato applicato al Tipo di prodotto.

![Un grafico a linee complesso con più di 10 indicatori, in cui i colori iniziano a ripetersi dopo 10 indicatori](/tableau/current/it-it/pro/desktop/it-it/Img/access_toomanyshapesandcolors.png)

**Esegui questa operazione:** nell’esempio seguente i filtri sono stati utilizzati per limitare il numero di indicatori che possono essere visualizzati contemporaneamente.Di conseguenza, il numero di colori e forme della vista non è mai superiore a dieci.

![Una vista con indicatori filtrati in modo che non vengano visualizzati più di 10 indicatori alla volta](/tableau/current/it-it/pro/desktop/it-it/Img/access_lessthan10marks.png)

#### Utilizzare filtri per ridurre il numero di indicatori in una vista

I filtri consentono di focalizzare il numero di indicatori nella vista esclusivamente su ciò che desideri che gli utenti vedano.Per maggiori informazioni sulla creazione di filtri, consulta [Filtra i dati dalle viste](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm).

Inoltre, puoi visualizzare le modalità di filtro seguenti per consentire agli utenti di controllare i dati contenuti nella vista.Le modalità di filtro che supportano viste maggiormente accessibili in Tableau sono:

- **Valore singolo (elenco)**: un filtro con pulsanti di opzione.Puoi selezionare una sola voce alla volta.Fornire ai tuoi utenti filtri a valore unico è un ottimo modo per ridurre il numero di indicatori nella vista.
- **Valori multipli (elenco)**: un filtro con un elenco di elementi (con caselle di controllo) che possono essere selezionati contemporaneamente.I filtri a valore multiplo consentono di visualizzare più indicatori contemporaneamente.
    
    ![Un elenco di valori singoli con pulsanti di opzione, seguiti da un elenco di valori multipli con caselle di controllo](/tableau/current/it-it/pro/desktop/it-it/Img/access_filters_list.png)
- **Valore singolo (a discesa)**: filtro con un elenco a discesa di elementi.Puoi selezionare una sola voce alla volta.Fornire ai tuoi utenti filtri a valore unico è un ottimo modo per ridurre il numero di indicatori nella vista.
- **Più valori (a discesa)**: filtro con un elenco a discesa di elementi che possono essere selezionati contemporaneamente.I filtri a valore multiplo consentono di visualizzare più indicatori contemporaneamente.
    
    ![Un elenco a discesa a valore singolo, seguito da un elenco a discesa a più valori con caselle di controllo](/tableau/current/it-it/pro/desktop/it-it/Img/access_filters_dropdown.png)

Per visualizzare un filtro, fai clic con il pulsante destro del mouse sul campo che desideri utilizzare come filtro e quindi seleziona Mostra filtro.

![Un sottomenu per Data ordine con l’opzione per visualizzare il filtro](/tableau/current/it-it/pro/desktop/it-it/Img/access_showfilter_date.png)

Per selezionare la modalità filtro, nel menu a discesa di un filtro seleziona un filtro Valore singolo (elenco), Valore singolo (elenco a discesa), Valori multipli (elenco) o Valori multipli (elenco a discesa).

![Menu a discesa con le opzioni evidenziate per elenco a valore singolo, elenco a discesa a valore singolo, elenco a più valori ed elenco a discesa a più valori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_selectfiltertype.png)

Per un Valore singolo (elenco) o Valore singolo (a discesa), puoi rimuovere l’opzione Tutto dal filtro.Nel menu a discesa per il filtro, seleziona Personalizza, quindi deseleziona l’opzione Mostra il valore "Tutto".

L’immagine seguente mostra l’opzione **Personalizza** in un filtro.

![Un menu a discesa di un filtro con un sottomenu per personalizzare, visualizzato con l’opzione per mostrare tutti i valori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_hideshowall.png)

Quando utilizzi più filtri in un foglio di lavoro, tieni presente quanto segue:

- Quando crei una vista, controlla lo zoom del browser fino al 200% per assicurarti che tutti i componenti della vista vengano visualizzati come previsto.
- Evita di posizionare orizzontalmente i filtri in un foglio di lavoro.Nelle istanze in cui la finestra del browser non è sufficientemente grande, i componenti della vista (ad esempio, i filtri) si sovrappongono con la visualizzazione.
- Non riposizionare i filtri dopo averli aggiunti alla vista.Se riposizioni i filtri o modifichi l’ordine, l’ordine delle schede potrebbe cambiare.

In questo esempio viene visualizzata una vista con un filtro Valore singolo (elenco) per la categoria Prodotto e un filtro Valori multipli (elenco) per la Data ordine prodotto.Il filtro Valore singolo (elenco) consente la visualizzazione di un solo tipo di prodotto alla volta (Tutto è nascosto).

![Una vista con un filtro elenco a valore singolo per la categoria Prodotto e un filtro elenco a valori multipli per la Data ordine prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/access_filtertolimitmarks.png)

### Mostra altro testo e rendilo utile

Nelle viste, assicurati di mostrare titoli, didascalie ed etichette dell’indicatore.Puoi modificare i titoli e le didascalie per fornire un contesto e dettagli che aiutano gli utenti a capire la vista.

- Presta particolare attenzione e costanza al nome che dai ad ogni oggetto nella vista.
- Fornisci del testo che spiega come sono correlati i componenti di una visualizzazione.
- Semplifica il testo per ridurre le ripetizioni.

Inoltre, puoi rinominare le misure e dimensioni nel riquadro Dati per verificare che i nomi dei campi nella vista siano significativi.

Di seguito sono riportati i diversi elementi di una vista che puoi visualizzare e modificare:

- **Titoli (foglio di lavoro, filtri e legende)**.Mostra i titoli per il foglio di lavoro, i filtri e le legende.Il testo del titolo predefinito è il nome del foglio o il nome del campo a cui fa riferimento il filtro o la legenda.Puoi modificare qualsiasi titolo per fornire maggior contesto.
- **Didascalie (in fogli di lavoro)**.Mostra la didascalia nel foglio di lavoro.Il testo della didascalia predefinito offre un riepilogo dell’elemento della vista.Puoi aggiungere questo testo per fornire un maggior contesto.
- **Etichette (scheda Indicatori, pulsante Etichetta)**.Per impostazione predefinita, le etichette non vengono visualizzate in una vista, pertanto devi selezionare l’opzione per mostrarle.

**Meno accessibile**: questo esempio mostra una vista con testo limitato.Molti elementi di testo non vengono visualizzati: la didascalia del foglio di lavoro, le etichette dell’indicatore, il titolo descrittivo e ulteriori informazioni sulla vista nella sezione Titolo.Inoltre, i titoli di filtro e legenda non sono stati modificati per fornire più contesto.

![Un grafico a bolle con testo limitato.](/tableau/current/it-it/pro/desktop/it-it/Img/access_lackoftext.png)

**Più accessibile**: questo esempio mostra la stessa vista con più elementi di testo per fornire maggiori dettagli e contesto.I titoli e le didascalie vengono visualizzati nel foglio di lavoro.Il titolo del foglio di lavoro è stato modificato in modo da includere il testo che descrive come vengono indicati i dati nella vista.La didascalia del foglio di lavoro include il testo di riepilogo predefinito generato automaticamente da Tableau.I titoli della legenda sono stati modificati per dare più senso a questa vista.Le etichette dell’indicatore mostrano i valori di Profitto in modo che gli utenti non debbano basarsi solo sul colore.

![Un grafico a bolle con l’aggiunta di titoli e didascalie per fornire dettagli.](/tableau/current/it-it/pro/desktop/it-it/Img/access_helptextbulbblechart.png)

Inoltre, puoi creare viste che mostrino solo testo, come in esempio di una vista Tabella di testo in cui sono visualizzati dati simili.

![Una tabella di testo con 6 colonne e un filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/access_table.png)

Per visualizzare e modificare i titoli e le didascalie per il foglio di lavoro

1. Seleziona Foglio di lavoro > Mostra titolo, quindi seleziona Foglio di lavoro > Mostra didascalia.
    
    ![Menu a discesa Foglio di lavoro con segni di spunta accanto a Mostra titolo e Mostra didascalia](/tableau/current/it-it/pro/desktop/it-it/Img/access_showtitlescaptions.png)
2. Nella casella Titolo nella parte superiore della vista, fai clic sul menu a discesa e quindi su **Modifica titolo**.
    
    ![Casella a discesa Titolo con l’opzione Modifica titolo evidenziata](/tableau/current/it-it/pro/desktop/it-it/Img/access_editworksheettitle.png)
    
    Digita il testo nell’area di testo e formattalo, quindi fai clic su **OK**.Puoi aggiungere del testo oltre a quello di markup oppure sostituirlo.
3. Nella casella Didascalia, fai clic sul menu a discesa e quindi su **Modifica didascalia**.
    
    ![Casella a discesa Didascalia con l’opzione Modifica didascalia evidenziata](/tableau/current/it-it/pro/desktop/it-it/Img/access_editcaption.png)
    
    Digita il testo nell’area di testo e formattalo, fai clic sul menu a discesa e quindi su **OK**.Puoi aggiungere del testo oltre a quello predefinito oppure sostituirlo.

Per mostrare le etichette dell’indicatore nella vista

- Fai clic su **Etichetta** nella scheda Indicatori, quindi su **Mostra etichette dell’indicatore.**
    
    ![Scheda Indicatori con il menu Etichetta espanso e la casella Mostra etichette indicatori selezionata](/tableau/current/it-it/pro/desktop/it-it/Img/access_showmarklabels.png)

Per modificare i nomi dei campi nel riquadro Dati

1. Fai clic con il pulsante destro del mouse sulla dimensione o misura, quindi scegli **Rinomina**.
    
    ![Menu di opzioni di un campo che mostra l’opzione per rinominare il campo.](/tableau/current/it-it/pro/desktop/it-it/Img/access_renamefield.png)
2. Modifica il nome e premi Invio.
    
    Per maggiori dettagli, consulta [Rinomina campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_dwfeatures.htm#Rename).

Per modificare i titoli del filtro o della legenda

Il testo associato alle legende e ai filtri deve descrivere chiaramente lo scopo.Modifica i titoli per i filtri e le legende per indicare la funzione.Fai riferimento ai filtri in base al nome in qualsiasi istruzione fornita nel titolo o nella didascalia del foglio di lavoro.

1. Fai clic sul menu a discesa per il filtro, quindi fai clic su Modifica titolo.
    
    ![Menu a discesa di un filtro che mostra l’opzione per modificare il titolo del filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/access_editfiltertitle.png)
2. Modifica il testo, quindi seleziona **OK**.
    
    ![Casella di modifica della formattazione del titolo con le opzioni per modificare titolo, carattere, dimensione e stile del carattere.](/tableau/current/it-it/pro/desktop/it-it/Img/access_editfiltertitle2.png)

#### Dimensione del carattere  

Aumentare la dimensione del carattere del testo può renderlo più accessibile.Seleziona Formato > Cartella di lavoro per modificare le dimensioni predefinite del testo per l’intera cartella di lavoro.Per maggiori informazioni, consulta [Formatta il lavoro](https://help.tableau.com/current/pro/desktop/it-it/formatting.htm).  
  
![Menu di formattazione della cartella di lavoro in Tableau](/tableau/current/it-it/pro/desktop/it-it/Img/access_wkbkformat1.png)![Menu per il formato dei caratteri a livello di cartella di lavoro in Tableau Desktop](/tableau/current/it-it/pro/desktop/it-it/Img/access_wkbkformat2_defaults.png)  

Puoi anche modificare la dimensione del carattere a livello di foglio di lavoro.

### Modifica il testo alternativo per renderlo più descrittivo (Tableau Cloud e Tableau Desktop)

A partire da Tableau Cloud 23.2 e Tableau Desktop 23.3, puoi personalizzare il testo alternativo generato automaticamente da Tableau per renderlo più descrittivo e significativo per i destinatari.Il testo alternativo descrive l’aspetto o la funzione delle immagini nelle pagine Web e viene letto ad alta voce dalle utilità per la lettura dello schermo.Viene implementato all’interno del codice di una pagina Web e non viene mostrato nella visualizzazione.

In una dashboard è possibile accedere all’editor del testo alternativo tramite il menu di scelta rapida.

1. Tocca la visualizzazione per selezionarla, espandi il menu Altre opzioni, quindi seleziona Accessibilità.
2. Aggiorna il testo alternativo nella casella della descrizione del testo alternativo, quindi seleziona OK.  
      
    ![Processo nella dashboard per aggiungere il testo alternativo a una visualizzazione](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_dashboard_alttext.gif)

In un foglio di lavoro puoi accedere all’editor del testo alternativo tramite la barra degli strumenti o il riquadro Guida ai dati.

Dalla barra degli strumenti:  

1. Seleziona Foglio di lavoro, quindi Accessibilità.
2. Aggiorna il testo alternativo nella casella della descrizione del testo alternativo, quindi seleziona OK.

Dal riquadro Guida ai dati:

1. In modalità di authoring, apri il riquadro Guida ai dati facendo clic sull’icona Guida ai dati ![Icona Guida ai dati, rappresentata da un cartello di indicazione stradale.](/tableau/current/it-it/pro/desktop/it-it/Img/dataguideicon.png).
2. In Accessibilità seleziona Modifica testo alternativo.  
      
    ![Casella Accessibilità nel riquadro Guida ai dati per la modifica del testo alternativo](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_alttext.png)
3. Aggiorna il testo alternativo nella casella della descrizione del testo alternativo, quindi seleziona OK.

**Nota:** devi essere in modalità di authoring per modificare il testo alternativo.Se non hai accesso alla Guida ai dati, verifica con l’amministratore.La Guida ai dati potrebbe essere stata nascosta per la tua organizzazione.

## Controllare gli annunci relativi agli indicatori

Puoi scegliere quali informazioni vengono lette dalle utilità per la lettura dello schermo quando un utente si sposta tra gli indicatori in una vista.In questo modo puoi personalizzare il livello di dettaglio e offrire un’esperienza più personalizzata al tuo pubblico.

### Annunciare i metadati degli indicatori (impostazione predefinita)

Per impostazione predefinita, le utilità per la lettura dello schermo annunciano i metadati degli indicatori, che includono i nomi dei campi e i valori corrispondenti per l’indicatore selezionato.Grazie a questa impostazione i dati risultano accessibili anche se non hai configurato il riquadro delle informazioni per la vista.

### Annunciare il contenuto del riquadro delle informazioni

Puoi modificare questa impostazione in modo che l’utilità per la lettura dello schermo annunci il contenuto del riquadro delle informazioni anziché i metadati non elaborati.Questa è spesso la scelta migliore se hai personalizzato il riquadro informazioni per offrire una narrazione o un contesto specifico più facile da comprendere rispetto a un elenco di campi.

Ad esempio, gli annunci del riquadro delle informazioni sono più facilmente comprensibili per le viste mappa.I metadati delle mappe spesso includono le coordinate di latitudine e longitudine, che possono essere difficili da seguire se letti ad alta voce dalle tecnologie assistive.Anche se non hai personalizzato le informazioni, la selezione di questa opzione garantisce in genere un’esperienza più leggibile e significativa per gli utenti delle mappe.

In un foglio di lavoro puoi modificare il testo letto ad alta voce dall’utilità per la lettura dello schermo tramite la barra degli strumenti o il riquadro Guida ai dati.

Dalla barra degli strumenti:  

1. Seleziona Foglio di lavoro, quindi Accessibilità.
2. Seleziona la casella accanto a Utilizza le informazioni dell’indicatore per il testo alternativo sugli indicatori, quindi seleziona OK.  
      
    ![Finestra di dialogo di accessibilità che mostra le opzioni per personalizzare il testo alternativo della visualizzazione e una casella di controllo per utilizzare le informazioni dell’indicatore per il testo alternativo sugli indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_mark_tooltips.png)

Dal riquadro Guida ai dati:

1. In modalità di authoring, apri il riquadro Guida ai dati facendo clic sull’icona Guida ai dati ![Icona Guida ai dati, rappresentata da un cartello di indicazione stradale.](/tableau/current/it-it/pro/desktop/it-it/Img/dataguideicon.png).
2. In Accessibilità seleziona Modifica testo alternativo.
3. Seleziona la casella accanto a Utilizza le informazioni dell’indicatore per il testo alternativo sugli indicatori, quindi seleziona OK.

**Nota**: se l’opzione per l’utilizzo delle informazioni non è disponibile (disabilitata) nelle impostazioni di accessibilità, tali informazioni sono disabilitate per il foglio di lavoro.Per consentire alle tecnologie assistive di annunciare il contenuto del riquadro delle informazioni, devi prima abilitare le informazioni per la visualizzazione.

## Utilizzare i colori con attenzione e creare contrasto

Sono disponibili diverse tavolozze di colore a seconda del tipo di campo inserito in Colore nella scheda Indicatori.Per qualsiasi tavolozza di colori usata, assicurati di fornire abbastanza contrasto e di assegnare colori che differiscono l’uno dall’altro in termini di luminosità.

- Per le dimensioni (discrete), è consigliabile utilizzare la tavolozza Daltonici.Potresti dover regolare i colori assegnati a valori di dimensione diversi.Prova a fornire un contrasto sufficiente e ad assegnare colori diversi l’uno dall’altro nella gamma luce-buio.Per la monocromia, prova la tavolozza **Grigi di Seattle** con **Colore a incrementi** impostato su 5.
- Per le misure (continue), prova la tavolozza Blu o Arancione-blu divergenti con l’opzione Colore a incrementi impostato su 5.Potresti dover modificare il numero di passaggi utilizzati.Per la monocromia, prova la tavolozza **Grigio** con **Colore a incrementi** impostato su 5.

Per il colore del testo, le linee guida generali indicano che la presentazione visiva del testo e delle immagini ha un rapporto di contrasto di almeno 4,5:1 (testo grande 3:1).La formattazione predefinita del colore di Tableau segue i rapporti di contrasto previsti.Puoi utilizzare uno strumento di [analisi del contrasto](https://www.paciellogroup.com/resources/contrastanalyser/) per verificare le proporzioni del contrasto dei colori e degli sfondi.

**Importante**: quando utilizzi il colore nella vista, devi inoltre fornire altri tipi di codifica per gli indicatori, ad esempio etichette, dimensioni, forma e posizione.Non affidarti solo al colore per comunicare le differenze tra gli indicatori.

#### Dimensione su Colore

**Meno accessibile**: questa vista mostra un esempio di dimensione discreta posizionata su Colore, impostata sulla tavolozza Tableau 20.Il percorso della linea fornisce informazioni utili sulla posizione, ma i colori non specificano la distinzione tra gli indicatori di linea.

![Una vista con una dimensione discreta posizionata su Colore nella scheda Indicatori, impostata sulla tavolozza Tableau 20](/tableau/current/it-it/pro/desktop/it-it/Img/access_confusingcolor.png)

**Più accessibile**: nell’esempio successivo viene utilizzata la tavolozza Daltonici.La forma viene utilizzata anche per rafforzare cosa viene visualizzato in colore.

![Una vista con una dimensione discreta posizionata su Colore nella scheda Indicatori, impostata sulla tavolozza Daltonici.La dimensione è anche posizionata su una forma per rafforzare cosa viene visualizzato in colore.](/tableau/current/it-it/pro/desktop/it-it/Img/access_lessthan10marks.png)

#### Misura su Colore

**Meno accessibile**: questa vista mostra un esempio di misura continua posizionata su Colore, impostata sulla tavolozza Blu marino con colori sfumati.La vista non fornisce un contrasto sufficiente tra i colori e non c’è abbastanza contrasto anche in termini di luminosità.L’uso delle dimensioni aiuta questa vista, ma questa tavolozza di colori può rendere difficile per le persone con problemi di vista distinguere le differenze di contrasto tra gli indicatori.

![Un grafico a bolle che utilizza la tavolozza Blu-verde acqua.](/tableau/current/it-it/pro/desktop/it-it/Img/access_bubble_notgoodcolor.png)

**Più accessibile**: questa vista utilizza la tavolozza divergente Arancione-blu con colori a gradini.Questa tavolozza fornisce un contrasto migliore tra gli indicatori.

![Un grafico a bolle che utilizza la tavolozza Arancione-blu divergenti con colori a incrementi.](/tableau/current/it-it/pro/desktop/it-it/Img/access_bubble_goodcolor.png)

Per selezionare una tavolozza

Affinché questa opzione sia disponibile, devi disporre di una misura o dimensione su Colore nella vista.

1. Fai clic su **Colore** nella scheda Indicatori, quindi su Modifica colori.
2. Per selezionare la Tavolozza dei colori, fai clic sulla freccia a discesa e seleziona la tavolozza.
    
    In questo esempio viene illustrata la selezione della tavolozza Daltonici.
    
    ![La tavolozza Daltonici mostrata nel menu Modifica colori della scheda Indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_colorblindpalette.png)
    
    Per la tavolozza Daltonici, fai clic su **Assegna tavolozza**, quindi fai clic su OK.Altrimenti, fai clic su **OK**.
    
    Per modificare il colore di un valore:
    
    1. Fai clic su un valore a sinistra, sotto Seleziona elemento dati.
    2. Fai clic su un nuovo colore nella tavolozza a destra.Posiziona il puntatore del mouse su un campione per identificare il colore.Ripeti l’operazione per tutti i valori che desideri modificare.
    3. Fai clic su OK per uscire dalla finestra di dialogo Modifica colori.
    
    Nell’esempio seguente viene illustrata la tavolozza divergente Arancione-blu con colore a gradini impostato su 5.
    
    ![Tavolozza Arancione-blu divergenti con colore a incrementi impostato su 5.](/tableau/current/it-it/pro/desktop/it-it/Img/access_orangebluepalette.png)
3. Per la tavolozza Daltonici, fai clic su **Assegna tavolozza**, quindi fai clic su OK.Altrimenti, fai clic su **OK**.
    
    Per informazioni sui colori e le tavolozze, vedi [Proprietà colore](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties.htm#ColorProp).

### Fornisci segnali visivi oltre il colore: posizione, dimensione e forma

Quando utilizzi i colori per i valori dei campi, devi inoltre fornire altri tipi di codifica per gli indicatori, [come etichette](#UseText), posizione, dimensioni e forma.Utilizza la posizione, le dimensioni o la forma per i valori dello stesso campo per rafforzare le differenze tra gli indicatori.Questi meccanismi comunicano tutte le informazioni relative ai dati agli utenti.

Se utilizzi il colore per visualizzare i valori di misure o dimensioni, assicurati di fornire un contrasto di luminosità sufficiente per i colori assegnati a indicatori diversi.

**Meno accessibile**: questo esempio mostra lo stesso vettore di dispersione senza utilizzare colori, forma o dimensioni per creare il contrasto.La posizione degli indicatori fornisce informazioni significative, ma la vista potrebbe utilizzare più segnali visivi.

![Grafico a dispersione senza l’utilizzo di colori, forma o dimensioni per creare contrasto](/tableau/current/it-it/pro/desktop/it-it/Img/access_suboptimal_scatterplot.png)

**Più accessibile**: questo esempio mostra un campo calcolato denominato Quadrant in cui viene utilizzato il colore e la forma.Posizione, colore e forma vengono utilizzati per distinguere ciascun indicatore.Gli assi specificano anche la posizione dell’indicatore e il significato.

![Grafico a dispersione senza l’utilizzo di colori, forma o dimensioni per creare contrasto e un asse utilizzato per specificare la posizione.](/tableau/current/it-it/pro/desktop/it-it/Img/access_scatterplotstructure.png)

### Metti tutto insieme

Questo esempio mostra come il testo, la forma, il colore e le dimensioni possano collaborare tutti insieme per creare una vista accessibile.Le vendite sono rappresentate dalle dimensioni di ogni cerchio (indicatore).Il profitto è rappresentato da colore e testo.Il titolo e la didascalia per la vista sono visualizzati e sono stati modificati per fornire più contesto.I titoli di filtro e la legenda sono stati modificati per fornire più contesto.

![Grafico a bolle in cui il testo, la forma, il colore e le dimensioni collaborano per creare una vista accessibile.](/tableau/current/it-it/pro/desktop/it-it/Img/access_allinone.png)

## Istruzioni passo a passo: da meno accessibile a più accessibile

Rendi una vista più accessibile.I dati in questa vista iniziale hanno un livello più dettagliato e una struttura che potrebbe contribuire a un sovraccarico cognitivo con un’utilità per la lettura dello schermo.

![Grafico a barre orizzontale con numerosi indicatori, testo minimo e contrasto cromatico minimo.](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_originalview.png)

Questa vista è progettata per mostrare le vendite totali per ogni regione di vendita insieme al rapporto di profitto per determinare quali tipi di prodotti vengono venduti bene ma non sono realmente redditizi.Vengono visualizzati anche Profitto e Profitto per ordine.

Le modifiche verranno apportate [in base ai concetti e alle procedure](#BuildAccViews) consigliate mostrate in precedenza in questo articolo.

### Passo 1: riduci il livello di dettaglio nella vista.

Poiché la dimensione del Nome prodotto è su Dettaglio, ogni prodotto nell’insieme di dati viene rappresentato con un indicatore nella vista.

- Rimuovi il Nome prodotto da Dettaglio.Questa modifica riduce il numero degli indicatori nella vista da oltre 20.000 a 272.

La riduzione del numero di indicatori nella vista consente di garantire la resa della vista incorporata nel browser anziché nel server.

![Grafico a barre orizzontale con 272 indicatori](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_limitdetail.png)

### Passo 2: crea una vista più aggregata dei dati.

1. Riduci il numero di misure nelle Colonne e il numero di dimensioni nelle Righe.
2. Rimuovi Regione (puoi utilizzare un filtro per Regione).Il numero di indicatori diventa 68.
3. Sostituisci la Categoria e la Sottocategoria (entrambe le dimensioni che fanno parte della gerarchia del prodotto) con copie (non incluse in una gerarchia) che sono state rinominate Categoria prodotto e Tipo prodotto.Rimuovi il filtro Sottocategoria.
    
    In questo modo, gli utenti non potranno espandere la gerarchia nella vista incorporata, in modo che il numero di indicatori presenti nella vista e il risultato vengano resi nel browser anziché nel server.

![Grafico a barre orizzontale con 68 indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_limitdimensions.png)

La vista è già più aggregata e semplificata, ma andiamo avanti.

- Sposta il Profitto, il Profitto per ordine e il Rapporto profitto dallo spazio Colonne a **Informazioni**.

Il numero di indicatori è ora 17.I dettagli sottostanti nei dati saranno ancora disponibili nella finestra Visualizza dati, ma il numero ridotto degli indicatori assicura che la vista sarà più accessibile perché ne verrà eseguito il rendering nel browser.

![Grafico a barre orizzontale con 17 indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_limitmeasures.png)

### Passo 3: controlla le impostazioni della tavolozza dei colori.

La tavolozza è impostata su divergente Arancione-blu.

- Imposta **colore a gradini** su 5.

![Grafico a barre orizzontale con 17 indicatori che utilizza una tavolozza Arancione-blu divergenti con colore a incrementi impostato su 5.](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_steppedcolor.png)

### Passo 4: aggiorna e mostra il testo nella vista.

1. Modifica il Titolo affinché abbia senso nella nuova vista.
2. Mostra la Didascalia del foglio di lavoro.
3. Mostra le etichette dell’indicatore.
4. Trascina Rapporto profitto su Etichetta nella scheda Indicatori.
5. Modifica i titoli di filtro e legenda.

![Grafico a barre orizzontale con 17 indicatori che utilizza una tavolozza Arancione-blu divergenti con colore a incrementi impostato su 5 e titolo, etichetta degli indicatori e didascalie del foglio di lavoro.](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_text.png)

### Passo 5: apri la finestra Visualizza dati nella scheda Riepilogo.

Questo è il testo che le utilità per la lettura dello schermo leggono per questa vista.Le quattro misure sono incluse nei dati sottostanti per ogni tipo di prodotto.

![Scheda Riepilogo della finestra Visualizza dati che mostra una tabella dei dati sottostanti per una visualizzazione](/tableau/current/it-it/pro/desktop/it-it/Img/access_walkthru_viewdata_summary.png)

## Pubblica e condividi la vista

Dopo aver creato le viste, per renderle maggiormente accessibili, puoi eseguire le seguenti operazioni:

- Pubblica le viste in Tableau Server o Tableau Cloud e condividi il collegamento o incorpora la vista in una pagina Web accessibile.Per informazioni su come pubblicare una vista, consulta [Passaggi completi per pubblicare una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm).
- Verifica che gli utenti dispongano delle autorizzazioni necessarie per accedere alle viste e visualizzare i dati sottostanti nella finestra Visualizza dati.

### Pubblica su Tableau Public

Dopo aver creato la cartella di lavoro e aver salvato su Tableau Public, l’opzione "Consenti il download della cartella di lavoro e dei suoi dati da parte di altri utenti" deve essere abilitata affinché l’utente finale possa aprire la finestra Visualizza dati.

![Casella di controllo per l’impostazione della barra degli strumenti "Consenti il download della cartella di lavoro e dei suoi dati da parte di altri utenti".](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_public.png)

### Disattiva autorizzazioni modifica Web

Per impedire agli utenti di visualizzare l’opzione Modifica nella barra degli strumenti della vista, imposta l’autorizzazione Modifica Web su Nega quando pubblichi la tua cartella di lavoro.È inoltre consigliabile consentire all’amministratore di Tableau Cloud di sapere quando pubblichi cartelle di lavoro che non consentono agli utenti di accedere alla modalità di modifica web.

1. In Tableau Desktop, seleziona Server > Pubblica cartella di lavoro.
2. In Autorizzazioni, seleziona Modifica, Tutti gli utenti e quindi di nuovo Modifica.
    
    ![Casella delle autorizzazioni Modifica Web con tutti gli utenti selezionati.](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_web_edit_allusers.png)
3. Per le autorizzazioni Modifica Web, seleziona Nega.Fai clic su Applica, quindi su OK.
    
    ![Pulsante di opzione Modifica Web impostato su Nega per tutti gli utenti.](/tableau/current/it-it/pro/desktop/it-it/Img/accessible_web_edit_permissions.png)

### Condividi o incorpora la vista

Quando sei pronto per condividerla, vai alla vista in Tableau Server o Tableau Cloud e fai clic sul pulsante Condividi nella barra degli strumenti della vista.La barra degli strumenti della vista e il riquadro di navigazione sono supportati per la conformità e includono l’opzione "Vai al contenuto" per la navigazione da tastiera, nonché un indicatore dello stato attivo.

In alternativa, le viste possono essere incorporate nel codice HTML di una pagina Web conforme allo standard WCAG.Per maggiori informazioni su come incorporare le viste, consulta [Incorporare le viste nelle pagine Web](https://help.tableau.com/current/pro/desktop/it-it/embed.htm).

#### Campione del codice di incorporamento

<script type='text/javascript' src='http://_Your\_Server_/javascripts/api/viz\_v1.js'></script>
<div class='tableauPlaceholder' style='width: 1256px; height: 818px;'>
  <object class='tableauViz' width='1256' height='818' style='display:none;'>
    <param name='host\_url' value='http%3A%2F%2F_Your\_Server_%2F' /> 
    <param name='site\_root' value='' />
    <param name='name' value='_name of the visualization_' />
    <param name='tabs' value='yes' />
    <param name='showShareOptions' value='true' />
  </object>
</div>

Nell’URL della vista:

`https://myserver/t/Sales/views/MyCoSales/SalesScoreCard?embed=y`

Le viste incorporate devono essere sottoposte alla resa sul browser (non sul server)

Le viste con rendering sul lato server sono meno accessibili rispetto alle quelle con rendering sul lato client.Per garantire che il rendering di una vista incorporata venga eseguito nel browser, verifica che la vista contenga meno di 1.000 indicatori oppure imposta _render_ su _true_ nell’URL per la vista incorporata.

Ad esempio:

`http://localhost/views/Supplies/MyView?:render=true`

La resa sul lato client è attivata (_true_) per impostazione predefinita.

### Informazioni sulle autorizzazioni

Gli utenti che hanno necessità di accedere ai dati sottostanti dovranno disporre del ruolo e delle autorizzazioni del sito appropriate per visualizzare e interagire con le viste incorporate.Questo include l’accesso ai progetti e alle cartelle di lavoro contenenti le viste.Gli utenti devono disporre almeno delle autorizzazioni Visualizza e Scarica i dati di riepilogo.La possibilità di visualizzare i dati sottostanti è necessaria per gli utenti che utilizzano un’utilità per la lettura dello schermo.

Gli utenti che visualizzano la vista incorporata devono avere:

- Ruolo del sito Explorer, Viewer o Ospite.
    
    **Nota**: il ruolo del sito Viewer è più limitato e non potrà utilizzare filtri o visualizzare la scheda Dati completi.
- L’autorizzazione per **visualizzare** il progetto in cui si trova la cartella di lavoro.
- Le autorizzazioni per **visualizzare** la cartella di lavoro e le relative viste.
- L’autorizzazione per **scaricare il riepilogo Dati** per leggere i dati sottostanti nella vista sulla scheda Riepilogo della finestra Visualizza dati.
- L’autorizzazione per **scaricare i Dati completi** se l’utente deve leggere tutti i dati disponibili nell’origine dati nella scheda Dati completi della finestra Visualizza dati.

Per informazioni su come impostare le autorizzazioni per cartelle di lavoro e viste, vedi [Impostare le autorizzazioni per il contenuto](https://help.tableau.com/current/online/it-it/permissions.htm#set-permissions) nella guida di Tableau Cloud.

### Verifica la vista

Verifica la vista incorporata utilizzando i [tasti di scelta rapida per le viste incorporate](https://help.tableau.com/current/pro/desktop/it-it/access_keyboard_navigation.htm).Fornisci agli utenti queste informazioni nella documentazione dell’utente.