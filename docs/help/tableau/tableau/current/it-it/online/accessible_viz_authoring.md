---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7046afb9293a04c4e2ab6c011d275d1172452ab620588457b582fc0fadead415
title: Creare visualizzazioni con tecnologie assistive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/it-it/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac3b89533c5fc1e9d3aa610d2920dbaa942c5b3b02b679e0ce79d6004f150c1c
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Passa al contenuto principale](#main-content)

# Creare visualizzazioni con tecnologie assistive

A partire da Tableau 2026.1, puoi creare e modificare visualizzazioni in Tableau Cloud e Tableau Public utilizzando solo una tastiera. Questa funzionalità che offre accessibilità solo da tastiera consente agli utenti di creare contenuti senza mouse, offrendo un’esperienza coerente per coloro che utilizzano utilità per la lettura dello schermo o preferiscono la navigazione da tastiera. Tableau fornisce annunci durante la navigazione, grazie ai quali è possibile capire quale parte dell’interfaccia è attiva.

## Creare una vista utilizzando la tastiera

Puoi spostarti nel riquadro Dati, aggiungere campi alla visualizzazione e riorganizzare gli elementi negli spazi utilizzando sequenze di tasti standard.

### Aggiungere campi al foglio di lavoro dal riquadro Dati

1. Utilizza il tasto TAB per spostare lo stato attivo sul riquadro Dati.
2. Utilizza i tasti FRECCIA GIÙ e FRECCIA SU per spostarti nell’elenco di campi.
3. Per selezionare o deselezionare un campo, premi la BARRA SPAZIATRICE. Per selezionare un campo e aprire il relativo menu contestuale, premi INVIO.

L’utilizzo del menu contestuale consente di inserire il campo esattamente nella posizione desiderata nella visualizzazione.

1. Nel menu contestuale, seleziona Aggiungi a dal menu.
2. Utilizza i tasti FRECCIA per selezionare il punto in cui desideri posizionare il campo. Mentre scorri tra le posizioni con i tasti FRECCIA, nelle aree di destinazione viene visualizzato un indicatore arancione dello stato attivo, ad esempio nello spazio Colonne o nella scheda Pagine.
3. Premi la BARRA SPAZIATRICE per rilasciare l’elemento nella posizione specificata. Tableau aggiunge il campo alla vista e aggiorna immediatamente la visualizzazione.

Quando il campo viene rilasciato nella posizione specificata, lo stato attivo torna nel riquadro Dati.

Se desideri annullare un’azione o chiudere il menu contestuale senza effettuare una selezione, premi ESC. In questo modo lo stato attivo verrà di nuovo spostato nel campo del riquadro Dati.

Puoi anche creare una visualizzazione utilizzando la tastiera e interagendo con il pannello Mostra. Per maggiori informazioni sulla creazione di una vista con Mostra, consulta [Utilizzare Mostra per avviare una vista](https://help.tableau.com/current/pro/desktop/it-it/buildauto_showme.htm).

### Configurare le opzioni per le schede Filtri e Indicatori

Quando rilasci un campo nella scheda Filtri o Indicatori, devi completare qualche altro passaggio.

#### Per la scheda Filtri:

1. Rilascia il campo sulla scheda Filtri. Verrà visualizzata la finestra di dialogo di configurazione del filtro.
2. Utilizza il tasto TAB per spostarti tra le sezioni della finestra di dialogo del filtro (ad esempio, Generale o Condizione).
3. Premi INVIO per aprire una sezione o un elenco di opzioni.
4. Scorri tra le opzioni disponibili utilizzando i tasti FRECCIA.
5. Premi nuovamente INVIO per selezionare gli elementi che desideri filtrare.
6. Dopo aver configurato il filtro, premi TABfinché non raggiungi il pulsante di azione desiderato, ad esempio Ripristina, Applica, Annulla oppure OK.
7. Premi INVIO per confermare la scelta. Il filtro viene salvato e la finestra di dialogo viene chiusa automaticamente.

#### Per la scheda Indicatori:

1. Rilascia il campo desiderato sulla scheda Indicatori.
2. Utilizza i tasti FRECCIA per selezionare la proprietà visiva specifica per la codifica, ad esempio Colore, Dimensione, Etichetta.
3. Premi la BARRA SPAZIATRICE per posizionare il campo sulla casella della codifica.

##### Per configurare le impostazioni per un campo esistente nella scheda Indicatori:

1. Assicurati che la scheda o il campo pertinente sia attivo, quindi premi INVIO per aprire il relativo menu contestuale e visualizzare ulteriori opzioni per la visualizzazione.
2. Utilizza il tasto TAB per spostarti tra le varie impostazioni all’interno del menu, ad esempio, nella scheda Colore, spostati tra Modifica colori, Opacità, Bordo e Alone.
3. Con l’impostazione attiva, regola il valore utilizzando i tasti FRECCIA. Ad esempio, con l’opzione Opacità attiva, utilizza i tasti FRECCIA SINISTRA o FRECCIA GIÙ per diminuire l’opacità e i tasti FRECCIA DESTRA o FRECCIA SU per aumentarla.

### Interagire con i campi nella visualizzazione con una tastiera

Un campo inserito in una visualizzazione viene spesso definito pillola. Puoi spostarli in una posizione diversa, copiarli in un’altra posizione e rimuoverli dalla visualizzazione, ma la sequenza di tasti è leggermente diversa.

1. Utilizza il tasto TAB per spostarti nel foglio di lavoro fino a quando il campo con cui desideri interagire non è attivo.
2. Premi INVIO per aprire il menu contestuale del campo.
3. Utilizza i tasti FRECCIA per passare all’azione successiva, ad esempio Sposta in o Copia in, quindi premi nuovamente INVIO.
4. Se stai spostando o copiando il campo, utilizza i tasti FRECCIA per selezionare il punto in cui desideri posizionarlo. Mentre scorri tra le posizioni con la freccia, nelle aree di destinazione viene visualizzato un indicatore arancione dello stato attivo.
5. Premi la BARRA SPAZIATRICE per spostare o copiare l’elemento nella nuova posizione.
6. Se stai rimuovendo un campo dalla visualizzazione, utilizza i tasti FRECCIA per passare a Rimuovi e premi INVIO.

Lo stato attivo non viene spostato su altri elementi. Ad esempio, se hai copiato un campo nello spazio Righe, lo stato attivo rimane nello spazio Righe.

## Controlli da tastiera per la creazione

### Sequenze di tasti per la creazione di visualizzazioni

Utilizza questi controlli da tastiera per creare visualizzazioni senza l’utilizzo del mouse.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Azione</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Sequenze di tasti</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sposta lo stato attivo in avanti tra gli elementi della visualizzazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">TAB</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sposta lo stato attivo all’indietro tra gli elementi della visualizzazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">MAIUSC+TAB</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Seleziona e apre un menu contestuale</p><p>Espande o comprime una scheda</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">INVIO </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Apre il menu contestuale</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">INVIO</span> o <span class="uicontrol">MAIUSC+F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seleziona o deseleziona un elemento nello schema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">BARRA SPAZIATRICE</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sposta il campo a sinistra</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">CTRL+FRECCIA SINISTRA</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sposta il campo a destra</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">CTRL+FRECCIA DESTRA</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Annulla l’azione e torna all’ultima posizione</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">ESC</span></td></tr></tbody></table>

### Sequenze di tasti con trascinamento della selezione

Utilizza questi controlli da tastiera per trascinare e rilasciare gli elementi selezionati senza mouse.

| Azione | Sequenze di tasti |
| --- | --- |
| Accede alla modalità con trascinamento della selezione | Premi INVIO su una destinazione (ad esempio Colonne) tramite il menu contestuale |
| Si sposta in avanti | FRECCIA DESTRA o FRECCIA GIÙ |
| Si sposta all’indietro | FRECCIA SINISTRA o FRECCIA SU |
| Rilascia l’elemento | BARRA SPAZIATRICE |
| Annulla | ESC |

### Procedura dettagliata: aggiungere un campo al foglio di lavoro utilizzando una tastiera in tre fasi

**Fase uno:** nel riquadro Dati, utilizza i tasti FRECCIA per passare a un campo, quindi premi INVIO per selezionarlo e aprire il relativo menu contestuale.  
![Riquadro Dati di Tableau con una dimensione denominata Genere selezionata.](/tableau/current/it-it/online/it-it/Img/accessible_authoring_step1.png)  

**Fase due:** spostati tra le opzioni utilizzando i tasti FRECCIA, quindi premi INVIO. Ad esempio, sposta la selezione su Aggiungi a e premi INVIO.  
  
![Riquadro Dati di Tableau con Genere selezionato. Il menu contestuale di Genere è aperto e lo stato attivo è su “Foglio (automaticamente)”.](/tableau/current/it-it/online/it-it/Img/accessible_authoring_step2.png)

**Fase tre**: utilizza i tasti FRECCIA per passare alla posizione desiderata per il campo, ad esempio Foglio (automaticamente), quindi premi INVIO.  
  
![Area di lavoro di Tableau, in cui ora viene creata una tabella dopo aver seguito la procedura per creare una visualizzazione.](/tableau/current/it-it/online/it-it/Img/accessible_authoring_step3.png)

Tableau crea automaticamente una visualizzazione con il campo, rilasciandolo nella posizione più logica in base al tipo di dati e alla vista corrente.

## Creare una dashboard utilizzando la tastiera

Puoi aggiungere e rimuovere fogli di lavoro dalla dashboard, navigare nella dashboard e accedere ai menu di scelta rapida su una dashboard, tutto utilizzando sequenze di tasti standard.

### Come funziona lo spostamento dello stato attivo da tastiera nella dashboard

Utilizza TAB e MAIUSC+TAB per spostarti tra le aree principali della dashboard in ordine di lettura:

1. Barra degli strumenti
2. Riquadro di sinistra (riquadro Dati, riquadro Analisi o riquadro Dashboard)
3. Canvas della dashboard o, in un foglio di lavoro, gli spazi e la scheda Indicatori
4. Schede foglio

Ogni volta che premi il tasto TAB, lo stato attivo si sposta in una regione principale. Una volta spostato lo stato attivo all’interno di una regione, scorri tra le relative opzioni, ad esempio i pulsanti della barra degli strumenti, utilizzando i tasti FRECCIA. Premi INVIO o BARRA SPAZIATRICE per attivare o selezionare l’opzione evidenziata. Premi invece ESC per tornare al livello di navigazione precedente.

### Selezionare ed esplorare le zone in una dashboard

Ogni elemento in una dashboard, ad esempio un foglio, un filtro, una legenda o un contenitore, rappresenta una zona. I controlli della zona vengono visualizzati solo dopo che hai selezionato la zona.

1. Premi TAB per spostare lo stato attivo su una zona. L’ordine di spostamento nelle zone avviene in base al layout, pertanto lo stato attivo viene spostato prima sui contenitori e quindi sugli elementi al loro interno.
2. Premi BARRA SPAZIATRICE per selezionare la zona. Vengono visualizzati il pulsante del menu della zona e l’elemento di trascinamento.
3. Premi TAB per passare dalla zona all’elemento di trascinamento e quindi al pulsante del menu della zona. Utilizza i tasti FRECCIA per spostarti tra i pulsanti del menu della zona.
4. Premi INVIO per spostarti nella zona e utilizzarne i contenuti, ad esempio un controllo filtro. Utilizza i tasti FRECCIA per spostarti al suo interno.
5. Premi ESC per uscire dai contenuti della zona. Premi nuovamente ESC per deselezionare la zona.
6. Per aprire il menu di scelta rapida della zona dalla zona stessa, premi CTRL+INVIO.

### Aggiungere un foglio o un oggetto a una dashboard

1. Nel riquadro a sinistra, utilizza i tasti FRECCIA per passare a un foglio o a un oggetto dashboard e premi INVIO per aprire il relativo menu.
2. Utilizza le frecce SU e GIÙ per passare a Aggiungi a e selezionarlo, quindi premi INVIO.
3. Scegli una destinazione:
    
    Dashboard (automaticamente) consente di inserire l’elemento utilizzando il posizionamento automatico di Tableau.
    
    Zone affiancate della dashboard consente di inserire il foglio di lavoro in una destinazione specifica scelta da te.
4. Se hai scelto una destinazione specifica, usa i tasti FRECCIA per spostarti tra le posizioni di rilascio valide. La freccia SINISTRA o SU consente di spostarsi all’indietro, mentre quella DESTRA o GIÙ di spostarsi in avanti. Lo spostamento non ricomincia ogni volta dall’inizio e Tableau ti avvisa quando raggiungi la posizione iniziale o finale.
5. Premi BARRA SPAZIATRICE o INVIO per rilasciare oppure premi ESC per annullare.

Mentre ti sposti, Tableau annuncia ogni posizione, ad esempio: “Da B3 a C5. All’interno del contenitore verticale. A sinistra del grafico delle vendite. Sopra la tabella Profitto”. La posizione corrisponde a una cella di una griglia 26×26 sulla dashboard. Dopo un rilascio, Tableau annuncia eventuali legende o controlli correlati aggiunti, ad esempio “Controllo filtro Modalità spedizione aggiunto per doppio asse”.

Lo stato attivo torna sull’elemento da cui hai avviato il trascinamento o sull’elemento che hai spostato dopo aver rilasciato o annullato.

### Sequenze di tasti per la creazione di dashboard

| Azione | Sequenze di tasti |
| --- | --- |
| Spostamento tra regioni, zone, elemento di trascinamento e menu delle zone | TAB o MAIUSC+TAB |
| Selezione o deselezione di una zona; attivazione del pulsante con lo stato attivo | BARRA SPAZIATRICE |
| Passaggio ai contenuti della zona; attivazione del pulsante con lo stato attivo | INVIO |
| Uscita dai contenuti della zona, quindi deselezione della zona | ESC |
| Spostamento all’interno del contenuto della zona o tra i pulsanti del menu della zona | Tasti FRECCIA |
| Apertura del menu di scelta rapida della zona | CTRL+INVIO |

### Procedura dettagliata: aggiungere un foglio di lavoro a una dashboard utilizzando una tastiera in tre fasi

**Fase uno:** nel riquadro Dati, utilizza i tasti FRECCIA per passare a un foglio di lavoro, quindi premi INVIO per selezionarlo e aprire il relativo menu di scelta rapida.  
  
![Interfaccia della dashboard che mostra un menu di scelta rapida del foglio.](/tableau/current/it-it/online/it-it/Img/dashboard_auth_step1_489x314.png)

**Fase due**: passa a Aggiungi a utilizzando i tasti FRECCIA e premi INVIO.  
  
![Interfaccia della dashboard che mostra le opzioni espanse di posizionamento delle zone in automatico e affiancate.](/tableau/current/it-it/online/it-it/Img/dashboard_auth_step2_489x288.png)

**Fase tre**: seleziona una posizione di destinazione come Dashboard (automaticamente) con i tasti FRECCIA, quindi premi INVIO.  
  
![Dashboard con un foglio di lavoro ora visualizzato.](/tableau/current/it-it/online/it-it/Img/dashboard_auth_step3_494x339.png)

Tableau aggiunge automaticamente il foglio di lavoro alla dashboard, rilasciandolo nella posizione più logica.