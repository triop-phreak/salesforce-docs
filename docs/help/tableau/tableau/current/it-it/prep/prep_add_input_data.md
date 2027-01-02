---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 376155845de5a5c0571a394ea8b321f0b21531747ede33822e02866c232e214e
title: Aggiungere altri dati nella fase di input
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08c997cb363b1636bc3333d1e309f5bb38a71328587ca1d63f36bd573e719b81
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Passa al contenuto principale](#main-content)

# Aggiungere altri dati nella fase di input

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi in Tableau Server e Tableau Cloud. Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico. Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Dopo esserti connesso alle origini dati e aver iniziato a costruire il tuo flusso, potresti voler aggiornare le connessioni dati quando arrivano nuovi dati. È inoltre possibile unificare o creare join di insiemi di dati nella fase di input per rendere più efficiente il lavoro con origini dati di dimensioni maggiori.

## Aggiornare i dati della fase di input o modificare la connessione

Se dopo aver iniziato a lavorare con il flusso, i dati nei file o nelle tabelle di input cambiano, puoi aggiornare la fase di Input per introdurre i nuovi dati. Inoltre, puoi facilmente modificare e aggiornare le singole connessioni della fase di input senza interrompere il flusso.

### Aggiorna l’origine dati

In una sessione di Tableau Prep sono disponibili diverse opzioni per aggiornare i dati nel flusso. Sebbene la maggior parte dei tipi di dati possa essere aggiornata utilizzando le opzioni descritte in questa sezione, esistono alcune limitazioni.

- **Input di file**: puoi aggiornare questi tipi di dati in Tableau Prep Builder e Tableau Server. Non puoi modificare questo tipo di dati in Tableau Cloud. Puoi invece aggiornare i dati dei file in Tableau Prep Builder, quindi ripubblicare il flusso in Tableau Cloud.
- **Input di Google Drive, One Drive, Dropbox, Box**: per aggiornare questi tipi di origine dati, modifica e sostituisci la connessione.

#### Aggiorna l'origine dati nel riquadro di flusso

Nel riquadro di flusso, fai clic con il tasto destro del mouse sulla fase di Input che desideri aggiornare e seleziona Aggiorna dal menu.

![Un menu a discesa con l'opzione di aggiornamento selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_refresh_data.png)

#### Aggiorna l'origine dati dal menu in alto

A partire dalla versione 2026.1, puoi visualizzare l'ultima volta che un'origine dati è stata aggiornata in una sessione di flusso. Se l'origine dati non è stata aggiornata nella sessione del flusso, lo stato dell'aggiornamento viene visualizzato come Mai. Quando apri il flusso per la prima volta, tutte le origini dati nell'elenco mostreranno lo stato Mai. Questo stato, inoltre, non viene aggiornato eseguendo i flussi in base a una pianificazione.

![In Tableau Prep, l'elenco delle origini dati presenti nel flusso e l'orario dell'ultimo aggiornamento.](/tableau/current/it-it/prep/it-it/Img/prep_refresh_data_list.png)

Seleziona una singola origine dati nell'elenco per aggiornarla oppure aggiorna tutte le origini dati nel flusso facendo clic sul pulsante Aggiorna. Le origini dati che non possono essere aggiornate con questo metodo vengono elencate, ma sono visualizzate in grigio.

Per aggiornare un’origine dal menu Aggiorna, effettua una delle seguenti operazioni:

- Nel riquadro di flusso del menu in alto, fai clic sul pulsante Aggiorna per aggiornare i dati di tutte le fasi di Input. Vengono aggiornate solo le origini dati che possono essere aggiornate utilizzando questo metodo.
    
    ![Icona di aggiornamento.](/tableau/current/it-it/prep/it-it/Img/prep_refresh_top_menu.png)
- Per aggiornare l’origine dati di una singola fase di input, fai clic sulla freccia a discesa accanto al pulsante di aggiornamento e seleziona l’origine dati dall’elenco.

### Sostituisci l’origine dati

_Si applica a tipi di file, origini dati ed estrazioni in Tableau Prep Builder e sul web._

Aggiorna la tua origine dati modificando le singole connessioni di input o sostituendo le singole origini dati di flusso con origini differenti.

#### Modifica la connessione

Utilizza questa opzione per aggiornare le tue credenziali o per sostituire l’origine dati con lo stesso tipo di origine dati.

**Nota**: per mantenere le prestazioni, Tableau Prep campiona grandi insiemi di dati. Se i dati vengono campionati, è possibile che i nuovi dati vengano visualizzati o meno nel riquadro del profilo. Puoi modificare le impostazioni relative alle modalità di campionamento dei dati nella scheda Campione dati nella fase di input, ma ciò potrebbe influire sulle prestazioni. Per ulteriori informazioni sull’impostazione della dimensione del campione dati, consulta [Impostare la dimensione del campione di dati](https://help.tableau.com/current/prep/it-it/prep_configure_dastaset.htm#sample).

1. Nel riquadro Connessioni, fai clic con il tasto destro del mouse o Ctrl+click (macOS) sull’origine dati e seleziona Modifica.
    
    ![Menu contestuale su una connessione nel riquadro Dati con l'opzione Modifica evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_edit_connection.png)
2. Ristabilisci la connessione accedendo al database o selezionando di nuovo il file o l’estratto di Tableau.

#### Sostituisci la connessione di input

Sostituisci facilmente un’origine dati esistente nel tuo flusso con qualsiasi nuova origine dati senza interrompere la connessione del flusso. A seconda della versione di Tableau Prep, puoi trascinare una nuova origine dati su quella vecchia oppure disconnettere e riconnettere manualmente l’origine dati.

**Trascina per sostituire la connessione di input** (versione 20224. e successive)

1. Dal riquadro Connessioni, trascina la nuova tabella fino al riquadro con il flusso sopra la fase di inserimento che desideri sostituire e rilasciala sull’opzione Sostituisci.
    
    ![Sostituisci un campo in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_input_replace.png)
2. Riconfigura le eventuali impostazioni e correggi eventuali errori secondo necessità.
    
    ![Trascina le nuove tabelle nel riquadro del flusso per sostituire la connessione di input.](/tableau/current/it-it/prep/it-it/Img/prep_replace_input_settings.png)

Disconnettere e riconnettere manualmente un’origine dati di input (versione 2022.3 e precedenti).

1. Nel riquadro di flusso, fai clic con il tasto destro del mouse sulla fase di Input che desideri aggiornare e seleziona Rimuovi dal menu.
    
    ![Menu di scelta rapida in una fase di input del flusso di Tableau Prep con l'opzione Rimuovi evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_refresh1.png)
    
    Questo metterà temporaneamente il flusso in uno stato di errore.
    
    ![Un flusso senza una fase di input che mostra uno stato di errore.](/tableau/current/it-it/prep/it-it/Img/prep_refresh2.png)
2. Connettiti all’origine dati nuova o aggiornata.
3. Trascina la tabella nel riquadro di flusso in cima alla seconda fase nel flusso in cui desideri aggiungere la fase di input. Rilasciala sull’opzione Aggiungi per riconnetterla al flusso.
    
    ![Trascina una connessione sul canvas di Tableau Prep e rilasciala per aggiungere manualmente una fase di input al flusso.](/tableau/current/it-it/prep/it-it/Img/prep_refresh_remove.png)

## Unificare file e tabelle di database nella fase di input

_Le unificazioni di input possono essere modificate e create solo in Tableau Prep Builder, ma possono essere pianificate per l’esecuzione sul Web._

Quando lavori con più file o tabelle di database da una singola origine dati, puoi applicare filtri per cercare i file o utilizzare una ricerca con caratteri jolly per trovare le tabelle, quindi unificare i dati per includere tutti i dati di file o tabelle nella fase di input. Perché possano venire unificati, i file devono trovarsi nella stessa directory o sottodirectory.

**Nota**: questa opzione non è disponibile per le estrazioni di Tableau.

I nuovi file aggiunti alla stessa cartella che corrispondono ai criteri di filtro vengono automaticamente inclusi nell’unificazione la volta successiva che apri il flusso o lo esegui dalla riga di comando.

I file di flusso in pacchetti (.tflx) non raccolgono automaticamente nuovi file perché i file sono già inclusi nel pacchetto con il flusso. Per includere nuovi file per i flussi in pacchetti, apri il file di flusso (.tfl) in Tableau Prep Builder per raccogliere i nuovi file e crea un pacchetto del flusso per includere i nuovi dati del file.

Per unificare le tabelle di database, le tabelle devono essere nello stesso database e la connessione al database deve supportare una ricerca con caratteri jolly. I seguenti database supportano questo tipo di unificazione:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Se aggiungi o rimuovi file o tabelle dopo aver creato l’unificazione, puoi aggiornare la fase di input per aggiornare il flusso con i dati nuovi o modificati.

Se devi unificare dati provenienti da diverse origini dati, puoi farlo tramite una fase di unificazione. Per ulteriori informazioni sulla creazione di fasi di unificazione, vedi [Unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Union).

### Unificare file

Per impostazione predefinita, Tableau Prep Builder unifica tutti i file .csv nella stessa directory del file .csv a cui sei collegato o tutti i fogli nel file di Excel a cui sei collegato.

Se desideri modificare l’unificazione predefinita, puoi specificare criteri di filtro aggiuntivi per trovare i file o i fogli da includere nell’unificazione.

#### Criteri di filtro principali

In Tableau Prep Builder 2022.1.1 e versioni precedenti, è possibile selezionare uno dei seguenti criteri:

- Cerca in: seleziona la directory da utilizzare per la ricerca dei file. Seleziona la casella di controllo Includi sottocartelle per includere i file nella sottodirectory della cartella genitore.
- File: seleziona se includere o escludere i file che corrispondono ai criteri di ricerca dei caratteri jolly.
- Modello corrispondente (xxx\*): inserisci un modello di ricerca di caratteri jolly per trovare i file che includono quei caratteri nel nome. Ad esempio, inserendo ordin\* vengono restituiti tutti i file che includono "ordin" nel nome del file. Lascia vuoto questo campo per includere tutti i file nella directory specificata.

#### Filtri aggiuntivi

_Supportato in Tableau Prep Builder versione 2022.2.1 e successive e per i flussi pubblicati in Tableau Cloud._

**Nota**: se utilizzi filtri aggiuntivi nel flusso, la pianificazione del flusso è attualmente disponibile solo utilizzando Tableau Cloud. Puoi eseguire il flusso manualmente in Tableau Prep Builder o tramite l’interfaccia della riga di comando. Questa funzionalità non è compatibile con Tableau Server versione 2022.1 e precedenti.

A partire da Tableau Prep Builder versione 2022.2.1 e successive, le opzioni di filtro durante la ricerca di file da unificare sono cambiate. Anche se è ancora necessario specificare una directory e una sottodirectory in cui eseguire la ricerca, ora è possibile impostare più filtri per eseguire una ricerca più dettagliata.

Queste opzioni di filtro si applicano ai tipi di file di testo, Microsoft Excel e statistici. È possibile selezionare più filtri. Ogni filtro viene applicato separatamente, nell’ordine in cui vengono selezionati, dall’alto verso il basso. Al momento, i filtri non possono essere spostati una volta aggiunti, ma puoi eliminare e aggiungere i filtri in base alle esigenze.

![Filtri aggiuntivi in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_wildcard_union_filters.png)

Seleziona uno dei seguenti filtri:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filtro</th><th>Descrizione</th></tr><tr><td>Nome file</td><td>Seleziona <span class="uicontrol">Corrispondente</span> o <span class="uicontrol">Non corrispondente</span> per un modello per il nome del file. Ad esempio, "ordini*".</td></tr><tr><td>Dimensione del file</td><td><p>Filtra i file selezionando <span class="uicontrol">Intervallo di dimensioni</span> o <span class="uicontrol">Classificazione per dimensione</span>.</p><p><span class="uicontrol">Intervallo di dimensioni</span>: seleziona una delle seguenti opzioni:</p><ul><li>Specifica un intervallo di valori.</li><li>Seleziona un operatore <span class="uicontrol">Minore di</span>, <span class="uicontrol">Minore o uguale a</span>, <span class="uicontrol">Maggiore o uguale a</span> o <span class="uicontrol">Maggiore di</span> e applicalo a un singolo valore.</li></ul><p><span class="uicontrol">Classificazione per dimensione</span>: includi o escludi gli N file più grandi o più piccoli.</p></td></tr><tr><td>Data di creazione</td><td><p>Filtra i file selezionando <span class="uicontrol">Intervallo di date</span>, <span class="uicontrol">Data relativa</span> o <span class="uicontrol">Classificazione per data</span>.</p><p><span class="uicontrol">Intervallo di date</span>: seleziona una delle seguenti opzioni:</p><ul><li>Specifica un intervallo di data e ora.</li><li>Seleziona un operatore <span class="uicontrol">Prima</span>, <span class="uicontrol">Prima o uguale a</span>, <span class="uicontrol">Dopo o uguale a</span> o <span class="uicontrol">Dopo</span> e applicalo a un singolo valore.</li></ul><p><span class="uicontrol">Data relativa</span>: includi o escludi un intervallo esatto di anni, trimestri, mesi, settimane o giorni. Puoi configurare anche un riferimento relativo a una data specifica.</p><p class="note"><b>Nota:</b> i periodi di date "Ultimo" includono l’unità di tempo corrente completa, anche se alcune date non sono ancora trascorse. Ad esempio, se selezioni l’ultimo mese e la data corrente è il 7 gennaio, Tableau mostrerà le date dall’1 gennaio al 31 gennaio.</p><p><span class="uicontrol">Classificazione per data</span>: includi o escludi gli N file più recenti o meno recenti.</p></td></tr><tr><td>Data di modifica</td><td><p>Filtra i file selezionando <span class="uicontrol">Intervallo di date</span>, <span class="uicontrol">Data relativa</span> o <span class="uicontrol">Classificazione per data</span>.</p><p><span class="uicontrol">Intervallo di date</span>: seleziona una delle seguenti opzioni:</p><ul><li>Specifica un intervallo di data e ora.</li><li>Seleziona un operatore <span class="uicontrol">Prima</span>, <span class="uicontrol">Prima o uguale a</span>, <span class="uicontrol">Dopo o uguale a</span> o <span class="uicontrol">Dopo</span> e applicalo a un singolo valore.</li></ul><p><span class="uicontrol">Data relativa</span>: includi o escludi un intervallo esatto di anni, trimestri, mesi, settimane o giorni. Puoi configurare anche un riferimento relativo a una data specifica.</p><p class="note"><b>Nota:</b> i periodi di date "Ultimo" includono l’unità di tempo corrente completa, anche se alcune date non sono ancora trascorse. Ad esempio, se selezioni l’ultimo mese e la data corrente è il 7 gennaio, Tableau mostrerà le date dall’1 gennaio al 31 gennaio.</p><p><span class="uicontrol">Classificazione per data</span>: includi o escludi gli N file più recenti o meno recenti.</p></td></tr></tbody></table>

**Nota**: le istruzioni seguenti variano in base alla versione di Tableau Prep Builder.

#### Creare un’unificazione di input

_Applicabile a Tableau Prep Builder versione 2022.2.1 e successive_

1. Fai clic sul pulsante ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png) Aggiungi connessione e in Connetti fai clic su File di testo per i file .csv, su Microsoft Excel per i file Excel o su File statistico per i file statistici, quindi seleziona un file da aprire.
2. Nel riquadro Input seleziona la scheda Tabelle, quindi seleziona Unificazione tabelle multiple.
    
    ![Tabella di input con l’origine scelta come Unificazione tabelle multiple.](/tableau/current/it-it/prep/it-it/Img/prep_inputunion1.png)
3. Seleziona una cartella in cui eseguire la ricerca. Puoi anche includere tutte le sottocartelle elencate in una determinata directory per espandere la ricerca.
4. Fai clic su Aggiungi filtro file e seleziona una delle seguenti opzioni:
    
    - Nome file: immetti un modello per il nome di cui eseguire la ricerca.
    - Dimensione del file: esegui la ricerca per intervallo di dimensioni o classificazione per dimensione.
    - Data di creazione: esegui la ricerca per intervallo di date, data relativa o classificazione per data.
    - Data di modifica: esegui la ricerca per intervallo di date, data relativa o classificazione per data.
5. Fai di nuovo clic su Aggiungi filtro file per aggiungere altri filtri.
    
    I risultati del filtro sono mostrati nella sezione Tabelle incluse.
    
    ![Tabella di input con due tabelle incluse.](/tableau/current/it-it/prep/it-it/Img/prep_inputunion2.png)
6. Fai clic su Applica per unificare i file.

Quando aggiungi una nuova fase al flusso, puoi visualizzare tutti i file aggiunti all’insieme di dati nel campo Percorsi dei file del riquadro Profilo. Il campo viene aggiunto automaticamente.

![Quando aggiungi una nuova fase al flusso, puoi visualizzare tutti i file aggiunti all’insieme di dati nel campo Percorsi dei file del riquadro del profilo](/tableau/current/it-it/prep/it-it/Img/prep_inputunion3.png)

Creare un’unificazione di input (versione 2022.1.1 e precedenti)

1. Fai clic sul pulsante Aggiungi connessione ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png) e in Connetti fai clic su File di testo per i file .csv o su Microsoft Excel per i file Excel, quindi seleziona un file da aprire.
2. Nel riquadro Input seleziona la scheda File multipli, quindi seleziona Unificazione con caratteri jolly.
    
    ![Unificazione di input che utilizza un modello corrispondente.](/tableau/current/it-it/prep/it-it/Img/prep_wildcard.png)
    
    L’esempio seguente mostra un’unificazione di input che utilizza un modello corrispondente. Il segno più sull’icona del file nella fase di input Orders\_Central nel riquadro Flusso indica che questa fase include un’unificazione di input. I file nell’unificazione sono elencati nella sezione File inclusi.
    
    ![Unificazione di input che utilizza un modello corrispondente.](/tableau/current/it-it/prep/it-it/Img/prep_wildcard_apply.png)
3. Utilizza le opzioni di ricerca, file e modelli corrispondenti per trovare i file che desideri unificare.
4. Fai clic su Applica per unificare i file.

Quando aggiungi una nuova fase al flusso, puoi visualizzare tutti i file aggiunti all’insieme di dati nel campo Percorsi dei file del riquadro Profilo. Il campo viene aggiunto automaticamente.

![Tutti i file aggiunti all’insieme di dati nel campo Percorsi dei file nel riquadro del profilo.](/tableau/current/it-it/prep/it-it/Img/prep_wildcard2.png)

### Unire tabelle dei database

_Supportato in Tableau Prep Builder versione 2018.3.1 e successive_

**Nota**: l’interfaccia per l’unificazione di input per le tabelle di database è stata aggiornata in Tableau Prep Builder versione 2022.2.1. Le opzioni potrebbero essere diverse a seconda della versione in uso.

1. Fai clic sul pulsante Aggiungi connessione ![Pulsante per aggiungere una connessione dati.](/tableau/current/it-it/prep/it-it/Img/prep_addconnection.png) e, in Connetti, connettiti a un database che supporta le unificazioni di input.
2. Trascina una tabella nel pannello di flusso.
3. Nel riquadro Input seleziona la scheda Tabelle, quindi seleziona Unificazione tabelle multiple.
    
    _Nelle versioni precedenti seleziona la scheda Tabelle multiple, quindi seleziona Unificazione con caratteri jolly._
    
    ![Scheda Tabelle nel riquadro di input in un flusso di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_databaseunion_2022.2.png)
4. Nel campo Tabelle seleziona Includi o Escludi dall’opzione a discesa, quindi inserisci un modello di corrispondenza per trovare le tabelle da unificare.
    
    _Nelle versioni precedenti utilizza le opzioni di ricerca, Tabelle e Modello corrispondente._
    
    Solo le tabelle visualizzate nel riquadro Connessioni della sezione Tabelle possono essere incluse nell’unificazione. L’unificazione di input non effettua ricerche negli schemi o nella connessione del database per trovare le tabelle.
5. Fai clic su Applica per unificare i dati delle tabelle.
    
    Quando aggiungi una nuova fase al flusso, puoi visualizzare tutte le tabelle aggiunte all’insieme di dati nel campo Nomi delle tabelle del riquadro Profilo. Il campo viene aggiunto automaticamente.
    
    ![Un flusso di Tableau Prep che mostra il campo Nomi tabelle aggiunto dopo l'unificazione di più tabelle nella fase di input.](/tableau/current/it-it/prep/it-it/Img/prep_database_tables_2022.2.png)

### Unire i campi dopo un’unificazione

Dopo aver creato un’unificazione nella fase di input, potresti voler unire i campi. Hai la possibilità di farlo in qualsiasi fase successiva, a esclusione delle fasi di Input o Output. Per ulteriori informazioni, consulta [Ulteriori opzioni di unione di campo](https://help.tableau.com/current/prep/it-it/prep_combine.htm#merge_fields).

## Creare un join dei dati nella fase di input

In Tableau Prep Builder (versione 2019.3.1 e successive) e sul Web, quando ci si connette a database che includono tabelle con dati di relazione, Tableau Prep ora può rilevare e mostrare quali campi di una tabella sono identificati come identificatore univoco e quali sono identificati come campi correlati, nonché mostrare i nomi delle tabelle correlate per tali campi.

Nel riquadro Input viene visualizzata una nuova colonna denominata Chiavi collegate, la quale mostra le seguenti relazioni, se esistenti:

- ![Icona a forma di chiave di casa. ](/tableau/current/it-it/prep/it-it/Img/prep_pirmary_key_icon.png) Identificatore univoco. Questo campo identifica in modo univoco ogni riga della tabella. In una tabella possono essere presenti più identificatori univoci. I valori nei campi devono essere univoci e non possono essere vuoti o nulli.
- ![Icona della chiave correlata.](/tableau/current/it-it/prep/it-it/Img/prep_related_key_icon.png) Campo correlato. Questo campo mette in relazione una tabella con un’altra tabella del database. Questo campo mette in relazione una tabella con un’altra tabella del database.
- ![Icona con due chiavi e un collegamento che rappresenta un identificatore univoco in questa tabella e può inoltre essere correlato a un’altra tabella all’interno del database.](/tableau/current/it-it/prep/it-it/Img/prep_combo_key_icon.png) Identificatore univoco e campo correlato. Il campo è un identificatore univoco in questa tabella e può inoltre essere correlato a un’altra tabella all’interno del database.

![Descrizioni delle chiavi collegate in una tabella di esempio.](/tableau/current/it-it/prep/it-it/Img/prep_linked_keys1.png)

Puoi sfruttare queste relazioni per trovare e aggiungere rapidamente le tabelle correlate al tuo flusso o creare join dalla fase di input. Questa funzione è disponibile per qualsiasi connettore di database supportato in cui sono definite le relazioni tra tabelle.

1. Connettiti a un database, ad esempio Microsoft SQL Server, contenente dati di relazione per i campi, ad esempio identificatori univoci o campi correlati (chiave esterna).
2. Nel riquadro Input fai clic su un campo contrassegnato come ![Icona della chiave correlata.](/tableau/current/it-it/prep/it-it/Img/prep_related_key_icon.png) campo correlato o come ![Icona con due chiavi e un collegamento che rappresenta un identificatore univoco in questa tabella e può inoltre essere correlato a un’altra tabella all’interno del database.](/tableau/current/it-it/prep/it-it/Img/prep_combo_key_icon.png) identificatore univoco e campo correlato.
    
    Viene visualizzata una finestra di dialogo che riporta un elenco di tabelle correlate.
3. Porta il puntatore del mouse sulla tabella che desideri aggiungere o con cui creare un join e fai clic sul pulsante più per aggiungere la tabella al flusso, oppure fai clic sul pulsante Join per creare un join con la tabella selezionata.
    
    ![Voce di menu che mostra Tabelle correlate.](/tableau/current/it-it/prep/it-it/Img/prep_linked_keys2.png)
    
    Se si crea un join, Tableau Prep utilizza la relazione di campo definita per creare un join delle tabelle e visualizzare un’anteprima delle clausole di join che verranno utilizzate per la creazione del join.
    
    ![Esempio di chiavi collegate da due tabelle.](/tableau/current/it-it/prep/it-it/Img/prep_linked_keys3.png)
4. In alternativa, puoi creare il join delle tabelle correlate dal menu nel riquadro Flusso. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png), quindi seleziona Aggiungi join per visualizzare un elenco delle tabelle correlate. Tableau Prep crea il join in base ai campi che costituiscono la relazione tra le due tabelle.
    
    **Nota**: se la tabella non ha relazioni di tabella definite, questa opzione non è disponibile.
    
    ![Voce di menu che mostra come aggiungere join con tabelle di esempio.](/tableau/current/it-it/prep/it-it/Img/prep_linked_keys4.png)

Per ulteriori informazioni sull’uso dei join, vedi [Creare un join dei dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Join).