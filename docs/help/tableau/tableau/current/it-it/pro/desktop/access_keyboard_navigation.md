---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9374e77182f3804b2e59a4ab4cd57cd5f578bf7ecaddb4a092bbb99c06760601
title: Accessibilità da tastiera per Tableau sul Web
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/access_keyboard_navigation.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/access_keyboard_navigation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9bea1f573c7c7892d14533dd3fc9c819aef0920020c4b2be5055666cac52c9e
description: Reference of keyboard shortcuts and WAI-ARIA navigation patterns for interacting with web-rendered Tableau views.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Accessibilità da tastiera per Tableau sul Web

## Creare viste e dashboard

Gli utenti possono creare e interagire con visualizzazioni e dashboard in Tableau Cloud o Tableau Server utilizzando gli standard WAI-ARIA comunemente supportati per la navigazione da tastiera.

### Sequenze di tasti per la creazione di visualizzazioni

Utilizza questi controlli da tastiera per creare visualizzazioni senza l’utilizzo del mouse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Azione</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Sequenze di tasti</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spostare lo stato attivo in avanti tra gli elementi della visualizzazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">TAB</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spostare lo stato attivo all’indietro tra gli elementi della visualizzazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">MAIUSC+TAB</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Selezionare e aprire un menu di scelta rapida</p><p>Espandere o comprimere una scheda</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">INVIO</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Aprire il menu di scelta rapida</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">INVIO</span> o <span class="uicontrol">MAIUSC+F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Selezionare o deselezionare un elemento nello schema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">BARRA SPAZIATRICE</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spostare il campo a sinistra</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">CTRL+Freccia SINISTRA</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spostare il campo a destra</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">CTRL+Freccia DESTRA</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Annullare l’azione e tornare all’ultima posizione</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">ESC</span></td></tr></tbody></table>

### Sequenze di tasti con trascinamento della selezione

Utilizza questi controlli da tastiera per trascinare gli elementi selezionati senza mouse.

| Azione | Sequenze di tasti |
| --- | --- |
| Accedere alla modalità con trascinamento della selezione | Premi INVIO su una destinazione (ad esempio Colonne) tramite il menu di scelta rapida |
| Spostarsi in avanti | Freccia DESTRA o Freccia GIÙ |
| Spostarsi all’indietro | Freccia SINISTRA o Freccia SU |
| Rilasciare l’elemento | BARRA SPAZIATRICE |
| Annullare | ESC |

### Sequenze di tasti per la creazione di dashboard

Utilizza questi controlli da tastiera per aggiungere e rimuovere fogli di lavoro dalla dashboard, navigare nella dashboard e accedere ai menu di scelta rapida su una dashboard.

| Azione | Sequenze di tasti |
| --- | --- |
| Spostarsi tra regioni, zone, elemento di trascinamento e menu della zona | TAB o MAIUSC+TAB |
| Selezionare o deselezionare una zona; attivare il pulsante con lo stato attivo | BARRA SPAZIATRICE |
| Spostarsi nei contenuti della zona; attivare il pulsante con lo stato attivo | INVIO |
| Uscire dai contenuti della zona, quindi deselezionare la zona | ESC |
| Spostarsi all’interno dei contenuti della zona o tra i pulsanti del menu della zona | Tasti FRECCIA |
| Aprire il menu di scelta rapida della zona | CTRL+INVIO |

## Interagire con le viste

Gli utenti a cui viene inviato un collegamento a una visualizzazione conforme a WCAG in Tableau Cloud o Tableau Server possono interagire utilizzando gli standard WAI-ARIA comunemente supportati per la navigazione da tastiera.La seguente navigazione da tastiera si applica anche alle viste incorporate.

### Tutti i componenti

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo sul componente di navigazione successivo | TAB |
| Spostare lo stato attivo sul componente di navigazione precedente | MAIUSC+TAB |
| Attivare il pulsante | BARRA SPAZIATRICE o INVIO |

### Riquadro di navigazione e barra degli strumenti

Per evitare di visualizzare il riquadro di navigazione e la barra degli strumenti, seleziona Vai al contenuto.

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo sul componente successivo nel riquadro di navigazione | TAB |
| Spostare lo stato attivo sull’elemento successivo nella barra degli strumenti | DESTRA |
| Spostare lo stato attivo sull’elemento precedente nella barra degli strumenti | SINISTRA |
| Attivare il pulsante della barra degli strumenti selezionato | INVIO |
| Chiudere la finestra di un pulsante della barra degli strumenti | ESC |
| Nella finestra di un pulsante della barra degli strumenti, spostare lo stato attivo tra i componenti | TAB |
| Nella finestra di un pulsante della barra degli strumenti, spostare lo stato attivo per i menu a discesa | Tasti FRECCIA |
| Selezionare una nuova voce di menu dai menu a discesa | INVIO |
| Spostare lo stato attivo tra persone o gruppi in una casella di selezione dell’utente | SU/GIÙ |
| Eliminare o rimuovere le aggiunte in una finestra della barra degli strumenti selezionata | CANC |

### Finestra della barra degli strumenti per le viste personalizzate

| Azione | Sequenze di tasti |
| --- | --- |
| Rinominare la vista personalizzata | CTRL+R |
| Impostare la vista personalizzata predefinita | CTRL+D |
| Attivare o disattivare la visibilità per gli altri utenti | CTRL+P |
| Eliminare la vista personalizzata selezionata | Windows: CANC  
Mac OS: Fn+Cancella |

### Riquadro Commenti

| Azione | Sequenze di tasti |
| --- | --- |
| Applicare uno snapshot di commento alla vista | INVIO o BARRA SPAZIATRICE |
| Eliminare il commento | CANC o BACKSPACE |

### Schede Foglio

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo sull’elemento precedente | SINISTRA/SU |
| Spostare lo stato attivo sull’elemento successivo | DESTRA/GIÙ |
| Passare alla scheda con lo stato attivo | INVIO |

### Legende

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Azione</th><th>Sequenze di tasti</th></tr></thead><tbody><tr><td>Spostare lo stato attivo sull’elemento precedente</td><td>SU</td></tr><tr><td>Spostare lo stato attivo sull’elemento successivo</td><td>GIÙ</td></tr><tr><td>(Colonna singola) spostare lo stato attivo sull’elemento precedente, (colonna multipla) spostare lo stato attivo a sinistra</td><td>SINISTRA</td></tr><tr><td>(Colonna singola) spostare lo stato attivo sull’elemento successivo, (Colonna multipla) spostare lo stato attivo a destra</td><td>DESTRA</td></tr><tr><td>Spostare lo stato attivo sul primo elemento</td><td>HOME</td></tr><tr><td>Spostare lo stato attivo sull’ultimo elemento</td><td>FINE</td></tr><tr><td>Selezionare/deselezionare l’elemento</td><td>BARRA SPAZIATRICE</td></tr><tr><td><p>Attivare/disattivare l’evidenziazione</p><p class="note"><b>Nota</b>: questo è l’equivalente della tastiera per <span class="uicontrol">Evidenzia elementi selezionati</span>.</p></td><td>INVIO</td></tr><tr><td><p>Cancellare tutte le selezioni degli elementi</p><p class="note"><b>Nota</b>: per visualizzare il testo della legenda con maggiore contrasto, seleziona singole voci della legenda, quindi attiva o disattiva l’evidenziazione.</p></td><td>ESC</td></tr></tbody></table>

### Filtri

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo sull’elemento precedente | SINISTRA/SU |
| Spostare lo stato attivo sull’elemento successivo | DESTRA/GIÙ |
| Spostare lo stato attivo sul primo elemento | HOME |
| Spostare lo stato attivo sull’ultimo elemento | FINE |
| Attivare/disattivare la selezione (caselle di controllo, pulsanti di opzione) | BARRA SPAZIATRICE |
| Applicare le modifiche, se i pulsanti Annulla o Applica sono disponibili. | INVIO |
| Ripristinare le impostazioni predefinite | ESC |

### Controlli filtro e ricerca

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo dall’elemento del filtro ai pulsanti di controllo del filtro: ricerca, Valore singolo (Elenco)/Valori multipli (Elenco), Valore singolo (Menu a discesa)/Valori multipli (Menu a discesa), Includi/escludi valori.Premi BARRA SPAZIATRICE per selezionare un pulsante. | MAIUSC+TAB |
| Spostare lo stato attivo nel menu a discesa | Tasti FRECCIA |
| Scegliere una voce di menu | INVIO |
| Premi il pulsante di ricerca e immetti il termine di ricerca | BARRA SPAZIATRICE |
| Premi per cancellare l’input di ricerca.Premi nuovamente ESC per uscire dalla ricerca. | ESC |

### Controlli parametri

#### Valore singolo (elenco)

| Azione | Sequenze di tasti |
| --- | --- |
| Spostare lo stato attivo sull’elemento precedente | SINISTRA/SU |
| Spostare lo stato attivo sull’elemento successivo | DESTRA/GIÙ |
| Eseguire il commit della selezione e aggiornare il valore del parametro | BARRA SPAZIATRICE |

#### Valore singolo (elenco a discesa)

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Azione</th><th>Sequenze di tasti</th></tr></thead><tbody><tr><td><p>Elenco a discesa compresso: spostare lo stato attivo sull’elemento precedente ed eseguire il commit del valore</p><p>Elenco a discesa aperto: spostare lo stato attivo sull’elemento precedente ed eseguire il commit del valore; non esegue il commit del valore</p></td><td>SU</td></tr><tr><td><p>Elenco a discesa compresso: spostare lo stato attivo sull’elemento successivo ed eseguire il commit del valore</p><p>Elenco a discesa aperto: spostare lo stato attivo sull’elemento successivo ed eseguire il commit del valore; non esegue il commit del valore</p></td><td>GIÙ</td></tr><tr><td><p>Elenco a discesa compresso: aprire o chiudere l’elenco dei domini</p><p>Elenco a discesa aperto: eseguire il commit della selezione dell’elemento con lo stato attivo</p></td><td>BARRA SPAZIATRICE</td></tr><tr><td>Elenco a discesa aperto: comprimere l’elenco dei domini senza effettuare una selezione</td><td>ESC</td></tr></tbody></table>

#### Dispositivo di scorrimento

| Azione | Sequenze di tasti |
| --- | --- |
| Visualizzare l’elemento precedente nel dominio ed eseguire il commit | SINISTRA/SU |
| Visualizzare l’elemento successivo nel dominio ed eseguire il commit | DESTRA/GIÙ |

### Finestra Visualizza dati

**Nota:** i tasti di scelta rapida Visualizza dati sono disponibili in Tableau Cloud, Tableau Server e Tableau Desktop.

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Azione</th><th>Sequenze di tasti</th></tr></thead><tbody><tr><td>Spostare lo stato attivo su una visualizzazione</td><td>All’interno di una dashboard o di una cartella di lavoro, premi INVIO</td></tr><tr><td><p>Con lo stato attivo su una visualizzazione aprire la finestra <span class="uicontrol">Visualizza dati</span></p><p class="note"><b>Nota</b>: l’utilità per la lettura dello schermo in uso potrebbe richiedere una combinazione di tasti di modifica (MAIUSC, CTRL, ALT, CMD) insieme a INVIO.Consulta la documentazione dell’utilità per la lettura dello schermo.</p></td><td>MAIUSC+INVIO</td></tr><tr><td>Spostare lo stato attivo su qualsiasi cella all’interno della griglia di dati</td><td>Tasti FRECCIA</td></tr><tr><td>Interagire con le celle in una griglia</td><td>Utilizza i tasti FRECCIA per accedere alla cella.Premi INVIO per spostare lo stato attivo su un elemento all’interno di una cella,quindi interagisci con l’elemento utilizzando la navigazione da tastiera, ad esempio INVIO o BARRA SPAZIATRICE.Per tornare alla modalità di navigazione, premi ESC.</td></tr><tr><td>Spostare una colonna</td><td>All’interno della griglia di dati, utilizza i tasti FRECCIA per spostare lo stato attivo su una cella nella colonna desiderata.Premi INVIO, utilizza il tasto FRECCIA GIÙ per selezionare <span class="uicontrol">Sposta a sinistra</span> o <span class="uicontrol">Sposta a destra</span>, quindi premi INVIO.</td></tr><tr><td>Ordinare per colonna</td><td>All’interno della griglia di dati, utilizza i tasti FRECCIA per spostare lo stato attivo su una cella nella colonna desiderata.Premi INVIO, utilizza il tasto FRECCIA GIÙ per selezionare <span class="uicontrol">Ordinamento crescente</span> o <span class="uicontrol">Ordinamento decrescente</span>, quindi premi INVIO.</td></tr><tr><td>Rimuovere una colonna</td><td>All’interno della griglia di dati, utilizza i tasti FRECCIA per spostare lo stato attivo su una cella nella colonna desiderata.Premi INVIO, utilizza il tasto FRECCIA GIÙ per selezionare <span class="uicontrol">Rimuovi</span>, quindi premi INVIO.</td></tr><tr><td>Spostare lo stato attivo su un’altra tabella di dati</td><td>Premi TAB per spostare lo stato attivo sulla scheda <span class="uicontrol">Sommario</span>.Utilizza il tasto FRECCIA GIÙ per spostare lo stato attivo sulla tabella dati desiderata all’interno del riquadro <span class="uicontrol">Schede</span>.</td></tr><tr><td>Modificare il numero di righe</td><td>Premi TAB per spostare lo stato attivo sul campo del conteggio delle righe.Digita il numero di riga desiderato, quindi premi INVIO.</td></tr><tr><td>Mostrare o nascondere gli alias</td><td>Premi TAB per spostare lo stato attivo sul pulsante <span class="uicontrol">Impostazioni</span>.Premi INVIO per mostrare gli alias e premi nuovamente INVIO per nasconderli.</td></tr><tr><td>Aggiungere o rimuovere campi</td><td>Premi TAB per spostare lo stato attivo sul pulsante <span class="uicontrol">Mostra campi</span>.Premi INVIO per visualizzare un elenco di campi nell’origine dati.Utilizza i tasti FRECCIA per spostare lo stato attivo su ciascun nome di campo.Premi INVIO per rimuovere eventuali campi indesiderati dalla griglia dei dati.Per aggiungere nuovamente i campi alla griglia dei dati, premi INVIO sul campo desiderato per riselezionarlo.</td></tr><tr><td>Scaricare i dati così come vengono visualizzati nella finestra <span class="uicontrol">Visualizza dati</span></td><td>Premi TAB per spostare lo stato attivo sul pulsante <span class="uicontrol">Scarica</span>, quindi premi INVIO.Un file CSV contenente la vista personalizzata dei dati verrà scaricato nel browser.</td></tr><tr><td>Chiudere la finestra <span class="uicontrol">Visualizza dati</span></td><td>Windows: ALT+F4<br>Mac OS: Cmd+W</td></tr></tbody></table>

Nella finestra Visualizza dati sono presenti diverse tabulazioni che consentono di personalizzare i dati visualizzati.

![Tabella di esempio mostrata nella finestra Visualizza dati con callout che mostrano la sequenza delle tabulazioni](/tableau/current/it-it/pro/desktop/it-it/Img/access_viewdata_tabstops.png)

- **A** - Cella selezionata all’interno della griglia dei dati
- **B** - Riquadro Schede, espandi/comprimi
- **C** - Riquadro Schede, selezione corrente
- **D** - Campo Conteggio righe
- **E** - Pulsante Impostazioni
- **F** - Pulsante Mostra campi
- **G** - Pulsante Scarica

### Intestazioni delle visualizzazioni

<table class="table--plain"><colgroup><col><col></colgroup><thead><tr><th>Azione</th><th>Sequenze di tasti</th></tr></thead><tbody><tr><td>Spostare lo stato attivo su una visualizzazione</td><td>All’interno di una dashboard o di una cartella di lavoro, premi INVIO</td></tr><tr><td>Con lo stato attivo su una visualizzazione, spostare le intestazioni a sinistra, in alto, a destra o in basso</td><td>Tasti FRECCIA</td></tr><tr><td>Spostarsi in un’intestazione</td><td>INVIO</td></tr><tr><td><p>Spostarsi all’interno di un’intestazione o di un’intestazione nidificata</p></td><td>Tasti FRECCIA</td></tr><tr><td>Attivare/disattivare l’evidenziazione dell’intestazione</td><td>BARRA SPAZIATRICE</td></tr><tr><td>Uscire da un’intestazione</td><td>ESC</td></tr></tbody></table>

### Esempio: spostarsi in una vista in Tableau Cloud o Tableau Server

Questo esempio mostra come spostarsi e interagire con una vista tramite la navigazione da tastiera.

1. Premi TAB per spostare lo stato attivo sulla visualizzazione.
    
    **Nota:** il pulsante Vai al contenuto consente di saltare il riquadro di navigazione e la barra degli strumenti.Per andare direttamente alla pagina della vista, premi INVIO per selezionare Vai al contenuto.
    
    ![Pulsante Vai al contenuto](/tableau/current/it-it/pro/desktop/it-it/Img/Skip_to_content.png)
    
    **Nota:** in una cartella di lavoro con più schede dei fogli, premi TAB per spostare lo stato attivo sul riquadro Schede e utilizza i tasti freccia per spostare lo stato attivo tra le schede.Quindi premi INVIO o BARRA SPAZIATRICE per aprire un foglio specifico.
    
    ![Bordo blu intorno a una vista che indica che lo stato attivo è sulla vista](/tableau/current/it-it/pro/desktop/it-it/Img/access_vizfocus.png)
    
    Questa immagine mostra l’area di visualizzazione in un foglio.Un bordo blu indica lo stato attivo.
2. Passa ai filtri e alle legende nella vista premendo TAB.
    
    Per modificare un’impostazione del filtro, premi TAB per spostare lo stato attivo sul filtro, quindi premi i tasti freccia per spostarti tra le voci.
    
    - Premi BARRA SPAZIATRICE per passare da una voce all’altra.
    - Per i filtri a discesa: premi INVIO per applicare le modifiche ai filtri.Premi ESC per ripristinare le impostazioni predefinite.
    
    Per evidenziare gli elementi della legenda, premi TAB per spostare lo stato attivo sulla legenda, quindi premi i tasti freccia per spostarti tra gli elementi.
    
    - Premi BARRA SPAZIATRICE per passare da una voce all’altra.
        
        **Nota**: per visualizzare il testo della legenda con maggiore contrasto, seleziona singole voci della legenda, quindi attiva o disattiva l’evidenziazione.
    - Premi INVIO per evidenziare gli elementi della legenda selezionati nella vista.Premi nuovamente INVIO per disattivare l’evidenziazione.
    - Premi ESC per cancellare tutte le selezioni delle voci.
    
    Vedi la tabella delle sequenze di tasti all’inizio di questo articolo per l’elenco delle opzioni di battitura per legende e filtri.
3. Per accedere ai dati sottostanti che possono essere letti dall’utilità per la lettura dello schermo, seleziona l’area di visualizzazione e premi INVIO.
    
    **Nota**: l’utilità per la lettura dello schermo potrebbe richiedere una certa combinazione di tasti di modifica (MAIUSC, CTRL, ALT, CMD) insieme a INVIO.Per maggiori informazioni, consulta la documentazione dell’utilità per la lettura dello schermo.
    
    ![Bordo blu intorno a una vista che indica che lo stato attivo è sulla vista](/tableau/current/it-it/pro/desktop/it-it/Img/access_viewfocus.png)
    
    La finestra **Visualizza dati** si apre in una nuova finestra del browser.
    
    ![Tabella di esempio mostrata nella scheda Riepilogo della finestra Visualizza dati](/tableau/current/it-it/pro/desktop/it-it/Img/access_viewdata_summary.png)
    
    Nella finestra Visualizza dati lo stato attivo è sulla prima cella della griglia dei dati.Utilizza i tasti freccia per spostare lo stato attivo su qualsiasi cella all’interno della griglia dei dati.
    
    Con una cella attiva, premi INVIO per aprire il menu di scelta rapida per spostare, ordinare o rimuovere una colonna.
    
    ![Tabella di esempio mostrata nella scheda Riepilogo della finestra Visualizza dati con il menu di scelta rapida visualizzato](/tableau/current/it-it/pro/desktop/it-it/Img/access_viewdata_columncontext.png)
    
    Per spostare lo stato attivo sul riquadro Schede, premi TAB.Premi INVIO per espandere o comprimere il riquadro.
    
    Per modificare i dati mostrati all’interno della tabella, premi TAB per spostare lo stato attivo all’interno del riquadro Schede.Utilizza i tasti freccia per spostare lo stato attivo su una tabella di dati specifica e premi INVIO.
    
    Premi TAB per spostare lo stato attivo sul campo del conteggio delle righe.Per modificare il conteggio delle righe, digita il numero di riga desiderato e premi INVIO.
    
    Premi TAB per spostare lo stato attivo sul pulsante Impostazioni.Premi INVIO per mostrare gli alias e premi nuovamente INVIO per nasconderli.
    
    Premi TAB per spostare lo stato attivo sul pulsante Mostra campi.Premi INVIO per visualizzare un elenco di campi nell’origine dati.Utilizza i tasti freccia per spostare lo stato attivo su ciascun nome di campo.Premi INVIO per passare da un campo all’altro nella griglia dei dati.
    
    ![Tabella di esempio mostrata nella scheda Riepilogo della finestra Visualizza dati con il menu Mostra campi visualizzato](/tableau/current/it-it/pro/desktop/it-it/Img/access_viewdata_showfields.png)
    
    Premi TAB per spostare lo stato attivo sul pulsante Scarica.Premi INVIO.Un file CSV contenente i dati personalizzati verrà scaricato nel browser.
    
    **Nota:** il browser Web in uso potrebbe richiedere una combinazione di tasti diversa per aprire i file scaricati.Consulta la documentazione del browser Web.
    
    Premi ALT+F4 (Windows) o Cmd+W (Mac OS) per chiudere la finestra Visualizza dati.
4. Per accedere ai pulsanti nella barra degli strumenti, sposta il cursore sull’area della barra degli strumenti, quindi utilizza la freccia destra per passare al pulsante della barra successivo.
    
    Premi INVIO per attivare il pulsante Commenti sulla barra degli strumenti.
    
    Digita il commento nel campo Aggiungi un commento.Per aggiungere uno snapshot al commento, premi TAB per spostare lo stato attivo sul pulsante dello snapshot.Premi INVIO per aggiungere uno snapshot.Premi TAB per spostare lo stato attivo sul pulsante Pubblica.Premi INVIO per aggiungere il commento.
    
    Premi TAB per spostarti tra le opzioni nella finestra del pulsante, tra cui quella per chiudere dalla finestra.

## Gestire il contenuto

Utilizza le seguenti interazioni da tastiera per gestire il contenuto su Tableau Server o Tableau Cloud.

### Organizzare i preferiti o le raccolte

Nella pagina Preferiti o nelle raccolte di cui sei il proprietario puoi spostare gli elementi quando il contenuto viene visualizzato nella vista griglia.L’ordine in cui disponi gli elementi viene visualizzato come ordinamento personalizzato nel menu Ordina per.Per maggiori informazioni, consulta [Contrassegnare come preferiti](https://help.tableau.com/current/pro/desktop/it-it/favorites.htm).

| Azione | Sequenze di tasti |
| --- | --- |
| Selezionare l’elemento | Windows: ALT+freccia SU; Mac OS: Opzione+freccia su |
| Spostare l’elemento a sinistra | SINISTRA |
| Spostare l’elemento a destra | DESTRA |
| Annullare lo spostamento | ESC o TAB |
| Rilasciare l’elemento | Windows: ALT+freccia GIÙ; Mac OS: Opzione+freccia giù |

## Interagire con Tableau Pulse

### Modificare le definizioni di Tableau Pulse

Quando crei o modifichi una definizione di metrica in Tableau Pulse, puoi utilizzare la tastiera per spostarti tra i passaggi e per saltarli.

![Passaggi relativi alle definizioni di Tableau Pulse](/tableau/current/it-it/pro/desktop/it-it/Img/pulse_edit_definition_stepper.png)

| Azione | Sequenze di tasti |
| --- | --- |
| Avanzare al passaggio successivo nell’elenco dei passaggi | DESTRA/GIÙ |
| Tornare al passaggio precedente nell’elenco dei passaggi | SINISTRA/SU |
| Aprire il passaggio selezionato | INVIO |
| Tornare all’elenco dei passaggi | ESC |
| Passare al pulsante Salva o Avanti | Windows: CTRL+MAIUSC+INVIO  
Mac OS: Cmd+Maiuscole+Invio |
| Passare al pulsante Annulla | Windows: CTRL+MAIUSC+BACKSPACE  
Mac OS: Cmd+Maiuscole+Cancella |