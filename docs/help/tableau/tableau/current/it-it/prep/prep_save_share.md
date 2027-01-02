---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5999ed259d7604fee1d80ceb7b18bc03b93b0c74af5e5bd1ff8cb06b4b1adef4
title: Salvare e condividere il lavoro di Tableau Prep
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 437917b5b26fac2e611928e080fc6959343e6a8e82cd73bff6e37bdeda194573
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Passa al contenuto principale](#main-content)

# Salvare e condividere il lavoro

> [!WARNING]
> 
> A partire dal 14 ottobre 2025, Data Cloud è stato ribattezzato Data 360. Durante la transizione potresti riscontrare ancora riferimenti a Data Cloud nell’applicazione e nella documentazione. Anche se il nome è cambiato, la funzionalità e i contenuti rimangono invariati.

In qualsiasi momento del flusso puoi salvare manualmente il lavoro o lasciare che Tableau lo faccia automaticamente durante la creazione o la modifica di flussi sul Web.Quando si lavora con i flussi sul Web, ci sono alcune differenze.

Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep sul Web</th></tr><tr><td><ul><li>Visualizza un’anteprima dei dati nel flusso in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li><li>Includi connessioni dirette ai file nell’input del flusso o crea un pacchetto di file e pubblica il flusso in pacchetto sul server.</li><li>Invia l’output del flusso a un file, un’origine dati pubblicata o un database.</li></ul></td><td><ul><li>Crea e modifica i flussi sul Web.</li><li>Carica i file per gli input del flusso e connettiti a diverse origini dati.</li><li>Invia l’output del flusso a un’origine dati pubblicata o un database.</li></ul></td></tr></tbody></table>

Per mantenere aggiornati i dati, puoi eseguire manualmente i flussi da Tableau Prep Builder o dalla riga di comando.È anche possibile eseguire i flussi pubblicati su Tableau Server o Tableau Cloud, manualmente o in base a una pianificazione.Per maggiori informazioni sull’esecuzione dei flussi, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#run_flows).

## Salvare un flusso

In Tableau Prep Builder puoi salvare manualmente il flusso per eseguire il backup del tuo lavoro prima di eseguire qualsiasi operazione aggiuntiva.Il flusso viene salvato nel formato file di flusso di Tableau Prep (.tfl).

È inoltre possibile creare pacchetti dei file locali (Excel, file di testo ed estrazioni di Tableau) con il flusso per condividerli con altre persone, proprio come creare il pacchetto di una cartella di lavoro da condividere in Tableau Desktop.Solo i file locali possono essere impacchettati con un flusso.I dati delle connessioni al database, ad esempio, non sono inclusi.

In Web authoring, i file locali vengono automaticamente inseriti in un pacchetto con il flusso.Le connessioni dirette ai file non sono ancora supportate.

Le impostazioni relative alle prestazioni del flusso (come l’ottimizzazione query e le regole di confronto configurate nella finestra di dialogo Impostazioni sulle prestazioni) vengono salvate nel file di definizione del flusso (.tfl o .tflx).Per maggiori informazioni su questa impostazione, consulta [Ottimizzare le prestazioni del flusso](https://help.tableau.com/current/prep/it-it/prep_optimize_performance.htm).

Quando si salva un flusso incluso nel pacchetto, il flusso viene salvato come file di flusso incluso nel pacchetto di Tableau (.tflx).

- Per salvare manualmente il flusso, dal menu superiore seleziona File > Salva.
- In Tableau Prep Builder, per creare un pacchetto dei file di dati con il flusso, dal menu superiore esegui una di queste operazioni:
    - Seleziona File > Esporta flusso incluso nel pacchetto
    - Seleziona File > Salva con nome.Quindi, nella finestra di dialogo Salva con nome, seleziona File di flusso di Tableau incluso nel pacchetto dal menu a discesa Salva con nome.

### Salvare automaticamente i flussi sul Web

Se crei o modifichi flussi sul Web, quando apporti una modifica al flusso (connessione a un’origine dati, aggiunta di un passaggio e così via), il flusso viene salvato automaticamente dopo pochi secondi come bozza in modo da evitare di perdere il lavoro.

Puoi salvare i flussi solo sul server a cui hai attualmente effettuato l’accesso.Non puoi creare una bozza di flusso su un server e provare a salvarla o pubblicarla in un altro server.Se vuoi pubblicare il flusso in un progetto diverso sul server, utilizza l’opzione di menu File > Pubblica come, quindi seleziona il progetto dalla finestra di dialogo.

I flussi in versione bozza possono essere visualizzati solo da te finché non li pubblichi e li rendi disponibili a chiunque disponga delle autorizzazioni per accedere al progetto sul server.I flussi in uno stato bozza vengono contrassegnati con un badge Bozza, in modo da poter trovare facilmente i flussi in corso.Se il flusso non è mai stato pubblicato, accanto al badge Bozza viene visualizzato un badge Mai pubblicato.

![Tabella dei flussi per nome e stato, ad esempio Bozza o Mai pubblicato.](/tableau/current/it-it/prep/it-it/Img/prep_save_drafts.png)

Dopo la pubblicazione di un flusso, se si modifica e si ripubblica il flusso, viene creata una nuova versione.Puoi visualizzare un elenco delle versioni del flusso nella finestra di dialogo Cronologia delle revisioni.Nella pagina Esplora fai clic sul menu **Azioni**![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Cronologia delle revisioni.

Per maggiori informazioni sulla gestione della cronologia delle revisioni, vedi [Lavorare con le revisioni del contenuto](https://help.tableau.com/current/pro/desktop/it-it/qs_revision_history.htm) nella Guida di Tableau Desktop.

**Nota**: il salvataggio automatico è abilitato per impostazione predefinita.Per gli amministratori è possibile, ma non consigliato, disabilitare il salvataggio automatico in un sito.Per disattivare il salvataggio automatico, utilizza il metodo "Update Site" dell’API REST di Tableau Server e imposta l’attributo `flowAutoSaveEnabled` su false.Per maggiori informazioni, consulta [Metodi dell’API REST di Tableau Server per i siti: Update Site](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_ref_sites.htm#update_site).

### Ripristino automatico dei file

Per impostazione predefinita, Tableau Prep Builder salva automaticamente una bozza di tutti i flussi aperti se l’applicazione si blocca o si arresta in modo anomalo.Le bozze di flussi vengono salvate nella cartella Recovered Flows in Repository personale di Tableau Prep.Alla successiva apertura dell’applicazione, viene visualizzata una finestra di dialogo con un elenco dei flussi ripristinati tra cui scegliere.È possibile aprire un flusso ripristinato e continuare dal punto in cui il lavoro si è interrotto oppure eliminare il file di flusso ripristinato se non è necessario.

**Nota:** se sono presenti flussi ripristinati nella cartella Recovered Flows, questa finestra di dialogo viene visualizzata ogni volta che si apre l’applicazione fino a quando tale cartella non è vuota.

![Finestra di dialogo Ripristino file che mostra un singolo file ripristinato denominato “Superstore”, ultima modifica il 7 agosto 2020.](/tableau/current/it-it/prep/it-it/Img/prep_filerecovery.png)

Se non desideri che questa funzionalità sia abilitata, in qualità di amministratore, puoi disattivarla durante o dopo l’installazione.Per maggiori informazioni su come configurare questa funzionalità, consulta [Disattivare il ripristino dei file](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep.

### Ripristinare i flussi eliminati

_Supportato nel Web authoring di Tableau Prep in Tableau Cloud e Tableau Server versione 2025.3 e successive._

In Web authoring puoi recuperare i flussi eliminati in precedenza dal Cestino.Se il Cestino è attivato, invece di essere eliminati definitivamente, i flussi vengono temporaneamente spostati nel Cestino, dove è possibile recuperarli o eliminarli definitivamente.I flussi in uno stato bozza vengono comunque eliminati in modo definitivo.Per ulteriori informazioni sul Cestino, consulta [Cestino](https://help.tableau.com/current/online/it-it/recycle_bin.htm).

**Nota**: questa funzionalità non è ancora disponibile in Tableau Prep Builder.

Quanto segue è necessario per utilizzare questa funzione:

- **Autorizzazioni**: è necessario che ti venga assegnato il ruolo di Amministratore del sito, Amministratore del server, Creator o Explorer (autorizzato a pubblicare).
- **Impostazione del sito**: il Cestino è attivo per il sito
- **Stato del flusso**: il flusso deve essere pubblicato.

Il periodo di tempo in cui i flussi vengono archiviati nel Cestino è impostato dall'amministratore.

#### Ripristinare un flusso

1. Dalla home page, espandi il riquadro laterale, quindi seleziona Cestino.
2. Nella pagina Cestino seleziona Flussi dal menu a discesa Tipo di contenuto.
    
    ![Pagina Cestino, opzioni del menu a discesa che mostrano i flussi selezionati.](/tableau/current/it-it/prep/it-it/Img/prep_recycle_bin_content_type.png)
3. Seleziona il menu Altre azioni per il flusso che desideri ripristinare, quindi seleziona Ripristina.
    
    ![Pagina del Cestino che mostra il menu Altre azioni del flusso per ripristinare un flusso eliminato.](/tableau/current/it-it/prep/it-it/Img/prep_recycle_bin_restore_menu.png)
4. Seleziona un progetto come percorso di ripristino.
    
    ![Finestra di dialogo Ripristina in cui si seleziona un progetto in cui ripristinare il flusso eliminato dal Cestino.](/tableau/current/it-it/prep/it-it/Img/prep_recycle_bin_restore_dialog.png)
5. Seleziona Ripristina.

## Visualizzare l’output del flusso in Tableau Desktop

**Nota**: questa opzione non è disponibile sul Web.

A volte, durante la pulizia dei dati, potrebbe essere necessario controllare i propri progressi visualizzandoli in Tableau Desktop.Quando il flusso viene aperto in Tableau Desktop, Tableau Prep Builder crea un file .hyper permanente di Tableau e un file di origine dati di Tableau (.tds).Questi file vengono salvati nel repository di Tableau nel file Origini dati in modo da poter sperimentare con i dati in qualsiasi momento.

Quando apri il flusso in Tableau Desktop, puoi visualizzare il campione di dati con cui stai lavorando nel flusso con le operazioni ad esso applicate, fino alla fase selezionata.

**Nota**: sebbene sia possibile sperimentare i dati, Tableau mostra solo un esempio dei dati e non sarà possibile salvare la cartella di lavoro come cartella di lavoro compressa (.twbx).Quando è tutto pronto per lavorare con i dati in Tableau, crea una fase di output nel flusso e salva l’output in un file o come origine dati pubblicata, quindi connettiti all’origine dati completa in Tableau.

Per visualizzare il tuo campione di dati in Tableau Desktop, effettua le seguenti operazioni:

1. Fai clic con il pulsante destro del mouse sulla fase in cui desideri visualizzare i dati e seleziona Anteprima in Tableau Desktop dal menu contestuale.
    
    ![Diagramma di flusso dei dati con l’opzione Anteprima in Tableau Desktop selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_preview_in_desktop.png)
2. Tableau Desktop si apre nella scheda Foglio.

## Creare file di estrazione dati e origini dati pubblicate

Per creare l’output del flusso, esegui il flusso.Quando si esegue il flusso, le modifiche vengono applicate all’intero insieme di dati.L’esecuzione del flusso produce un file Origine dati Tableau (.tds) e un file Estrazione dati Tableau (.hyper).

**Nota**: i flussi che includono dati spaziali possono essere inviati come output solo in file .hyper o come origine dati pubblicata.Altri tipi di output non sono attualmente supportati.Per maggiori informazioni sull'utilizzo dei dati spaziali, consulta [Creare calcoli spaziali e join.](https://help.tableau.com/current/prep/it-it/prep_spatial_calculations_and_joins.htm)

#### Tableau Prep Builder

Puoi creare un file di estrazione dall’output del flusso da utilizzare in Tableau Desktop o per condividere i dati con terzi.Puoi creare un file di estrazione nei seguenti formati:

- Estrazione .hyper (.hyper): questo è il tipo di file di estrazione di Tableau più recente.
- Valori separati da virgola (.csv): salva l’estrazione in un file .csv per condividere i dati con terze parti.La codifica del file CSV esportato sarà UTF-8 con BOM.
- Microsoft Excel (.xlsx): un foglio di calcolo Microsoft Excel.

#### Tableau Prep Builder e sul Web

Pubblicare l’output del flusso come origine dati pubblicata o output in un database.

- Puoi salvare l’output del flusso come origine dati in Tableau Server o Tableau Cloud per condividere i dati e fornire accesso centralizzato ai dati che hai pulito, a cui hai dato forma e che hai combinato.
- Salva l’output del flusso in un database per creare, sostituire o aggiungere i dati delle tabelle con i dati del flusso puliti e preparati.Per maggiori informazioni, consulta [Salvare i dati di output del flusso in database esterni](#write_to_DB).

Utilizza l’aggiornamento incrementale durante l’esecuzione del flusso per risparmiare tempo e risorse aggiornando solo i nuovi dati anziché l’insieme di dati completo.Per informazioni su come configurare ed eseguire il flusso utilizzando l’aggiornamento incrementale, consulta [Aggiornare i dati del flusso tramite l’aggiornamento incrementale](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm).

Se hai attivato le impostazioni relative alle prestazioni del flusso (come l’ottimizzazione query e le regole di confronto configurate nella finestra di dialogo Impostazioni sulle prestazioni), quando pubblichi i flussi su Tableau Server per le esecuzioni pianificate dei flussi, le impostazioni salvate per le prestazioni delle query gestiranno l’esecuzione batch sul motore di gestione componenti in background proprio come durante la procedura di creazione interattiva in Tableau Prep Builder.Per maggiori informazioni, consulta [Ottimizzare le prestazioni del flusso](https://help.tableau.com/current/prep/it-it/prep_optimize_performance.htm).

**Nota**: per pubblicare l’output di Tableau Prep Builder su Tableau Server, è necessario abilitare l’API REST di Tableau Server.Per ulteriori informazioni, consulta [Requisiti di API REST](https://help.tableau.com/current/api/rest_api/it-it/REST/rest_api_requ.htm) nella Guida di API REST di Tableau.Per effettuare la pubblicazione su un server che utilizza certificati di crittografia SSL (Secure Socket Layer), sono necessarie ulteriori fasi di configurazione sul computer che esegue Tableau Prep Builder.Per ulteriori informazioni, consulta i [Prima dell’installazione](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_intro.htm) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep Builder.

#### Includere parametri nell’output del flusso

_Supportato in Tableau Prep Builder e sul Web a partire dalla versione 2021.4_

Includi i valori dei parametri nei nomi dei file di output del flusso, nei percorsi, nei nomi delle tabelle o negli script SQL personalizzati (versione 2022.1.1 e successive) per eseguire facilmente i flussi per insiemi di dati diversi.Per maggiori informazioni, consulta [Creare e utilizzare parametri nei flussi](https://help.tableau.com/current/prep/it-it/prep_parameters.htm).

### Creare un’estrazione in un file

**Nota:** questa opzione di output non è disponibile durante la creazione o la modifica di flussi sul Web.

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in un passaggio e seleziona Aggiungi output.
    
    Se hai eseguito il flusso in precedenza, fai clic sul pulsante di esecuzione del flusso ![Il pulsante Esegui flusso è rappresentato da una freccia rivolta verso destra.](/tableau/current/it-it/prep/it-it/Img/prep_run_flow.png) nel passaggio di output.Verrà eseguito il flusso e aggiornato l’output.
    
    Il riquadro Output si apre e mostra un’istantanea dei dati.
    
    ![Riquadro di output di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_outputpane.png)
2. Nel riquadro sinistro seleziona File dell’elenco a discesa Salva output in.Nelle versioni precedenti, seleziona Salva su file.
3. Fai clic sul pulsante Sfoglia, quindi nella finestra di dialogo Salva estrazione con nome immetti un nome per il file e fai clic su Accetta.
4. Nel campo Tipo di output seleziona uno dei seguenti tipi di output:
    - Estrazione dati Tableau (.hyper)
    - Valori separati da virgola (.csv)
    
    **Nota**: a partire dalla versione 2026.3, quando generi l’output in un file CSV, puoi includere un separatore di campo (ad esempio virgola, barra verticale o barra spezzata).Se utilizzi questo output come input per un altro flusso, Tableau Prep rileverà automaticamente il separatore di campo durante l’inserimento dell’origine dati.
5. (Tableau Prep Builder) Nella sezione Opzioni di scrittura visualizza l’opzione di scrittura predefinita per la scrittura dei nuovi dati nei file e apporta le modifiche necessarie.Per maggiori informazioni, consulta [Configurare le opzioni di scrittura](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Crea tabella: questa opzione consente di creare una nuova tabella o di sostituire la tabella esistente con il nuovo output.
    - Aggiungi alla tabella: questa opzione aggiunge i nuovi dati alla tabella esistente.Se la tabella non esiste già, ne viene creata una nuova alla quale le esecuzioni successive aggiungeranno nuove righe.
        
        **Nota**: l’opzione Aggiungi alla tabella non è supportata per i tipi di output .csv.Per maggiori informazioni sulle combinazioni di aggiornamento supportate, consulta [Opzioni di aggiornamento del flusso](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm#refresh-options).
6. Fai clic su Esegui flusso per eseguire il flusso e generare il file di estrazione.

### Creare un’estrazione in un foglio di lavoro di Microsoft Excel

_Supportato in Tableau Prep Builder versione 2021.1.2 e successive.Questa opzione di output non è disponibile durante la creazione o la modifica di flussi sul Web o durante la creazione di output per flussi che includono dati spaziali._

Quando invii in output i dati del flusso in un foglio di lavoro di Microsoft Excel, puoi creare un nuovo foglio di lavoro o aggiungere o sostituire dati in un foglio di lavoro esistente.Si applicano le seguenti condizioni:

- Sono supportati solo i formati di file .xlsx di Microsoft Excel.
- Le righe del foglio di lavoro iniziano dalla cella A1.
- Durante l’aggiunta o la sostituzione di dati, si presuppone che la prima riga sia composta dalle intestazioni.
- I nomi delle intestazioni vengono aggiunti quando si crea un nuovo foglio di lavoro, ma non quando si aggiungono dati a un foglio di lavoro esistente.
- Qualsiasi formattazione o formula nei fogli di lavoro esistenti non viene applicata all’output del flusso.
- La scrittura in tabelle o intervalli denominati non è attualmente supportata.
- L’aggiornamento incrementale non è attualmente supportato.

**Inviare in output i dati del flusso in un file di foglio di lavoro di Microsoft Excel**

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in un passaggio e seleziona Aggiungi output.
    
    Se hai eseguito il flusso in precedenza, fai clic sul pulsante di esecuzione del flusso ![Il pulsante Esegui flusso è rappresentato da una freccia rivolta verso destra.](/tableau/current/it-it/prep/it-it/Img/prep_run_flow.png) nel passaggio di output.Verrà eseguito il flusso e aggiornato l’output.
    
    Il riquadro Output si apre e mostra un’istantanea dei dati.
    
    ![Inviare in output i dati del flusso in un file di foglio di lavoro di Microsoft Excel](/tableau/current/it-it/prep/it-it/Img/prep_write_to_excel3.png)
2. Nel riquadro sinistro seleziona File dell’elenco a discesa Salva output in.
3. Fai clic sul pulsante Sfoglia, quindi nella finestra di dialogo Salva estrazione con nome immetti o seleziona il nome del file e fai clic su Accetta.
4. Nel campo Tipo di output seleziona Microsoft Excel (.xlsx).
    
    ![Inviare in output i dati del flusso in un file di foglio di lavoro di Microsoft Excel](/tableau/current/it-it/prep/it-it/Img/prep_write_to_excel4.png)
5. Nel campo Foglio di lavoro seleziona il foglio di lavoro in cui desideri scrivere i risultati oppure immetti un nuovo nome nel campo, quindi fai clic su Crea nuova tabella.
6. Nella sezione Opzioni di scrittura seleziona una delle seguenti opzioni di scrittura:
    - Crea tabella: crea o ricrea (se il file esiste già) il foglio di lavoro con i dati del flusso.
    - Aggiungi alla tabella: aggiunge nuove righe a un foglio di lavoro esistente.Se il foglio di lavoro non esiste, ne viene creato uno e le esecuzioni successive del flusso aggiungono righe a tale foglio di lavoro.
    - Sostituisci dati: sostituisce tutti i dati esistenti ad eccezione della prima riga in un foglio di lavoro esistente con i dati del flusso.
        
        Un confronto tra i campi mostra i campi del flusso che corrispondono ai campi del foglio di lavoro, se esiste già.Se il foglio di lavoro è nuovo, viene visualizzata una corrispondenza dei campi uno-a-uno.Tutti i campi che non corrispondono vengono ignorati.
        
        ![Inviare in output i dati del flusso in un file di foglio di lavoro di Microsoft Excel](/tableau/current/it-it/prep/it-it/Img/prep_write_to_Excel2.png)
7. Fai clic su Esegui flusso per eseguire il flusso e generare il file di estrazione di Microsoft Excel.

### Creare un’origine dati pubblicata

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in un passaggio e seleziona Aggiungi output.
    
    **Nota**: Tableau Prep Builder aggiorna le origini dati precedentemente pubblicate e mantiene qualsiasi modellazione dei dati (ad esempio, campi calcolati, formattazione dei numeri e così via) eventualmente inclusa nell’origine dati.Se non è possibile aggiornare l’origine dati, verrà sostituita l’origine dati, inclusa la modellazione dei dati.
2. Il riquadro Output si apre e mostra un’istantanea dei dati.
    
    ![Campo Salva output in impostato su Origine dati pubblicata.Viene visualizzata una tabella di dati.](/tableau/current/it-it/prep/it-it/Img/prep_publishasdatasource2.png)
3. Dall’elenco a discesa Salva output in seleziona Origine dati pubblicata (Pubblica come origine dati nelle versioni precedenti).Completa i seguenti campi:
    - Server (solo Tableau Prep Builder): seleziona il server in cui desideri pubblicare l’origine dati e l’estrazione dati.Se non hai effettuato l’accesso a un server, ti verrà richiesto di effettuare l’accesso.
        
        **Nota**: a partire dalla versione 2020.1.4 di Tableau Prep Builder, dopo l’accesso al server, Tableau Prep Builder memorizza il nome del server e le credenziali alla chiusura dell’applicazione. Alla successiva apertura dell’applicazione, viene già effettuato l’accesso al server.
        
        Su Mac è possibile che ti venga richiesto di fornire l’accesso al Portachiavi del Mac, in modo che Tableau Prep Builder possa utilizzare in sicurezza i certificati SSL per connettersi al tuo ambiente Tableau Server o Tableau Cloud.
        
        Se stai inviando l’output a Tableau Cloud, includi in "URLserver" il pod sul quale il tuo sito è ospitato.Ad esempio, "https://eu-west-1a.online.tableau.com" e non "https://online.tableau.com".
    - Progetto: seleziona il progetto dove desideri caricare l’origine dati e l’estrazione dei dati.
    - Nome: immetti il nome di un file.
    - Descrizione: immetti una descrizione per l’origine dati.
4. (Tableau Prep Builder) Nella sezione Opzioni di scrittura visualizza l’opzione di scrittura predefinita per la scrittura dei nuovi dati nei file e apporta le modifiche necessarie.Per maggiori informazioni, consulta [Configurare le opzioni di scrittura](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm#flow-writeoptions)
    - Crea tabella: questa opzione consente di creare una nuova tabella o di sostituire la tabella esistente con il nuovo output.
    - Aggiungi alla tabella: questa opzione aggiunge i nuovi dati alla tabella esistente.Se la tabella non esiste già, viene creata una nuova tabella e le esecuzioni successive aggiungeranno nuove righe a questa tabella.
5. Fai clic su Esegui flusso per eseguire il flusso e pubblicare l’estrazione di dati.

## Salvare i dati di output del flusso in database esterni

_Questa opzione di output non è disponibile durante la creazione di output per flussi che includono dati spaziali._

> [!IMPORTANT]
> 
> **Importante**: questa funzionalità consente di eliminare e sostituire definitivamente i dati in un database esterno.Assicurati di disporre delle autorizzazioni per la scrittura nel database.  
> Per evitare perdite di dati, è possibile utilizzare l’opzione SQL personalizzato per creare una copia dei dati della tabella ed eseguirla prima di scrivere i dati del flusso nella tabella.

Puoi connetterti ai dati da qualsiasi connettore supportato da Tableau Prep Builder o sul Web e inviare l’output dei dati a un database esterno.In questo modo è possibile aggiungere o aggiornare i dati nel database con i dati puliti e preparati dal flusso ogni volta che viene eseguito il flusso.Se non diversamente specificato, questa funzionalità è disponibile sia per le opzioni di aggiornamento incrementale che per le opzioni di aggiornamento completo.Per maggiori informazioni su come configurare l’aggiornamento incrementale, consulta [Aggiornare i dati del flusso tramite l’aggiornamento incrementale](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm).

Quando salvi l’output del flusso in un database esterno, Tableau Prep esegue le operazioni seguenti:

1. Genera le righe ed esegue tutti i comandi SQL sul database.
2. Scrive i dati in una tabella temporanea (o nell’area di gestione temporanea se si invia l’output in Snowflake) nel database di output.
3. Se l’operazione ha esito positivo, i dati vengono spostati dalla tabella temporanea (o dall’area di gestione temporanea per Snowflake) nella tabella di destinazione.
4. Esegue gli eventuali comandi SQL da eseguire dopo la scrittura dei dati nel database.

Se lo script SQL ha esito negativo, anche il flusso avrà esito negativo.I dati verranno comunque caricati nelle tabelle del database.Puoi provare a eseguire nuovamente il flusso o eseguire manualmente lo script SQL sul database per applicarlo.

### Opzioni di output

Puoi selezionare le opzioni seguenti durante la scrittura dei dati in un database.Se la tabella non esiste già, viene creata alla prima esecuzione del flusso.

- Aggiungi alla tabella: questa opzione aggiunge i dati a una tabella esistente.Se la tabella non esiste, viene creata alla prima esecuzione del flusso e i dati vengono aggiunti a tale tabella a ogni esecuzione del flusso successiva.
- Crea tabella: questa opzione crea una nuova tabella con i dati del flusso.Se la tabella esiste già, la tabella e qualsiasi struttura di dati o proprietà esistenti definite per la tabella vengono eliminate e sostituite con una nuova tabella che utilizza la struttura dei dati del flusso.Tutti i campi presenti nel flusso vengono aggiunti alla nuova tabella del database.
- Sostituisci dati: questa opzione elimina i dati nella tabella esistente e li sostituisce con i dati nel flusso, ma mantiene la struttura e le proprietà della tabella del database.Se la tabella non esiste, viene creata alla prima esecuzione del flusso e i dati della tabella vengono sostituiti a ogni esecuzione del flusso successiva.

### Opzioni aggiuntive

Oltre alle opzioni di scrittura, puoi anche includere script SQL personalizzati o aggiungere nuove tabelle al database.

- **Script SQL personalizzati**: inserisci il tuo codice SQL personalizzato e seleziona se eseguire lo script prima, dopo o sia prima che dopo la scrittura dei dati nelle tabelle del database.È possibile utilizzare questi script per creare una copia della tabella del database prima che i dati del flusso vengano scritti nella tabella, aggiungere un indice, aggiungere altre proprietà della tabella e così via.
    
    **Nota**: a partire dalla versione 2022.1.1, puoi anche inserire parametri negli script SQL.Per maggiori informazioni, consulta [Applicare parametri utente alle fasi di output](https://help.tableau.com/current/prep/it-it/prep_parameters.htm#output_parameters).
- **Aggiunta di una nuova tabella**: aggiungi al database una nuova tabella con un nome univoco anziché selezionarne una dall’elenco delle tabelle esistenti.Se desideri applicare uno schema diverso da quello predefinito (Microsoft SQL Server e PostgreSQL), puoi specificarlo utilizzando la sintassi `[schema name].[table name]`.

### Database supportati e requisiti dei database

Tableau Prep supporta la scrittura dei dati del flusso nelle tabelle di un numero selezionato di database.I flussi eseguiti in base a una pianificazione in Tableau Cloud possono eseguire la scrittura in questi database solo se sono ospitati nel cloud.

Se ti connetti a origini dati locali, a partire dalla versione 2025.1 puoi utilizzare un client Tableau Bridge per connetterti ai tuoi dati e aggiornarli in Tableau Cloud.Ciò richiede un client Tableau Bridge configurato in un pool di client Bridge, con il dominio aggiunto a Elenco consentiti rete privata.In Tableau Prep Builder e sul Web, quando ti connetti all’origine dati, assicurati che l’URL del server corrisponda al dominio nel pool Bridge.Per maggiori informazioni, consulta “Database” nella sezione Tableau Cloud in [Pubblicare un flusso da Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Alcuni database presentano restrizioni o requisiti per i dati.Tableau Prep può inoltre imporre alcuni limiti per mantenere prestazioni ottimali durante la scrittura dei dati nei database supportati.Nella tabella seguente sono elencati i database in cui è possibile salvare i dati del flusso e le eventuali restrizioni o i requisiti dei database.I dati che non soddisfano questi requisiti possono causare errori durante l’esecuzione del flusso.

**Nota**: l’impostazione di limiti di caratteri per i campi non è ancora supportata.È tuttavia possibile creare nel database le tabelle che includono vincoli per il limite di caratteri, quindi utilizzare l’opzione Sostituisci datiper sostituire i dati ma mantenere la struttura della tabella nel database.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Database</th><th>Requisiti o restrizioni</th></tr><tr><td>Amazon Redshift</td><td><ul><li>Le sequenze di regole di confronto non sono supportate.Per maggiori informazioni, consulta la <a href="https://docs.aws.amazon.com/redshift/index.html" target="_blank">documentazione di Amazon Redshift</a>.</li><li>I nomi dei campi vengono convertiti in lettere minuscole.</li><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>Amazon S3 (solo output)</td><td>Consulta <a href="#AmazonS3" class="xref">Salvare i dati di output del flusso in Amazon S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>Tableau Prep Builder o Tableau Server richiede il driver ODBC Databricks versione 2.8.2 o successiva.I driver richiesti vengono distribuiti automaticamente negli ambienti Tableau Cloud.</p></li><li><p>Supportato in Tableau Cloud o quando si pubblica in Tableau Cloud: a partire dalla versione 2025.3.</p></li><li><p>Il nome della tabella non può superare i 255 caratteri o includere i seguenti caratteri:</p><ul><li><p>Punto (.)</p></li><li><p>Spazio ( )</p></li><li><p>Barra (/)</p></li><li><p>Tutti i caratteri di controllo ASCII (00-1F esadecimale)</p></li><li><p>Carattere CANC (7F esadecimale)</p></li><li><p>Punto e virgola (;)</p></li></ul></li><li><p>Supporta solo le opzioni di scrittura <span class="uicontrol">Crea</span> e <span class="uicontrol">Sostituisci</span>.L’opzione <span class="uicontrol">Aggiungi</span> non è attualmente supportata.</p></li><li><p>Supporta solo l’aggiornamento <span class="uicontrol">completo</span>.L’aggiornamento incrementale non è supportato.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>Tableau può scrivere fino a 2 GB come output nella tabella.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>È possibile scrivere fino a 3072 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li><li>(Versione: 2022.3.1 e successive) Gli output del flusso pubblicati su Tableau Server possono accedere in scrittura a un database Microsoft SQL Server utilizzando le credenziali dell’utente Esegui come.Consulta <code>maestro.output.write_to_mssql_using_runas</code> in <a href="https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm">Opzioni di set di configurazione TSM</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>I nomi dei campi e delle tabelle non possono superare i 30 caratteri.</li><li>È possibile scrivere fino a 1.000 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li><li>I caratteri speciali nei nomi dei campi possono causare errori.</li></ul></td></tr><tr><td>Database Pivotal Greenplum</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li><li><p>Le opzioni del warehouse devono essere impostate per la ripresa automatica in modo da consentire a Tableau Prep di scrivere i dati nel warehouse del database.Per maggiori informazioni, consulta <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Auto-suspension and Auto-resumption</a> nella documentazione di Snowflake.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>È possibile scrivere fino a 1.000 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>È possibile scrivere fino a 8192 caratteri per i valori dei campi di testo.I valori più lunghi vengono troncati.</li></ul></td></tr></tbody></table>

### Salvare i dati del flusso in un database

**Nota**: puoi incorporare le tue credenziali per il database durante la pubblicazione del flusso.Per maggiori informazioni sull’incorporamento delle credenziali, consulta la sezione **Database** in [Pubblicare un flusso da Tableau Prep Builder](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#Publish)

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in un passaggio e seleziona Aggiungi output.
2. Nell’elenco a discesa Salva output in seleziona Database e archiviazione cloud.
3. Nella scheda Impostazioni immetti le seguenti informazioni:
    - Nell’elenco a discesa Connessione seleziona il connettore di database in cui scrivere l’output del flusso.Vengono visualizzati solo i connettori supportati.Può trattarsi dello stesso connettore utilizzato per l’input del flusso o di un connettore diverso.Se selezioni un connettore diverso, ti verrà richiesto di accedere.
        
        > [!IMPORTANT]
        > 
        > **Importante:** assicurati di disporre dell’autorizzazione di scrittura per il database selezionato.In caso contrario, il flusso potrebbe elaborare solo parzialmente i dati.
        
        ![Salvare i dati del flusso in un database.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb1_254.png)
    - Nell’elenco a discesa Database seleziona il database in cui salvare i dati di output del flusso.Gli schemi o i database devono contenere almeno una tabella per essere visibili nell'elenco a discesa.
    - Nell’elenco a discesa Tabella seleziona la tabella in cui salvare i dati di output del flusso.A seconda dell’opzione di scrittura selezionata, verrà creata una nuova tabella, i dati del flusso sostituiranno i dati esistenti nella tabella o i dati del flusso verranno aggiunti alla tabella esistente.
        
        Per creare una nuova tabella nel database, immetti un nome di tabella univoco nel campo, quindi fai clic su Crea nuova tabella.Quando esegui il flusso per la prima volta, indipendentemente dall’opzione di scrittura selezionata, la tabella viene creata nel database utilizzando lo stesso schema del flusso.
        
        ![Finestra di dialogo Salva output in.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb3.png)
4. Il riquadro Output mostra un’istantanea dei dati.Un confronto tra i campi mostra i campi del flusso che corrispondono ai campi della tabella, se la tabella esiste già.Se la tabella è nuova, viene visualizzata una corrispondenza dei campi uno-a-uno.
    
    ![Salvare i dati del flusso in un database.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb1.png)
    
    Se sono presenti campi non corrispondenti, una nota sullo stato mostra gli eventuali errori.
    
    - **Nessuna corrispondenza: Il campo è stato ignorato**: i campi sono presenti nel flusso ma non nel database.Il campo non verrà aggiunto alla tabella del database a meno che non selezioni l’opzione di scrittura Crea tabella e non esegui un aggiornamento completo.In tal caso, i campi del flusso vengono aggiunti alla tabella del database e utilizzano lo schema di output del flusso.
    - **Nessuna corrispondenza: Il campo conterrà valori NULL**: i campi sono presenti nel database ma non nel flusso.Il flusso passa un valore NULL alla tabella del database per il campo.Se il campo è presente nel flusso, ma non corrisponde perché il nome del campo è diverso, puoi passare a una fase di pulizia e modificare il nome del campo in modo che corrisponda al nome del campo del database.Per informazioni su come modificare il nome del campo, consulta [Applicare operazioni di pulizia](https://help.tableau.com/current/prep/it-it/prep_clean.htm#clean_list).
    - **Errore: i tipi di dati dei campi non corrispondono:** il tipo di dati assegnato a un campo sia nel flusso che nella tabella del database in cui viene scritto l’output deve corrispondere. In caso contrario, il flusso non verrà eseguito.Puoi passare a una fase di pulizia e modificare il tipo di dati del campo per risolvere il problema.Per maggiori informazioni sulla modifica dei tipi di dati, consulta [Rivedi i tipi di dati assegnati ai tuoi dati](https://help.tableau.com/current/prep/it-it/prep_explore.htm#reviewdatatypes).
5. Seleziona un’opzione di scrittura.Puoi selezionare un’opzione diversa per l’aggiornamento completo e incrementale. L’opzione viene applicata quando selezioni il metodo di esecuzione del flusso.Per maggiori informazioni sull’esecuzione del flusso mediante l’aggiornamento incrementale, consulta [Aggiornare i dati del flusso tramite l’aggiornamento incrementale](https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm).
    - Aggiungi alla tabella: questa opzione aggiunge i dati a una tabella esistente.Se la tabella non esiste, viene creata alla prima esecuzione del flusso e i dati vengono aggiunti a tale tabella a ogni esecuzione del flusso successiva.
    - Crea tabella: questa opzione crea una nuova tabella.Se la tabella con lo stesso nome esiste già, la tabella esistente viene eliminata e sostituita con la nuova tabella.Qualsiasi struttura di dati o proprietà esistente definita per la tabella viene eliminata e sostituita con la struttura di dati del flusso.Tutti i campi presenti nel flusso vengono aggiunti alla nuova tabella del database.
    - Sostituisci dati: questa opzione elimina i dati nella tabella esistente e li sostituisce con i dati nel flusso, ma mantiene la struttura e le proprietà della tabella del database.
6. (facoltativo) Fai clic sulla scheda SQL personalizzato e immetti lo script SQL.Puoi immettere uno script da eseguire Prima e Dopo la scrittura dei dati nella tabella.
    
    ![Salvare l’output in una tabella di database.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb4.png)
7. Fai clic su Esegui flusso per eseguire il flusso e scrivere i dati nel database selezionato.

## Salvare i dati di output del flusso negli insiemi di dati in CRM Analytics

_Supportato in Tableau Prep Builder e sul Web a partire dalla versione 2022.3._

**Nota**: CRM Analytics ha diversi requisiti e alcune limitazioni quando si integrano dati da origini esterne.Per assicurarti di poter scrivere correttamente l’output del flusso in CRM Analytics, consulta [Considerazioni prima di integrare i dati negli insiemi di dati](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) nella guida di Salesforce.

Esegui il cleanup dei tuoi dati utilizzando Tableau Prep e ottieni risultati di previsione migliori in CRM Analytics.Collegati semplicemente ai dati da uno qualsiasi dei connettori supportati da Tableau Prep Builder o Tableau Prep sul web.Quindi, applica le trasformazioni per pulire i tuoi dati e invia i dati del flusso direttamente agli insiemi di dati in CRM Analytics a cui hai accesso.

I flussi che inviano i dati a CRM Analytics non possono essere eseguiti utilizzando l’interfaccia a riga di comando.Puoi eseguire i flussi manualmente utilizzando Tableau Prep Builder o utilizzando una pianificazione sul web con Tableau Prep Conductor.

### Prerequisiti

Per inviare i dati del flusso a CRM Analytics, verifica di disporre delle seguenti licenze, accesso e autorizzazioni in Salesforce e Tableau.

#### Requisiti di Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><b>Autorizzazioni Salesforce</b></td><td class="table--plain"><p>Devi essere assegnato alla licenza <span class="uicontrol">CRM Analytics Plus</span> o <span class="uicontrol">CRM Analytics Growth</span>.</p><p>La licenza <span class="uicontrol">CRM Analytics Plus</span> include gli insiemi di autorizzazioni:</p><ul><li><p><span class="uicontrol">Amministratore di CRM Analytics Plus</span>: abilita tutte le autorizzazioni necessarie per amministrare la piattaforma CRM Analytics e Einstein Discovery, incluse le autorizzazioni per creare e gestire app e app basate su modelli di CRM Analytics.</p></li><li><p><span class="uicontrol">Utente di CRM Analytics Plus</span>: abilita tutte le autorizzazioni necessarie per utilizzare la piattaforma CRM Analytics, Einstein Discovery, nonché le app e app basate su modelli di CRM Analytics.</p></li></ul><p>La licenza <span class="uicontrol">CRM Analytics Growth</span> include gli insiemi di autorizzazioni:</p><ul><li><p><span class="uicontrol">Amministratore di CRM Analytics Growth</span>: abilita tutte le autorizzazioni necessarie per amministrare la piattaforma CRM Analytics, incluse le autorizzazioni per creare e gestire app e app basate su modelli di CRM Analytics.</p></li><li><p><span class="uicontrol">Utente di CRM Analytics Growth</span>: abilita tutte le autorizzazioni necessarie per utilizzare la piattaforma CRM Analytics, nonché le app e app basate su modelli di CRM Analytics.</p></li></ul><p>Per maggiori informazioni, consulta <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm" target="_blank">Informazioni sulle licenze e gli insiemi di autorizzazioni di CRM Analytics</a> e <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm" target="_blank">Selezione e assegnazione di insiemi di autorizzazioni utente</a> nella Guida di Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Impostazioni dell’amministratore</b></p></td><td class="table--plain"><p>Gli amministratori di Salesforce dovranno configurare:</p><ul><li><b>Estensioni di Tableau Prep</b>: configurare Salesforce per la <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">creazione di un’app client esterna</a> (scelta consigliata) oppure per la <a href="https://help.tableau.com/current/server/it-it/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">creazione di un’app connessa</a> (scelta deprecata) per Tableau Server (di base).Richiesto solo per Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisiti di Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licenza e autorizzazioni di Tableau Prep</b></p></td><td class="table--plain"><p>Licenza Creator.</p><p>In qualità di creatore, devi accedere al tuo account dell’organizzazione Salesforce e autenticarti prima di poter selezionare app e insiemi di dati per l’output dei dati di flusso.</p></td></tr><tr><td class="table--plain"><p><b>Connessioni dati OAuth</b></p></td><td class="table--plain"><p>In qualità di amministratore del server, configura Tableau Server con un ID client OAuth e un segreto sul connettore.Questo è necessario per eseguire i flussi su Tableau Server.</p><p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Configurare <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> per OAuth di Salesforce.com</a> nella Guida di Tableau Server.</p></td></tr></tbody></table>

### Salvare i dati del flusso in CRM Analytics

Quando si salva da Tableau Prep Builder in CRM Analytics vengono applicati i seguenti limiti di input di CRM Analytics.

- Dimensione massima dei file per i caricamenti di dati esterni: 40 GB
- Dimensione massima dei file per tutti i caricamenti di dati esterni in un periodo di 24 ore: 50 GB

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in un passaggio e seleziona Aggiungi output.
2. Nell’elenco a discesa Salva output in seleziona CRM Analytics.
    
    ![Opzioni di salvataggio dell’insieme di dati con il menu a discesa Connessione espanso.](/tableau/current/it-it/prep/it-it/Img/prep_output_crma_signin.png)
3. Nella sezione Insieme di dati, connettiti a Salesforce.
    
    Accedi a Salesforce e fai clic su Consenti per consentire a Tableau di accedere alle app e agli insiemi di dati di CRM Analytics oppure seleziona una connessione Salesforce esistente.
4. Nel campo Nome inserisci il nome dell’insieme di dati esistente.Questo sovrascriverà e sostituirà l’insieme di dati con l’output del flusso.In caso contrario, digita un nuovo nome e fai clic su Crea nuovo insieme di dati per creare un nuovo insieme di dati nell’app CRM Analytics selezionata.
    
    **Nota**: i nomi degli insiemi di dati non possono superare gli 80 caratteri.
    
    ![Opzioni di salvataggio dell’insieme di dati con MioSetDati inserito nel campo nome.](/tableau/current/it-it/prep/it-it/Img/prep_output_crma_dataset.png)
5. Sotto il campo Nome, verifica che l’App mostrata sia l’App in cui hai i permessi per scrivere.
    
    Per modificare l’app, fai clic su Sfoglia insiemi di dati, quindi seleziona l’app dall’elenco, inserisci il nome dell’insieme di dati nel campo Nome e fai clic su Accetta.
    
    ![Finestra di dialogo Seleziona insieme di dati con un elenco di insiemi di dati.](/tableau/current/it-it/prep/it-it/Img/prep_output_crma_dataset_app.png)
6. Nella sezione Opzioni di scrittura, Aggiornamento completo e Crea tabella sono le uniche opzioni supportate.
7. Fai clic su Esegui flusso per eseguire il flusso e scrivere i dati nell’insieme di dati di CRM Analytics.
    
    Se l’esecuzione del flusso ha esito positivo, puoi verificare i risultati di output in CRM Analytics nella scheda Monitor del gestore dei dati.Per ulteriori informazioni su questa funzione, consulta [Monitorare un carico di dati esterno](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm) nella guida di Salesforce.

## Salvare i dati di output del flusso in Data Cloud

_Supportato in Tableau Prep Builder e sul Web a partire dalla versione 2023.3._

Prepara i tuoi dati con Tableau Prep e quindi associali agli insiemi di dati esistenti in Data Cloud.Utilizza uno qualsiasi dei connettori supportati da Tableau Prep Builder o Tableau Prep sul Web per importare i dati, pulirli e prepararli, quindi invia i dati del flusso direttamente a Data Cloud utilizzando l’API di inserimento.

### Prerequisiti delle autorizzazioni

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Licenza Salesforce</b></p></td><td class="table--plain"><p>Per informazioni sulle edizioni e sulle licenze aggiuntive di Data Cloud, consulta <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Edizioni standard e licenze di Data Cloud</a> (in inglese) nella guida di Salesforce.</p><p>Consulta <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Limiti e linee guida di Data Cloud</a> (in inglese).</p></td></tr><tr><td class="table--plain"><b>Autorizzazioni per gli spazi dati</b></td><td class="table--plain"><p>È necessario essere assegnati a uno spazio dati e a uno dei seguenti insiemi di autorizzazioni in Data Cloud:</p><ul><li>Amministratore Customer Data Cloud</li><li>Amministratore Customer Data Cloud per il marketing</li><li>Data aware specialist Customer Data Cloud per il marketing</li></ul><p>Per maggiori informazioni, consulta gli articoli<a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Gestire gli spazi dati</a> (in inglese) e <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Gestire gli spazi dati con gli insiemi di autorizzazioni legacy</a> (in inglese).</p></td></tr><tr><td class="table--plain"><p><b>Autorizzazione per l’inserimento in Data Cloud</b></p></td><td class="table--plain"><p>È necessario essere assegnati alla seguente autorizzazione per l’accesso ai campi per l’inserimento in Data Cloud:</p><ul><li>Connettore Salesforce per Data Cloud</li></ul><p>Per maggiori informazioni, consulta <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Abilitazione delle autorizzazioni sugli oggetti e i campi</a>.</p></td></tr><tr><td class="table--plain"><b>Profili Salesforce</b></td><td class="table--plain"><p>Abilita l’accesso dei profili per:</p><ul><li>Autorizzazioni amministrative: abilitate per l’API</li><li>Accesso all'app (app client esterna o app connessa): <i>NameOfApp</i></li></ul></td></tr><tr><td class="table--plain"><b>Licenza e autorizzazioni di Tableau Prep</b></td><td class="table--plain">Licenza Creator.In qualità di creatore, devi accedere al tuo account dell’organizzazione Salesforce e autenticarti prima di poter selezionare app e insiemi di dati per l’output dei dati di flusso.</td></tr></tbody></table>

### Salvare i dati del flusso in Data Cloud

Se utilizzi già l’API di inserimento e chiami manualmente le API per salvare gli insiemi di dati in Data Cloud, puoi semplificare il flusso di lavoro con Tableau Prep.Le configurazioni dei prerequisiti sono le stesse per Tableau Prep.

Se è la prima volta che salvi i dati in Data Cloud, attieniti ai requisiti di configurazione indicati in [Prerequisiti per la configurazione di Data Cloud](#saveDC_setup).

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in una fase e seleziona Aggiungi output.
2. Nell’elenco a discesa Salva output in seleziona **Salesforce Data Cloud**.

![Menu a discesa di opzioni per il salvataggio dell’output.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC.png)

4. Nella sezione Oggetto seleziona l’organizzazione Salesforce Data Cloud a cui accedere.
    
    ![Esempio di salvataggio dell’output in Salesforce Data Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_saveDCName.png)
5. Nel menu di Salesforce Data Cloud fai clic su Accedi.

Si aprirà una finestra del browser alla pagina _https://login.salesforce.com/_.

![La finestra di autenticazione di Salesforce Data Cloud richiede agli utenti di accedere tramite OAuth.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC_login.png)

8. Accedi all’organizzazione Data Cloud specificando nome utente e password.
9. Nel modulo Consenti l’accesso fai clic su **Consenti**.

![Modulo Consenti l’accesso visualizzato quando si accede a Data Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC_allow.png)

11. Nella sezione Salva output in, immetti Connettore API di inserimento e Nome oggetto.

![Modulo per il salvataggio dell’output in Salesforce Data Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC_ingestion.png)

13. Per trovare il nome del Connettore API di inserimento e il Nome oggetto corrispondente, esegui le seguenti operazioni:
    - Accedi a Salesforce Data Cloud e vai a Impostazione Data Cloud.
        
        ![Menu Imposta in un'organizzazione Salesforce con l'opzione di menu Impostazione Data Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb_DC_setup.png)
    - Nella casella Ricerca veloce, digita API di inserimento, quindi seleziona API di inserimento dai risultati.
        
        ![Menu Ricerca veloce Impostazione Data Cloud dell’organizzazione Salesforce con l'opzione di menu API di inserimento.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - Nella pagina API di inserimento, i connettori disponibili sono elencati in Nome connettore.
        
        ![Pagina API di inserimento di Salesforce Data Cloud con l'elenco dei nomi dei connettori dell’API di inserimento.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Per trovare il Nome oggetto corrispondente al connettore che desideri utilizzare, seleziona un connettore dall'elenco.Nella pagina Dettagli connettore, nella sezione Schema, gli oggetti corrispondenti sono elencati sotto Nome oggetto.
        
        ![Pagina Dettagli connettore dell'API di inserimento di Salesforce Data Cloud, che mostra oggetti corrispondenti per il connettore.](/tableau/current/it-it/prep/it-it/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. Nella sezione Opzioni di scrittura è indicato che le righe esistenti verranno aggiornate se il valore specificato esiste già in una tabella oppure che verrà inserita una nuova riga se il valore specificato non esiste già.
15. Fai clic su Esegui flusso per eseguire il flusso e scrivere i dati in Data Cloud.
16. Per convalidare i dati in Data Cloud, visualizza lo stato di esecuzione nel flusso di dati e gli oggetti in Data Explorer.

#### Considerazioni

- Puoi eseguire un solo flusso per volta.È necessario attendere il completamento dell’esecuzione in Data Cloud prima di poter eseguire un’altra operazione Salva output in.
- I tempi di attesa per il completamento del salvataggio di un flusso in Data Cloud possono essere lunghi.Controlla lo stato in Data Cloud.
- Per salvare i dati in Data Cloud, viene utilizzata la funzione Upsert.Se un record in un file corrisponde a un record esistente, il record esistente viene aggiornato con i valori presenti nei dati specificati.Se non viene trovata alcuna corrispondenza, il record viene creato come una nuova entità.
- Se per Prep Conductor pianifichi l’esecuzione automatica dello stesso flusso, i dati non verranno aggiornati.Questo perché è supportato solo Upsert.
- Non puoi interrompere il processo durante l’operazione di salvataggio in Data Cloud.
- Non viene eseguita alcuna convalida dei campi salvati in Data Cloud.Convalida i dati in Data Cloud.

### Prerequisiti per la configurazione di Data Cloud

Questi passaggi costituiscono un prerequisito per il salvataggio dei flussi di Tableau Prep in Data Cloud.Per informazioni dettagliate sui concetti di Data Cloud e sul mapping dei dati tra le origini dati di Tableau e di Data Cloud, consulta [Informazioni su Salesforce Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm).

#### Configurare un connettore API di inserimento

Per creare un flusso di dati dell’API di inserimento dai tuoi oggetti di origine, carica un file schema in formato OpenAPI (OAS) con estensione del file .yaml.Il file schema descrive come sono strutturati i dati del tuo sito Web.Per maggiori informazioni, consulta [Esempio di file YAML](#YMAL) e [API di inserimento](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm).

1. Fai clic sull’icona dell’ingranaggio Setup (Configura), quindi su Data Cloud Setup (Configurazione di Data Cloud).
2. Fai clic su Ingestion API (API di inserimento).
3. Fai clic su New (Nuovo) e specifica un nome di connettore.
4. Nella pagina dei dettagli del nuovo connettore, carica un file schema in formato OpenAPI (OAS) con estensione del file `.yaml`.Il file schema descrive in che modo i dati vengono trasferiti tramite l’API.

**Nota**: gli schemi dell’API di inserimento prevedono requisiti definiti.Consulta [Requisiti dello schema](#saveDC_schemReq) prima dell’inserimento.

6. Fai clic su Save (Salva) nel modulo dell’anteprima dello schema.

#### Creare un flusso di dati

I flussi di dati sono un’origine dati che viene importata in Data Cloud.Un flusso di dati è costituito dalle connessioni e dai dati associati inseriti in Data Cloud.

1. Passa a Programma di avvio app e seleziona Data Cloud.
2. Fai clic sulla scheda Data Streams (Flussi di dati).
3. Fai clic su New (Nuovo) e seleziona Ingestion API (API di inserimento), quindi fai clic su Next (Avanti).
4. Seleziona l’API di inserimento e gli oggetti.
5. Seleziona un valore per Data Space (Spazio dati), Category (Categoria) e Primary Key (Chiave principale), quindi fai clic su Next (Avanti).

Per Data Cloud è necessario utilizzare un valore esistenti per Primary Key (Chiave principale).Se non esiste, devi creare un campo formula per Primary Key (Chiave principale).

Per Category (Categoria) scegli tra Profile (Profilo), Engagement (Interazione) e Other (Altro).Per gli oggetti destinati alla categoria Engagement (Interazione) deve essere presente un campo data/ora.Gli oggetti di tipo Profile (Profilo) e Other (Altro) non prevedono questo stesso requisito.Per maggiori informazioni, consulta [Categoria](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) e [Chiave principale](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Fai clic su Deploy (Distribuisci).

A questo punto disponi di un flusso di dati e di un oggetto data lake.Il tuo flusso di dati può ora essere aggiunto a uno spazio dati.

![Una pagina del flusso di dati in Salesforce Data Cloud.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC_data_stream.png)

#### Aggiungere il flusso di dati a uno spazio dati

Quando inserisci dati di qualsiasi origine in Data Cloud, associ gli oggetti data lake allo spazio dati pertinente con o senza filtri.

1. Fai clic sulla scheda Data Spaces (Spazi dati).

![Tabella degli spazi dati visualizzati di recente.](/tableau/current/it-it/prep/it-it/Img/prep_saveDCSF_recent.png)

3. Scegli lo spazio dati predefinito o il nome dello spazio dati a cui sei assegnato.
4. Fai clic su Add Data (Aggiungi dati).
5. Seleziona l’oggetto data lake che hai creato e fai clic su Next (Avanti).
6. (Facoltativo) Seleziona i filtri per l’oggetto.
7. Fai clic su Save (Salva).

#### Eseguire il mapping dell’oggetto data lake agli oggetti Salesforce

Il mapping dei dati mette in relazione i campi oggetto data lake con i campi oggetto modello di dati.

1. Passa alla scheda Data Stream (Flusso di dati) e seleziona il flusso di dati che hai creato.
    
    ![Modulo di stato del mapping dei dati con pulsante Avvia.](/tableau/current/it-it/prep/it-it/Img/prep_saveDC_map.png)
2. Nella sezione Data Mapping (Mapping dei dati) fai clic su Start (Avvia).

Il canvas di mapping dei campi mostra gli oggetti data lake di origine a sinistra e gli oggetti modello di dati di destinazione a destra.Per maggiori informazioni, consulta [Mappatura degli oggetti modello di dati](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Creare un’app client esterna o un’app connessa per l’API di inserimento di Data Cloud

Prima di poter inviare dati a Data Cloud utilizzando l’API di inserimento, devi configurare Salesforce affinché utilizzi un’app client esterna (scelta consigliata) o un’app connessa (scelta deprecata).Per maggiori dettagli, consulta gli argomenti seguenti nella Guida di Salesforce:

- Per le app client esterne: [Configurare le impostazioni OAuth dell'app client esterna](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) e [Creare un'app client esterna](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- Per le app connesse: [Abilitazione delle impostazioni OAuth per l’integrazione API](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) e [Creazione di un’app connessa per l’API di inserimento di Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

Nell’ambito della configurazione dell’app cliente esterna o dell’app connessa per l’API di inserimento, devi selezionare i seguenti ambiti OAuth:

- Accedi e gestisci i dati dell’API di inserimento di Data Cloud (cdp\_ingest\_api)
- Gestisci i dati del profilo di Data Cloud (cdp\_profile\_api)
- Esegui query ANSI SQL sui dati di Data Cloud (cdp\_query\_api)
- Gestisci i dati utente tramite API (api)
- Esegui richieste per tuo conto in qualsiasi momento (refresh\_token, offline\_access)

#### Requisiti dello schema

Per creare un’origine dell’API di inserimento in Data Cloud, il file schema caricato deve soddisfare requisiti specifici.Consulta [Requisiti per il file schema dell’API di inserimento](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Gli schemi caricati devono essere in formato OpenAPI valido con estensione .yml o .yaml.È supportata la versione OpenAPI 3.0.x.
- Gli oggetti non possono includere oggetti nidificati.
- Ogni schema deve contenere almeno un oggetto.Ogni oggetto deve contenere almeno un campo.
- Gli oggetti non possono includere più di 1.000 campi.
- La lunghezza del nome degli oggetti non può superare gli 80 caratteri.
- I nomi degli oggetti devono contenere solo i caratteri seguenti: a-z, A-Z, 0–9, \_, -.Non sono ammessi caratteri Unicode.
- I nomi dei campi devono contenere solo i caratteri seguenti: a-z, A-Z, 0–9, \_, -.Non sono ammessi caratteri Unicode.
- I nomi dei campi non possono contenere nessuna di queste parole riservate: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version.I nomi dei campi non possono contenere la stringa \_\_.
- I nomi dei campi non possono superare gli 80 caratteri.
- I campi soddisfano il tipo e il formato seguenti:
    - Per il tipo testo o booleano: stringa
    - Per il tipo numero: numero
    - Per il tipo data: stringa; formato: data/ora
- I nomi degli oggetti non possono essere duplicati; senza distinzione tra maiuscole e minuscole.
- Gli oggetti non possono avere nomi di campo duplicati; senza distinzione tra maiuscole e minuscole.
- I campi del tipo di dati data/ora nei tuoi payload devono essere espressi nel calendario ISO 8601 UTC Zulu in formato aaaa-MM-gg’T’HH:mm:ss.SSS’Z’.

Quando aggiorni il tuo schema, tieni presente che:

- I tipi di dati di campo esistenti non sono modificabili.
- Quando si aggiorna un oggetto, tutti i campi esistenti per tale oggetto devono essere presenti.
- Il file schema aggiornato include solo gli oggetti modificati, quindi non devi fornire ogni volta un elenco completo di oggetti.
- Per gli oggetti destinati alla categoria Engagement (Interazione) deve essere presente un campo data/ora.Gli oggetti di tipo `profile` o `other` non prevedono questo stesso requisito.

#### Esempio di file YAML

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Salvare i dati di output del flusso in Amazon S3

_Disponibile in Tableau Prep Builder 2024.2 e versioni successive e nel Web authoring e Tableau Cloud.Questa funzionalità non è ancora disponibile in Tableau Server._

Puoi connetterti ai dati da uno qualsiasi dei connettori supportati da Tableau Prep Builder o dal Web e salvare l’output del flusso come file .parquet o .csv in Amazon S3.È possibile salvare l’output come nuovi dati oppure sovrascrivere i dati S3 esistenti.Per evitare perdite di dati, è possibile utilizzare l’opzione SQL personalizzato per creare una copia dei dati della tabella ed eseguirla prima di salvare i dati del flusso in S3.

Il salvataggio del flusso in uscita e il collegamento al connettore S3 sono operazioni indipendenti tra loro.Non puoi riutilizzare una connessione S3 esistente utilizzata come connessione di input di Tableau Prep.

Il volume totale di dati e il numero di oggetti che puoi archiviare in Amazon S3 sono illimitati.I singoli oggetti Amazon S3 possono avere dimensioni variabili da un minimo di 0 byte a un massimo di 5 TB.La dimensione dell’oggetto più grande che è possibile caricare in un singolo PUT è pari a 5 GB.Per oggetti di dimensioni superiori a 100 MB, i clienti dovrebbero valutare la possibilità di utilizzare la funzionalità di caricamento in più parti.Consulta [Caricamento e copia di oggetti utilizzando il caricamento in più parti](https://docs.aws.amazon.com/it_it/AmazonS3/latest/userguide/mpuoverview.html).

#### Autorizzazioni

Per scrivere nel bucket Amazon S3, sono necessari la regione del bucket, il nome del bucket, l’ID chiave di accesso e la chiave di accesso segreta.Per ottenere queste chiavi dovrai creare un utente IAM (Identity and Access Management) all’interno di AWS.Consulta [Gestione delle chiavi di accesso per gli utenti IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

### Salvare i dati del flusso in Amazon S3

1. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) in una fase e seleziona Aggiungi output.
2. Nell’elenco a discesa Salva output in seleziona **Database e archiviazione cloud**.
3. Dalla sezione Tabella > Connessione, seleziona Amazon S3 (solo output).
4. Nel modulo Amazon S3 (solo output) aggiungi le seguenti informazioni:
    
    - **ID chiave di accesso**: ID chiave utilizzato per firmare le richieste inviate a Amazon S3.
    - **Chiave di accesso segreta**: credenziali di sicurezza (password, chiavi di accesso) utilizzate per verificare di disporre dell’autorizzazione per accedere alla risorsa AWS.
    - **Regione bucket**: posizione del bucket Amazon S3 (endpoint della regione AWS),ad esempio us-east-2.
    - **Nome bucket**: nome del bucket S3 in cui desideri scrivere l’output del flusso.I nomi dei bucket di due account AWS qualsiasi nella stessa regione non possono essere gli stessi.
    
    **Nota**: per trovare la regione S3 e il nome del bucket, accedi al tuo account AWS S3 e vai alla console AWS S3.
5. Fai clic su Accedi.
6. Nel campo URI S3 immetti il nome del file `.csv` o `.parquet`.Per impostazione predefinita, il campo viene popolato con: `s3://<your_bucket_name>`.Il nome file deve includere l’estensione `.csv` o `.parquet.`
    
    È possibile salvare l’output del flusso come nuovo oggetto S3 o sovrascrivere un oggetto S3 esistente.
    
    - Per un nuovo oggetto S3, digita il nome del file `.parquet` o `.csv`.L’URI viene mostrato nel testo di anteprima,ad esempio: `s3://<bucket_name><name_file.csv>`.
    - Per sovrascrivere un oggetto S3 esistente, digita il nome del file `.parquet` o `.csv` o fai clic su Sfogliaper trovare i file S3 `.parquet` o `.csv` esistenti.
        
        **Nota**: nella finestra Sfoglia oggetti verranno visualizzati solo i file che sono stati salvati da accessi precedenti ad Amazon S3.
7. Per Opzioni di scrittura viene creato un nuovo oggetto S3 con i dati del flusso.Se i dati esistono già, qualsiasi struttura di dati o proprietà esistenti definite per la tabella vengono eliminate e sostituite con i nuovi dati del flusso.Tutti i campi presenti nel flusso vengono aggiunti al nuovo oggetto S3.
8. Fai clic su Esegui flusso per eseguire il flusso e scrivere i dati in S3.
    
    Puoi verificare che i dati siano stati salvati su S3 accedendo al tuo account AWS S3 e passando alla console AWS S3.

## Altri articoli in questa sezione