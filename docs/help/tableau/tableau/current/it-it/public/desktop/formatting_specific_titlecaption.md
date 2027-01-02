---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92c6b9df44e84c92a093c143a9f7a56725eaa6642a962d48707e33b3480a7476
title: Formattare singole parti della vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_specific_titlecaption.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_specific_titlecaption.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16e005ab3b4aeedfa9405360fb61b0e0e8d185765633520e4f471f3f64c233d1
description: Format individual view parts such as titles, captions, tooltips, and controls.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Formattare singole parti della vista

Puoi formattare singole parti della vista, inclusi elementi di testo come titoli, didascalie e informazioni.Puoi anche formattare singoli controlli, tra cui legende, filtri, evidenziatori e controlli parametro.

## Elementi di testo

Gli elementi di testo, come titoli, didascalie e informazioni, possono apparire nella vista in diversi modi.Puoi scegliere di nascondere o mostrare titoli e didascalie nel tuo foglio di lavoro.Puoi anche aggiungere informazioni a indicatori.

### **Mostrare titoli e didascalie**

Se un titolo o una didascalia non viene visualizzato, apri il menu Foglio di lavoro e scegli Mostra titolo o Mostra didascalia.

Per le dashboard e le storie, sono disponibili opzioni equivalenti nei rispettivi menu (ad esempio, Dashboard > Mostra titolo).È inoltre disponibile una casella di controllo per attivare o disattivare il titolo della dashboard o della storia, disponibile nel riquadro di sinistra.

![](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_objects_left_pane.png)

### Modificare titoli e didascalie

1. In un foglio di lavoro passa il puntatore del mouse sul titolo per accedere al menu contestuale, seleziona la freccia a discesa sul lato destro e quindi Modifica titolo o Modifica didascalia.In alternativa: 
    1. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sull’elemento che vuoi modificare e seleziona Modifica.
    2. In Tableau Cloud fai doppio clic sul titolo del foglio di lavoro.
2. Nella finestra di dialogo Modifica titolo modifica il testo e formatta il carattere, le dimensioni, lo stile, il colore e l’allineamento.Se lo desideri, utilizza il menu Inserisci per aggiungere testo dinamico come le proprietà del foglio e i valori dei campi.Per reimpostare il titolo o la didascalia al valore predefinito, fai clic su Reimposta.

![Finestra di dialogo etichettata “Modifica titolo” con un campo di testo modificabile per il nome del foglio.](/tableau/current/it-it/public/desktop/it-it/Img/title3.png)

### Formattare titoli e didascalie

Per informazioni su come visualizzare o nascondere un titolo, consulta [Titoli](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Titles).

1. In un foglio di lavoro fai clic con il pulsante destro del mouse (Control-clic su Mac) su un titolo, una didascalia o una legenda e seleziona Formato <elemento>, ad esempio Formato titolo.
2. Nel riquadro **Formato** utilizza gli elenchi a discesa per modificare l’ombreggiatura o il bordo predefiniti.

![Mappa del mondo con grafici a torta tracciati sui paesi.](/tableau/current/it-it/public/desktop/it-it/Img/title4.png)

### Modificare i titoli della dashboard

Per informazioni su come visualizzare o nascondere un titolo, consulta [Titoli](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Titles).

1. In una dashboard fai doppio clic sul titolo.
2. Nella finestra di dialogo Modifica titolo, formatta il titolo come desideri.Puoi immettere un nuovo titolo per la dashboard oppure una descrizione, nonché modificare il carattere, le dimensioni, l’enfasi, il colore e l’allineamento.Puoi inoltre digitare un URL di un sito Web e Tableau creerà automaticamente un collegamento ipertestuale.
    
    **Nota**: se modifichi il collegamento ipertestuale, assicurati di eliminare l’intero collegamento ipertestuale e quindi immettine uno nuovo.In caso contrario, si aggiornerà il testo del collegamento ipertestuale, ma non l’URL.
3. Al termine, fai clic su OK.Il titolo della dashboard si aggiorna con le modifiche.

### Formattare le informazioni

Le informazioni sono dettagli che appaiono quando passi il puntatore su uno o più indicatori nella vista.Le informazioni offrono anche comodi strumenti per filtrare o rimuovere rapidamente una selezione, selezionare indicatori con lo stesso valore o visualizzare i dati sottostanti.

- Per maggiori dettagli sulle informazioni, consulta [Informazioni](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Tooltips).
- Per mostrare una visualizzazione in un riquadro delle informazioni, consulta [Creare viste nelle informazioni (Vista in Informazioni)](https://help.tableau.com/current/public/desktop/it-it/viz_in_tooltip.htm).

Puoi modificare le informazioni perché includano testo sia statico che dinamico.Inoltre, puoi modificare quali campi includere nelle informazioni automatiche.

1. Nella scheda Indicatori seleziona Informazioni.Le informazioni sono specificate per ogni foglio e possono essere formattate utilizzando gli strumenti appositi nella parte superiore della finestra di dialogo Modifica informazioni.
2. Utilizza il menu Inserisci nella parte superiore della finestra di dialogo per aggiungere testo dinamico come i valori dei campi, le proprietà del foglio e altro ancora.
3. Utilizza gli strumenti di formattazione nella parte superiore della finestra di dialogo Modifica informazioni.

Sono disponibili anche diverse personalizzazioni facoltative.

#### Modificare il colore di sfondo e l’opacità delle informazioni

Puoi personalizzare l’ombreggiatura dello sfondo e la trasparenza delle informazioni nel foglio di lavoro per adattarle al tuo design o migliorarne la leggibilità.Per regolare l’opacità dello sfondo e le impostazioni del colore, utilizza la finestra di dialogo Modifica informazioni o il riquadro di formattazione.

##### Tableau Desktop versione 26.3 e successive:

1. Seleziona Formato > Ombreggiatura.
2. Nel riquadro Formato ombreggiatura, individua Informazioni.
3. Seleziona il menu a discesa Informazioni per aprire la tavolozza.
4. Seleziona un colore dalla tavolozza oppure seleziona Altri colori per ulteriori opzioni.
5. Trascina il dispositivo di scorrimento Opacità o immetti una percentuale per regolare la trasparenza.  
      
    ![Finestra di dialogo per la formattazione del riquadro delle informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/tooltips.png)

##### Tableau Cloud e Server:

1. Seleziona Formato \> Foglio di lavoro.
2. Espandi il riquadro Ombreggiatura e individua Informazioni.
3. Seleziona il menu a discesa Informazioni (o Riempimento) per aprire la tavolozza.
4. Seleziona un colore dalla tavolozza o immetti un codice esadecimale personalizzato.
5. Trascina il dispositivo di scorrimento Opacità o immetti una percentuale per regolare la trasparenza.

##### Finestra di dialogo Modifica informazioni:

1. Nella scheda Indicatori, seleziona Informazioni oppure seleziona Foglio di lavoro > Informazioni.
2. Nella finestra di dialogo Modifica informazioni, seleziona il menu a discesa dell’ombreggiatura dello sfondo (icona del secchio di vernice) sulla barra degli strumenti di formattazione.
3. Seleziona un campione di colore dalla tavolozza oppure seleziona Altri colori per ulteriori opzioni.
4. Trascina il dispositivo di scorrimento Opacità o immetti una percentuale per regolare la trasparenza.  
      
    ![Opzioni per la formattazione del riquadro informazioni disponibili nella finestra di dialogo Modifica informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/tooltipformat.png)

#### Valori di testo dinamici

Utilizza l’elenco a discesa Inserisci nella parte superiore della finestra di dialogo per aggiungere testo dinamico come valori dei campi, proprietà del foglio e altro ancora.

L’opzione Tutti i campi nel menu Inserisci aggiunge tutti i nomi e i valori dei campi utilizzati nella vista.L’inserimento del parametro Tutti i campi aggiorna le informazioni man mano che si cambia la vista.Utilizza l’opzione Tutti i campi anche per escludere i campi.

#### Pulsanti di comando

Seleziona l’opzione Includi pulsanti di comando per mostrare le opzioni di filtro e visualizzazione dei dati nelle informazioni.

Ad esempio, l’inclusione dei pulsanti di comando consente di aggiungere i pulsanti Mantieni solo, Escludi e Visualizza dati alle informazioni.Questi pulsanti di comando sono disponibili sia in Tableau Desktop che quando la vista è pubblicata sul Web o visualizzata su un dispositivo mobile.Deselezionando Includi pulsanti di comando, verrà nascosto anche il riepilogo dell’aggregazione se sono selezionati più indicatori.

#### Selezione per categoria

Seleziona la casella di controllo Consenti selezione per categoria per selezionare gli indicatori in una vista che hanno lo stesso valore selezionando un campo discreto in un riquadro delle informazioni.Per maggiori informazioni, consulta [Informazioni](https://help.tableau.com/current/public/desktop/it-it/view_parts.htm#Tooltips).

## Controlli

A partire da Tableau 2024.2, puoi formattare i controlli, incluse legende, filtri rapidi, evidenziatori e controlli parametro singolarmente o tutti insieme.In Tableau 2024.1 e versioni precedenti, questi controlli accettano qualsiasi formattazione applicata a livello di foglio di lavoro.

### Mostrare i controlli

#### Legende

Nel foglio di lavoro viene visualizzata automaticamente una legenda quando codifichi gli indicatori rilasciandoli nelle schede Colore, Forma o Dimensione.

#### Filtri

Se non viene visualizzato un controllo filtro, passa il puntatore del mouse sul campo nella casella dei filtri, espandi il menu contestuale e seleziona Mostra filtro.

#### Evidenziatori

Nel foglio di lavoro viene visualizzato automaticamente un evidenziatore quando è stato attivato.

Per ulteriori informazioni sugli evidenziatori, consulta [Evidenziare i punti dati nel contesto](https://help.tableau.com/current/pro/desktop/it-it/actions_highlight_highlighter.htm).

#### Parametri

Se non viene visualizzato un controllo parametro, passa il puntatore del mouse sul parametro nel riquadro Dati, espandi il menu contestuale e seleziona Mostra parametro.

Per ulteriori informazioni sui parametri, consulta [Creare parametri](https://help.tableau.com/current/pro/desktop/it-it/parameters_create.htm).

### Formattare i controlli in Tableau Desktop

1. Dal controllo espandi il menu contestuale facendo clic sulla freccia a discesa in alto a destra della casella.  
      
    ![Percorso del menu contestuale del controllo evidenziato.](/tableau/current/it-it/public/desktop/it-it/Img/format_individualcontrol_context.png)
2. Seleziona Formato
3. Selezionare Questo \[controllo\] o Tutti i \[controlli\]
    
      
    ![Menu contestuale del controllo parametro](/tableau/current/it-it/public/desktop/it-it/Img/format_individualcontrol_desktop.png)  
    
    Se selezioni Questo \[controllo\], eventuali aggiornamenti della formattazione apportati verranno applicati solo al controllo selezionato.Se selezioni Tutti i \[controlli\], qualsiasi formattazione aggiornata verrà applicata a tutti i controlli di tale tipo, ad esempio a tutti i parametri.
4. Apporta le modifiche alla formattazione nel riquadro della formattazione sul lato sinistro della visualizzazione. Puoi formattare il titolo e il corpo del testo, inclusi carattere, stile del carattere, testo e colore.Puoi anche formattare l’ombreggiatura e il bordo dello sfondo.

Nota: in Tableau Desktop la formattazione di un singolo controllo sovrascrive quella applicata a livello di foglio di lavoro.Se desideri che le successive modifiche alla formattazione vengano applicate a tutti gli elementi, devi prima cancellare la formattazione applicata a livello di singolo controllo.Alcuni elementi di formattazione, come i bordi, potrebbero non essere visualizzati in un foglio di lavoro, ma verranno mostrati nella visualizzazione quando vengono aggiunti a una dashboard.

### Formattare i controlli in Tableau Cloud e Tableau Server

1. Dal controllo espandi il menu contestuale facendo clic sulla freccia verso il basso in alto a destra della casella.
2. Seleziona Formato.
    
    Viene visualizzato un riquadro di formattazione a destra della visualizzazione.  
      
    ![Riquadro per la formattazione del singolo controllo in Tableau Cloud.Il controllo selezionato è evidenziato.](/tableau/current/it-it/public/desktop/it-it/Img/format_individualcontrol_cloud.png)
3. Per impostazione predefinita, le modifiche sono impostate per essere applicate solo al controllo Selezionato.Se desideri formattare tutti i tipi di controllo per questa vista, ad esempio tutti i filtri, seleziona Tutti.
4. Apporta le modifiche alla formattazione.È possibile formattare il testo, inclusi carattere, stile del carattere, testo e colore, nonché formattare l’ombreggiatura e il bordo dello sfondo.In questo riquadro puoi anche scegliere di mostrare o nascondere il titolo del controllo.

Nota: in Tableau Cloud puoi accedere ai singoli controlli di formattazione nel foglio di lavoro. La formattazione dei singoli controlli non è accessibile da una dashboard.

Per maggiori informazioni sull’aggiunta di controlli, inclusi legende, filtri e controlli parametro, consulta [Spazi, legende, schede e comandi aggiuntivi](https://help.tableau.com/current/pro/desktop/it-it/buildmanual_shelves.htm#additional-shelves-legends-cards-and-controls).