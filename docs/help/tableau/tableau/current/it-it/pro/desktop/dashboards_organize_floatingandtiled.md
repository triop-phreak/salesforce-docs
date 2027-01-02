---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18642d48b407daa6d718f4c8653642560c82362a29d8bfbe782aa6d8a3659ecd
title: Dimensione e layout della dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db625499f0f9414d6f74b81364267bee0eaf11db3a4d3b2c43412754a6c8381b
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Dimensione e layout della dashboard

Dopo aver creato una dashboard, puoi ridimensionarla e riorganizzarla per farla funzionare meglio per gli utenti.

Per ulteriori informazioni sulle opzioni di stile per gli oggetti dashboard, consulta [Formattare gli oggetti dashboard](https://help.tableau.com/current/pro/desktop/it-it/Formatting_Dashboard_Objects.htm).

## Controlla la dimensione globale della dashboard

Una procedura consigliata consiste nell’iniziare con l’impostazione delle dimensioni, in modo che qualsiasi operazione sul layout inizi con la dimensione corretta.

### Opzioni sulla dimensione della dashboard

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_sizing_fixedsize.jpg" alt="Impostazione della dashboard per correggere le dimensioni del contenitore."></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>Dimensione fissa (impostazione predefinita)</strong>: la dashboard rimane della stessa dimensione, indipendentemente dalle dimensioni della finestra utilizzata per visualizzarla. Se la dashboard è più grande della finestra, diventa a scorrimento. Puoi scegliere da una dimensione preimpostata o specificare una dimensione personalizzata.</p><p style="text-align: left;">Le dashboard di dimensione fissa consentono di specificare l’esatta posizione dei contenuti nella dashboard, che può essere utile in caso di presenza di oggetti mobili.</p><p style="text-align: left;">Le dashboard pubblicate che utilizzano una dimensione fissa possono caricarsi più rapidamente in quanto è probabile che utilizzino una versione memorizzata nella cache sul server. Per altri suggerimenti relativi alle prestazioni, vedi <a href="https://help.tableau.com/current/pro/desktop/it-it/performance_tips.htm" class="xref">Ottimizzare le prestazioni delle cartelle di lavoro</a>.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_sizing_range.jpg" alt="Intervallo delle dimensioni del contenitore della dashboard."></td><td style="vertical-align: middle"><p><strong>Intervallo</strong>: la dashboard viene ridimensionata tra dimensioni minime e massime specificate. Se la finestra utilizzata per visualizzare la dashboard è inferiore alle dimensioni minime, vengono visualizzate barre di scorrimento. Se invece è maggiore della dimensione massima, viene visualizzato uno spazio bianco.</p><p>Utilizza questa impostazione quando stai progettando per due diverse dimensioni dello schermo che necessitano dello stesso contenuto e hanno forme simili, ad esempio le finestre del browser di piccole e medie dimensioni. L’impostazione Intervallo è adatta anche per le dashboard mobili con layout verticale. La larghezza può cambiare a seconda della larghezza del dispositivo mobile, ma l’altezza è fissa per lo scorrimento verticale.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="Impostazione della dashboard per il ridimensionamento automatico in modo da riempire la finestra."></td><td style="vertical-align: middle"><p><strong>Automatica</strong>: la dashboard viene ridimensionata automaticamente per riempire la finestra utilizzata per visualizzarla.</p><p>Utilizza questa impostazione se desideri che Tableau si occupi del ridimensionamento. Per ottenere risultati ottimali, utilizza un layout affiancato (anziché mobile) per la dashboard.&nbsp;Il dimensionamento automatico può generare risultati imprevedibili su schermi diversi, quindi usa questa impostazione con cautela se non sai dove verrà utilizzata la dashboard.</p><p>Il rendering delle dashboard con dimensioni variabili deve essere eseguito per ogni richiesta del browser, il che può avere un impatto sulle prestazioni.</p></td></tr></tbody></table>

**Suggerimento:** se utilizzi Tableau Desktop, vedi [Crea layout di dashboard per diversi tipi di dispositivi](https://help.tableau.com/current/pro/desktop/it-it/dashboards_dsd_create.htm) per creare layout unici e ottimizzati per computer desktop, tablet e telefoni. Oltre ad adattarsi alle diverse dimensioni dello schermo, ogni layout di dispositivo può contenere elementi diversi.

### Imposta la dimensione globale della dashboard

- Seleziona le dimensioni della dashboard in Dimensioni nel riquadro Dashboard (ad esempio, Browser desktop) o il comportamento di ridimensionamento (ad esempio, Dimensione fissa).
    
    ![Opzioni per ridimensionare larghezza e altezza del browser desktop.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_resize1.png)

## Raggruppa gli elementi con contenitori di layout

I contenitori di layout consentono di raggruppare elementi di dashboard correlati in modo da poterli posizionare rapidamente. Quando modifichi la dimensione e la posizione degli elementi all’interno di un contenitore, gli altri elementi del contenitore vengono automaticamente adattati. I contenitori di layout possono essere utilizzati anche per la formattazione.

### Tipi di contenitori di layout

Un contenitore di layout orizzontale ridimensiona la larghezza delle viste e degli oggetti che contiene; un contenitore di layout verticale regola l’altezza.

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>Contenitore di layout orizzontale</b></p><p>Le due viste sono disposte in un contenitore di layout orizzontale. <br><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_layout_containers_horizontal.jpg" alt="Contenitori di layout orizzontale della dashboard."></p></td><td><p><b>Contenitore di layout verticale</b></p><p>Le tre viste sono disposte in un contenitore di layout verticale. <br><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_layout_containers_vertical.jpg" alt="Contenitore di layout verticale della dashboard."></p></td></tr></tbody></table>

### Aggiungi un contenitore di layout

1. Seleziona Orizzontale o Verticale in Oggetti nel riquadro Dashboard.
2. Trascina il contenitore nella dashboard.
    
    ![Sezione Oggetti del riquadro Dashboard con le opzioni orizzontale e verticale evidenziate.](/tableau/current/it-it/pro/desktop/it-it/Img/layout_container1.png)
3. Aggiungi le viste e gli oggetti al contenitore di layout.
    
    ![Oggetti trascinati su un contenitore di layout in una visualizzazione.](/tableau/current/it-it/pro/desktop/it-it/Img/layout_container2_494x662.png)

### Distribuire in modo uniforme gli elementi di un contenitore di layout

1. Seleziona il contenitore di layout. Se non sai quale selezione effettuare, seleziona un singolo elemento all’interno del contenitore e scegli Seleziona contenitore dal menu di scelta rapida.
2. Con il contenitore di layout selezionato, scegli Distribuisci in modo uniforme dal menu di scelta rapida:
    
    ![Un menu contestuale del contenitore della dashboard con l'opzione per distribuire uniformemente le evidenziazioni.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboards_layout_container_evendistr.png)
    
    Gli elementi che si trovano già all’interno del contenitore di layout vengono ordinati in modo uniforme; lo stesso avviene per gli elementi aggiunti.

### Ridimensiona automaticamente i fogli nei contenitori di layout

Se aggiungi più fogli con dati correlati a un contenitore di layout, ogni volta che vengono selezionati gli indicatori in un unico foglio puoi ridimensionare automaticamente i fogli correlati.

In questo esempio, quando viene selezionato un indicatore nella mappa, il grafico a barre si aggiorna per visualizzare i profitti e le vendite per tale indicatore. Quando non vengono selezionati indicatori nella mappa, questa si espande automaticamente per riempire il contenitore di layout.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Con indicatore selezionato</td><td style="font-weight: bold;">Senza una selezione</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/layout_container_qs4.png" alt="Indicatore selezionato in una mappa e un grafico a barre che mostra profitti e vendite per l’indicatore selezionato."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/layout_container_qs5.png" alt="Una mappa senza indicatori selezionati riempie automaticamente il contenitore di layout."></td></tr></tbody></table>

1. Aggiungi più fogli con dati correlati a un contenitore di layout.
2. Dal menu a discesa del foglio che desideri espandere, scegli Usa come filtro.
    
    ![Menu contestuale per un foglio con l'opzione Usa come filtro selezionata.](/tableau/current/it-it/pro/desktop/it-it/Img/layout_container_qs3.png)
3. Scegli Dashboard > Azioni, quindi fai doppio clic sul filtro generato che hai creato.
4. Nella sezione Fogli di destinazione della finestra di dialogo Modifica azioni filtro, seleziona gli altri fogli nel contenitore del layout.
5. Seleziona una delle opzioni seguenti per controllare il ridimensionamento dei fogli di destinazione quando non vengono selezionati indicatori nel foglio di origine:
    
    - Mostra tutti i valori ripristina i fogli di destinazione alle dimensioni originali, mostrando tutti i dati.
    - Escludi tutti i valori comprime i fogli di destinazione sotto i rispettivi titoli, nascondendo tutti i dati.

### Rimuovi un contenitore di layout per modificare in modo indipendente gli elementi che contiene

1. Seleziona il contenitore nella dashboard o nell’area Gerarchia elementi del riquadro Layout.
2. Dal menu a discesa nella parte superiore del contenitore, seleziona Rimuovi contenitore.

## Elementi affiancati o mobili della dashboard

### Layout affiancati contro layout mobili

Ogni oggetto, contenitore di layout e vista inseriti in una dashboard è affiancato/a (impostazione predefinita) o mobile.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>Layout affiancato</b></td><td><b>Layout mobile</b></td></tr><tr><td>Gli elementi affiancati non si sovrappongono, diventano parte di una griglia a strato singolo che si ridimensiona in base alle dimensioni generali della dashboard.</td><td>Gli elementi mobili possono essere sovrapposti ad altri oggetti. Nell’esempio seguente, una mappa si muove sopra le viste affiancate.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_layout_tiled.jpg" alt="Contenitori di layout dalla dashboard affiancati."></td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/dashboard_layout_floating.jpg" alt="Contenitori di layout del dashboard mobili."></td></tr><tr><td>&nbsp;</td><td>Per ottenere risultati ottimali, assegna agli oggetti mobili una dimensione e una posizione fissa in una dashboard di dimensione fissa.</td></tr></tbody></table>

### Affianca o sposta un nuovo elemento

1. In Oggetti nel riquadro Dashboard, fai clic sull’opzione di layout che desideri utilizzare: Affiancata o Mobile.
    
    ![Opzioni di menu per layout affiancati o mobili.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboards_organize_switch2.png)
2. Trascina la vista o l’oggetto sulla dashboard a destra.

**Suggerimento**: inoltre, puoi assegnare un layout mobile a un elemento tenendo premuto **MAIUSC** durante il trascinamento sulla dashboard.

### Cambia un elemento da affiancato a mobile

1. Seleziona l’elemento nella dashboard.
2. Nel menu di scelta rapida dell’elemento, seleziona Mobile:
    
    ![Menu a discesa che mostra l'opzione Mobile.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboards_organize_switch1.png)

## Dimensiona, posiziona, riordina e rinomina i singoli elementi della dashboard

### Imposta le dimensioni e la posizione di un elemento

Se desideri avere un livello elevato di controllo sulla posizione, scegli Dimensione fissa, quindi imposta le dimensioni e la posizione di ogni elemento utilizzando il riquadro Layout.

1. Seleziona l’elemento della dashboard che vuoi posizionare e dimensionare. Nel riquadro Layout, il nome dell’elemento viene visualizzato sotto l’Elemento selezionato.
    
    ![Una finestra di dialogo Layout per impostare la posizione di un elemento selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboards_organize_position.png)
    
    **Suggerimento:** per passare rapidamente tra i riquadri Dashboard e Layout, premi il tasto T.
2. Definisci la posizione **x** e **y** dell’elemento in pixel come offset dall’angolo superiore sinistro della dashboard. Ad esempio, per inserire un oggetto nell’angolo superiore sinistro della dashboard, specifica x = 0 e y = 0.
    
    I valori immessi possono essere positivi o negativi, ma devono essere numeri interi.
3. Per ridimensionare un elemento, fai clic e trascinalo nella dashboard. Inoltre, puoi utilizzare le impostazioni in Dimensioni.
4. Per nascondere il titolo dell’elemento selezionato, deseleziona la casella di controllo Mostra titolo. (La casella di controllo simile Mostra titolo dashboard, nel riquadro Dashboard, controlla il titolo generale della dashboard.)

**Suggerimento:** per posizionare rapidamente gli elementi mobili, premi i tasti freccia per spostare di 1 pixel o MAIUSC + freccia per spostare di 10 pixel. Per ridimensionare rapidamente gli elementi, aggiungi Alt (Windows) oppure Option (macOS) a questi collegamenti.

### Allinea gli elementi con una griglia

Per presentare un design visivamente coerente, disponi e ridimensiona gli elementi della dashboard su una griglia.

![Impostazioni della dashboard per allineare gli elementi con una griglia.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_grid.png)

1. Scegli Dashboard > Mostra griglia.
2. Per modificare le dimensioni della griglia, scegli Dashboard > Opzioni griglia.

**Suggerimento:** per attivare e disattivare rapidamente la griglia, premi il tasto G.

### Riordinare gli oggetti

L’area Gerarchia voci nel riquadro Layout consente di modificare rapidamente il modo in cui sono sovrapposti e raggruppati gli oggetti nella dashboard. Gli elementi nella parte superiore dell’elenco appaiono nella parte anteriore, mentre quelli in basso appaiono nella parte posteriore.

#### Riordinare qualsiasi oggetto in Tableau Cloud o Tableau Server

In Tableau Cloud e Tableau Server puoi riordinare sia gli oggetti affiancati che quelli mobili nella gerarchia. Puoi anche trascinare gli elementi sia all’interno dei relativi contenitori attuali che in altri contenitori a qualsiasi livello. Ciò consente di annidare gli elementi con maggiore flessibilità rispetto alla modifica nel canvas, che permette solo il posizionamento degli oggetti nel contenitore più interno.

![Riordina sia gli oggetti affiancati che quelli mobili nella gerarchia.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_drag_hierarchy.gif)

#### Riordinare gli oggetti mobili in Tableau Desktop

In Tableau Desktop puoi trascinare gli elementi mobili al livello più alto della gerarchia per modificare il modo in cui si sovrappongono.

![Un menu a discesa mostra l'opzione per selezionare un layout affiancato.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboards_organize_layout.png)

### Rinomina elementi

Puoi rinominare gli elementi della dashboard per distinguerli meglio.

Nell’area Gerarchia elementi del riquadro Layout, fai clic con il pulsante destro del mouse su un elemento e scegli Rinomina elemento della dashboard. Nella dashboard, questo comando è disponibile anche dal menu a discesa per ogni oggetto.

![Menu contestuale per l'opzione di evidenziazione del contenitore della dashboard per rinominare l'elemento della dashboard.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_rename_item.png)

## Integra visivamente gli elementi con trasparenza

Gli elementi trasparenti creano un aspetto visivo senza interruzioni per le tue dashboard, rivelando gli oggetti e le immagini sottostanti.

**Suggerimento:** per creare un’immagine di sfondo che mostra gli elementi trasparenti mobili, aggiungi un oggetto d’immagine come unico elemento affiancato. [Dashboard di dimensioni fisse](#Dashboard_Size_Options) garantiscono che gli elementi mobili mantengano una relazione visiva coerente con l’immagine, indipendentemente dalle dimensioni dello schermo.

![Un'immagine di sfondo della dashboard visualizzata attraverso elementi trasparenti mobili.](/tableau/current/it-it/pro/desktop/it-it/Img/dashboard_transparent_sheet.png)

### Rendi trasparenti gli sfondi del foglio di lavoro

1. Seleziona il foglio nella dashboard.
2. Scegli Formato > Ombreggiatura, fai clic sul menu del Foglio di lavoro e scegli Nessuno per il colore di sfondo.
    
    Se il foglio appare opaco, modifica il colore di sfondo su Nessuno per la dashboard, l’oggetto o il contenitore di layout sottostante. Puoi modificare rapidamente questi elementi nella scheda Layout per la dashboard.
3. Per integrare in modo uniforme il foglio trasparente con altri elementi della dashboard, scegli Formato > Bordi e Formato > Linee, quindi rimuovi i bordi e le linee o cambia i colori.

#### Altri passaggi per le mappe trasparenti

1. Scegli Formato > Ombreggiatura, fai clic sul menu Riquadro e scegli Nessuno per il colore.
2. Scegli Mappa > Livelli mappa e deseleziona il livello Base opaco. Quindi, per rendere le mappe trasparenti più chiare se allontanate, seleziona il livello Costa.
    
    A seconda dello stile della mappa, potrebbe essere necessario provare ad attivare o disattivare altri livelli.

#### Rendi un foglio parzialmente trasparente

1. Seleziona il foglio nel riquadro Layout della dashboard.
2. Fai clic sul Colore di sfondo, quindi imposta il colore e l’opacità.

### Sposta legende trasparenti, filtri, evidenziatori e parametri

Per collegare visivamente i filtri, i parametri e gli evidenziatori ai dati correlati, sposta questi elementi, che sono trasparenti per impostazione predefinita. Il testo rimane sempre completamente opaco, mantenendo la leggibilità.

![Casella di filtro con sfondo trasparente.](/tableau/current/it-it/pro/desktop/it-it/Img/format_transparent_example.png)

Se un oggetto mobile continua a visualizzare un colore, controlla le impostazioni a livello di oggetto e del foglio di lavoro:

- Seleziona l’oggetto e nella scheda Layout fai clic sul Colore di sfondo e scegli Nessuno.
- Fai clic sul menu Formato e quindi scegli Legende, Filtri, Evidenziatori o Parametri. Quindi, nel riquadro Formattazione a sinistra, scegli Ombreggiatura > Nessuna
    
    ![Opzioni di formattazione per il colore di sfondo.](/tableau/current/it-it/pro/desktop/it-it/Img/format_transparent_shading.png)

Per maggiori informazioni, consulta [Formattare a livello di foglio di lavoro](https://help.tableau.com/current/pro/desktop/it-it/formatting_worksheet.htm).

## Altri articoli in questa sezione