---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f07f76f56636672762b128cd9a9e8cdeb6fd9b252132bf5a35d274dafa05e109
title: Visualizzare i dati sottostanti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5104fb121915ad9e30de0b7ec185124e740af0458ec2afaadb68046b5107fac1
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Visualizzare i dati sottostanti

Quando osservi una visualizzazione di Tableau, ti chiedi quali dati costituiscono ogni indicatore o perfino l’intera visualizzazione?Una visualizzazione tipica contiene misure aggregate basate sulla struttura delle dimensioni nella vista.Ogni indicatore mostrato in una visualizzazione ha dati di riga e colonna sottostanti.La finestra Visualizza dati mostra questi dati in un formato tabulare, nell’ambito della selezione corrente o della vista corrente.

Se disponi delle autorizzazioni necessarie, puoi visualizzare i dati sottostanti in un foglio di lavoro, anche i fogli in una dashboard o nella pagina Origine dati.Nel foglio di lavoro puoi [personalizzare](#CustomizeView) la finestra Visualizza dati e [scaricare](#DownloadAll) la vista personalizzata in formato CSV.

**Nota**: i risultati dell’ordinamento personalizzato non sono inclusi nei dati scaricati.

Per impostazione predefinita, la finestra Visualizza dati mostra fino a 10.000 righe di dati in Tableau Desktop e fino a 200 righe di dati in Tableau Cloud e Tableau Server.

**Nota**: le colonne possono essere visualizzate in modo diverso nella finestra Visualizza dati e l’ordine delle colonne potrebbe essere diverso quando vengono esportate in formato CSV.In Tableau 2022.1 e versioni successive, puoi personalizzare manualmente l’ordine delle colonne prima di esportare i dati.  
  
Questa modifica nel modo in cui viene gestito l’ordine delle colonne nella finestra Visualizza dati è necessaria per supportare relazioni e tabelle logiche.Se usi script che dipendono da un ordine delle colonne personalizzato, è consigliabile utilizzare l’API Extensions di Tableau per Visualizza dati al fine di scaricare i dati sottostanti in formato CSV.

## Dove puoi aprire la finestra Visualizza dati

I dati che vedi nella finestra Visualizza dati variano a seconda del contesto in cui li apri.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Contesto</th><th>Ambito</th><th>Modalità</th></tr></thead><tbody><tr><td><p><b>Foglio di lavoro: indicatore o indicatori selezionati</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>In un foglio di lavoro, selezionando uno o più indicatori e quindi selezionando Visualizza dati dal menu del suggerimento vengono visualizzati i dati sottostanti con il singolo indicatore o a un gruppo di indicatori come ambito.</p><p><b>Nota</b>: l’opzione <span class="uicontrol">Includi pulsanti di comando</span> deve essere selezionata per le informazioni affinché il pulsante Visualizza dati sia disponibile.</p><p>Questa vista può essere personalizzata e scaricata.</p></td><td><p>Seleziona uno o più indicatori nella vista, quindi seleziona <span class="uicontrol">Visualizza dati</span> dal menu delle informazioni.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_commandbutton.png" alt="Un indicatore viene selezionato su una visualizzazione ed apre un menu.L'icona per Visualizza dati (una tabella) è evidenziata."></p></td></tr><tr><td><p><b>Pagina origine dati: per tabella</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Nella pagina Origine dati puoi aprire Visualizza dati per ogni tabella elencata nell’origine dati (riquadro di sinistra).</p><p>Puoi spostare e ordinare le colonne in questa vista, ma non puoi scaricare i dati.</p></td><td><p>Seleziona Visualizza dati accanto a una tabella nel riquadro sinistro della pagina Origine dati.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_datasource.png" alt="Una volta selezionato il libro, l'icona Visualizza dati (una tabella) è evidenziata."></p><p>Puoi anche visualizzare la finestra Visualizza dati per il codice SQL personalizzato facendo clic su <span class="uicontrol">Anteprima risultati</span> nella finestra di dialogo SQL personalizzato.</p></td></tr><tr><td><p><b>Foglio di lavoro: pulsante Scarica sulla barra degli strumenti</b></p><p>Tableau Cloud e Tableau Server</p></td><td><p>In un foglio di lavoro (modalità di visualizzazione o modifica), selezionando Dati dal menu del pulsante Scarica vengono mostrati tutti i dati sottostanti utilizzati in una visualizzazione.</p><p>In una dashboard, i dati sottostanti possono essere visualizzati in base al foglio di lavoro selezionato.Seleziona un foglio nella dashboard prima di fare clic sul pulsante Scarica per rendere disponibile l’opzione Dati.</p><p>Questa vista può essere personalizzata e scaricata.</p></td><td><p>Dal menu del pulsante Scarica seleziona <span class="uicontrol">Dati</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_open_web.png" alt="Un cursore seleziona “Dati” dal menu a discesa Scarica."></p></td></tr><tr><td><p><b>Foglio di lavoro: riquadro Dati</b></p><p>Solo <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>In un foglio di lavoro, selezionando Visualizza dati nella parte superiore del riquadro Dati vengono visualizzati i dati tabulari per ogni campo nell’origine dati, elencati per tabella.</p><p>Questa vista può essere personalizzata e scaricata.</p></td><td><p>Nel riquadro Dati, fai clic sul pulsante Visualizza dati accanto al campo Ricerca.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_datapane_open.png" alt="L'icona Visualizza dati (una tabella) accanto alla barra di ricerca e all'icona del filtro."></p></td></tr><tr><td><p><b>Foglio di lavoro: menu Analisi</b></p><p>Solo <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>In un foglio di lavoro, selezionando Visualizza dati dal menu Analisi vengono visualizzati tutti i dati sottostanti utilizzati in una visualizzazione. La tabella o le tabelle corrispondenti per le misure utilizzate nella visualizzazione sono elencate nel riquadro Schede.</p><p>Questa vista può essere personalizzata e scaricata.</p></td><td><p>Dal menu Analisi seleziona <span class="uicontrol">Visualizza dati</span>.</p><p>Nelle visualizzazioni che non sono tabelle di testo puoi anche fare clic con il pulsante destro del mouse sulla vista, quindi selezionare <span class="uicontrol">Visualizza dati</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_rtclk.png" alt="Nel menu Analisi è evidenziata la voce Visualizza dati."></p></td></tr><tr><td><b>Dashboard: menu Analisi</b><p>Solo <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Se in una dashboard si seleziona Visualizza dati nel menu Analisi, vengono visualizzati tutti i dati sottostanti utilizzati nel foglio attualmente selezionato.Se nessun foglio è attualmente attivo, vengono visualizzati i dati del foglio predefinito.La tabella o le tabelle corrispondenti per le misure utilizzate nella visualizzazione sono elencate nel riquadro Schede.</p><p>Questa vista può essere personalizzata e scaricata.</p></td><td><p>Dal menu Analisi seleziona <span class="uicontrol">Visualizza dati</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_dashboard.png" alt="Finestra di dialogo Visualizza dati sovrapposta a una dashboard. Il foglio selezionato rappresenta i dati visualizzati nella finestra di dialogo"></p><p>Osserva il bordo più scuro intorno al foglio <b>Dettagli ordine</b>, che indica che è stato selezionato nella dashboard, mentre nella finestra di dialogo Visualizza dati mostra i dati corrispondenti a <b>Dettagli ordine</b>.</p></td></tr></tbody></table>

## Aprire Visualizza dati in un foglio di lavoro

Quando apri Visualizza dati in un foglio di lavoro, puoi personalizzare la visualizzazione della finestra Visualizza dati e scaricare tale vista personalizzata.

Sul lato sinistro della finestra Visualizza dati sono disponibili più schede.Il numero di schede e i tipi di schede variano a seconda dell’ambito corrente.

- La scheda Riepilogo mostra le dimensioni che definiscono la vista e la misura aggregata o le misure che costituiscono l’indicatore.  
    Quando in una vista viene utilizzato più di un campo data continua, le righe per i valori del campo non verranno unite nei dati di riepilogo.Questo comportamento si applica alle dimensioni continue in generale, ma più comunemente si verifica con i campi data.
- Una scheda per ogni tabella con una misura presente nella vista, che mostra tutti i campi della tabella.La scheda Dati completi viene visualizzata per le origini dati a tabella singola.  
    Per mostrare tutti i campi, seleziona (Tutti) in Mostra campi.Se l’opzione (Tutti) è selezionata, ogni scheda mostra tutte le dimensioni che definiscono la vista, indipendentemente dalla tabella di provenienza.
- I nomi dei campi vengono visualizzati come intestazioni di colonna.Passa il puntatore del mouse vicino alla parte superiore di una colonna per visualizzare il menu a discesa e il pulsante Ordina.Puoi anche fare clic in un punto qualsiasi dell’intestazione di una colonna per visualizzare il relativo menu a discesa.
- Nelle schede potrebbero essere visualizzati anche alcuni calcoli utilizzati nella vista:
    - Calcoli che non appartengono a una tabella nel riquadro Dati, ad esempio calcoli aggregati o calcoli che riguardano più tabelle.
    - Calcoli LOD (solo `FIXED` o `INCLUDE`), anche se risiedono in una tabella nel riquadro Dati.I calcoli LOD ad hoc non vengono mostrati in Visualizza dati.
    - Vengono mostrati tutti i campi pertinenti utilizzati nel calcolo, indipendentemente dalla tabella originale, nonché il valore del calcolo stesso.

### Aprire Visualizza dati in una visualizzazione per uno o più indicatori

Fai clic su un indicatore per visualizzare le relative informazioni.Nel menu delle informazioni fai clic sull’icona Visualizza dati ![L'icona Visualizza dati (un'illustrazione semplificata di una tabella).](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_icon_solo.png).Puoi anche selezionare più indicatori contemporaneamente, quindi fare clic su Visualizza dati nel menu delle informazioni per visualizzare i risultati di Visualizza dati combinati.

![Un indicatore viene selezionato su una visualizzazione ed apre un menu.L'icona per Visualizza dati (una tabella) è evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_commandbutton.png)

**Nota**: l’opzione Includi pulsanti di comando deve essere selezionata per le informazioni nella visualizzazione affinché il pulsante Visualizza dati sia disponibile.

### Aprire Visualizza dati per l’intera vista

#### Tableau Cloud e Tableau Server

Per visualizzare i dati sottostanti per l’intera vista, in modalità di visualizzazione o di modifica, fai clic sul pulsante Scarica sulla barra degli strumenti, quindi seleziona Dati.Assicurati che nessun indicatore sia selezionato nella vista, altrimenti i dati avranno come ambito la selezione.

In una dashboard, i dati sottostanti possono essere visualizzati in base al foglio di lavoro selezionato.Seleziona un foglio nella dashboard prima di fare clic sul pulsante Scarica per rendere disponibile l’opzione Dati.

![Un cursore seleziona “Dati” dal menu a discesa Scarica.](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_open_web.png)

#### Tableau Desktop

Per visualizzare i dati sottostanti per l’intera vista, scegli Visualizza dati dal menu Analisi.Verrà visualizzata la finestra Visualizza dati con risultati simili a quelli per la visualizzazione dei dati per un indicatore, ma saranno mostrati tutti i dati in uso nella vista.

### Aprire Visualizza dati per il riquadro Dati

Per visualizzare i dati sottostanti per ogni campo nell’origine dati, elencati per tabella, fai clic sull’icona Visualizza dati ![L'icona Visualizza dati (un'illustrazione semplificata di una tabella).](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_icon_solo.png) nella parte superiore del riquadro Dati, accanto al campo Ricerca.

![L'icona Visualizza dati (una tabella) accanto alla barra di ricerca e all'icona del filtro.](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_datapane_open.png)

Puoi aprire il riquadro Visualizza dati per il riquadro Dati solo in Tableau Desktop.

## Aprire Visualizza dati nella pagina Origine dati

La finestra Visualizza dati può essere aperta per ogni tabella dell’origine dati.La visualizzazione dei dati dall’origine dati prima o durante l’analisi può essere utile per avere un’idea dell’ambito di ogni tabella, dei relativi campi e dei valori che contengono, nonché per ottenere informazioni generali sui dati.

Quando apri Visualizza dati nella pagina Origine dati, puoi spostare e ordinare le colonne dei campi nella finestra Visualizza dati, ma non puoi scaricare i dati.

Nella pagina Origine dati passa il puntatore su una tabella o un foglio nel riquadro sinistro per visualizzare l’icona Visualizza dati ![L'icona Visualizza dati (un'illustrazione semplificata di una tabella).](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_icon_solo.png), quindi fai clic sull’icona.

![Una volta selezionato il libro, l'icona Visualizza dati (una tabella) è evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_datasource.png)

Nella finestra Visualizza dati vengono mostrati i dati per la tabella.

## Personalizzare la finestra Visualizza dati

Tutte le opzioni di personalizzazione sono disponibili quando si apre Visualizza dati in un foglio di lavoro e vengono utilizzate per i dati scaricati.

Le personalizzazioni che apporti rimangono fino alla chiusura della finestra Visualizza dati.La chiusura della finestra Visualizza dati annulla tutte le personalizzazioni.

**Nota**: per la pagina Origine dati, l’ordinamento e lo spostamento dei campi sono le uniche opzioni disponibili per Visualizza dati.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Opzione</th><th>Modalità</th><th>Posizione</th></tr></thead><tbody><tr><td><p><b>Mostrare o nascondere le colonne dei campi</b></p></td><td><p>Fai clic su <span class="uicontrol">Mostra campi</span> e seleziona o deseleziona il nome di un campo.Per mostrare tutti i campi, seleziona <span class="uicontrol">(Tutti)</span>.</p><p>I campi vengono aggiunti a destra dei campi attualmente visualizzati.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_showfields.png" alt="Il pulsante Mostra campi è selezionato e vengono elencati i valori.Alcuni campi sono selezionati."></p></td></tr><tr><td><p><b>Spostare le colonne dei campi</b></p></td><td><p>Seleziona una o più colonne dei campi, quindi fai clic sulle frecce verso destra o verso sinistra nella parte superiore della finestra.In alternativa, seleziona il menu a discesa e fai clic su <span class="uicontrol">Sposta a destra</span> e <span class="uicontrol">Sposta a sinistra</span>.</p><p class="note"><b>Suggerimento</b>: per raggruppare colonne non adiacenti, premi CTRL mentre selezioni le colonne, quindi sposta le colonne selezionate a sinistra o a destra.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_move.png" alt="È selezionata una colonna della tabella.Viene evidenziata una freccia del menu a discesa e sono evidenziate le icone per spostare le colonne.È presente anche un menu di testo con opzioni per spostare le colonne."></p></td></tr><tr><td><p><b>Rimuovere le colonne dei campi</b></p></td><td><p>Seleziona la colonna di un campo, quindi seleziona <span class="uicontrol">Rimuovi</span> dal menu a discesa.In alternativa, fai clic su <span class="uicontrol">Mostra campi</span> e deseleziona il campo per rimuovere la relativa colonna.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_remove.png" alt="Viene selezionata una colonna e il menu a discesa viene evidenziato.L'opzione Rimuovi è evidenziata."></p></td></tr><tr><td><p><b>Ordinare i dati</b></p></td><td><p>Passa il puntatore del mouse vicino alla parte superiore di una colonna per visualizzare il pulsante Ordina.Fai clic sul pulsante Ordina per modificare l’ordinamento.</p><p>Facoltativamente, fai clic sul menu a discesa e seleziona <span class="uicontrol">Ordinamento crescente</span> o <span class="uicontrol">Ordinamento decrescente</span>.</p><p class="note"><b>Nota</b>: i risultati dell’ordinamento personalizzato non sono inclusi nei dati scaricati.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_sort.png" alt="Viene mostrata una tabella con i dati dell'autore.Nella parte superiore della colonna Compleanno dell'autore, l'icona Ordina è evidenziata."></p></td></tr><tr><td><p><b>Modificare il numero massimo di righe visualizzate</b></p></td><td><p>Per impostazione predefinita, la finestra Visualizza dati mostra fino alle prime 10.000 righe di dati in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> e fino alle prime 200 righe di dati in Tableau Cloud e Tableau Server.</p><p>Puoi aumentare o diminuire il numero massimo di righe visualizzate nella finestra Visualizza dati.Questa impostazione non ha effetto sul numero di righe mostrate quando si fa clic sul pulsante <span class="uicontrol">Download</span>.</p><p>Fai clic sul campo del numero di righe per modificarlo.Fai clic sul pulsante freccia o premi INVIO sulla tastiera per applicare la modifica.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_numrows.png" alt="Il campo per la modifica del numero massimo di righe mostra il valore 12.000."></p></td></tr><tr><td><p><b>Mostra alias</b></p></td><td><p>Fai clic sul pulsante <span class="uicontrol">Impostazioni</span> per mostrare o nascondere gli alias per tutti i nomi dei campi.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/viewdata_aliases.png" alt="Il cursore passa sopra l'icona a forma di ingranaggio nelle impostazioni.L'opzione Mostra alias è selezionata."></p></td></tr></tbody></table>

## Scaricare i dati dalla finestra Visualizza dati

Per esportare tutti i dati per la scheda selezionata, fai clic sul pulsante Scarica nell’angolo in alto a destra della finestra.

I dati vengono esportati in un file CSV utilizzando la configurazione corrente come finestra Visualizza dati e non sono limitati al numero di righe attualmente visualizzate nella finestra Visualizza dati.

I valori Null vengono scaricati come stringhe vuote.I risultati dell’ordinamento personalizzato non sono inclusi nei dati scaricati.

![È mostrato Visualizza dati per Bookshop.Il pulsante Scarica è evidenziato.](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_download_all.png)

> [!TIP]
> 
> **Suggerimento**: se sei l’autore di una cartella di lavoro e desideri assicurarti che i destinatari non possano copiare o scaricare i dati sottostanti, prova a [disattivare i pulsanti di comando nelle informazioni](https://help.tableau.com/current/pro/desktop/it-it/view_parts.htm#disable-tooltip-commands) o a negare le [autorizzazioni](https://help.tableau.com/current/server/it-it/permissions.htm#capabilities) della cartella di lavoro per il download del riepilogo o dei dati completi.

### Configurare le impostazioni di download

Se devi configurare le impostazioni nei dati scaricati, fai clic sull'icona a forma di ingranaggio accanto al pulsante di download.Nel menu a discesa, puoi scegliere se mostrare o meno gli alias, quale deve essere il separatore di elenco e quale codifica utilizzare.

![menu delle impostazioni di download con sezioni per alias, separatori elenco e codifica](/tableau/current/it-it/public/desktop/it-it/Img/viewdata_download_settings.png)

**Alias**

Selezionando Mostra alias verranno scaricati i valori dalla visualizzazione anziché i dati sottostanti.Deselezionando questa opzione verranno mantenuti i valori nei dati originali e i risultati potrebbero differire da quelli presenti nella visualizzazione.

Per maggiori informazioni, consulta [Creare alias per rinominare i membri nella vista](https://help.tableau.com/current/public/desktop/it-it/datafields_fieldproperties_aliases_ex1editing.htm).

**Separatore elenco da scaricare**

Il separatore elenco, noto anche come delimitatore, separa i valori appartenenti a campi diversi.Se i dati contengono il carattere separatore elenco, tale stringa viene inserita tra virgolette.Ad esempio,

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

Le opzioni per i separatori elenco per il download includono virgola (`,`), punto e virgola (`;`), spazio (), tabulazione (`⇥`) e barra verticale o pipe (`|`).

Il livello predefinito del separatore elenco dipende dalle impostazioni locali e del computer.Sebbene le virgole siano più comuni, alcuni sistemi operativi utilizzano TAB come separatore di elenco predefinito.E in tedesco, ad esempio, le virgole vengono utilizzate come separatore decimale, quindi il download utilizza un punto e virgola come separatore elenco.

Per informazioni sulle impostazioni della lingua e delle impostazioni locali, consulta le risorse seguenti:

- Tableau Desktop: [Lingua e impostazioni locali](https://help.tableau.com/current/pro/desktop/it-it/workbook_language.htm#set-a-locale)
- Tableau Cloud: [Modifica della lingua e delle impostazioni locali](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm#change-language-and-locale)
- Tableau Server: [Lingua e impostazioni locali](https://help.tableau.com/current/server/it-it/lang_intro.htm)

**Codifica**

La codifica Unicode definisce il modo in cui i caratteri vengono scritti nel file.Tableau esporta in UTF-8 e UTF-16LE (little endian).

### Copiare i dati dalla finestra Visualizza dati

Puoi copiare parte dei dati nella finestra Visualizza dati per utilizzarli in un foglio di calcolo o in un’altra cartella di lavoro di Tableau (di fatto, ovunque sia possibile incollare testo).I valori Null vengono copiati come stringhe vuote.

- Seleziona le celle di interesse e premi CTRL+C (Windows) o Comando+C (Mac), quindi incolla i dati in un foglio di lavoro, in un’altra cartella di lavoro di Tableau o in un’altra destinazione.

**Nota**: se desideri scaricare tutti i valori nei dati sottostanti, fai clic sul pulsante Scarica.Selezionando e copiando una colonna, vengono copiati solo i valori attualmente caricati nella finestra Visualizza dati e potrebbero non essere inclusi tutti i valori nei dati sottostanti.

## Perché non viene mostrata l’icona Visualizza dati? 

Se non trovi l’icona Visualizza dati per un indicatore, verifica che le informazioni e i pulsanti di comando del menu delle informazioni siano attivati.In particolare, le opzioni Mostra informazioni e Includi pulsanti di comando devono essere selezionate per le informazioni nella visualizzazione affinché il pulsante Visualizza dati sia disponibile in un riquadro delle informazioni.In alternativa, fai clic con il pulsante destro del mouse su un indicatore e seleziona Visualizza dati dal menu a discesa.Questo metodo è utilizzabile quando le informazioni o i pulsanti di comando non sono abilitati.

Sono diversi i motivi per cui l’icona Visualizza dati per un indicatore potrebbe non essere visibile in una visualizzazione pubblicata:

- Le informazioni non sono abilitate.
- I pulsanti di comando delle informazioni sono stati disattivati.
- Potresti non disporre delle autorizzazioni necessarie per visualizzare i dati.