---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0f54b8e2f9d6b349c569679c6eb6cadacb4a47087155d68a77e402396862c25
title: Generare una vista di base per esplorare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19edf279136f9d567cdd61458a7604bb4c93dae5c11844cd6126708bfaa107fc
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Generare una vista di base per esplorare i dati

Questo argomento utilizza l’origine dati Esempio - Supermercato per illustrare come creare viste di base ed esplorare i dati.Mostra come si aggiorna la vista dei dati in Tableau attraverso il processo di esplorazione.

Se stai utilizzando Tableau Cloud e Tableau Server per esplorare i dati e modificare le viste, consulta [Utilizzare Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/web_author_home.htm).

## Connettersi ai dati

Il primo passaggio consiste nel connettersi ai dati che vuoi esplorare.Questo esempio mostra come connettersi ai dati Esempio - Supermercato in Tableau Desktop.

1. Apri Tableau, quindi esegui la connessione al file Excel Esempio - Supermercato.
    
    - **Tableau Desktop**: nella pagina iniziale, in Connetti, seleziona Microsoft Excel.Nella finestra di dialogo Apri, vai a /Documents/My Tableau Repository/Datasources/\[numero di versione\]/\[lingua\], seleziona Esempio - Supermercato, quindi seleziona Apri.
    - **Tableau Desktop con Tableau Studio**: sulla barra degli strumenti, seleziona Connetti, quindi seleziona File.Nella finestra di dialogo Connetti a un file, seleziona Sfoglia.Vai a /Documents/My Tableau Repository/Datasources/\[numero di versione\]/\[lingua\], seleziona Esempio - Supermercato, quindi seleziona Apri.
    
    **Nota**: in Tableau Studio, il menu Connetti sostituisce l’elenco dei connettori nella pagina iniziale.I file Excel e di altro tipo si trovano sotto File.I database e le origini cloud si trovano sotto Connettori.
2. Dopo aver effettuato la connessione ai dati Excel, nella pagina Origine dati visualizzerai i fogli o le tabelle presenti nei tuoi dati.Trascina la tabella "Ordini" nel _canvas_ per iniziare a esplorare i dati.
    
    ![Pagina Origine dati con la tabella Ordini sul canvas.](/tableau/current/it-it/pro/desktop/it-it/Img/gs_connect8.png)
    
    A seconda del modo in cui sono strutturati i dati, potresti dover eseguire ulteriori operazioni di preparazione e integrazione dei dati prima di iniziare a esplorarli in Tableau.Per maggiori dettagli sulla connessione ai dati, consulta [Connettersi ai dati e prepararli](https://help.tableau.com/current/pro/desktop/it-it/data.htm) e [Suggerimenti per lavorare con i dati](https://help.tableau.com/current/pro/desktop/it-it/data_tips.htm).
3. Seleziona la scheda del foglio per passare al nuovo foglio di lavoro e iniziare l’analisi.

### Informazioni sul riquadro Dati

Nel foglio di lavoro, le colonne dell’origine dati sono mostrate come campi a sinistra del riquadro Dati.Il riquadro Dati contiene numerosi campi organizzati per tabella.Per ogni tabella o cartella di un’origine dati, i campi delle dimensioni vengono visualizzati sopra la linea grigia e i campi delle misure sotto di essa.I campi delle dimensioni in genere contengono dati categorici come i tipi di prodotto e le date, mentre i campi delle misure contengono dati numerici come le vendite e i profitti.Talvolta, inizialmente una tabella o una cartella conterrà solo le dimensioni o solo le misure.Per maggiori informazioni, consulta [Dimensioni e misure, blu e verde](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm).

Per i dettagli su come trovare i campi nel riquadro Dati, consulta [Trovare i campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_dwfeatures.htm#Find).Per maggiori informazioni sulle parti dell’area di lavoro, consulta [L’area di lavoro di Tableau](https://help.tableau.com/current/pro/desktop/it-it/environment_workspace.htm).

Se in una cartella di lavoro sono presenti più origini dati, fai clic sul nome della connessione all’origine dati nel riquadro Dati per selezionarlo.Per maggiori dettagli, consulta [Navigare tra le origini dati nel riquadro Dati](https://help.tableau.com/current/pro/desktop/it-it/multipleconnections_navigateconnections.htm).

Suggerimento: per i dettagli sulle varie modalità disponibili per personalizzare i campi nel riquadro Dati, consulta [Organizzare e personalizzare i campi nel riquadro Dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_dwfeatures.htm), [Modificare le impostazioni predefinite per i campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_fieldproperties.htm) e [Lavorare con i campi dati nel riquadro Dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_understanddatawindow.htm).

Se sono presenti campi di dimensioni correlate, a volte potresti volerli raggruppare in una cartella o in una gerarchia.Ad esempio, in questa origine dati, Paese, Stato, Città e CAP sono raggruppati in una gerarchia denominata Posizione.Puoi eseguire il drill-down in una gerarchia selezionando il segno \[+\] in un campo oppure eseguire il drill-up selezionando il segno \[-\] in un campo.

## Creare la vista

Una **vista** è una visualizzazione creata in Tableau.Una vista potrebbe essere un grafico, un diagramma, una mappa, un grafico a dispersione o persino una tabella di testo.

Prima di iniziare a creare una vista, prova a considerare la domanda o le domande a cui speri di rispondere con i dati.Ogni vista che crei in Tableau dovrebbe iniziare con una domanda.Cosa vuoi sapere?

Ogni volta che trascini un campo nella vista o su uno spazio, poni una domanda sui dati.La domanda varia in base al campo scelto, a dove viene posizionata e all’ordine in cui viene aggiunta alla vista.

Per ogni domanda posta, la vista cambia per rappresentare visivamente la risposta con indicatori rappresentati da forme, testo, gerarchie, strutture di tabelle, assi e colore.

### Diversi modi per iniziare a creare una vista

Quando crei una vista, aggiungi campi dal riquadro Dati.Puoi farlo in diversi modi.

Ad esempio:

- Trascina i campi dal riquadro Dati e rilasciali sulle schede e sugli spazi che fanno parte di ogni foglio di lavoro di Tableau.
- Fai doppio clic su uno o più campi nel riquadro Dati.
- Seleziona uno o più campi nel riquadro Dati, quindi scegli un tipo di grafico da Mostra, che identifica i tipi di grafico appropriati per i campi selezionati.Per maggiori dettagli, consulta [Utilizzare Mostra per avviare una vista](https://help.tableau.com/current/pro/desktop/it-it/buildauto_showme.htm).
- Per iniziare a creare una vista tabulare, rilascia un campo sulla griglia Rilascia qui il campo.
    
    ![Tabella con tre posizioni etichettate “Rilascia qui il campo”.](/tableau/current/it-it/pro/desktop/it-it/Img/dropFieldHere.png)
    
    Per maggiori dettagli sulla creazione di visualizzazioni con i campi, consulta [Avviare la creazione di un’anteprima trascinando campi nella vista](https://help.tableau.com/current/pro/desktop/it-it/buildmanual_dragging.htm).
    
    Quando inizi a esplorare i dati in Tableau, scoprirai che sono disponibili molti modi per creare una vista.Tableau è estremamente flessibile, e anche molto tollerante.Quando crei una vista, se intraprendi un percorso che non risponde alla tua domanda, puoi sempre tornare indietro a un punto precedente della tua esplorazione.
    
    - Per annullare o ripetere, seleziona annulla ![Freccia rivolta a sinistra.](/tableau/current/it-it/pro/desktop/it-it/Img/undo.png) o ripeti ![Icona Ripeti.](/tableau/current/it-it/pro/desktop/it-it/Img/redo.png) sulla barra degli strumenti.
    
    Puoi annullare fino all’ultima volta che hai aperto la cartella di lavoro.Puoi annullare o ripetere un numero illimitato di volte.

### Creare una vista da zero

Questi passaggi illustrano come creare una vista di base che mostra il profitto di anno in anno.

1. Dall’area Dimensioni nel riquadro **Dati** , trascina il campo Data ordine nello spazio **Colonne**.Per visualizzare Data ordine, potresti dovere espandere la gerarchia degli ordini.
    
    Quando trascini un campo su uno spazio, un segno più indica che lo spazio può accettare il campo.
    
    ![Una visualizzazione di Tableau con una freccia che indica il trascinamento della dimensione della data dell’ordine dal riquadro Dati allo spazio Colonne.](/tableau/current/it-it/pro/desktop/it-it/Img/example1a.png)
    
    La tabella risultante contiene quattro colonne e una riga.Ogni intestazione di colonna rappresenta un membro del campo Data ordine (il livello di data predefinito è YEAR).Ogni cella contiene un’etichetta segnaposto “Abc”, che indica che il tipo di segno corrente per questa vista è di tipo testuale.
    
    ![Tabella che mostra le date ordinate per anno.](/tableau/current/it-it/pro/desktop/it-it/Img/Example_1b.png)
    
    Tieni presente che il campo è in blu, il che indica che è _distinto_.Per maggiori informazioni, consulta [Dimensioni e misure, blu e verde](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm).
    
    Il livello di data predefinito è determinato dal livello più alto che contiene più di un valore distinto (ad esempio, più anni e più mesi).Ciò significa che se \[Data ordine\] contenesse dati solo per un anno ma avesse più mesi, il livello predefinito sarebbe mese.Puoi modificare il livello di data utilizzando il menu di campo.  
    ![Un menu visualizza diversi formati di data, tra cui anno, trimestre, mese e giorno.](/tableau/current/it-it/pro/desktop/it-it/Img/Example_1c.png)
    
    Se ti stai chiedendo perché ci sono due set di livelli data (da Anno a Giorno), il primo set di opzioni utilizza parti di data (etichette discrete, quindi "Maggio" è lo stesso valore indipendentemente dal fatto che si tratti del 2024 o del 2034) e il secondo set di opzioni utilizza troncamenti di data (valori continui, quindi maggio 2024 è un valore diverso da maggio 2034).Per maggiori informazioni, consulta [Modificare i livelli di data](https://help.tableau.com/current/pro/desktop/it-it/dates_levels.htm).
    
    **Suggerimento:** per nascondere il titolo sul foglio, seleziona il menu a discesa a destra del titolo (Foglio 1), quindi seleziona Nascondi titolo.
2. Nel riquadro **Dati**, trascina il campo Profitto nello spazio Righe.
    
    ![I campi "Profitto" e "Data ordine" creano una tabella che calcola il profitto annuo.](/tableau/current/it-it/pro/desktop/it-it/Img/Example_1d.png)
    
    Il campo Profitto è in verde sullo spazio Righe, quindi è continuo.Inoltre, il nome del campo diventa SUM(Profit).Il motivo è che le misure vengono aggregate automaticamente quando le aggiungi alla vista e l’aggregazione predefinita per questa misura è SUM.Per maggiori informazioni su ciò che accade quando aggiungi una misura a una vista e sul motivo, consulta [Dimensioni e misure, blu e verde](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm).
    
    Tableau trasforma la tabella in un grafico a linee e crea un asse verticale (a sinistra) per la misura.
    
    Un grafico a linee è un ottimo modo per confrontare i dati nel tempo e identificare i trend in modo efficace.
    
    Questo grafico a linee mostra il profitto nel tempo.Ogni punto nella linea mostra la somma del profitto per l’anno corrispondente.
    
    ![Un grafico a linee che illustra il costante aumento dei profitti dal 2021 al 2024.](/tableau/current/it-it/pro/desktop/it-it/Img/Example_1e.png)
    
    Il passaggio successivo consiste nell’eseguire un drill più approfondito per la dimensione Tempo.
    
    ## Drill nei dati
    
    Questo passaggio mostra come modificare la vista per mostrare i trimestri oltre agli anni.Quando esegui il drill-down nella gerarchia, la vista diventa una tabella nidificata.
    
    Puoi visualizzare \[Data ordine\] per i trimestri utilizzando uno dei seguenti metodi:
    
    - Seleziona il pulsante più ![Simbolo più.](/tableau/current/it-it/pro/desktop/it-it/Img/symbol_plusminus.png)a sinistra del campo YEAR(Data ordine) su Colonne.
        
        ![Passando il cursore su una dimensione nello scaffale Colonne vengono visualizzate informazioni con il testo “anno della data dell'ordine”.](/tableau/current/it-it/pro/desktop/it-it/Img/example2a.png)
    - Trascina il campo **Data ordine** (di nuovo) dal riquadro Dati e rilascialo nello spazio **Colonne** a destra di YEAR(Data ordine).
    
    La nuova dimensione suddivide la vista in riquadri separati per ogni anno.Ogni riquadro, a sua volta, contiene colonne per i trimestri.Questa vista è detta tabella nidificata in quanto mostra più intestazioni, con trimestri nidificati all’interno degli anni.La parola "intestazioni" è un po' fuorviante in questo esempio perché le intestazioni dell’anno sono visualizzate nella parte superiore del grafico, mentre quelle del trimestre sono visualizzate nella parte inferiore.
    
    ![Grafico lineare che illustra gli utili trimestrali dal 2016 al 2019.](/tableau/current/it-it/pro/desktop/it-it/Img/example2c.png)
    
    ## Aumentare il livello di dettaglio con piccoli multipli
    
    Questo passaggio illustra come modificare la vista della tabella nidificata per aggiungere il segmento cliente.Crea ciò che viene definita una vista con _piccoli multipli_.
    
    Trascina la dimensione Segmento dal riquadro **Dati**, quindi rilasciala a sinistra di **SUM(Profitto)** su Righe.
    
    ![Una visualizzazione con una freccia che indica il trascinamento della dimensione Segmento dal riquadro Dati allo spazio Righe.](/tableau/current/it-it/pro/desktop/it-it/Img/example3c.png)
    
    Il campo viene aggiunto allo spazio Righe e vengono create le intestazioni di riga.Ogni intestazione rappresenta un membro del campo Segmento.
    
    Facoltativamente, puoi ottenere lo stesso risultato rilasciando Segmento a sinistra dell’asse Profitto nella vista (come mostrato nell’immagine sotto).Tableau supporta spesso diversi modi per aggiungere campi alla vista.
    
    ![Grafico a linee dei profitti nel tempo.](/tableau/current/it-it/pro/desktop/it-it/Img/example3a.png)
    
    **Nota:** Tableau non ti consente di inserire una dimensione a destra di una misura sullo spazio Righe o Colonne in quanto la struttura visuale non ha senso nella vista.
    
    La nuova dimensione suddivide la vista in 12 riquadri, uno per ogni combinazione di anno e segmento.Questa vista è un esempio più complesso di una tabella nidificata.Qualsiasi vista che contiene questo tipo di griglia di singoli grafici viene definita una vista con piccoli multipli.
    
    ![Un grafico a linee che presenta i profitti per segmento e trimestre per gli anni dal 2016 al 2019.](/tableau/current/it-it/pro/desktop/it-it/Img/example3b.png)
    
    Questo potrebbe essere il livello di granularità più adatto per la vista.Un’altra opzione a questo punto sarebbe quella di filtrare alcuni dati all’esterno della vista per semplificarla.
    
    ## Filtrare la vista per focalizzare l’esplorazione
    
    Questa sezione illustra come focalizzare l’esplorazione visualizzando solo un sottoinsieme di dati, ad esempio modificando la vista per visualizzare solo i dati per gli ordini del 2018 e 2019.
    
    1. Trascina la misura **Data ordine** dal riquadro **Dati** e rilasciala nello spazio Filtri.
        
        ![Finestra di dialogo Campo filtro con opzioni per filtrare in base alla data dell'ordine e la misura Anni evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/example4a.png)
    2. Nella finestra di dialogo del campo Filtro, scegli il livello di data da filtrare su: Anni.Quindi, fai clic su Avanti.
    3. Nel riquadro successivo, cancella gli anni che non vuoi includere nella vista, in questo caso 2021 e 2022.
    4. Al termine, seleziona OK.
    
    La vista viene aggiornata mostrando solo le righe di dati in cui la Data ordine è 2023 o 2024.Tableau ora può allocare spazio aggiuntivo per i dati che ti interessano.
    
    ![Grafico a linee che illustra i profitti per segmento e trimestre per il 2018 e il 2019.](/tableau/current/it-it/pro/desktop/it-it/Img/example4f.png)
    
    A questo punto, aumenterai i dettagli nell’esplorazione dei dati trascinando un campo sulla proprietà Colore nella scheda Indicatori.
    
    ## Utilizzare la scheda Indicatori per aggiungere profondità all’analisi
    
    Questo passaggio mostra come modificare la vista per colorare gli indicatori in base alla regione.
    
    1. Trascina la dimensione Regione dal riquadro **Dati** e rilasciala su Colore.
        
        L’inserimento di una dimensione su Colore separa gli indicatori in base ai membri nella dimensione e assegna un colore univoco a ogni membro.La legenda dei colori mostra il nome di ogni membro e il relativo colore associato ad esso.
        
        ![Una visualizzazione con una freccia che indica il trascinamento della dimensione Regione dal riquadro Dati alla sezione Colore della scheda Indicatori.](/tableau/current/it-it/pro/desktop/it-it/Img/example5a.png)
        
        Ogni riquadro ora contiene quattro linee, una per ogni regione.La visualizzazione ora mostra i dati di profitto riepilogati al livello di dettaglio Regione.
        
        La vista ora mostra il profitto per ogni segmento cliente e area geografica per il 2018 e il 2019.
        
        ![Un grafico a linee che mostra l'andamento dei profitti per regione e trimestre per gli anni 2018 e 2019.](/tableau/current/it-it/pro/desktop/it-it/Img/example5b.png)
        
        Per maggiori informazioni sulla scheda Indicatori e sul livello di dettaglio, consulta [Riferimento spazi e schede](https://help.tableau.com/current/pro/desktop/it-it/buildmanual_shelves.htm#Mark), [Indicatori](https://help.tableau.com/current/pro/desktop/it-it/view_parts.htm#Marks) e [In che modo le dimensioni influenzano il livello di dettaglio nella vista](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm#DimLOD).Guarda anche il video [Understanding the grain in your data](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau) su Tableau Tim.

## Altre risorse

Per argomenti e siti correlati, vedi anche:

- Esercitazione approfondita su Tableau Desktop: [Guida introduttiva a Tableau Desktop](https://help.tableau.com/current/guides/get-started-tutorial/it-it/get-started-tutorial-home.htm)
- Webinar su richiesta (in inglese): [Segreti di Visual Analytics](https://www.tableau.com/it-it/learn/series/secrets-of-visual-analytics)
- Creare tipi di grafico di base: [Creare tipi di grafici comuni nelle viste dati](https://help.tableau.com/current/pro/desktop/it-it/dataview_examples.htm) e [Scegliere il tipo di grafico più adatto per i dati](https://help.tableau.com/current/pro/desktop/it-it/what_chart_example.htm)
- Creare mappe: [Mappe e analisi dei dati geografici in Tableau](https://help.tableau.com/current/pro/desktop/it-it/maps.htm)
- Utilizzare Tableau Cloud e Tableau Server per esplorare i dati e modificare le viste: [Utilizzare Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/web_author_home.htm)

**Guarda un video**: per una spiegazione e una dimostrazione di numerosi concetti e caratteristiche dei prodotti Tableau, visita il [sito Web](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts) e il [canale YouTube di Tableau Tim](https://www.youtube.com/@TableauTim/videos).