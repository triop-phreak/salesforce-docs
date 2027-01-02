---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bbfea3e47974d4bffa9bae303376ca1e365c2e16acff23fd5c70fc52eaf6888
title: Uso del letto d’ospedale con Tableau Prep
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_tutorial_hospitalbeds.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_tutorial_hospitalbeds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 190298bf8f4dfd6cae8edf169eeac54f83b759f83e816a055adfa0d70edaaa03
description: "tutorial: analyze hospital bed usage by restructuring data in Tableau Prep."
---
[Passa al contenuto principale](#main-content)

# Uso del letto d’ospedale con Tableau Prep

Raggiungere la capienza massima in ospedale è problematico, ma lo è anche una sovrabbondanza di risorse.È importante comprendere i letti d’ospedale dal punto di vista del letto come risorsa.Tuttavia, spesso i dati vengono archiviati dal punto di vista del paziente.Come è possibile raccogliere dati che indichino quando i pazienti sono a letto e determinare l’uso dei letti?

**Nota**: per completare le attività di queste esercitazioni, sono necessari Tableau Prep e Tableau Desktop (quest’ultimo è facoltativo):  
  
Per installare Tableau Prep e Tableau Desktop, consulta la [Guida alla distribuzione di Tableau Desktop e Tableau Prep](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_welcome.htm#).In alternativa, puoi scaricare la versione di prova gratuita di [Tableau Prep](https://www.tableau.com/it-it/products/prep/download) e Tableau Desktop Free Edition.  
  
Sarà inoltre necessario scaricare tre file di dati.Si consiglia di salvarli nella cartella Repository personale di Tableau Prep > Origini dati.  
\- [Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Beds.xlsx)  
\- [Hours.xlsx](https://mkt.tableau.com/PrepTutorials/Hours.xlsx)  
\- [Patient Beds.xlsx](https://mkt.tableau.com/PrepTutorials/Patient%20Beds.xlsx)

## Dati

Per i nostri quattro letti, A, B, C e D, tracciamo quale paziente era nel letto e la relativa ora di inizio e fine.I dati appaiono così:

![anteprima dell’insieme di dati relativo ai letti dei pazienti](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_patientbeddata.png)

## Analisi preliminare

Se importiamo questi dati in Tableau Desktop, possiamo creare un diagramma di Gantt per mostrare i periodi in cui i pazienti sono a letto.

![Diagramma di Gantt in Tableau Desktop dell’insieme di dati sui letti dei pazienti](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_originaldatagantt.png)

Si tratta di una visuale utile.Possiamo osservare che ci sono solo piccoli intervalli nell’uso dei letti A e B, tuttavia il letto C è molto sottoutilizzato.Il paziente del letto D non dispone di un’ora di fine, ma potremmo ricavarla con alcuni calcoli.Questo ci fornisce una visione di insieme di come vengono utilizzati i letti.

E se volessimo contare le ore in cui un letto era vuoto?Oppure confrontare il periodo di disponibilità dei letti prima e dopo l’introduzione di una nuova politica?Per come sono strutturati attualmente i dati, non c’è un modo semplice per farlo.

## Struttura dati desiderata

Creando alcuni insiemi di dati molto basici e combinandoli in Tableau Prep, possiamo modificare tale insieme di dati in una forma che ci permetterà di effettuare analisi più approfondite e creare visualizzazioni ancora più utili.

Prima di passare a Tableau Prep, facciamo un passo indietro e pensiamo a cosa dobbiamo creare per rispondere alla domanda: "Per quante ore ogni letto è rimasto vuoto?"

Dobbiamo essere in grado di osservare lo stato di ogni letto per ogni ora e sapere se fosse o meno occupato da un paziente.Al momento i dati riguardano solo il periodo in cui i pazienti erano a letto; non abbiamo fornito a Tableau informazioni sulle ore _vuote_.

Per creare la matrice completa di tutti i letti e di tutte le ore, creeremo due nuovi insiemi di dati.Una è semplicemente una lista di letti (A, B, C, D) e l’altra è una lista di ore (1, 2, 3, ..., 23, 24).Eseguendo un cross join (unendo ogni riga di un insieme di dati a ogni riga dell’altro insieme di dati) otterremo ogni possibile combinazione di letti e ore.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">L’insieme di dati <b>Beds.xlsx</b> appare così:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">L’insieme di dati <b>Hours.xlsx</b> appare così:</td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">E i risultati di cross join appaiono così:&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/it-it/Img/prep_tutorial_hb_bedsdata.png" alt="Anteprima dell’insieme di dati Letti"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/prep/it-it/Img/prep_tutorial_hb_hoursdata.png" alt="Anteprima dell’insieme di dati Ore"></td><td style="text-align: center;" class="TableStyle-Basic-Border-BodyA-Column1-Body1"><img src="https://help.tableau.com/current/prep/it-it/Img/prep_tutorial_hb_bedhourmatrix.png" alt="Anteprima dei dati della matrice Letto-Ora"></td></tr></tbody></table>

Quindi aggiungeremo le informazioni sui **Letti dei pazienti**, etichettando ogni combinazione ora-letto come avente o meno un paziente specifico.Otterremo un insieme di dati che dispone di una riga per ogni ora-letto e, se un paziente era a letto, del numero di ore e degli orari di inizio e fine.I valori NULL indicano che il letto non era occupato.

![Anteprima dei dati della matrice Letto-Ora-Paziente](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_bedhourpatientmatrix.png)

Con i dati così strutturati possiamo eseguire analisi come questa, che ci permette di individuare i letti liberi con la stessa facilità dei letti occupati dai pazienti.

![Dashboard di dati modellati che mostrano l’utilizzo dei letti per ora e paziente](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_shapeddatadashboard.png)

## Ristrutturazione dati

Come effettuarla con Tableau Prep?Costruiremo il flusso in due parti, prima creando la Matrice ora-letto e poi combinandola con i dati dei Letti dei pazienti.Assicurati di aver scaricato tutti e tre i file Excel (**Beds.xlsx**, **Hours.xlsx** e **Patient Beds.xlsx**) per poter proseguire.

### Matrice ora-letto

Per prima cosa ci collegheremo al file **Beds.xlsx**.

1. Apri Tableau Prep.
2. Dalla schermata iniziale, seleziona Connetti ai dati.
3. Nel riquadro Connessioni, seleziona Microsoft Excel.Spostati dove è stato salvato **Beds.xlsx** e seleziona Apri.
4. Il foglio Letti dovrebbe spostarsi automaticamente nel riquadro di flusso.

**Suggerimento**: per ulteriori informazioni sulla connessione ai dati, consulta [Connettersi ai dati](https://help.tableau.com/current/prep/it-it/prep_connect.htm).

Successivamente avremo bisogno di creare un campo da poter usare per creare un cross join con l’insieme di dati **Ore**.Aggiungeremo un calcolo che è semplicemente il valore **1**.

1. Nel riquadro Flusso seleziona Letti e seleziona la fase di pulizia consigliata.
2. Con il passaggio di pulizia appena aggiunto, si aprirà il riquadro di profilo.Seleziona Crea campo calcolato sulla barra degli strumenti.
3. Nomina il campo **Cross join** e inserisci il valore **1**.
4. La griglia di dati dovrebbe aggiornarsi e mostrare lo stato attuale dei dati.
    
    ![Tabella che visualizza il risultato di un cross join.](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_crossjoinresults.png "visualizzazione della griglia di dati con colonne per cross join e letti")

Adesso ripeteremo il processo con l’insieme di dati Ore.

Espandi per visualizzare le istruzioni

1. Nel riquadro Connessioni seleziona il pulsante Aggiungi connessione ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png) per aggiungere un’altra connessione dati.
2. Scegli Microsoft Excel e quindi seleziona il file **Hours.xlsx** e fai clic su Apri.
3. Nel riquadro Flusso seleziona Ore e seleziona la fase di pulizia consigliata per aggiungerla al flusso.
4. Dalla barra degli strumenti nel riquadro di profilo, crea un campo calcolato denominato **Cross join** e immetti il valore **1**.
    
    ![Tabella che visualizza il risultato di un cross join.](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_crossjoinresults2.png "visualizzazione della griglia di dati con colonne per cross join e ora")

Adesso entrambi gli insiemi di dati hanno un campo condiviso, **Cross join**, e possono essere uniti.

1. Unisci i due passaggi di pulizia trascinando **Pulizia 2** su **Pulizia 1** e rilasciandoli sull’opzione Crea un join.
    
    ![Riquadro di flusso che mostra l’area di rilascio Join quando Pulizia 2 viene trascinato su Pulizia 1](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_clean1joinclean2.png)
2. Nel profilo di join qui sotto, le configurazioni di join dovrebbero popolarsi automaticamente.
    
    - Poiché abbiamo chiamato entrambi i campi **Cross join**, Tableau Prep li identifica automaticamente come campo condiviso e crea le clausole di join applicate appropriate.
    - Il tipo di join predefinito è interno, proprio ciò che vogliamo.
    - Questo join abbinerà tutte le righe di **Letti** a tutte le righe di **Ore**, come visto nella griglia di Dati.
    
    ![Riquadro Profilo join con vari elementi evidenziati in base all’elenco precedente](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_join1profile.png)
    
    A. Clausola di unione
    
    B. Tipo di join
    
    C. Risultati della griglia dati

**Suggerimento**: per ulteriori informazioni sui join, consulta [Creare un join dei dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Join).

A questo punto non abbiamo più bisogno dei campi **Cross join**, pertanto possiamo rimuoverli.

1. Nel riquadro Flusso seleziona **Join 1**, quindi l’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) e infine aggiungi una Fase di pulizia.
2. Seleziona i campi **Cross Join-1** e **Cross Join**, quindi seleziona Rimuovi campi.
3. Fai doppio clic sull’etichetta **Pulizia 3** e rinomina tale passaggio **Matrice ora-letto**.

Disponiamo ora dell’insieme di dati Matrice ora-letto contenente tutti i letti e tutte le ore e abbiamo terminato la prima parte della creazione del nostro insieme di dati.

### Uso del letto da parte del paziente

La seconda parte consiste nell’introdurre l’uso del letto da parte del paziente.Per iniziare, ci collegheremo ai dati.

1. Nel riquadro Connessioni seleziona il pulsante Aggiungi connessione ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png) per aggiungere un’altra connessione dati.
2. Scegli Microsoft Excel, quindi seleziona il file **Patient Beds.xlsx** e Apri.
3. Nel riquadro Flusso, seleziona **Letti dei pazienti**, quindi seleziona la fase di pulizia consigliata per aggiungerla al flusso.

Poiché il file Bed Hour Matrix è basato sull’_ora_, ma il file Patient Beds è basato sul _tempo effettivo_, dobbiamo ricavare le ore di inizio e di fine dal secondo.Inoltre, per l’ora di fine, vogliamo assicurarci di indicare che, se un paziente è ancora a letto alla fine della giornata (mezzanotte, ore 24:00), il letto è occupato anche se non è presente alcuna ora di fine nell’insieme di dati.Aggiungeremo un campo calcolato in questo nuovo passaggio.

1. Nella barra degli strumenti, fai clic su Crea campo calcolato.
2. Nomina il campo **Ora di inizio**.Per il calcolo, inserisci `DATEPART('hour',[Start Time])`.
3. In questo modo viene estratta l’ora di inizio.Pertanto, "01/01/2018 09:35" diventa semplicemente "9".
4. Crea un altro campo calcolato denominato **Ora di fine**.Per il calcolo, inserisci `IFNULL(DATEPART('hour',[End Time]), 24)`.

La porzione `DATEPART` richiede l’ora dell’orario di fine.La porzione `IFNULL` assegnerà le 24:00 (mezzanotte) come ora di fine a qualsiasi ora di fine mancante.

Adesso siamo pronti a creare un join tra l’uso del letto da parte del paziente e la **Matrice ora-letto**.Si tratta di un join leggermente più complesso rispetto a quello precedente.Un join interno restituirebbe solo i valori presenti in entrambi gli insiemi di dati.Poiché vogliamo essere sicuri di mantenere tutti gli slot ora-letto, indipendentemente dal fatto che un paziente fosse o meno a letto, dovremo creare un join a sinistra.Questo si tradurrà in molti valori NULL, ma si tratta della procedura appropriata.

Dobbiamo inoltre abbinare quando uno slot ora-letto è occupato da un paziente (o pazienti).Di conseguenza, oltre ad abbinare il letto in cui si trova il paziente, dobbiamo considerare il tempo.L’insieme di dati della Matrice ora-letto ha solo un campo **Ora**, mentre l’insieme di dati **Letti dei pazienti** dispone dell’**Ora di inizio** e dell’**Ora di fine**.Useremo una logica di base per determinare se a un paziente deve essere assegnato un dato slot ora-letto: _si considera che un paziente occupi un letto se l’ora di inizio è inferiore o uguale allo (<=) slot ora-letto E l’ora di fine è maggiore o uguale allo (>=) slot ora-letto_.

Sono pertanto necessarie tre clausole di join per abbinare in modo appropriato questi due insiemi di dati.

1. Esegui il join del passaggio **Pulizia 3** con il passaggio **Matrice ora-letto**.
2. Nell’area Clausole di join applicate, il valore predefinito dovrebbe essere **Ora** = **Ora di fine**.Seleziona la clausola di join per cambiare l’operatore da "**\=**" a "**<=**".
    
    ![Campi con operatori di join.](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_joinoperator.png "visualizzazione del cambio dell’operatore di join")
3. Fai clic sul pulsante più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addvalueicon.png) nell’angolo in alto a destra dell’area Clausole di join applicate per aggiungere un’altra clausola di join.Impostala su **Ora >= Ora di inizio.**Aggiungi una terza clausola di join per **Letto = Letto d’ospedale**.
4. Nella sezione Tipo di join, seleziona l’area non ombreggiata del grafico accanto a **Matrice ora-letto** per cambiare il tipo di join in un join **a sinistra**.
    
    ![Riquadro del profilo di join per Join 2 che mostra la configurazione corretta](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_join2.png)

**Nota**: se si trascina la **Matrice ora-letto** su **Pulizia 3** e non il contrario, si possono ottenere i risultati desiderati usando un join a destra invece di un join a sinistra.L’ordine di trascinamento dei passaggi è importante per l’orientamento del join.Le clausole di join saranno anche in ordine inverso, pertanto assicurati di preservare la logica corretta di confronto delle ore.

I nostri dati adesso sono uniti, ma dovremmo ripulire alcuni artefatti dal join e assicurarci che i campi siano in ordine.Non abbiamo più bisogno dell’**Ora di inizio** e dell’**Ora di fine**.Anche **Letto d’ospedale** e **Letto** sono ridondanti.Infine, un valore di NULL nel campo **Paziente** significa che il letto non è occupato.

1. Nel riquadro di flusso, aggiungi un passaggio di pulizia in modo da poter riordinare i dati congiunti.
2. Tieni premuto il tasto CTRL e fai clic (Comando+clic su Mac) per selezionare i campi **Ora di fine**, **Ora di inizio** e **Letto d’ospedale**, quindi seleziona Rimuovi campi sulla barra degli strumenti.
3. Nella scheda di profilo del campo **Paziente**, fai doppio clic sul valore **NULL** e digita **Vuoto**.

Ora abbiamo una struttura di dati con una riga per ogni ora-letto; se c’era un paziente a letto in quell’ora, abbiamo anche informazioni sul paziente.Tutto ciò che resta da fare è aggiungere un passaggio di output e generare l’insieme di dati stesso.

1. Nel riquadro Flusso seleziona **Pulizia 4**, quindi l’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) e infine aggiungi una fase Output.
2. Nel riquadro Output, modifica il tipo di output in .csv, quindi seleziona Sfoglia.
3. Immetti **Matrice ora, letto e paziente** come nome e scegli la posizione desiderata prima di selezionare Accetta per salvare.
4. Seleziona il pulsante Esegui flusso nella parte inferiore del riquadro per generare l’output.Seleziona Fine nella finestra di dialogo di stato per chiuderla.

**Suggerimento**: per ulteriori informazioni sugli output e sull’esecuzione di un flusso, consulta [Salvare e condividere il lavoro](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#Export).

Il flusso finale dovrebbe apparire così:

![Riquadro di flusso con tutte le fasi completate](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_finalflow.png)

## Analisi in Tableau Desktop

Per installare Tableau Desktop prima di continuare con questa esercitazione, puoi scaricare Tableau Desktop Free Edition.

Ora che disponiamo dell’insieme di dati nella struttura desiderata, possiamo eseguire un’analisi più approfondita rispetto ai dati originali.

1. Apri Tableau Desktop.Nel riquadro Connetti, seleziona File di testo, naviga fino al file **Matrice ora, letto e paziente.csv** e seleziona Apri.
2. Nella scheda Origine Dati, i dati dovrebbero apparire nel canvas per impostazione predefinita.Passa a **Foglio 1**.
3. Nel riquadro Dati trascina **Ora** sopra la linea che separa Misure e Dimensioni per renderla una dimensione distinta.
    
    ![Trascinare un campo Misura nella sezione Dimensione per convertirlo in una dimensione.](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hospitalbeds_dimmeasure.png)
4. Trascina **Letto** sullo spazio Righe e Ora sullo spazio **Colonne**.
5. Trascina **Paziente** sullo spazio Colore.

![Vista di base dei dati modellati in Tableau Desktop che mostra l’utilizzo dei letti per ora](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_desktopbasic.png)

La formattazione è facoltativa, tuttavia può aiutare a rendere la visuale più comprensibile.

1. Seleziona lo spazio Colore e seleziona Modifica colori.
2. Nell’area a sinistra, seleziona **Vuoto**.Dall’elenco a discesa a destra, scegli la tavolozza dei colori Seattle Grays.
3. Seleziona il quarto grigio più chiaro, quindi fai clic su OK.
4. Seleziona di nuovo lo spazio Colore, quindi fai clic sul menu a discesa Bordo.Scegli la seconda opzione di grigio all’estrema destra.
5. Nella barra degli strumenti, dal menu a discesa delle dimensioni, cambia dall’opzione Standard a Adatta larghezza.
    
    ![Immagine della posizione del menu a discesa delle dimensioni nella barra degli strumenti](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_desktopfitwidth.png)
6. Seleziona il menu Formato, quindi Bordi.
7. In Divisore di righe, seleziona il menu a discesa Riquadro e scegli un grigio molto chiaro.
8. Regola il dispositivo di scorrimento Livello sul secondo segno di graduazione.
9. Ripeti l’operazione con il Divisore di colonna.Imposta il colore del Riquadro su grigio chiaro e il Livello sul secondo segno di graduazione.
    
    ![Frammento che mostra il riquadro del formato con le impostazioni corrette per i bordi](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_desktopborders.png)
10. Fai doppio clic sulla scheda del foglio in basso e rinominalo **Uso del letto per ora**.

Questa vista ci permette di vedere rapidamente quando un dato letto era occupato o libero.

![Una vista che mostra l’utilizzo del letto per ora](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_desktopbeduse.png)

Ma possiamo andare oltre e contare il numero di ore in cui ogni letto era vuoto.

1. Seleziona l’icona ![Icona Nuovo foglio di lavoro.](/tableau/current/it-it/prep/it-it/Img/newsheet.png) della scheda Nuovo foglio in basso per aprire un foglio pulito.
2. Trascina **Paziente** su Righe.
3. Trascina **Ora** su Colonne.Fai clic con il pulsante destro del mouse sulla pillola Ora per aprire il menu.Scegli Misura > Conta.
4. Trascina un’altra copia del campo **Paziente** dal riquadro Dati allo spazio Colore.
5. Fai clic con il pulsante destro del mouse sull’asse e seleziona Modifica asse.Cambia il titolo in **Ore** e chiudi la finestra di dialogo.
6. Rinomina la scheda del foglio con **Ore letto per paziente.**

![Una vista che mostra le ore letto per paziente](/tableau/current/it-it/prep/it-it/Img/prep_tutorial_hb_desktoppatientbeds.png)

Questa vista ci permette di identificare il numero di ore in cui il letto è stato libero, operazione che non potevamo effettuare con l’insieme di dati originale.Quali altri grafici o dashboard puoi creare? Prova a crearli adesso che i tuoi dati hanno la struttura corretta.  

## Riepilogo e risorse

Per creare questa struttura di dati utilizzando Tableau Prep, abbiamo dovuto eseguire le seguenti azioni:

1. Creare un insieme di dati per ogni aspetto che volevamo analizzare, in questo caso **Letti** e **Ore**.
2. Creare un cross join tra questi insiemi di dati per ottenere un insieme di dati **Matrice ora-letto** con ogni possibile combinazione di letti e ore.
3. Unire la **Matrice ora-letto** ai dati **Letto del paziente**, assicurandoci che il join mantenesse tutte le ore dello slot letto e che le clausole di join abbinassero opportunamente i dati del letto del paziente agli slot ora-letto.

Abbiamo usato i seguenti calcoli per creare i campi per il join.Il secondo e il terzo estraggono le informazioni sull’ora dai campi di data e ora originali.

- **Cross join** = `1`
    - Questo assegna semplicemente il valore 1 a ogni riga
- **Ora di inizio** = `DATEPART('hour',[Start Time])`
    - In questo modo viene estratta l’ora di inizio.Pertanto, "01/01/2018 09:35" diventa semplicemente "9".
- **Ora di fine** = `IFNULL(DATEPART('hour',[End Time]), 24)`
    - Potremmo usare `DATEPART('hour',[End Time])`, come abbiamo fatto per l’**Ora di inizio**.In questo modo viene estratta l’ora di fine.Pertanto, "01/01/2018 16:34" diventa semplicemente "4".
    - Ma vogliamo indicare che il letto del paziente ancora occupato (senza ora di fine) è in uso, non vuoto.Per fare ciò, assegneremo le 24:00 (mezzanotte) come ora di fine tramite la funzione `IFNULL`.Invece se il primo argomento `DATEPART('hour',[End Time])` è null, il calcolo restituirà "24".

**Nota**: vuoi controllare il lavoro svolto?Scarica il file di flusso compresso di Tableau Prep ([Hospital Beds.tflx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.tflx)) e il file della cartella di lavoro compressa di Tableau Desktop ([Hospital Beds.twbx](https://mkt.tableau.com/PrepTutorials/Hospital%20Beds.twbx)).

**Risorse**: hai bisogno di formazione ulteriore?Segui un corso di [formazione in presenza](https://www.tableau.com/it-it/learn/classroom/prep).Ti interessano le funzionalità di cui abbiamo parlato?Scopri altri argomenti nella Guida online di Tableau Prep.Sei alla ricerca di risorse aggiuntive?Il post blog [Impara a usare Tableau Prep con questa lista di risorse per l’apprendimento](https://www.tableau.com/it-it/about/blog/2018/7/master-tableau-prep-list-learning-resources-92064) (in inglese) fa al caso tuo.