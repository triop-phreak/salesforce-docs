---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d4cec40460ceec82688be1565fab7dca11276c939bc6d18b8278e5c54224310
title: "Fase 2: Trascinare e rilasciare per dare una prima occhiata"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d7341886307e0764b21c83bb7bacb9fc3bdc1365717347883178f76478b1e40
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Passa al contenuto principale](#main-content)

# Fase 2: Trascinare e rilasciare per dare una prima occhiata

## Creare una vista

Hai deciso di individuare le aree chiave da migliorare, ma da dove ti conviene iniziare?Con quattro anni di dati, decidi di concentrarti sui dati delle vendite complessive per vedere cosa trovi.Inizi dalla creazione di un grafico semplice.

Per le risorse e i video correlati, consulta [Navigazione nell’area di lavoro in Tableau Desktop](https://www.tableau.com/it-it/learn/tutorials/on-demand/navigating-workspace-tableau-desktop?playlist=509089) (in inglese).

Per saperne di più: termini di questa sezione

<table class="table--plain"><colgroup><col style="width: 194px;"><col style="width: 677px;"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Termine</b></td><td class="BodyD-Column1-Body1"><b>Descrizione</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Differenze tra aggregazione e granularità</td><td class="BodyD-Column1-Body2"><p>Per aggregazione si intende il modo in cui i dati quantitativi a livello di riga vengono raggruppati in una categoria superiore, ad esempio <i>somma</i> delle vendite o <i>media</i> dei profitti.Tableau lo fa automaticamente in modo che tu possa suddividere i dati al livello di dettaglio che vuoi utilizzare.</p><p>Per granularità si intende il livello di dettaglio dei dati, ad esempio le date possono avere una granularità di giorni, mesi, anni e così via.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dimensione e misura</td><td class="BodyD-Column1-Body1"><p>Le dimensioni sono dati qualitativi, come nome o data.Per impostazione predefinita, Tableau classifica automaticamente i dati che contengono informazioni qualitative o categoriche come una dimensione, ad esempio qualsiasi campo con valori di testo o booleani (vero/falso).Questi campi in genere vengono mostrati come intestazioni di colonna per le righe di dati, ad esempio Nome clienti o Data ordine, e definiscono anche il livello di granularità che viene mostrato nella vista.</p><p>Le misure rappresentano dati numerici quantitativi.Per impostazione predefinita, Tableau considera tutti i campi che contengono questo tipo di dati come una misura, ad esempio le transazioni di vendita o il profitto.È possibile aggregare i dati classificati come misura in base a una determinata dimensione, ad esempio <i>vendite totali per regione</i>, dove <i>vendite</i> è la misura, <i>totale</i> (o somma) è l’aggregazione e <i>regione</i> è la dimensione.</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Campi continui e distinti</td><td class="BodyA-Column1-Body2"><p>I campi continui possono contenere un numero infinito di valori.Può trattarsi di un intervallo di valori, ad esempio le vendite all’interno di uno specifico intervallo di date o determinate quantità.I campi continui sono in verde in Tableau.</p><p>I campi distinti contengono un numero limitato di valori come paese, stato o nome clienti.I campi distinti sono in blu in Tableau.</p></td></tr></tbody></table>

**Scopri di più su dimensioni e misure** nella [Biblioteca didattica](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-next.htm).

Per saperne di più: controlli ed elementi dell’area di lavoro di Tableau

In questa sezione, trascinerai i campi negli spazi Colonne e Righe e potrai anche utilizzare la scheda Indicatori.L’immagine seguente mostra alcuni dei controlli e degli elementi dell’area di lavoro che userai.

![Panoramica degli elementi dell’area di lavoro](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag28.png)

<table class="table--plain"><colgroup><col style="width: 306px;"><col></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Elemento</b></td><td class="BodyD-Column1-Body1"><b>Descrizione</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p style="font-weight: normal;"><b>A</b>Annulla</p></td><td class="BodyD-Column1-Body2"><p>Con Tableau, puoi sperimentare quanto vuoi con i dati.Puoi sempre tornare al punto di partenza con il pulsante <span class="uicontrol">Annulla</span>.Utilizza questo pulsante per annullare l’ultima azione che hai eseguito nella cartella di lavoro.</p><p>Puoi annullare le operazioni un numero illimitato di volte, ripristinare l’ultima volta che hai aperto la cartella di lavoro, anche dopo aver salvato il lavoro.<br></p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p><b>B</b>Riquadro Dati</p></td><td class="BodyD-Column1-Body1"><p>Mostra il nome dell’origine dati inclusa nella vista e i campi disponibili.I campi possono essere raggruppati in base alla tabella di origine o per cartella.</p><p><b>Scopri di più sul riquadro Dati</b> nella <a href="https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-next.htm">Biblioteca didattica</a>.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p><b>C</b> and <b>D</b>Schede e spazi</p></td><td class="BodyD-Column1-Body2"><p>Le schede sono contenitori per le diversi opzioni di controllo disponibili in Tableau.Gli spazi sono un tipo di opzione di controllo delle schede.Quando trascini i campi dal riquadro Dati allo spazio Colonne o Righe, i dati vengono aggiunti come una colonna o una riga sulle assi nella tua vista.</p><p>Quando trascini i campi dal riquadro Dati alla scheda Indicatori, puoi controllare le proprietà visive come tipo, colore, dimensione, forma e altro.Solo gli indicatori nella tua vista sono interessati da questa azione; le assi non cambiano.</p><p><b>Scopri di più su indicatori e spazi</b> nella <a href="https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-next.htm">Biblioteca didattica</a>.</p></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p><b>E</b>Mostra/Nascondi schede</p></td><td class="BodyA-Column1-Body1"><p>Hai accidentalmente nascosto una scheda di cui ora hai bisogno?Nessun problema!Puoi attivare o disattivare tutti gli elementi dell’area di lavoro di Tableau per ottenere la massima quantità di spazio per la creazione delle visualizzazioni.</p><p>Per visualizzare o nascondere schede come <span class="uicontrol">Pagine</span>, <span class="uicontrol">Filtri</span> o <span class="uicontrol">Legende</span>, fai clic sulla freccia rivolta verso il basso nel pulsante <span class="uicontrol">Mostra/Nascondi schede</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/it-it/Img/gs_Drag30.png" alt="Icona Mostra/Nascondi schede"> sulla barra degli strumenti e seleziona o deseleziona il segno di spunta per la scheda.</p><p>Puoi anche comprimere il riquadro <b>Dati e analisi</b> nell’angolo inferiore sinistro dell’area di lavoro facendo clic sul pulsante <span class="uicontrol">Riduci a icona</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/it-it/Img/gs_Drag29.png" alt="Ridurre a icona il riquadro Dati e analisi"> nell’angolo superiore destro del riquadro.Fai di nuovo clic sul pulsante per ripristinare il riquadro.</p></td></tr></tbody></table>

1. Nel riquadro Dati, trascina **Data ordine** nello spazio **Colonne**.
    
    **Nota:** quando trascini Data ordine nello spazio **Colonne**, Tableau crea una colonna per ogni anno nell’insieme di dati.Sotto ogni colonna, è presente un indicatore Abc.Questo indica che puoi trascinare testo o dati numerici qui, come quelli che potresti vedere in un foglio di calcolo di Excel.Se scegli di trascinare Vendite in quest’area, Tableau crea campi incrociati (come un foglio di calcolo) e mostra i totali delle vendite per ogni anno.
2. Nel riquadro Dati, trascina **Vendite** nello spazio **Righe**.
    
    Tableau genera il grafico seguente con le vendite raggruppate come somma (aggregate).Puoi vedere le vendite aggregate totali per ogni anno in base alla data dell’ordine.

![Grafico a linee che utilizza Data ordine per lo spazio Colonne e Sum(Vendite) per lo spazio Righe](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag1.png)

_Quando crei per la prima volta una vista che include un elemento temporale (in questo caso, Data ordine), Tableau genera automaticamente un grafico a linee._

Questo grafico a linee mostra che le vendite vanno bene e sembrano aumentare nel tempo.È una buona informazione, ma non ti dice veramente quali prodotti generano le vendite maggiori e se sono presenti prodotti che potrebbero dare risultati migliori di altri.Dato che sei appena all’inizio, decidi di esplorare ancora e vedere cos’altro puoi scoprire.

Per saperne di più: esplorare le opzioni

Per cambiare rapidamente il tipo di grafico, seleziona il menu a discesa nella scheda **Indicatori**.

Ad esempio, per un grafico area, puoi selezionare **Area**.

![Tipi di grafici elencati nel menu Indicatori](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag2.png)

Tableau supporta molti tipi di grafico diversi, denominati tipi di indicatori.Per maggiori informazioni, consulta **Scopri di più sui tipi di indicatori** nella [Biblioteca didattica](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-next.htm).

**Nota:** prima di continuare l’esercitazione, assicurati che il tipo di grafico sia reimpostato su **Automatico**.

Controlla il tuo lavoro! Guarda la dimostrazione per "Creare una vista"

_Fai clic sull’immagine per riprodurla._  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Affinare la vista

Per ottenere maggiori informazioni sui prodotti che generano le vendite complessive, prova ad aggiungere altri dati.Inizia aggiungendo le categorie di prodotto per esaminare i totali delle vendite in modo diverso.

1. Dal riquadro Dati, trascina **Categoria** nello spazio **Colonne** e posizionalo a destra di YEAR(Data ordine).Per visualizzare il campo Categoria, potresti dovere espandere la gerarchia dei prodotti.

La tua vista viene aggiornata in un grafico a barre.Aggiungendo una seconda dimensione distante alla vista, puoi classificare i dati in blocchi distinti anziché guardare continuamente i dati nel tempo.In questo modo, viene creato un grafico a barre che mostra le vendite complessive per ogni categoria di prodotto su base annuale.

![Grafico a barre con Year(Data ordine) e Categoria nello spazio Colonne e Sum(Vendite) nello spazio Righe](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag4.png)

Per saperne di più: cambiare prospettiva

Per mostrare il grafico a barre in senso orizzontale anziché verticale, fai clic su **Scambia righe e colonne** nella barra degli strumenti.

**Nota:** annulla questa azione prima di continuare con l’esercitazione introduttiva.

![Grafico a barre che evidenzia l’icona Scambia righe e colonne](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag7.png)

Per saperne di più: visualizzare i numeri

Puoi visualizzare o aggiungere informazioni sui punti dati alla tua vista.In questo esempio, le informazioni mostrano i totali esatti delle vendite per categoria.

Per visualizzare informazioni su ogni punto dati (ovvero un indicatore) nella vista, passa il puntatore su una delle barre per visualizzare un riquadro di informazioni.Le informazioni mostrano le vendite totali per quella categoria.Ecco le informazioni per la categoria Forniture per ufficio per il 2025:

![Informazioni che mostrano le vendite di forniture per ufficio nel 2021](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag5.png)

Per aggiungere informazioni sui punti dati come etichette alla tua vista, fai clic su **Mostra etichette indicatori** nella barra degli strumenti.Di seguito, mostriamo le vendite totali per ogni categoria e anno.

**Nota:** annulla questa azione prima di continuare con l’esercitazione introduttiva.

![Grafico a barre che evidenzia l’icona Mostra etichette indicatori](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag6.png)

La tua vista sta facendo un ottimo lavoro mostrando le vendite per categoria: mobili, forniture per ufficio e tecnologia.Ti ha fornito un’informazione interessante!

Da questa vista, puoi vedere che le vendite per i mobili aumentano più rapidamente rispetto alle vendite per le forniture per ufficio, anche se per queste ultime il 2025 è stato un buon anno.Puoi magari raccomandare che l’azienda concentri le attività di vendita sui mobili anziché sulle forniture per ufficio?La tua azienda vende molti prodotti diversi in queste categorie, quindi avrai bisogno di maggiori informazioni prima di poter fare una raccomandazione.

Per rispondere alla domanda, decidi di esaminare i prodotti per sottocategoria, in modo da vedere quali articoli vendono di più.Per la categoria Mobili, ad esempio, vuoi controllare i dettagli relativi a librerie, sedie, arredi e tavoli.L’esame di questi dati può aiutarti a ottenere informazioni sulle vendite e successivamente sulla redditività complessiva, pertanto aggiungi le sottocategorie al grafico a barre.

1. Fai doppio clic o trascina **Sottocategoria** nello spazio **Colonne**.

**Nota:** puoi trascinare e rilasciare un campo o fare doppio clic su di esso per aggiungerlo alla vista, ma fai attenzione.Tableau fa supposizioni sul punto in cui aggiungere i dati che potrebbero quindi essere inseriti dove non ti aspetti.Puoi sempre fare clic su Annulla per rimuovere il campo oppure trascinarlo dall’area in cui l’ha posizionato Tableau per ricominciare da capo.

La sottocategoria è un altro campo distinto.Crea un’altra intestazione in basso nella vista e mostra una barra per ogni sottocategoria (68 indicatori) suddivisa per categoria e anno.

![Grafico a barre che mostra Data ordine, Categoria e Sottocategoria nello spazio Colonne e Sum(Vendite) nello spazio Righe](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag9.png)

Ora sei sulla strada giusta, ma hai tantissimi dati da ordinare a livello visivo.Nella prossima sezione, imparerai ad aggiungere colori, filtri e altro ancora per concentrarti su specifici risultati.

Per saperne di più: utilizzare una vista diversa per confrontare le vendite dei prodotti

Se vuoi vedere come i prodotti contribuiscono alle vendite complessive per categoria, Tableau ti offre un’altra opzione.

Se trascini **Sottocategoria** su **Colore** nella scheda Indicatori, crei un grafico a barre in pila con indicatori aggiuntivi per ciascuna sottocategoria identificati da un colore univoco.Tableau visualizza automaticamente una scheda della legenda sulla destra per i valori di Sottocategoria.

**Nota:** annulla questa azione prima di continuare con l’esercitazione introduttiva.

![Grafico a barre che mostra Data ordine e Categoria nello spazio Colonne, Sum(Vendite) nello spazio Righe e Sottocategoria in Colore nella scheda Indicatori](/tableau/current/it-it/guides/get-started-tutorial/it-it/Img/gs_Drag8.png)

In questo modo, vedi il numero di vendite con cui ogni prodotto contribuisce al totale complessivo per ogni categoria e anno e scopri subito chi contribuisce di più e di meno.

Le sottocategorie vengono mostrate come barre impilate nell’ordine in cui sono elencate nella legenda, non in base alla posizione in cui si trovano sull’asse Vendite.

Ad esempio, nella vista precedente Librerie viene mostrato in alto in ciascuna barra Mobili perché Librerie viene indicato prima di Sedie, Arredi e Tavoli nella legenda.Le sottocategorie vengono mostrate nella legenda in modo che tu possa spostarle ed esaminare i dati nella maniera più sensata per te.

A seconda del tipo di analisi che desideri eseguire, il grafico a barre in pila potrebbe essere o meno il grafico giusto.

Controlla il tuo lavoro! Guarda la dimostrazione per "Affinare la vista"

_Fai clic sull’immagine per riprodurla_  

**Nota**: i dettagli in questa gif potrebbero non corrispondere esattamente a quelli visualizzati sullo schermo.

## Riassunto del passaggio

Il punto di questo passaggio era conoscere i dati e iniziare a porre domande sui dati per ottenere informazioni.Hai imparato come:

- Creare un grafico in una vista che fa al caso tuo
- Aggiungere campi per ottenere il livello di dettaglio giusto nella vista

Ora puoi iniziare a concentrarti sui risultati per individuare aree critiche più specifiche.Nella prossima sezione, imparerai a usare i filtri e i colori per riuscire a esplorare i dati a livello visivo.

Continua con [Fase 3: Focalizzare i risultati](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-focus.htm).