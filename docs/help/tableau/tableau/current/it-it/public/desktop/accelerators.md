---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bb2b9aab419ef07a3a6efc513ca4fbaf2754968fc2312e61b7bdb511bf22e63
title: Utilizzare gli acceleratori per visualizzare rapidamente i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b0dae5ba7ca0d867c42de58af426eb9ac4ae0810ab5de06ea2162d0123141e6
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Utilizzare gli acceleratori per visualizzare rapidamente i dati

Gli acceleratori Tableau sono dashboard preconfigurate che ti aiutano a iniziare rapidamente l’analisi dei dati. Realizzati su misura per applicazioni di settori e aziende specifiche, gli acceleratori sono realizzati con dati campione che è possibile sostituire con i tuoi dati, per consentirti di scoprire informazioni dettagliate con una configurazione minima.

![Un esempio di acceleratore](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_example.png)

Acceleratore Pipeline Salesforce Sales Cloud

## Dove trovare gli acceleratori

Puoi accedere all’insieme completo di acceleratori su [Tableau Exchange](https://exchange.tableau.com/it-IT) e in Tableau Desktop. Inoltre, determinati acceleratori sono disponibili per l’utilizzo quando crei una cartella di lavoro in Tableau Cloud.

### Sul sito Web di Tableau Exchange

1. Visita la [pagina degli acceleratori](https://exchange.tableau.com/it-IT/accelerators) sul sito Web di Tableau Exchange. Puoi applicare filtri per trovare acceleratori in base al settore in cui sono applicabili e al tipo di dati a cui si connettono.
2. Accedi al sito Web di Tableau Exchange. Se non disponi di un account, crearne uno.
3. Quando trovi un acceleratore che desideri utilizzare, seleziona Scarica per ottenere il file TWBX.
    
    Poiché gli acceleratori sono semplicemente cartelle di lavoro compresse, puoi aprire il file scaricato in Tableau Desktop o caricarlo sul tuo sito su Tableau Cloud o Tableau Server. Per informazioni sul caricamento delle cartelle di lavoro, consulta [Caricare cartelle di lavoro in un sito Tableau](https://help.tableau.com/current/pro/desktop/it-it/upload.htm).

### In Tableau Desktop

1. Nella pagina iniziale in Tableau Desktop, seleziona Altri acceleratori.
    
    ![Acceleratori sulla pagina iniziale](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_desktop_more.png)
2. Gli acceleratori in questo elenco sono gli stessi visualizzati sul sito Web di Tableau Exchange, con la comodità aggiuntiva di poter aprire gli acceleratori senza uscire da Tableau Desktop.
3. Quando trovi un acceleratore che desideri utilizzare, seleziona Apri per iniziare a lavorare con l’acceleratore.

### In Tableau Cloud

Quando crei una cartella di lavoro in Tableau Cloud, è disponibile un numero limitato di acceleratori. Questi acceleratori si connettono a dati basati su cloud come Salesforce, ServiceNow ITSM, LinkedIn Sales Navigator, Marketo e Oracle Eloqua.

1. Se sei un utente Creator in Tableau Cloud, passa alla pagina Home o Esplora, quindi seleziona il pulsante Nuovo e seleziona Cartella di lavoro.
    
    ![Opzioni del pulsante Crea](/tableau/current/it-it/public/desktop/it-it/Img/jumpstarts_new_workbook.png)
    
    **Nota**: gli amministratori del sito possono anche accedere agli acceleratori dalla pagina Home, nella sezione etichettata Acceleratori.
2. Nella parte superiore della finestra "Connetti ai dati" seleziona Acceleratore per sfogliare gli acceleratori disponibili per la connessione in Tableau Cloud.

Puoi anche caricare ulteriori acceleratori da Tableau Exchange a Tableau Cloud e utilizzarli come faresti in Tableau Desktop. Tuttavia, invece delle istruzioni di Tableau Cloud, devi seguire le istruzioni di Tableau Desktop per inserire i dati nell’acceleratore.

## Utilizzare un acceleratore di Tableau Exchange

Segui le istruzioni in questa sezione per utilizzare un acceleratore scaricato dal sito Web di Tableau Exchange o aperto all’interno di Tableau Desktop. Per istruzioni sull’utilizzo degli acceleratori quando crei una cartella di lavoro in Tableau Cloud, consulta [Utilizzare un acceleratore direttamente in Tableau Cloud](#Create).

### Aggiungere i dati all’acceleratore in Tableau Desktop

#### Usare il mapper di dati

Il mapping dei dati è stato introdotto per un numero limitato di acceleratori di Tableau Desktop nella versione 2023.1.

A partire dalla versione 2023.2, il mapper di dati ora:

- Salva le tue selezioni, se lo chiudi, in modo da poter riprendere le attività da dove avevi interrotto
- Consente di passare da un’origine dati connessa all’altra
- Supporta un maggior numero di acceleratori

Il mapper di dati ti aiuta a connetterti ai dati e a mappare i campi nei tuoi dati a quelli richiesti per l’acceleratore. Se l’acceleratore che hai scaricato supporta il mapper di dati, apparirà un messaggio per aiutarti a iniziare. Per trovare gli acceleratori che supportano il mapper di dati, seleziona il filtro Mapping dei dati abilitato sul [sito Web di Tableau Exchange](https://exchange.tableau.com/it-IT/accelerators).

Per gli acceleratori che non supportano il mapper di dati, segui le istruzioni della sezione successiva per [Aggiungere manualmente i dati](#manual).

Il mapper di dati si apre quando apri un acceleratore che lo supporta.

1. Seleziona Per iniziare.
    
    Se chiudi il mapper di dati, puoi riaprirlo in qualsiasi momento selezionando Apri Mapper di dati dal menu Dati.
2. Se sei già connesso ai dati, seleziona l’origine dati da utilizzare per il mapping. In caso contrario, seleziona Connetti ai dati, quindi seleziona il file o i dati basati su cloud da utilizzare con l’acceleratore.
3. Per le origini dati non pubblicate con più di una tabella, devi aggiungere dati al canvas in modo che Tableau possa accedere ai campi. Se visualizzi una richiesta di configurazione dei dati, trascina una o più tabelle o fogli nel canvas dell’origine dati. I dati aggiunti saranno disponibili per il mapping all’acceleratore.
    
    ![Canvas Origine dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_data_source.gif)
    
    Per maggiori informazioni sulla creazione di un’origine dati, consulta [Utilizzare le relazioni per l’analisi dei dati multi-tabella](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_normalized.htm).
4. Dopo aver aggiunto i dati, i campi vengono visualizzati nella colonna A del mapper di dati. Per ogni campo dell’acceleratore (Da), seleziona un campo dello stesso tipo di dati dai tuoi dati (A). Passa il puntatore del mouse sui campi per visualizzarne i dettagli.
    
    - Se noti che un campo contrassegnato nei tuoi dati è del tipo sbagliato, modifica il [tipo di dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles_datatypes.htm) in modo che possa essere mappato.
    
    - Se desideri cambiare l’origine dati introdotta nell’acceleratore, seleziona il nome dell’origine dati dopo A, quindi seleziona un’altra origine dati connessa oppure seleziona Nuova origine dati. Quando cambi l’origine dati, vengono cancellate tutte le selezioni effettuate per i singoli campi.
    
    ![Schermata di selezione del mapper di dati](/tableau/current/it-it/public/desktop/it-it/Img/data_mapper.png)
5. L’indicatore in basso a sinistra del mapper di dati mostra il numero di campi che hai assegnato. Dopo aver completato le assegnazioni, seleziona Sostituisci dati.
    
    Tutti i campi che lasci non mappati causeranno problemi nelle dashboard che utilizzano tali campi. Questo perché tutti i dati di esempio vengono rimossi dall’acceleratore quando si sostituiscono i dati.
6. I tuoi dati sostituiscono i dati di esempio nell’acceleratore. Prima di chiudere il mapper di dati, controlla le dashboard per assicurarti che i dati siano stati mappati come previsto. Se noti problemi con i dati, seleziona Apporta modifiche per tornare alla pagina dell’assegnazione. Apporta le modifiche, quindi sostituisci nuovamente i dati.

A partire da Tableau Desktop 2023.2, se desideri apportare modifiche dopo aver chiuso il mapper di dati, seleziona Dati > Apri Mapper di dati per perfezionare le selezioni. In Tableau Desktop 2023.1, le selezioni effettuate non vengono mantenute: se si riapre il mapper di dati, sarà necessario ripetere il processo di aggiunta di un’origine dati e l’assegnazione di ogni campo.

#### Aggiungere manualmente i dati

Esistono due metodi per aggiungere i propri dati all’acceleratore: sostituire l’origine dati con una nuova origine dati (metodo 1) o aggiungere una nuova connessione all’origine dati esistente (metodo 2).

| Metodo 1. Sostituire l’origine dati | Metodo 2. Aggiungere una nuova connessione |
| --- | --- |
| Funziona con le origini dati che hanno più di una tabella. | Le origini dati devono avere solo una tabella fisica. |
| Consente di modificare i nomi dei campi per far sì che corrispondano all’acceleratore. | I nomi dei campi nell’origine dati devono corrispondere ai campi nell’acceleratore. |
| Non preserva la struttura delle cartelle nell’acceleratore. | Conserva la struttura delle cartelle, che mantiene organizzati i campi utilizzati dall’acceleratore. |

#### Metodo 1. Sostituire l’origine dati

Utilizza questo metodo se stai aggiungendo un’origine dati con più tabelle.

1. Con l’acceleratore aperto in Tableau Desktop, seleziona Dati > Nuova origine dati.
    
    ![Menu dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_new_datasource.png)
2. Connettiti ai dati che desideri utilizzare. Per maggiori informazioni, consulta [Connettersi ai dati](https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm). Se stai utilizzando un acceleratore Salesforce, assicurati che il tuo account disponga dell’accesso API all’istanza Salesforce.
3. Nella scheda Origine dati, trascina le tabelle sul canvas per creare la nuova origine dati. Per maggiori informazioni, consulta [Utilizzare le relazioni per l’analisi dei dati multi-tabella](https://help.tableau.com/current/pro/desktop/it-it/datasource_multitable_normalized.htm).
4. Apri una dashboard, quindi seleziona l’icona Vai al foglio per uno qualsiasi dei fogli elencati.
    
    ![Pulsante Vai al foglio](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_go_to_sheet.png)
    
    Questa fase è necessaria perché puoi sostituire i dati solo da un foglio di lavoro, non da una dashboard o da una scheda della storia. Per ulteriori informazioni sui tipi di fogli presenti in una cartella di lavoro, consulta [Cartelle e fogli di lavoro](https://help.tableau.com/current/pro/desktop/it-it/environ_workbooksandsheets.htm).
5. Seleziona Dati > Sostituisci origine dati. Per maggiori informazioni, consulta [Sostituire le origini dati](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_replace.htm).
    
    ![Menu dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_replace_datasource.png)
6. In Sostituzione, seleziona l’origine dati aggiunta, quindi seleziona OK.
7. Nel riquadro Dati, fai clic con il pulsante destro del mouse sull’origine dati pubblicata, quindi seleziona Chiudi. Per maggiori informazioni, consulta [Chiudere le origini dati](https://help.tableau.com/current/pro/desktop/it-it/close_connection.htm).
    
    ![Menu Origine dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_datasource_close.png)

#### Correggere i riferimenti interrotti

Se la nuova origine dati non dispone degli stessi nomi dei campi dell’originale, alcune parti dell’acceleratore saranno vuote. Sostituisci i riferimenti interrotti per far sì che utilizzino i campi corretti della nuova origine dati.

1. Apri una dashboard, quindi seleziona l’icona Vai al foglio per uno dei fogli elencati.
    
    ![Pulsante Vai al foglio](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_go_to_sheet.png)
2. Nel riquadro Dati, identifica i campi obbligatori per l’Acceleratore. La pagina Acceleratore su [Tableau Exchange](https://exchange.tableau.com/it-IT) dovrebbe elencare questi campi nella sezione della descrizione.
3. Sostituire i riferimenti di campo per tutti i campi contrassegnati da un punto esclamativo rosso.
    - A tale scopo, fai clic con il pulsante destro del mouse sul nome del campo e seleziona Sostituisci riferimenti. Seleziona quindi il nome del campo corretto dall’elenco.
    - Per maggiori informazioni, consulta [Sostituire i riferimenti ai campi](https://help.tableau.com/current/pro/desktop/it-it/howto_connect.htm#replace-field-references).
    
    ![Indicatore di riferimento interrotto](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_broken_references.png)

#### Metodo 2. Modificare l’origine dati

Utilizza questo metodo se disponi di un’origine dati con una sola tabella fisica che può sostituire direttamente la tabella fisica nell’acceleratore.

1. Con l’acceleratore aperto in Tableau Desktop, seleziona la scheda Origine dati.
    
    ![Scheda Origine dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_datasource_tab.png)
2. Accanto a Connessioni, seleziona Aggiungi. Connettiti ai dati che desideri utilizzare. Per maggiori informazioni, consulta [Connettersi ai dati](https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm).
    
    ![Aggiungi connessione](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_add_datasource.png)
3. Sul canvas dell’origine dati, fai doppio clic sulla tabella logica per aprire la tabella fisica. Per informazioni sulle tabelle logiche e fisiche, consulta [Livelli del modello di dati](https://help.tableau.com/current/online/it-it/datasource_datamodel.htm#layers-of-the-data-model).
    
    ![Tabella logica dell’origine dati](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_table.png)
4. Trascina la tabella dall’origine dati aggiunta e rilasciala sulla tabella fisica esistente per sostituire i dati di esempio. L’origine dati deve avere solo una tabella fisica.
    
    ![Trascinamento della nuova tabella per sostituire la tabella fisica](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_table_replace.png)
5. In Connessioni, fai clic con il pulsante destro del mouse sulla connessione per i dati campione, quindi seleziona Rimuovi.
    
    ![Rimuovi connessione](/tableau/current/it-it/public/desktop/it-it/Img/accelerator_connection_remove.png)

## Utilizzare un acceleratore direttamente in Tableau Cloud

Un numero limitato di acceleratori sono disponibili per l’utilizzo quando crei una cartella di lavoro in Tableau Cloud. Questi acceleratori chiedono di connettersi a un’origine dati basata sul cloud, invece di richiedere l’aggiunta manuale dei dati.

1. In Tableau Cloud, crea una nuova cartella di lavoro.
2. Nella parte superiore della finestra "Connetti ai dati" seleziona Acceleratore.
3. Nell’elenco delle progettazioni preconfigurate trova un’opzione che rifletta l’origine dati e le metriche aziendali in base alle tue esigenze e seleziona Utilizza la dashboard.
4. Per visualizzare rapidamente l’aspetto di una cartella di lavoro con dati di esempio, seleziona Continua senza eseguire l’accesso. In alternativa, seleziona Continua per creare una cartella di lavoro con i tuoi dati.
5. Specifica un nome e un progetto per la cartella di lavoro.
6. Se scegli di creare una cartella di lavoro con i tuoi dati, connettiti all’origine dati. Durante la preparazione di un’estrazione dei tuoi dati in Tableau, i dati di esempio vengono visualizzati in modo da poter esplorare il layout.

**Nota:** se scarichi un acceleratore da Tableau Exchange con l’intenzione di caricarlo in Tableau Cloud, dovrai sostituire i dati seguendo le istruzioni in [Utilizzare un acceleratore di Tableau Exchange](#exchange).

## Modificare le autorizzazioni per la condivisione di acceleratori con i colleghi

Per evitare la diffusione di dati riservati, per impostazione predefinita le cartelle di lavoro per gli acceleratori sono visibili esclusivamente agli autori e agli amministratori. Per condividere un acceleratore con i colleghi, procedi come segue:

1. In Tableau Cloud, [accedi alla cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/navigating.htm) dell’acceleratore.
2. Nella cartella di lavoro seleziona Azioni > Autorizzazioni.
3. Concedi le autorizzazioni della Vista a qualsiasi utente o gruppo con cui desideri condividere il dashboard. Per maggiori informazioni, consulta [Modificare le autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm) sulla Guida di Tableau Cloud.

## Sostituire i dati di esempio con i propri dati

Se scegli di utilizzare i dati di esempio in una dashboard, puoi sostituirli con i tuoi dati in qualsiasi momento.

1. In Tableau Cloud, [accedi alla cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/navigating.htm) dell’acceleratore.
2. Nella scheda Origini dati seleziona l’origine dati. Dal menu Azioni, seleziona Modifica connessione.
3. Per l’autenticazione, seleziona Credenziali incorporate nella connessione e seleziona un account utente esistente o aggiungine uno nuovo. Quindi seleziona Salva.
4. Nella scheda Pianifica aggiornamenti seleziona la pianificazione. Dal menu Azioni seleziona Esegui ora.

## Risolvere il problema delle viste disabilitate, sostituendo i nomi dei campi

Se la tua organizzazione ha personalizzato la struttura dei dati per un sistema basato sul cloud, potresti dover apportare le stesse modifiche negli acceleratori dopo aver caricato i dati. Ad esempio, se la tua organizzazione ha rinominato il campo "Account" di Salesforce in "Cliente", dovrai apportare la stessa modifica negli acceleratori per evitare che delle viste vengano disabilitate, come segue:

![Dashboard delle prestazioni di vendita disattivato.](/tableau/current/it-it/public/desktop/it-it/Img/jumpstarts_grayed_out.png)

Sostituisci i riferimenti di campo per correggere i campi interrotti.

1. Seleziona Modifica sulla dashboard.
2. [Passa direttamente al foglio disabilitato](https://help.tableau.com/current/pro/desktop/it-it/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar).
3. Nel riquadro Dati sulla sinistra individua i punti esclamativi rossi (!) accanto ai nomi dei campi, che indicano che la tua organizzazione utilizza nomi diversi.
4. Fai clic con il pulsante destro del mouse su ognuno di questi campi e seleziona Sostituisci riferimenti. Seleziona quindi il nome del campo corretto dall’elenco.
    
    ![Menu contestuale espanso da una misura con l’opzione per la sostituzione dei riferimenti evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/jumpstarts_replace_references.png)

## Correggere i dashboard vuoti, cambiando gli intervalli date predefiniti

Se un dashboard sembra completamente vuoto, la causa è dovuta probabilmente a un intervallo date predefinito che non corrisponde alle date dei dati di origine.

1. [Scarica la cartella di lavoro](https://help.tableau.com/current/pro/desktop/it-it/help.htm#export.htm) e aprila in Tableau Desktop.
2. Seleziona la scheda Origine dati.
3. Nell’angolo superiore sinistro seleziona la freccia accanto al nome dell’origine dati e seleziona Modifica connessione. Quindi esegui l’accesso.
    
    ![Menu contestuale per una connessione con selezionata l’opzione per la modifica della connessione.](/tableau/current/it-it/public/desktop/it-it/Img/jumpstarts_empty_connection.png)
4. Specifica un intervallo date che corrisponda alle date presenti nei dati, quindi seleziona Connetti.
5. Seleziona Server > Pubblica origine dati per aggiornare le estrazioni dei dati in Tableau Cloud.