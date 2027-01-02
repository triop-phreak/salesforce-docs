---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d945e159deacc399e8827379df31872bdd9154702433a490caf99774473c4feb
title: Esplorare e analizzare i dati in una vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e3adac063eceb1b0f4a1df3d44439d277932bdb5939156e04e6c06ef6936808
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esplorare e analizzare i dati in una vista

Quando sarai pronto ad esplorare e analizzare la vista, Tableau ti offrirà una selezione di strumenti di controllo dinamico dei dati che consentono di isolare i dati di interesse. Ad esempio, se disponi di una vista dati densa, ti puoi concentrare su una particolare regione, selezionare un gruppo di valori anomali e visualizzare le righe di origine dati sottostanti per ciascun indicatore.

## Seleziona gli indicatori per evidenziare delle coordinate nella vista

Il modo più semplice per aggiungere l’evidenziazione a una vista è quello di selezionare gli indicatori che desideri evidenziare. Quando selezioni manualmente un indicatore nella vista, tutti gli altri indicatori vengono oscurati per attirare l’attenzione sulla selezione. La selezione viene salvata con la cartella di lavoro.

Per ulteriori informazioni su come usare gli strumenti di selezione, consulta [Selezionare gli indicatori](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_pan_zoom.htm#Select). Vedi anche [Evidenziazione legenda](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight_colorlegend.htm), [Evidenziare i punti dati nel contesto](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight_highlighter.htm), [Pulsante Evidenzia della barra degli strumenti](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight_toolbar.htm), e [Azioni di evidenziazione](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight.htm).

Puoi selezionare più indicatori tenendo premuto il tasto Ctrl sulla tastiera (tasto Comando su Mac) mentre selezioni ciascun indicatore. Puoi utilizzare uno degli strumenti di selezione avanzata per selezionare gli indicatori all’interno di una forma specifica.

![Esempio di selezione di più indicatori in una vista](/tableau/current/it-it/pro/desktop/it-it/Img/select_marks_highlight.gif)

Inoltre, puoi selezionare gli indicatori e le intestazioni per filtrare gli elementi visualizzati nella vista. Per ulteriori informazioni, consulta [Selezionare per mantenere o escludere punti dati nella vista](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#SelectData) e [Selezionare intestazioni per filtrare i dati](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#SelectHeaders).

## Usare le informazioni per analizzare gli indicatori selezionati

Quando posizioni il puntatore sopra una o più selezioni degli indicatori in una vista, nelle informazioni sono disponibili diverse opzioni per l’ispezione dei dati.

<table><tbody><tr><td><b>Versione <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></b></td><td><b>Versione Web</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/inspectdata_select_marks1.png" alt="Esempio di informazioni per Tableau Desktop"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/inspectdata_select_marks_web.png" alt="Esempio di informazioni per il Web authoring"></p></td></tr></tbody></table>

Le informazioni forniscono ulteriori informazioni sugli indicatori nella vista, dandoti le seguenti opzioni di analisi dei dati:

- Mantieni solo gli indicatori selezionati nella vista. ![Mantieni solo](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks5.png)
    
    Per maggiori informazioni, consulta [Selezionare per mantenere o escludere punti dati nella vista](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#SelectData).
- Escludere gli indicatori selezionati dalla vista. ![Escludi](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks6.png)
    
    Per maggiori informazioni, consulta [Selezionare per mantenere o escludere punti dati nella vista](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#SelectData).
- Creare un gruppo in base agli indicatori selezionati. ![Icona a forma di graffetta](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks7.png) Per maggiori informazioni, consulta [Correggere gli errori dei dati o combinare i membri della dimensione raggruppando i dati](https://help.tableau.com/current/pro/desktop/it-it/sortgroup_groups.htm).
- Creare un insieme contenente gli indicatori selezionati (solo per Tableau Desktop). ![Icona Insiemi](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks8.png) Per maggiori informazioni, consulta [Creare insiemi](https://help.tableau.com/current/pro/desktop/it-it/sortgroup_sets_create.htm).
- Visualizza i dati sottostanti degli indicatori selezionati.![Icona per visualizzare i dati sottostanti](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks9.png) Per ulteriori informazioni, consulta [Visualizzare i dati sottostanti](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_viewdata.htm).

Per informazioni sulle informazioni, consulta [Informazioni](https://help.tableau.com/current/pro/desktop/it-it/view_parts.htm#Tooltips).

Per informazioni dettagliate sugli strumenti di analisi correlati, consulta [Eseguire lo zoom e la panoramica delle viste e selezionare gli indicatori](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_pan_zoom.htm), [Annullare e ripetere](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_undo.htm), e [Linee di proiezione](https://help.tableau.com/current/pro/desktop/it-it/inspectdata_droplines.htm).

## Evidenzia i dati per categoria nelle informazioni

Se nelle informazioni includi dimensioni o misure distinte (categoriali) puoi usarle per selezionare gli indicatori che hanno gli stessi valori nella vista. Se hai attivato la selezione Informazioni per il foglio di lavoro, quando passi il puntatore sopra questi campi vengono visualizzati come testo sottolineato. Fai clic sulle informazioni per selezionare tutti gli indicatori nella vista che hanno lo stesso valore.

Nell’esempio seguente, quando fai clic su Bill Shonely (il valore per Nome cliente) nelle informazioni, nella vista viene selezionato qualsiasi indicatore che include Bill Shonely come cliente mentre vengono disattivati tutti gli altri indicatori.

![Esempio di filtro delle informazioni](/tableau/current/it-it/pro/desktop/it-it/Img/tooltipselection2.png)

Per disattivare questa funzionalità, seleziona la casella di controllo Consenti selezione per categoria nella finestra di dialogo Modifica informazioni. Per saperne di più sull’impostazione delle proprietà nelle informazioni, consulta [Aggiungere informazioni agli indicatori](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties.htm#TooltipProp).

## Esplorare i dati nelle mappe

Le mappe di Tableau possono aiutarti a trovare rapidamente le località e ad analizzare i dati in tutto il mondo. Ci sono molti modi per esplorare e interagire con le viste mappa. Con la barra degli strumenti della vista puoi ingrandire e rimpicciolire la mappa, visualizzarla in formato panoramica e selezionare gli indicatori, oltre a poter eseguire ricerche sulle località in tutto il mondo tramite la ricerca su mappa.

![Esempio di mappe di Tableau](/tableau/current/it-it/pro/desktop/it-it/Img/zoom_pan_maps_srvr.png)

Per ulteriori informazioni, consulta [Esplorare i dati nelle mappe](https://help.tableau.com/current/pro/desktop/it-it/maps_explore.htm), [Ricercare località nella mappa](https://help.tableau.com/current/pro/desktop/it-it/maps_mapsearch.htm), e [Misurare le distanze tra i punti dati e le posizioni in una mappa](https://help.tableau.com/current/pro/desktop/it-it/maps_measure_distance.htm).

## Aggiungere oggetti analitici alla vista (linee di tendenza, previsioni, linee di riferimento e bande)

Trascina le righe di riferimento, i grafici delle caselle, le previsioni delle linee di tendenza e altri elementi nella vista dal riquadro Analisi, visualizzato sul lato sinistro dell’area di lavoro. Passa dal riquadro Dati al riquadro Analisi facendo clic sulle schede nella parte superiore della barra laterale. Per ulteriori informazioni, consulta [Applicare l’analisi avanzata a una vista (riquadro Analisi)](https://help.tableau.com/current/pro/desktop/it-it/environ_workspace_analytics_pane.htm).

![Riquadro Analisi](/tableau/current/it-it/pro/desktop/it-it/Img/environ_analytics_pane.png)

Riquadro analisi di Tableau Desktop

In Tableau Desktop, le opzioni per l’aggiunta di oggetti di analisi alla vista sono disponibili nel riquadro o menu Analisi oppure nel contesto della vista. Quando ad esempio si modifica un asse sono disponibili righe di riferimento e bande, mentre dal menu Analisi è possibile selezionare le linee di tendenza e le previsioni.

Il riquadro Analisi fornisce accesso alle varie opzioni con la funzione trascina e rilascia.

Sul Web, la maggior parte degli oggetti di analisi sono disponibili nel pannello Analisi.

## Confrontare i dati degli indicatori con le righe ricalcolate

Se nella vista è presente un oggetto analitico, come una linea media, una linea costante, una linea di tendenza, una linea di riferimento, una linea di distribuzione o una banda, selezionando uno o più indicatori nella vista puoi confrontare immediatamente i dati analitici per gli indicatori selezionati con tutti i dati nella vista.

Ad esempio, la selezione di indicatori in una vista che contiene una linea di tendenza crea una seconda linea di tendenza ricalcolata il cui valore è determinato solo dagli indicatori selezionati, quindi puoi confrontare tale tendenza con la tendenza generale.

![Confronto di due viste con una linea di tendenza ricalcolata](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks2.png)

Quando selezioni gli indicatori in una vista che contengono già oggetti analitici, le linee non significative vengono visualizzate per impostazione predefinita. In Tableau Desktop, se non desideri creare linee ricalcolate, puoi disattivarle.

**Disattiva linee ricalcolate (solo Tableau Desktop):**

1. Seleziona un oggetto di analisi nella vista, (ad esempio una linea di tendenza), e fai clic su Modifica.
2. Nella finestra di dialogo **Modifica**, deseleziona Mostra riga ricalcolata per punti dati evidenziati o selezionati..
    
    ![Selezione della finestra di dialogo Modifica](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks3.png)

In alternativa, puoi fare clic con il pulsante destro del mouse (Control-clic su Mac) su un oggetto di analisi nella vista e deselezionare Mostra riga ricalcolata.

Quando ritorni sulla vista e selezioni o evidenzi gli indicatori, le linee ricalcolate non appaiono. Per maggiori informazioni, consulta [Azioni di evidenziazione](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight.htm).

### Linee ricalcolate e azioni di evidenziazione

Le linee ricalcolate funzionano anche con azioni di evidenziazione, sia nei fogli di lavoro che nella dashboard.

Ad esempio, se crei un’azione di evidenziazione in una dashboard, la selezione degli indicatori in un foglio evidenzia gli indicatori in altri fogli nel pannello di controllo. Se questi altri fogli hanno linee di tendenza, linee di riferimento o altri oggetti di analisi, le linee ricalcolate appaiono come le viste aggiornate.

![Esempio di linee ricalcolate e azioni di evidenziazione](/tableau/current/it-it/pro/desktop/it-it/Img/inspectdata_select_marks4.png)

## Utilizza Dettagli dati per visualizzare le informazioni della vista

A partire dalla versione 2019.3, Tableau Catalog è disponibile nell’offerta di Data Management per Tableau Server e Tableau Cloud. Quando Tableau Catalog è abilitato nell’ambiente, puoi utilizzare il riquadro Dettagli dati per conoscere le informazioni di visualizzazione. Per maggiori informazioni su Tableau Catalog, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).

Quando guardi una vista pubblicata e Tableau Catalog è abilitato nel tuoi ambiente, è possibile visualizzare le informazioni sui dati utilizzati nella vista selezionando Dettagli dati nella barra degli strumenti sopra la vista nelle cartelle di lavoro nelle dashboard. I dettagli includono:

- Un grafico sparkline che mostra il numero di visualizzazioni di un foglio o una dashboard nelle ultime 12 settimane.
- Informazioni sulla cartella di lavoro (nome, progetto, autore, data di modifica, avvisi sulla qualità dei dati).
- Le origini dati utilizzate nel foglio o nella dashboard.
- Un elenco dei campi in uso. Seleziona un campo per visualizzare i relativi metadati, ad esempio una descrizione o un calcolo.

![Riquadro di esempio Dettagli dati](/tableau/current/it-it/pro/desktop/it-it/Img/dm_data_details_sparkline.png)

I collegamenti nel riquadro Dettagli dati portano a quella voce, che si apre in una finestra separata.

Se è presente un avviso sulla qualità dei dati nella derivazione di dati utilizzati in una vista, cartella di lavoro o dashboard, la scheda Dettagli dati visualizza un cerchio blu con un punto esclamativo bianco. Fai clic sulla scheda Dettagli dati, quindi fai clic sull’avviso sulla qualità dei dati per visualizzarne i dettagli.

![Visualizzazione dei dettagli degli avvisi sulla qualità dei dati](/tableau/current/it-it/pro/desktop/it-it/Img/dm_data_details_dqw.png)

### Avvisi sulla qualità dei dati con visibilità elevata

Se un avviso sulla qualità dei dati viene contrassegnato come importante, ad esempio dal proprietario dell’elemento dati o da un amministratore:

- Quando un utente apre una vista pubblicata che utilizza i dati interessati, viene visualizzata una notifica con un collegamento al riquadro Dettagli dati:  
      
    ![Messaggio informativo di un avviso sulla qualità dei dati in una vista](/tableau/current/it-it/pro/desktop/it-it/Img/dm_dqw_hv_alert.png)
- Nel riquadro Dettagli dati (e nelle altre aree di Tableau) la visibilità dell’avviso viene aumentata utilizzando un simbolo di avviso giallo:  
      
    ![Avviso sulla qualità dei dati con visibilità elevata nel riquadro Dettagli dei dati](/tableau/current/it-it/pro/desktop/it-it/Img/dm_dqw_hv_datadet.png)

### I campi possono visualizzare le descrizioni a monte

Se un campo utilizzato in una vista non ha una descrizione nella cartella di lavoro, Catalog può cercare e visualizzare la descrizione dal campo o dalla colonna a monte, se esistente. Se un’origine dati pubblicata è a monte e dispone di una descrizione per questo campo, il riquadro Dettagli dati visualizza la descrizione di tale campo. In caso contrario, il campo mostra la descrizione dalla colonna a cui fa riferimento il campo nella tabella a monte.

Quando un campo ottiene la propria descrizione da un’origine a monte, accanto a Descrizione appare un’icona di informazioni che indica da dove è stata recuperata la descrizione.

![Il testo dell’icona delle informazioni descrive l’origine della descrizione](/tableau/current/it-it/pro/desktop/it-it/Img/dm_data_details_description.png)

Alcuni campi, come un campo calcolato, un campo di gruppo o un campo di insieme, non supportano la visualizzazione di una descrizione da un’origine a monte. Inoltre, le cartelle di lavoro e le origini dati non supportano la visualizzazione delle descrizioni dei campi o delle colonne a monte.

Per informazioni sull’aggiunta di descrizioni, consulta "Aggiungere o modificare descrizioni" in [Gestire i contenuti Web](https://help.tableau.com/current/pro/desktop/it-it/qs_content_page.htm#add-or-edit-descriptions).

## Altri articoli in questa sezione