---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db41ab10f2ee5a64e50bf0791fc21105e7872aadf41478610f5fb7592551b412
title: Creare dashboard per l’accessibilità
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2137eae36e49686d9c569387e45f2a7a0a1710cc0df832f4257427b32866ab0c
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Creare dashboard accessibili

Puoi utilizzare Tableau per creare dashboard conformi alle Linee guida per l’accessibilità dei contenuti Web (WCAG 2.2 AA). Questo risulta utile se desideri che le dashboard siano il più possibile accessibili o se il tuo lavoro deve essere conforme ai requisiti della [Sezione 508 degli Stati Uniti](https://www.section508.gov/) o ad altre leggi e normative relative all’accessibilità.

Per rendere accessibile una dashboard:

1. Crea una dashboard in Tableau Desktop o in Web authoring su Tableau Server o Tableau Cloud
2. Pubblica e incorpora la dashboard in una pagina Web conforme alle Linee guida per l’accessibilità dei contenuti Web (WCAG 2.2 AA)

In questo argomento viene illustrato in che modo gli utenti possono utilizzare le utilità per la lettura dello schermo per spostarsi tra le dashboard e vengono fornite informazioni sull’ordine di lettura di oggetti o viste in una dashboard e su quali elementi sono accessibili, nonché su come rendere più accessibile una dashboard esistente.

## Navigazione sulla tastiera della dashboard e ordine di focalizzazione

Tableau dispone di tasti di scelta rapida che consentono agli utenti di navigare utilizzando solo una tastiera. Per ulteriori informazioni, consulta [Accessibilità da tastiera per Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/access_keyboard_navigation.htm).

Quando crei una dashboard, tieni presente che le utilità per la lettura dello schermo leggono le viste o gli oggetti in una dashboard nell’ordine in cui sono stati aggiunti. Ad esempio, se la dashboard è composta da un oggetto di testo contenente informazioni che aiutano a spiegare la dashboard, aggiungi questo oggetto per primo alla dashboard.

Puoi anche modificare direttamente la gerarchia della dashboard modificando direttamente il codice XML. Per maggiori informazioni, consulta il post della community di Tableau [How can I set the focus order of the views and objects in a dashboard?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Creare dashboard accessibili

Molti elementi e oggetti nell’area di lavoro di Tableau supportano la navigazione da tastiera e sono compatibili con tecnologie di assistenza come il software di lettura dello schermo. Puoi utilizzare gli elementi seguenti in una dashboard desideri rendere accessibile:

- [Aggiungere oggetti della dashboard e impostarne le opzioni](https://help.tableau.com/current/pro/desktop/it-it/dashboards_create.htm#Add_objects)
    
    - Oggetti di testo
    - Oggetti pagina Web
    - Oggetti pulsante
    - Oggetti immagine
- Barra degli strumenti
- Titoli della dashboard
- Viste, in particolare:
    - Titolo
    - Schede della cartella di lavoro
    - Finestra Visualizza dati
    - Didascalie (quando visibili)
    - Legende categoriche
    - Filtri singoli e multivalore
        
        ![Diversi elementi di Tableau in cui possono essere applicati i principi di accessibilità, con i numeri di riferimento compresi tra 1 e 8.](/tableau/current/it-it/pro/desktop/it-it/Img/accessibility_callout1.png)

Per ulteriori informazioni sulle viste, consulta [Creare viste dei dati accessibili](https://help.tableau.com/current/pro/desktop/it-it/accessibility_overview.htm)

**Nota**: l’interattività all’interno di una vista (selezione degli indicatori, informazioni e così via) non è accessibile.

## Procedura dettagliata: rendere le dashboard esistenti più accessibili

Inizieremo con una cartella di lavoro completata e lavoreremo a ritroso per renderla più accessibile.

![Un grafico a barre con serie temporali mostra le vendite nei supermercati in base alla categoria di prodotto e alla regione, con caselle di controllo interattive per filtrare in base alla categoria e all’anno.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard1.png)

Per rendere questa cartella di lavoro più accessibile, osserveremo le procedure seguenti:

1. [Formato per l’accessibilità a livello di dashboard e di cartella di lavoro](#Format)
2. [Aggregazione e riduzione degli indicatori](#Aggregat)
3. [Eliminare le informazioni ridondanti](#Eliminat)
4. [Utilizzare colore e forma per differenziare gli indicatori](#Use)
5. [Utilizzare filtri per ridurre il numero di indicatori in una vista](#Use2)
6. [Aggiungere didascalie e legende](#Add)

Questa dashboard è stata progettata per mostrare le vendite totali per ogni area di vendita e tipo di prodotto. Il grafico a linee in basso mostra le vendite mensili per tipo di prodotto. L’autore di questa dashboard ha deciso di utilizzare il colore per personalizzare la dashboard con i colori dell’azienda Superstore: verde e grigio.

Sfortunatamente, questa dashboard ha diverse caratteristiche che comportano problemi di accessibilità per gli utenti, compresa la combinazione cromatica dell’azienda. I passaggi riportati di seguito illustrano alcuni modi per rendere questa dashboard più accessibile.

### Formato per l’accessibilità a livello di dashboard e di cartella di lavoro

Il rapporto di contrasto del testo verde su sfondo grigio non è sufficientemente elevato da consentirne l’utilizzo agli utenti con perdita di sensibilità al contrasto visivo. Per rendere il rapporto di contrasto il più elevato possibile, applicheremo allo sfondo il colore bianco e cambieremo in nero i colori del testo nel nostro grafico.

Per aggiornare il colore dell’ombreggiatura della dashboard, modifica Ombreggiatura della dashboard nel menu **Formato>Dashboard** in **Nessuna**.

![Finestra di dialogo Formato dashboard che include diverse opzioni per personalizzare l’aspetto della dashboard, tra cui ombreggiatura, carattere, allineamento e altro ancora.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard2.png)

Per le modifiche alla formattazione del testo, possiamo modificare manualmente la formattazione in ogni foglio di lavoro. Ma ciò richiede molto tempo. Questa dashboard include solo due viste, ma le dashboard spesso ne contengono molte di più.

Per aggiornare il testo sulla nostra dashboard in nero, seleziona **Formato>Cartella di lavoro** e modifica **Caratteri>Tutti** in **Nero**.

![Finestra di dialogo che mostra una gamma di colori dei caratteri nella tavolozza chiara di Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard3.png)

Il colore del carattere viene modificato in ogni foglio della cartella di lavoro in nero, quindi viene applicato alle viste incluse nella dashboard. Per informazioni esterne sul contrasto di colore, consulta [Contrasto di colore e perché dovresti riconsiderarlo](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/).

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Meno accessibile: contrasto basso</td><td>Più accessibile: contrasto più elevato</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard_color2.png" alt="Un grafico a barre con serie temporali mostra le vendite nei supermercati in tutte le categorie di prodotti e tutte le regioni, con una codifica colori per ogni prodotto."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard_color.png" alt="Un grafico a linee di serie temporali mostra le vendite mensili di dieci prodotti in un periodo di quattro anni, mentre un grafico a barre offre un quadro completo delle vendite per categoria di prodotto e regione."></td></tr></tbody></table>

Per ulteriori informazioni su come aggiungere colori di sfondo intorno agli elementi, consulta[Aggiungere riempimenti, bordi e colori di sfondo intorno agli elementi](https://help.tableau.com/current/pro/desktop/it-it/dashboards_organize_floatingandtiled.htm#Add).

### Aggregazione e riduzione degli indicatori

Potresti disporre di molte informazioni che desideri trasferire alla tua dashboard o alla tua vista. Tuttavia, una vista densa con numerosi indicatori, come il grafico a barre nella parte superiore della nostra vista, può risultare poco comprensibile se si utilizza un’utilità per la lettura dello schermo o una tastiera.

La vista principale della nostra dashboard mostra oltre 5000 indicatori perché ogni barra del grafico contiene il nome di ogni prodotto presente nella categoria. Se una vista utilizza più di 1000 indicatori, il rendering della vista viene eseguito sul server anziché nel browser. Le viste con rendering sul server non garantiscono la conformità alle linee guida WCAG. Limita il numero degli indicatori a quelli che enfatizzano i punti dati più importanti.

Per rendere questa vista più accessibile, trasforma il grafico a barre in pila in un grafico a barre rimuovendo **Nome del prodotto** da **Dettagli**. In questo modo il numero di indicatori nella vista è stato ridotto da oltre 5000 a 68.

<table><tbody><tr><th style="text-align: left;">Meno accessibile: troppi indicatori</th><th style="text-align: left;">Più accessibile: vista aggregata</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard4.png" alt="Grafico a barre in pila orizzontali che mostra i dati di vendita per regione e categoria di prodotto, con codifica colori per le vendite di ciascun prodotto."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard5.png" alt="Grafico a barre in pila orizzontali che mostra i dati di vendita per regione e categoria di prodotto, con codifica colori per le vendite di ciascun prodotto."></td></tr></tbody></table>

Gli utenti possono anche accedere alla finestra Visualizza dati (abilitata per impostazione predefinita) per esaminare i dati sottostanti relativi agli indicatori. Gli utenti possono anche scaricare i dati da quella pagina in un’applicazione accessibile per visualizzarli in quella modalità.

Per ridurre ulteriormente il sovraccarico cognitivo e ridurre ulteriormente il numero di indicatori nel nostro campo, possiamo creare gruppi di membri correlati in un campo. Per creare un gruppo di prodotti simili:

1. Fai clic con il pulsante destro del mouse sul campo e seleziona **Crea** \> **Gruppo**.  
    ![Campo nel riquadro Dati con un menu contestuale che mostra dove raggruppare i campi o creare un campo calcolato.](/tableau/current/it-it/pro/desktop/it-it/Img/ad-hoc4.png)
2. Nella finestra di dialogo Crea gruppo, seleziona i diversi membri che desideri raggruppare e quindi fai clic su **Gruppo**.

Per ulteriori informazioni relative al raggruppamento, consulta [Raggruppare i dati](https://help.tableau.com/current/pro/desktop/it-it/sortgroup_groups_creating.htm). Ecco come appariva la vista prima del raggruppamento e dell’aggregazione, in confronto al dopo:

<table><tbody><tr><th style="text-align: left;">Meno accessibile: troppi indicatori</th><th style="text-align: left;">Più accessibile: vista aggregata e raggruppata</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard4.png" alt="Grafico a barre in pila orizzontali che mostra i dati di vendita per regione e categoria di prodotto, con codifica colori per le vendite di ciascun prodotto."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard6.png" alt="Un grafico a barre in pila orizzontali mostra i dati di vendita per regione e categoria di prodotto, con segmenti contrassegnati da una codifica colori per ciascun prodotto."></td></tr></tbody></table>

Per informazioni ed esempi su come creare questo tipo di vista, consulta [Resta sul semplice](https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm#SimpleAggregated) in [Authoring delle viste per l’accessibilità](https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm).

### Eliminare le informazioni ridondanti

Il grafico a barre aggregato e raggruppato riduce il sovraccarico cognitivo per gli utenti, ma utilizza comunque il colore per trasmettere significato quando il colore non è necessario. Poiché la dimensione di ogni barra rappresenta le vendite, non è necessario che il campo Vendite sia su Colore nella scheda Indicatori. La rimozione del colore rimuove anche la legenda dei colori letta dall’utilità per la lettura dello schermo.

<table><tbody><tr><th style="text-align: left;">Meno accessibile: indicatori non necessari</th><th style="text-align: left;">Più accessibile: indicatori non necessari rimossi</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard6.png" alt="Un grafico a barre in pila orizzontali mostra i dati di vendita per regione e categoria di prodotto, con segmenti contrassegnati da una codifica colori per ciascun prodotto."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/accessible_dashboard7.png" alt="Un grafico a barre orizzontali illustra le vendite per categoria di prodotto in quattro regioni."></td></tr></tbody></table>

### Utilizzare colore e forma per differenziare gli indicatori

Il grafico a linee in questa dashboard contiene indicatori che si distinguono solo per colore, il che impedisce alle persone affette da daltonismo di distinguere gli indicatori. Il percorso della linea fornisce informazioni utili sulla posizione, ma i colori non specificano la distinzione tra gli indicatori di linea.

![Un grafico a linee viene utilizzato per visualizzare le vendite mensili di vari tipi di prodotti.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard7.png)

Rendi questo grafico a linee più accessibile applicando la **Tavolozza discromatoptica** e aggiungendo forme per potenziare ciò che viene mostrato a colori.

Per applicare la Tavolozza discromatoptica:

1. Seleziona **Colore** nella scheda **Indicatori**.
2. Seleziona **Trasparenza colore** dal menu **Tavolozza colore**.
    
    ![Finestra di dialogo Modifica colori con la tavolozza Daltonici selezionata, che consente di scegliere un elemento dati e un colore da applicare all’elemento dati selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard8.png)
3. Seleziona **Assegna tavolozza** e **Applica** per applicarla alla vista.

Per aggiungere forme oltre al colore al grafico a linee, crea un grafico combinato o un grafico a doppio asse:

1. Premi CTRL + trascina (Comando+Trascina su Mac) il campo sullo spazio **Righe** per copiarlo e posizionarlo a destra del primo campo. In questo modo vengono create due schede nella scheda degli Indicatori, una per ciascun campo nello spazio Righe.
2. Nella scheda Indicatori, seleziona la scheda inferiore, intitolata **\[Nome campo (2)\]**. Seleziona **Forma** dal menu a discesa nella scheda Indicatori.  
    ![Elenco a discesa della scheda Indicatori con opzioni per il tipo di indicatore, tra cui forma, barra, linea, area, quadrato, cerchio, testo, mappa, torta, barra di Gantt, poligono e densità.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard10.png)
3. Seleziona l’indicatore di colore a destra del nome del campo e seleziona Forma.
4. ![Opzioni di codifica della scheda Indicatori, tra cui forma, colore, dimensione, etichetta, dettaglio e informazioni.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard11.png)

Questo crea forme separate per ciascuno degli indicatori nel campo. A questo punto sono disponibili due grafici diversi: un grafico a linee di colori e un grafico a dispersione con forme.

Per unire questi due grafici in un grafico a due assi, nello spazio Righe, seleziona il campo a destra e seleziona **Doppio asse**. Per ulteriori informazioni sull’unione di grafici, consulta [Creare un grafico combinato](https://help.tableau.com/current/pro/desktop/it-it/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Non facilmente accessibile</th><th style="text-align: left;">Più accessibile: tavolozza discromatoptica e forme</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard13.png" alt="Grafico a linee che mostra le vendite mensili per categoria di prodotto."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard14.png" alt="Grafico a linee che mostra le vendite mensili per tipo di prodotto, con linee distinte per ogni categoria di prodotto."></td></tr></tbody></table>

Il grafico è migliorato, ma i colori delle linee e le forme hanno iniziato a ripetersi dopo l’applicazione del decimo indicatore. Questo fa sembrare la vista occupata e difficilmente comprensibile, con conseguente sovraccarico cognitivo. Sistemiamola aggiungendo filtri e leggende.

### Utilizzare filtri per ridurre il numero di indicatori in una vista

L’utilizzo dei filtri aiuta a focalizzare il numero di indicatori nella vista esclusivamente su ciò che desideri che gli utenti vedano.

Puoi mostrare le seguenti modalità di filtro per consentire agli utenti di controllare quali dati sono presenti nella vista. Le modalità di filtro attualmente supportate da Tableau conformemente a WCAG sono le seguenti:

- **Valore singolo (elenco)**: un filtro con pulsanti di opzione. Puoi selezionare una sola voce alla volta. Fornire ai tuoi utenti filtri a valore unico è un ottimo modo per ridurre il numero di indicatori nella vista.
- **Valori multipli (elenco)**: un filtro con un elenco di elementi (con caselle di controllo) che possono essere selezionati contemporaneamente. I filtri a valore multiplo consentono di visualizzare più indicatori contemporaneamente.
    
    ![Due menu a discesa: il primo è un elenco con un valore singolo per la categoria di prodotto, mentre il secondo è un elenco con valori multipli per la data dell’ordine del prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/access_filters_list.png)
- **Valore singolo (elenco a discesa)**: un filtro con un elenco a discesa di elementi. Puoi selezionare una sola voce alla volta. Fornire ai tuoi utenti filtri a valore unico è un ottimo modo per ridurre il numero di indicatori nella vista.
- **Valori multipli (elenco a discesa)**: un filtro con un elenco a discesa di elementi che possono essere selezionati contemporaneamente. I filtri a valore multiplo consentono di visualizzare più indicatori contemporaneamente.
    
    ![Due menu a discesa, uno con un valore singolo per la categoria di prodotto e l’altro con valori multipli per l’anno della data dell’ordine.](/tableau/current/it-it/pro/desktop/it-it/Img/access_filters_dropdown.png)

Per visualizzare un filtro, fai clic con il pulsante destro del mouse sul campo che desideri utilizzare come filtro e quindi seleziona Mostra filtro.

![Menu contestuale per un campo nel riquadro Dati con l’opzione “Aggiungi a foglio” selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/access_showfilter_date.png)

Per selezionare la modalità filtro, nel menu a discesa del filtro seleziona Valore singolo (elenco), Valore singolo (elenco a discesa), Valori multipli (elenco) o Valori multipli (elenco a discesa).

![Menu contestuale di filtro con un elenco di opzioni di filtro, tra cui Valore singolo, Valori multipli, Solo valori rilevanti, Tutti i valori nel database, Includi valori ed Escludi valori.](/tableau/current/it-it/pro/desktop/it-it/Img/access_selectfiltertype.png)

Poiché il grafico a linee è un elenco a Valore singolo, possiamo rimuovere l’opzione Tutti dal filtro. Nel menu a discesa per il filtro, seleziona Personalizza, quindi deseleziona l’opzione Mostra il valore "Tutto".

![Menu contestuale di filtro con l’opzione “Mostra tutti i valori” selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/access_hideshowall.png)

Questo riduce il livello di indicatori per prevenire il sovraccarico cognitivo per gli utenti della dashboard.

<table><tbody><tr><th style="text-align: left;">Meno accessibile: troppi indicatori</th><th style="text-align: left;">Più accessibile: meno indicatori nella vista</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard14.png" alt="Grafico a linee che mostra le vendite mensili per tipo di prodotto, con linee distinte per ogni categoria di prodotto."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/access_dashboard15.png" alt="Grafico a linee che mostra le tendenze delle vendite mensili per categoria di prodotto, con linee distinte per Accessori, Fotocopiatrici, Macchine, Telefoni e Tecnologia."></td></tr></tbody></table>

Per ulteriori informazioni, consulta [Utilizzare filtri per ridurre il numero di indicatori in una vista.](https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm#UseFiltersInViews)

Un altro modo per rendere la vista più semplice per un utente è quello di

### Aggiungere didascalie e legende

Per aumentare la chiarezza per i nostri utenti, possiamo aggiungere un **oggetto di testo** con una descrizione della dashboard e istruzioni su come interagire, incluso come utilizzare i filtri e le legende. Per aggiungere un oggetto di testo:

1. Afferra il testo dal menu Oggetti e trascinalo sulla dashboard.  
    ![Diversi oggetti della dashboard, tra cui testo, immagini, pagine Web, pulsanti ed estensioni.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard16.png)
2. Utilizza la finestra **Modifica testo** per aggiungere del testo che spieghi lo scopo della dashboard e come utilizzarla.

Inoltre, puoi aggiungere didascalie alla dashboard. Il testo predefinito della didascalia offre un riepilogo della vista, ma puoi modificarlo per fornire un contesto più preciso. A tale scopo, fai clic su un grafico nella dashboard e seleziona **Didascalia** dal menu a discesa **Altre opzioni**.

![Elenco completo delle azioni che possono essere eseguite su un foglio all’interno di una dashboard, ad esempio spostarsi nel foglio, duplicarlo, modificarne la visualizzazione, aggiungere titoli, legende, filtri o evidenziatori, visualizzare il controllo pagina o la barra degli strumenti della vista, utilizzare il foglio come filtro, ignorare le azioni, configurarlo come mobile, selezionare il contenitore di layout o rimuoverlo dalla dashboard.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboard18.png)

Infine, possiamo aggiornare i titoli delle nostre leggende per fare riferimento ai grafici associati e ridurre la quantità di testo ridondante che le utilità per la lettura dello schermo utilizzano. A tale scopo, fai doppio clic sul titolo della legenda oppure fare clic con il pulsante destro del mouse e seleziona **Modifica titolo** per aggiungere o modificare il testo nella finestra **Modifica titolo filtro**.

Il risultato è una dashboard che include una spiegazione della stessa e delle didascalie dei grafici ed elimina il testo ridondante per gli utenti.

![Un grafico a barre e un grafico a linee mostrano rispettivamente le vendite del supermercato per categoria di prodotto e regione, nonché le vendite mensili per tipo di prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/access_dashboardafter.png)

## Pubblicare e incorporare la dashboard

Dopo aver creato le viste, per renderle conformi allo standard WCAG, devi eseguire le seguenti operazioni:

- Pubblica le viste in Tableau Server o Tableau Cloud e quindi incorpora la vista in una pagina web conforme a WCAG. Per informazioni su come pubblicare una vista, consulta [Passaggi completi per pubblicare una cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/publish_workbooks_howto.htm).
- La modifica Web non è supportata nelle viste conformi a WCAG, pertanto le autorizzazioni di modifica Web devono essere disattivate nella cartella di lavoro pubblicata.
- Nelle viste incorporate, nascondi i pulsanti Viste personalizzate, Sottoscrizioni e Avvisi nella barra degli strumenti.
- Verifica che gli utenti dispongano delle autorizzazioni necessarie per accedere alle viste incorporate e visualizzare i dati sottostanti nella finestra Visualizza dati.

Per informazioni relative a ciascuna fase, consulta [Pubblica e incorpora la vista](https://help.tableau.com/current/pro/desktop/it-it/accessibility_create_view.htm#Publish) in Authoring delle viste per l’accessibilità.