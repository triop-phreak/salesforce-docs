---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c78892be2c2ebeed1720c0faf14c9ed00788fc4ad665346075c31446f840fe67
title: Esaminare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_explore.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84d2ebae34b8fce371ad79a641daf913b936f19993d459e1bb91c2bb32b80344
description: Examine your data in Tableau Prep by reviewing data types, distributions, and values.
---
[Passa al contenuto principale](#main-content)

# Esaminare i dati

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi in Tableau Server e Tableau Cloud.Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico.Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Utilizza le opzioni disponibili in questa sezione per comprendere la composizione dei dati e capire meglio quali modifiche apportare e l’effetto delle operazioni che includi nel flusso.

## Rivedi i tipi di dati assegnati ai tuoi dati

Come Tableau Desktop, Tableau Prep interpreta i dati nei campi quando si trascina una connessione nel riquadro di flusso e assegna automaticamente un tipo di dati.Poiché database diversi possono gestire i dati in modi diversi, l’interpretazione di Tableau Prep potrebbe non essere sempre corretta.

Per modificare un tipo di dati, fai clic sull’icona del tipo di dati e seleziona il tipo di dati corretto dal menu di scelta rapida.È possibile modificare i tipi di dati stringa o interi in Data o Data e ora e Tableau Prep attiverà l’analisi automatica delle date (DateParse) per modificare questi tipi di dati.Come in Tableau Desktop, se la modifica non va a buon fine visualizzerai valori NULL nei campi e potrai creare un calcolo per effettuare la modifica.

Per maggiori informazioni sull’utilizzo di DateParse, consulta [Convertire un campo in un campo data](https://help.tableau.com/current/pro/desktop/it-it/data_dateparse.htm) nella Guida di Tableau Desktop e Web authoring.

![Menu Tipo di dati che mostra i ruoli dati disponibili.](/tableau/current/it-it/prep/it-it/Img/prep_profiledatatype.png)

Puoi modificare il tipo di dati nel passaggio di input dopo la connessione ai dati dalle origini dati seguenti:

- Microsoft Excel
- File di testo
- File PDF
- Box
- Dropbox
- Google Drive
- OneDrive

Per tutte le altre origini dati, aggiungi una fase di pulizia o un altro tipo di passaggio per apportare questa modifica.Per visualizzare un elenco delle opzioni di pulizia disponibili nei diversi tipi di passaggi, consulta [Informazioni sulle operazioni di pulizia](https://help.tableau.com/current/prep/it-it/prep_clean.htm#Edit).

## Visualizza i dettagli delle dimensioni dei tuoi dati

Dopo esserti collegato ai dati, aggiungi una tabella al flusso e poi aggiungi un passaggio.È possibile utilizzare il riquadro di profilo per visualizzare lo stato attuale e la struttura dei dati e individuare valori NULL e valori anomali.

- **Numero di campi e righe**: nell’angolo superiore sinistro del riquadro di profilo puoi trovare informazioni che riassumono il numero di campi e righe nei dati in un particolare punto del flusso.Tableau Prep arrotonda al migliaio più vicino.Nell’esempio seguente, ci sono 21 campi e 3000 righe nell’insieme di dati.
    
    ![La parte superiore del riquadro Profilo mostra il numero riepilogativo di campi e righe nei dati in un punto specifico del flusso.](/tableau/current/it-it/prep/it-it/Img/prep_fields.png)
    
    Quando si passa il puntatore sopra il numero di campi e righe, è possibile vedere il numero esatto di righe (in questo esempio 2848).
    
    ![Lo stato del passaggio del mouse sopra la parte superiore del riquadro del profilo consente di visualizzare il numero esatto di righe.](/tableau/current/it-it/prep/it-it/Img/prep_fields_exact.png)
- **Dimensioni dell’insieme di dati**: lavora con un sottoinsieme dei dati specificando il numero di righe da includere nella scheda Campione dati nel riquadro Input.
- **Campionato**: per consentirti di interagire direttamente con i tuoi dati, Tableau Prep lavora con un sottoinsieme dei dati grezzi.Il numero di righe è determinato dai tipi di dati e dal numero di campi che vengono restituiti.I campi stringa richiedono più spazio di archiviazione rispetto ai numeri interi, quindi se si hanno 10 campi di stringhe nel proprio insieme di dati, si potrebbero ottenere meno righe rispetto al caso in cui si abbiano 10 campi di numeri interi.
    
    Un badge Campionato![Timbro con la dicitura “Campionato”, che indica che l’insieme di dati di flusso è solo un campione dell’intero insieme di dati.](/tableau/current/it-it/prep/it-it/Img/prep_sampledbadge.png) viene visualizzato accanto ai dettagli delle dimensioni nel riquadro del profilo per indicare che si tratta di un sottoinsieme dell’insieme di dati.Puoi modificare la quantità di dati inclusi nel flusso.Durante la creazione o la modifica di flussi sul Web, si applicano ulteriori limiti ai dati.Per maggiori informazioni, consulta [Impostare la dimensione del campione di dati](https://help.tableau.com/current/prep/it-it/prep_configure_dastaset.htm#sample).
- **Numero di valori univoci**: il numero accanto a ogni intestazione di campo rappresenta i valori distinti che sono contenuti all’interno di quel campo.Tableau Prep arrotonda al migliaio più vicino.Nell’esempio seguente ci sono 3.000 valori distinti che sono rappresentati nel campo Descrizione, ma se si passa il puntatore sopra il numero è possibile vedere il numero esatto di valori univoci.
    
    ![Lo stato di passaggio del mouse su una scheda profilo che mostra il numero esatto di valori per un campo nel flusso.](/tableau/current/it-it/prep/it-it/Img/prep_fields2.png)

## Visualizza la distribuzione di valori o di valori univoci

Per impostazione predefinita, Tableau Prep raggruppa valori numerici, di data e di data e ora all’interno un campo, suddividendoli in bucket.Questi bucket sono noti anche come contenitori.I contenitori assicurano che si possa vedere la distribuzione dei valori nel loro insieme e identificano rapidamente i valori NULL e i valori anomali.La dimensione del contenitore è calcolata in base ai valori minimi e massimi nel campo, e i valori NULL vengono sempre mostrati nella parte superiore della distribuzione.

Ad esempio, le date di ordine e di spedizione sono riassunte o "raggruppate in contenitori" per anno.Ogni contenitore rappresenta un anno da gennaio dell’anno di inizio a gennaio dell’anno successivo ed è etichettato di conseguenza.Poiché ci sono date di vendita e di spedizione che cadono nell’ultima parte del 2018 e del 2019, per questi valori viene creato un contenitore per l’anno successivo.

![Tre grafici a barre mostrano la data dell'ordine, la data di spedizione e la regione.Sono visualizzate le informazioni che mostrano le date e i dettagli del campo.](/tableau/current/it-it/prep/it-it/Img/prep_profiletooltip.png)

Se un campo dati distinto (o categorico) contiene molte righe o ha una distribuzione abbastanza grande da non poter essere visualizzata nel campo senza scorrere, è possibile vedere una distribuzione riassunta a destra del campo.È possibile fare clic e scorrere la distribuzione fino a raggiungere valori specifici.

![Elenco dei nomi dei clienti, organizzati in ordine alfabetico con un piccolo grafico a barre orizzontale.](/tableau/current/it-it/prep/it-it/Img/prep_minimap.png)

Quando i dati contengono campi numerici o campi data, è possibile alternare per visualizzare la versione dettagliata (discreta) dei valori o una versione riassunta (continua) dei valori.La vista riassuntiva mostra l’intervallo di valori in un campo e la frequenza con cui appaiono determinati valori.

Attivare o disattivare questa vista può aiutarti a isolare valori univoci (come il numero di registri con valore "3" in un campo) o la distribuzione dei valori (come la somma di tutti i registri con valore "3" in un campo)

Per attivare o disattivare la vista:

1. Nel riquadro di profilo, nel riquadro dei risultati o nella griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) per un campo numerico o di data.
    
    ![Nel riquadro del profilo, nel menu Altre opzioni, è possibile modificare lo stato di visualizzazione da Dettaglio a Riepilogo.](/tableau/current/it-it/prep/it-it/Img/prep_fieldcontextmenu.png)
2. Nel menu di scelta rapida, seleziona Dettagli per visualizzare la versione dettagliata dei valori, oppure Riepilogo per visualizzare la versione distribuita dei valori.

## Cercare nel flusso

Quando lavori con il flusso, puoi utilizzare diverse opzioni di ricerca per trovare rapidamente fasi, campi o calcoli specifici che desideri esaminare o su cui eseguire azioni.

### Eseguire ricerche nel flusso

_Supportato in Tableau Prep Builder, Tableau Cloud e Tableau Server versione 2026.3 e successive._

Nel menu in alto puoi usare le parole chiave per cercare nell’intero flusso e trovare fasi, nomi di campi calcolati, descrizioni ed espressioni di formula.Le corrispondenze vengono visualizzate con i termini di ricerca in grassetto e i dettagli mostrati in una riga secondaria.

![In Tableau Prep, risultati della ricerca per parola chiave quando cerchi in un flusso.](/tableau/current/it-it/prep/it-it/Img/prep_search_flow.png)

1. Apri un flusso.
2. Nel menu in alto, seleziona l’icona Cerca ![Icona della lente di ingrandimento che rappresenta la funzionalità “cerca”.](/tableau/current/it-it/prep/it-it/Img/prep_searchicon.png) oppure premi CTRL+K o Comando+K (MacOS).
3. Nel campo di ricerca, digita una parola chiave per cercare nell’intero flusso.
4. Fai clic sul risultato della ricerca e Tableau Prep ti porterà a quella voce nel tuo flusso.

### Cercare campi e valori in una fase

Nel riquadro del profilo o nel riquadro dei risultati, puoi cercare campi o valori di particolare interesse e utilizzare i risultati della ricerca per filtrare i dati.

A partire dalla versione 2021.1.1, durante la ricerca di campi, verrà mostrato un nuovo indicatore che mostra il numero di campi trovati, in modo da poter comprendere meglio i risultati della ricerca.Se non vengono trovati campi, verranno visualizzati messaggi aggiuntivi.

Per cercare i campi, immetti un termine di ricerca completo o parziale nella casella di ricerca della barra degli strumenti.

![Campi di ricerca in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_searchfields.png)

Per cercare un valore in un campo:

1. Fai clic sull’icona di ricerca ![Icona di ricerca.](/tableau/current/it-it/prep/it-it/Img/prep_searchicon.png) per un campo e immetti un valore.
    
    ![Filtro Opzioni di ricerca con “Contiene” selezionato.](/tableau/current/it-it/prep/it-it/Img/prep_highlighting2.png)
2. Per utilizzare le opzioni di ricerca avanzate, fai clic sul pulsante Opzioni di ricerca...
    
    ![Elenco di opzioni di ricerca e pulsanti per creare un filtro dalla ricerca.](/tableau/current/it-it/prep/it-it/Img/prep_searchoptions.png)
3. Per utilizzare i risultati della ricerca per filtrare i dati, seleziona Mantieni solo o Escludi.
    
    Nel riquadro di flusso, un’icona di filtro appare sopra i passaggi interessati.

## Copiare i valori di campo nella griglia dati

_Supportato in Tableau Prep Builder e Tableau Server versione 2022.3 e successive e in Tableau Cloud versione 2022.2 (agosto) e successive._

Copia facilmente un insieme selezionato di valori dalla griglia dati e incollalo in qualsiasi documento, ad esempio Microsoft Excel, file di testo (.csv), messaggio e-mail e altro ancora.Puoi persino copiarlo e incollarlo nell’editor SQL per eseguire rapidamente una query SQL.

1. Nella griglia dati seleziona uno o più valori di campo da copiare.
2. Fai clic con il pulsante destro del mouse (o usa cmd+clic in macOS) sui valori di campo selezionati e seleziona Copia dal menu.Puoi anche usare i tasti di scelta rapida Ctrl+C o cmd+C (MacOS) oppure selezionare Copia dal menu barra degli strumenti ....
    
    ![Menu contestuale nella griglia dati che mostra l'opzione Copia.](/tableau/current/it-it/prep/it-it/Img/prep_datagrid_copy.png)
3. Incolla i campi copiati nel documento o nella posizione in cui ti servono.
    
    **Nota**: Modifica > Copia non consente attualmente di copiare valori di campo dalla griglia dati.

## Ordina valori e campi

**Riquadro del profilo**

Le opzioni di ordinamento in una scheda di profilo consentono di ordinare i contenitori (il conteggio dei valori rappresentati dalle barre di distribuzione) in ordine crescente o decrescente oppure i singoli valori dei campi in ordine alfabetico.

![Menu di ordinamento con opzioni per ordinare in modo decrescente, crescente, dalla A alla Z o dalla Z alla A.](/tableau/current/it-it/prep/it-it/Img/prep_sort.png)

**Griglia dei dati**

Ordina i dettagli a livello di riga per i campi in ordine crescente o decrescente.

![](/tableau/current/it-it/prep/it-it/Img/prep_grid_sort_asc.png)![](/tableau/current/it-it/prep/it-it/Img/prep_grid_sort_desc.png)

### Riordinare i campi

_La modifica dell’ordine dei campi utilizzando la visualizzazione elenco è supportata nella versione 2022.2.1 e successive._

È possibile modificare l’ordine dei campi dal riquadro Profilo, Griglia dati o Visualizzazione elenco trascinandoli e rilasciandoli in una nuova posizione.

Per riorganizzare l’ordine dei campi:

1. Nel riquadro Profilo, riquadro Risultati, Griglia dati o Visualizzazione **elenco**, seleziona una o più schede o campi profilo.
2. Trascina la scheda o campo profilo fino a visualizzare la linea nera di destinazione.
3. Rilascia la scheda o il campo del profilo in posizione.  
    Il riquadro Profilo, la griglia dati e la visualizzazione elenco sono sincronizzati in modo che il campo appaia ovunque nello stesso ordine.Il nuovo ordine per i campi è persistente nei prodotti Tableau durante l’esecuzione e la pianificazione dei flussi.

**Riordinare la griglia dati**

<table><colgroup><col style="width: 814px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_reorder1.png" alt="Riordina i campi con il riordinamento della griglia dei dati."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_reorder2.png" alt="I campi sono stati riordinati con il riordinamento della griglia dei dati."></td></tr></tbody></table>

**Riordinare la vista elenco**

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_list_view_move.png" alt="Il riquadro del profilo nella vista elenco mostra come trascinare un campo per modificarne l'ordine."></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_list_view_move2.png" alt="Il riquadro del profilo nella vista elenco mostra i risultati del trascinamento di un campo per riordinarlo."></td></tr></tbody></table>

## Evidenzia campi e valori in un flusso

Tableau Prep rende semplice trovare campi e valori nei tuoi dati di flusso.Traccia da dove si è originato un campo e dove viene utilizzato in tutto il flusso nel riquadro di flusso, oppure fai clic sui singoli valori in una scheda di profilo o nella griglia di dati per evidenziare valori correlati o identici.

### Traccia i campi in un flusso

In Tableau Prep è possibile evidenziare ovunque venga utilizzato un campo all’interno di un flusso, persino la posizione da cui ha avuto origine, per aiutarti a rintracciare i valori mancanti o a risolvere i problemi di un flusso quando non visualizzi i risultati previsti.

Fai clic su un campo nel riquadro di profilo in un passaggio di pulizia o nel riquadro dei risultati in qualsiasi altro tipo di passaggio e il riquadro del flusso evidenzierà il percorso in cui tale campo viene utilizzato.

**Nota**: questa opzione non è disponibile per i tipi di passaggi di output o input.

![Diagramma del flusso di lavoro che mostra il processo di creazione di un join dei dati degli ordini e dei resi.](/tableau/current/it-it/prep/it-it/Img/prep_lineage.png)

### Visualizza i valori correlati

È possibile utilizzare l’evidenziazione per trovare i valori correlati tra i campi.Quando si fa clic su un valore nella scheda di profilo nel riquadro di profilo o nel riquadro dei risultati, tutti i valori correlati negli altri campi vengono evidenziati in blu.Il colore blu mostra la distribuzione della relazione tra il valore selezionato e i valori negli altri campi.

Ad esempio, per evidenziare i valori correlati, nel riquadro di profilo fai clic su un valore in un campo.I valori correlati in altri campi diventano blu e la proporzione della barra evidenziata in blu rappresenta il grado di associazione.

![Tabella dati con varie celle evidenziate.](/tableau/current/it-it/prep/it-it/Img/prep_highlighting.png)

### Evidenzia valori identici

Quando si seleziona un valore nella griglia di dati, vengono evidenziati anche tutti i valori identici.Queste evidenziazioni aiutano a identificare modelli o irregolarità nei dati.

![Una tabella dati che elenca gli acquisti dei clienti, con le celle con lo stesso valore evidenziate.](/tableau/current/it-it/prep/it-it/Img/prep_highlighting3.png)

## Altri articoli in questa sezione