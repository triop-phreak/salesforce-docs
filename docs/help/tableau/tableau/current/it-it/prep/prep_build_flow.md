---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 708b3f19d9714ac431fef71d81b7c6b5480c4be42acd7810a7f503bc4c6222af
title: Creare e organizzare il flusso
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_build_flow.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_build_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b6f3772b350d579888344e44026af16d23ca3b03b880e3bbb4c7d5f80783924
description: Build and organize a Tableau Prep flow by adding, inserting, and grouping steps.
products:
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Creare e organizzare il flusso

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi in Tableau Server e Tableau Cloud. Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico. Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Dopo aver effettuato la connessione ai dati che desideri includere nel flusso, puoi iniziare a pulire e dare forma ai dati aggiungendo nuovi passaggi al flusso o inserendone alcuni tra quelli esistenti.

Per organizzare il flusso puoi modificare i colori predefiniti del passaggio, aggiungere descrizioni per fornire un contesto ai passaggi o alle azioni di pulizia oppure riorganizzare il layout di flusso per rendere i flussi complessi più semplici da seguire.

## Aggiungere o inserire passaggi

Durante la costruzione del flusso puoi aggiungere diversi tipi di passaggi per eseguire le azioni necessarie. Ad esempio, aggiungi una fase di pulizia per dividere i campi, applicare filtri o eseguire una serie di altre operazioni al fine di pulire i dati dirty. Utilizza un tipo di passaggio Join o Unificazione per combinare tabelle di dati o aggiungi un tipo di passaggio Script per incorporare script R o Python nel flusso.

Quando il flusso inizia a prendere forma, potrebbe essere necessario tornare ai passaggi iniziali e inserire diversi tipi di passaggi per eseguire varie azioni, come l’aggiunta di un passaggio di pulizia ulteriore o l’aggregazione dei dati usando lo stesso livello di dettaglio del passaggio successivo.

**Nota**: le opzioni di menu visualizzate variano a seconda della versione di Tableau Prep Builder installata e dal fatto che tu stia aggiungendo un passaggio per creare il passaggio successivo nel flusso o inserendo un passaggio tra quelli già esistenti. Se stai utilizzando Tableau Prep Builder versione 2019.3.1 o precedente, fai riferimento alla relativa sezione per scoprire le opzioni di menu disponibili.

Non puoi aggiungere passaggi di input utilizzando questi menu. Per farlo, dovrai trascinare le tabelle dal riquadro Connessioni al riquadro di flusso. Per ulteriori informazioni, vedi [Connettersi ai dati](https://help.tableau.com/current/prep/it-it/prep_connect.htm).

### Aggiungere passaggi

Dopo aver eseguito la connessione ai dati e aver trascinato una tabella nel canvas, fai clic sul pulsante più ![Un pulsante con il segno più per aggiungere fasi del flusso.](/tableau/current/it-it/prep/it-it/Img/prep_add_icon.png) per selezionare un tipo di passaggio dal menu oppure fai clic sulla fase di pulizia consigliata (Tableau Prep Builder versione 2020.3.3 e successive e sul Web) per aggiungere automaticamente una fase di pulizia al flusso.

<table style="width: 100%;"><colgroup><col style="width: 267px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/prep/it-it/Img/prep_plus_iconmenu.png" alt="Si apre un menu di flusso di Tableau Prep e vengono visualizzate le opzioni di preparazione."></p></td><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_first5.png" alt="L'interfaccia di Tableau Prep Builder Flow mostra la fase di pulizia suggerita."></td></tr></tbody></table>

Seleziona un tipo di passaggio:

- Fase di pulizia: aggiunge una fase di pulizia per eseguire diverse azioni di pulizia. Per maggiori informazioni sulle varie azioni di pulizia disponibili, consulta [Pulire e dare forma ai dati](https://help.tableau.com/current/prep/it-it/prep_clean.htm).
    
    **Nota**: in Tableau Prep Builder versione 2019.4.2, l’opzione Aggiungi ramo è stata sostituita dall’opzione Fase di pulizia. Per dividere il flusso in diversi rami, fai clic sul pulsante più ![Un pulsante con il segno più per aggiungere fasi del flusso.](/tableau/current/it-it/prep/it-it/Img/prep_add_icon.png) tra due passaggi esistenti e seleziona un tipo di passaggio dal menu Aggiungi.
- Nuove righe: genera nuove righe per colmare le lacune nell’insieme di dati sequenziale. Per maggiori informazioni, consulta [Colmare i gap nei dati sequenziali](https://help.tableau.com/current/prep/it-it/prep_new_rows.htm).
    
    Aggrega: crea un passaggio di aggregazione per selezionare i campi e modificarne il livello di dettaglio. Per ulteriori informazioni, consulta [Aggregare e raggruppare valori](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Group).
- Pivot: crea un passaggio Pivot per eseguire una serie di opzioni pivot come convertire i dati delle colonne in righe o i dati delle righe in colonne. Puoi anche impostare un pivot con caratteri jolly per aggiungere automaticamente nuovi dati al pivot. Per maggiori informazioni, consulta [Trasformare dati tramite pivot](https://help.tableau.com/current/prep/it-it/prep_pivot.htm).
- Join: crea un passaggio Join per combinare tabelle di dati. Quando crei un join dall’opzione di menu, devi aggiungere manualmente l’altro input al join e aggiungere le clausole di join. In alternativa, trascina e rilascia un passaggio (come mostrato di seguito) per creare automaticamente un join dei file. Per ulteriori informazioni sulla creazione di un join, consulta [Creare un join dei dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Join).
    
    ![Fase del flusso trascinata sopra un’altra fase del flusso per unificare o unire in join le fasi.](/tableau/current/it-it/prep/it-it/Img/prep_addjoinorunion.png)
    
    Se ti connetti a database che includono tabelle con dati di relazione, puoi anche creare un join dal menu nel riquadro Flusso. Per maggiori informazioni su come eseguire un join delle tabelle utilizzando questo metodo, consulta [Creare un join dei dati nella fase di input](https://help.tableau.com/current/prep/it-it/prep_add_input_data.htm#table_relations_joins).
- Unificazione: crea un passaggio Unificazione. Aggiungi tabelle all’unificazione trascinandole nel passaggio e rilasciandole sull’opzione Aggiungi che viene visualizzata. In alternativa, trascina e rilascia un passaggio in un altro per unificare i file. Per ulteriori informazioni sulla creazione di un’unione, consulta [Unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Union).

- Script (Tableau Prep Builder versione 2019.3.1 e successive e sul Web): crea un passaggio di script per includere gli script R e Python nel flusso. I passaggi di script non sono attualmente supportati in Tableau Cloud. Per ulteriori informazioni, consulta [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm).
- Previsione: utilizza i modelli basati su Einstein Discovery per ottenere previsioni con punteggi in blocco per i dati nel flusso. Per maggiori informazioni, consulta [Aggiungere le previsioni di Einstein Discovery al flusso](https://help.tableau.com/current/prep/it-it/prep_predictions.htm).
- Output: crea una fase di output per salvare l’output in un file di estrazione (.hyper) o un file .csv, pubblicare l’output come origine dati su un server o scrivere l’output del flusso in un database.
    
    Il salvataggio delle fasi di output in un file non è attualmente supportato sul Web. Per maggiori informazioni sui tipi di output, consulta [Salvare e condividere il lavoro](https://help.tableau.com/current/prep/it-it/prep_save_share.htm).
- Incolla: aggiunge le fasi copiate dallo stesso flusso. Per ulteriori informazioni su come copiare e incollare passaggi nello stesso flusso, consulta [Pulire e dare forma ai dati](https://help.tableau.com/current/prep/it-it/prep_clean.htm#copy_paste).
- Inserisci flusso (Tableau Prep Builder versione 2019.3.2 e successive e sul Web): aggiungi passaggi del flusso che sono stati salvati da un altro flusso nel flusso corrente. Puoi aggiungerli alla fine di un passaggio o inserirli tra i passaggi esistenti. Per maggiori informazioni sull’utilizzo di passaggi salvati nel flusso, consulta [Creare fasi di flusso riutilizzabili](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm#reuse_flows)
    
    **Note**: l’opzione è stata aggiunta a questo menu in Tableau Prep Builder versione 2019.4.2. Nelle versioni precedenti, puoi aggiungere passaggi del flusso facendo clic con il pulsante destro del mouse o Control-clic (MacOS) nello spazio bianco del riquadro del flusso.

### Inserire passaggi

Inserisci un passaggio tra quelli esistenti. I tipi di passaggio Input e Output non sono disponibili in questo menu. Le opzioni variano a seconda della versione del prodotto. Se stai utilizzando una versione precedente di Tableau Prep Builder, fai riferimento alla sezione **Versione 2019.3.1 e precedenti** riportata in basso.

1. Passa il puntatore del mouse al centro della linea di flusso in corrispondenza del punto in cui desideri inserire un passaggio, fino a quando non visualizzi l’icona più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png). A questo punto, fai clic sull’icona e seleziona un tipo di passaggio.
    
    **Nota**: le opzioni possono avere un aspetto diverso a seconda della versione del prodotto. Ad esempio, Inserisci flusso è stato aggiunto a questo menu in Tableau Prep Builder versione 2019.4.2.
    
    ![Passa il puntatore del mouse al centro della linea di flusso in corrispondenza del punto in cui desideri inserire una fase, fino a quando non visualizzi l’icona più, quindi fai clic sull’icona e seleziona un tipo di fase.](/tableau/current/it-it/prep/it-it/Img/prep_insert_menu2.png)
2. Seleziona un tipo di passaggio:
    
    - Fase di pulizia: inserisci una fase di pulizia tra i passaggi esistenti per eseguire diverse azioni di pulizia. Per ulteriori informazioni sulle varie azioni di pulizia disponibili, consulta [Pulire e dare forma ai dati](https://help.tableau.com/current/prep/it-it/prep_clean.htm).
    - Nuove righe: genera nuove righe per colmare le lacune nell’insieme di dati sequenziale. Per maggiori informazioni, consulta [Colmare i gap nei dati sequenziali](https://help.tableau.com/current/prep/it-it/prep_new_rows.htm).
    - Aggrega: inserisci un passaggio di aggregazione tra i passaggi esistenti per selezionare i campi e modificarne il livello di dettaglio. Per ulteriori informazioni, consulta [Aggregare e raggruppare valori](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Group).
    - Pivot: inserisci un passaggio Pivot tra i passaggi esistenti per eseguire una serie di opzioni pivot come convertire i dati delle colonne in righe o i dati delle righe in colonne. Puoi anche impostare un pivot con caratteri jolly per aggiungere automaticamente nuovi dati al pivot. Per maggiori informazioni, consulta [Trasformare dati tramite pivot](https://help.tableau.com/current/prep/it-it/prep_pivot.htm).
    - Join: inserisci un passaggio Join tra quelli esistenti. Quando crei un join dall’opzione di menu, devi aggiungere manualmente l’altro input al join e aggiungere le clausole di join. In alternativa, trascina e rilascia un passaggio (come mostrato di seguito) per creare automaticamente un join dei file.
        
        ![Fase del flusso trascinata sopra un’altra fase del flusso per unificare o unire in join le fasi.](/tableau/current/it-it/prep/it-it/Img/prep_addjoinorunion.png)
        
        Per ulteriori informazioni sulla creazione di un join, consulta [Creare un join dei dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Join).
        
        Se ti connetti a database che includono tabelle con dati di relazione, puoi anche creare un join dal menu nel riquadro Flusso. Per maggiori informazioni su come eseguire un join delle tabelle utilizzando questo metodo, consulta [Creare un join dei dati nella fase di input](https://help.tableau.com/current/prep/it-it/prep_add_input_data.htm#table_relations_joins).
    - Unificazione: inserisci un passaggio Unificazione. Aggiungi tabelle all’unificazione trascinandole nel passaggio e rilasciandole sull’opzione Aggiungi che viene visualizzata. In alternativa, trascina e rilascia un passaggio in un altro per unificare i file. Per ulteriori informazioni sulla creazione di un’unione, consulta [Unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Union).
    - Script (Tableau Prep Builder versione 2019.3.1 e successive e sul Web): inserisci un passaggio di script per includere gli script R e Python nel flusso. I passaggi di script non sono attualmente supportati in Tableau Cloud. Per ulteriori informazioni, consulta [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm).
    - Previsione: utilizza i modelli basati su Einstein Discovery per ottenere previsioni con punteggi in blocco per i dati nel flusso. Per maggiori informazioni, consulta [Aggiungere le previsioni di Einstein Discovery al flusso](https://help.tableau.com/current/prep/it-it/prep_predictions.htm).
    - Incolla: inserisce le fasi copiate dallo stesso flusso tra le fasi esistenti. Per ulteriori informazioni su come copiare e incollare passaggi nello stesso flusso, consulta [Pulire e dare forma ai dati](https://help.tableau.com/current/prep/it-it/prep_clean.htm#copy_paste).
    - Inserisci flusso (Tableau Prep Builder versione 2019.3.2 e successive e sul Web): inserisci passaggi del flusso che sono stati salvati da un altro flusso nel flusso corrente. Puoi aggiungerli alla fine di un passaggio o inserirli tra i passaggi esistenti. Per maggiori informazioni sull’utilizzo di passaggi salvati nel flusso, consulta [Creare fasi di flusso riutilizzabili](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm#reuse_flows).
        
        **Note**: l’opzione è stata aggiunta a questo menu in Tableau Prep Builder versione 2019.4.2. Nelle versioni precedenti, puoi inserire passaggi del flusso facendo clic con il pulsante destro del mouse o Control-clic (MacOS) nello spazio bianco del riquadro del flusso.

Versione 2019.3.1 e precedenti

1. Passa il puntatore del mouse su un passaggio fino a quando non viene visualizzata l’icona più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png), quindi fai clic sull’icona e seleziona un tipo di passaggio. Inserisci passaggio: inserisce un passaggio di pulizia tra quelli esistenti. Tutte le altre opzioni creeranno un ramo dal flusso.
    
    ![Inserisci fase: inserisce una fase di pulizia tra quelle esistenti.](/tableau/current/it-it/prep/it-it/Img/prep_insert_menu_2019.3.1b.png)
2. Seleziona una delle seguenti opzioni:
    
    - Aggiungi ramo: divide il flusso in rami diversi.
    - Inserisci passaggio: inserisce un passaggio tra quelli esistenti per eseguire diverse azioni di pulizia. Per ulteriori informazioni sulle varie azioni di pulizia disponibili, consulta [Pulire e dare forma ai dati](https://help.tableau.com/current/prep/it-it/prep_clean.htm).
    - Aggiungi aggregato: crea un passaggio Aggregazione in cui puoi selezionare i campi che desideri aggregare o raggruppare. Per ulteriori informazioni, consulta [Aggregare e raggruppare valori](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Group).
    - Aggiungi pivot: crea un passaggio Pivot in cui puoi eseguire una serie di opzioni pivot per convertire i dati delle colonne in righe o i dati delle righe in colonne. Per maggiori informazioni, consulta [Trasformare dati tramite pivot](https://help.tableau.com/current/prep/it-it/prep_pivot.htm).
    - Aggiungi join: crea un passaggio Join in cui puoi aggiungere manualmente l’altro input al join e aggiungere clausole join. In alternativa, trascina e rilascia un passaggio per creare un join dei file. Nell’esempio seguente, viene trascinata la fase di input Orders\_Central e lo rilasciata su Join:
        
        ![Fase del flusso trascinata sopra un’altra fase del flusso per unificare o unire in join le fasi.](/tableau/current/it-it/prep/it-it/Img/prep_addjoinorunion.png)
        
        Per ulteriori informazioni sulla creazione di un join, consulta [Creare un join dei dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Join).
        
        In Tableau Prep Builder versione 2019.1.3 e successive, se ti connetti a database che includono tabelle con dati di relazione, puoi creare un join anche dal menu nel Riquadro di flusso. Per ulteriori informazioni sul join di tabelle utilizzando questo metodo, vedi [Creare un join dei dati nella fase di input](https://help.tableau.com/current/prep/it-it/prep_add_input_data.htm#table_relations_joins).
    - Aggiungi unificazione: crea un passaggio Unificazione. Aggiungi tabelle all’unificazione trascinandole nel passaggio e rilasciandole sull’opzione Aggiungi che viene visualizzata. In alternativa, trascina e rilascia un passaggio in un altro per unificare i file. Per ulteriori informazioni sulla creazione di un’unione, consulta [Unificare i dati](https://help.tableau.com/current/prep/it-it/prep_combine.htm#Union).
    - Aggiungi script (versione 2019.3.1 e successive): crea un passaggio Script per includere gli script R e Python nel flusso. Per ulteriori informazioni, consulta [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm).
    - Aggiungi output: seleziona questa opzione per salvare l’output in un file di estrazione (.hyper), un file .csv o pubblicare l’output come origine dati su un server.

## Raggruppare passaggi

_Supportato in Tableau Prep Builder versione 2020.3.3 e successive e in Tableau Server o Tableau Cloud a partire dalla versione 2020.4._

Utilizza l’opzione Raggruppa per raggruppare sezioni di flussi grandi e complessi in cartelle, in modo da semplificare la visualizzazione, la risoluzione dei problemi o la condivisione del flusso con altri utenti. Puoi modificare il colore del gruppo, aggiungere una descrizione, copiare e incollare i passaggi raggruppati in altre aree del flusso o, in Tableau Prep Builder, anche salvare i passaggi raggruppati in un file sul server per riutilizzarli in altri flussi.

![Un diagramma di flusso complesso con l'icona della cartella di file del Gruppo 1 e l'icona della cartella di file del Gruppo 2 evidenziate.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps5.png)

#### Requisiti per raggruppare i passaggi

- I passaggi devono essere direttamente connessi con una linea di flusso.
- I passaggi possono essere inclusi in un solo gruppo alla volta.
- I gruppi non possono essere nidificati.
- Puoi aggiungere o rimuovere passaggi in un gruppo in qualsiasi momento, purché vengano mantenute le connessioni delle linee di flusso tra i passaggi del gruppo. Questo vale anche per la rimozione di passaggi da un flusso già incluso in un gruppo. In questo scenario, il gruppo viene automaticamente separato.

### Creare un gruppo

Seleziona un insieme di passaggi connessi nel flusso (puoi anche trascinare per selezionare più passaggi con un solo clic), quindi fai clic con il pulsante destro del mouse o Control-clic (MacOS) sui passaggi selezionati e seleziona Raggruppa dal menu.

![Un diagramma di flusso con un menu a discesa aperto e “Gruppo” visibile.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps2.png)

Dopo aver creato il gruppo, puoi effettuare le seguenti operazioni:

- Fai clic sulle doppie frecce per espandere ![Due frecce diagonali che puntano in direzioni opposte.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps4.png) o comprimere ![Due frecce che puntano l'una verso l'altra in diagonale.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps7.png) il gruppo in qualsiasi momento.
- Aggiungi altri passaggi al gruppo trascinando un passaggio connesso e rilasciandolo nella cartella compressa.
- Rimuovi passaggi dal gruppo. Nello stato espanso, fai clic con il pulsante destro del mouse o Control-clic (MacOS) su un passaggio e seleziona Rimuovi da gruppo.
    
    **Nota:** questa opzione non è disponibile se si tenta di rimuovere un passaggio che interrompe la continuità del gruppo.
- Nello stato compresso, fai clic con il pulsante destro del mouse o Control-clic (MacOS) per aprire il menu e seleziona una delle seguenti opzioni:
    
    ![Un menu sotto l'icona di una cartella di file selezionata, che offre opzioni per modificare il gruppo.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps6.png)
    
    - Rinomina: modifica il nome del gruppo.
    - Aggiungi descrizione: immetti una descrizione per il gruppo.
    - Modifica colore: modifica il colore della cartella del gruppo. Il colore dei singoli passaggi nel gruppo non verrà modificato.
    - Espandi gruppo: mostra tutti i passaggi del gruppo. Puoi anche fare clic sulle doppie frecce ![Due frecce diagonali che puntano in direzioni opposte.](/tableau/current/it-it/prep/it-it/Img/prep_groupsteps4.png) per espandere il gruppo.
    - Separa: rimuovi tutti i passaggi dal gruppo ed elimina il gruppo.
    - Copia: copia il gruppo e tutti i passaggi del gruppo negli Appunti per incollarli in un altro punto del flusso. Per maggiori informazioni sull’utilizzo dei comandi Copia e Incolla, consulta [Copiare e incollare i passaggi](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm#copy_steps).
    - Salva passaggi come flusso (solo Tableau Prep Builder): salva i passaggi raggruppati in un file in locale nel computer o pubblica il file su Tableau Server o Tableau Cloud per condividerlo con altri utenti o utilizzarlo in altri flussi. Per maggiori informazioni sul salvataggio di passaggi per il riutilizzo, consulta [Creare fasi di flusso riutilizzabili](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm#reuse_flows).
    - Rimuovi: rimuove il gruppo e tutti i passaggi del gruppo dal flusso.
- (versione 2021.1.2 e successive) Nello stato espanso, fai clic con il pulsante destro del mouse o Ctrl-clic (MacOS) nell’area del gruppo espanso per aprire il menu per comprimere il gruppo o separare i passaggi.
    
    ![Opzioni "Comprimi" e "Separa" in un processo denominato "Gruppo 1" che mostra ordini e resi, seguito da una fase denominata "Pulisci 2".](/tableau/current/it-it/prep/it-it/Img/prep_group_ungroup_menu.png)

## Cambiare lo schema dei colori del flusso

Tableau Prep assegna un colore predefinito a ciascuna fase del flusso. Questo schema di colori si applica su tutto il flusso per aiutarti a tenere sempre traccia dei dati mentre applichi fasi di pulizia, join, unificazione o aggregazione in modo da sapere quali file sono interessati dalle tue operazioni.

Per selezionare uno schema di colori diverso per le tue fasi, procedi come segue:

1. Seleziona una o più fasi.
2. Fai clic con il pulsante destro del mouse o Control-clic (MacOS) su un passaggio selezionato, quindi seleziona Modifica colore.
    
    ![Menu di scelta rapida su una fase del flusso con l'opzione Modifica colore e la tavolozza dei colori per modificare il colore visualizzato nella fase.](/tableau/current/it-it/prep/it-it/Img/prep_edit_colors.png)
3. Fai clic su un colore nella tavolozza dei colori per applicarlo.

Per ripristinare il colore predefinito della fase, esegui una delle possibili procedure:

- Fai clic su Annulla dal menu in alto.
- Usa CTRL+Z o Command+Maiusc+Z (MacOS).
- Seleziona le fasi modificate, fai clic con il pulsante destro del mouse su una fase selezionata e seleziona Modifica colore, quindi seleziona Reimposta colore nella parte inferiore della tavolozza dei colori.

## Rimuovere fasi dal flusso

In qualsiasi punto del flusso, è possibile rimuovere le fasi o le linee di flusso tra le fasi.

**Nota:** non è possibile rimuovere le linee di flusso che entrano o escono da un gruppo di fasi compresso. Devi espandere il gruppo o separare prima le fasi.

- Per rimuovere una fase o una linea di flusso, seleziona la fase o la linea da rimuovere, fai clic con il tasto destro del mouse sull’elemento, quindi seleziona Rimuovi.
- Per rimuovere più fasi o linee di flusso, esegui una di queste operazioni:
    
    - Utilizza il mouse per trascinare e selezionare un’intera sezione del flusso. Quindi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) su una delle fasi selezionate e seleziona Rimuovi.
    - Premi Ctrl+A o Cmd+A (macOS) per selezionare tutti gli elementi del flusso, oppure premi Ctrl+clic o Cmd+clic (macOS) per selezionare elementi specifici, quindi premi il tasto Elimina.

## Aggiungere descrizioni alle fasi di flusso e alle azioni di pulizia

Mentre generi il flusso ed esegui varie operazioni di pulizia, potresti voler aggiungere una descrizione per aiutare altri che potrebbero poi guardare o lavorare con il tuo flusso a comprendere meglio le tue fasi. Aggiungi una descrizione a ogni singola fase del flusso direttamente nel riquadro di flusso, a qualsiasi gruppo di fasi o a qualsiasi azione di pulizia nel riquadro Modifiche per fornire un contesto aggiuntivo alle modifiche. La descrizione può essere lunga fino a 200 caratteri.

Per ulteriori informazioni sulla visualizzazione delle modifiche nel riquadro delle modifiche, vedi [Visualizzare le modifiche](https://help.tableau.com/current/prep/it-it/prep_clean.htm#changes_pane).

### Aggiungere descrizioni alle fasi di flusso

Quando aggiungi una descrizione, sotto la fase appare l’icona di un messaggio ![L'icona Descrizione visualizzata come un fumetto.](/tableau/current/it-it/prep/it-it/Img/prep_description_icon.png). Fai clic sull’icona per mostrare o nascondere il testo descrittivo nel riquadro di flusso.

1. Nel riquadro di flusso, seleziona una fase.
2. Esegui una di queste operazioni:
    
    - Fai clic con il pulsante destro del mouse o Control-clic (MacOS) sulla fase, quindi seleziona Aggiungi descrizione dal menu.
        
        ![Menu di scelta rapida in una fase del flusso di Tableau Prep con l'opzione Aggiungi descrizione evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_description.png)
    - Fai doppio clic nel campo del nome della fase, quindi fai clic su Aggiungi una descrizione.
        
        ![Un flusso di Tableau Prep che mostra la casella di testo per immettere una descrizione per una fase del flusso nel riquadro del flusso.](/tableau/current/it-it/prep/it-it/Img/prep_description5.png)
3. Digita la tua descrizione nella casella di testo.
    
    ![Casella di testo descrittiva per una fase del flusso.](/tableau/current/it-it/prep/it-it/Img/prep_description2.png)
4. Fai clic al di fuori della casella di testo o premi Invio per applicare le modifiche. Per impostazione predefinita, la descrizione appare sotto la fase. Per nascondere la descrizione, fai clic sull’icona del messaggio ![L'icona Descrizione visualizzata come un fumetto.](/tableau/current/it-it/prep/it-it/Img/prep_description_icon.png).
5. Per modificare o eliminare la descrizione, fai clic con il pulsante destro del mouse o Control-clic (MacOS) sulla fase o la descrizione. Scegli Modifica descrizione o Elimina descrizione dal menu.
    
    ![Menu di scelta rapida in una fase del flusso di Tableau Prep con l'opzione Modifica descrizione evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_description3.png)

### Aggiungere una descrizione a una voce di modifica

Puoi aggiungere una descrizione a una voce nel riquadro Modifiche a partire da Tableau Prep Builder versione 2019.1.1 e sul Web.

1. Seleziona un passaggio nel riquadro di flusso.
2. Apri il riquadro Modifiche o la scheda Modifiche.
3. Fai clic con il pulsante destro del mouse o tenendo premuto il tasto Ctrl (macOS) su una voce nel riquadro Modifiche e seleziona Aggiungi descrizione.
    
    ![Il riquadro Modifiche in un flusso mostra un menu di scelta rapida con “Aggiungi descrizione” evidenziato.](/tableau/current/it-it/prep/it-it/Img/prep_change_description.png)
4. Inserisci una descrizione per l’azione di modifica.
    
    ![Il riquadro Modifiche mostra una voce evidenziata e una casella di testo aperta in cui è possibile digitare una descrizione.](/tableau/current/it-it/prep/it-it/Img/prep_change_description2.png)
    
    La descrizione viene visualizzata sotto il testo generato per la modifica con un’icona di commento![L'icona Descrizione visualizzata come un fumetto.](/tableau/current/it-it/prep/it-it/Img/prep_description_icon.png).
    
    ![Il riquadro Modifiche mostra una voce evidenziata e una descrizione della modifica.](/tableau/current/it-it/prep/it-it/Img/prep_change_description3.png)
5. Per modificare o eliminare la descrizione, fai clic con il pulsante destro del mouse o fai clic tenendo premuto il tasto Ctrl (macOS) sull’elemento di modifica e seleziona Modifica descrizione o Elimina descrizione.

## Riorganizzare il layout del flusso

_Supportato in Tableau Prep Builder versione 2019.2.2 e successive e in Tableau Server o Tableau Cloud a partire dalla versione 2020.4._

Durante la creazione di un flusso, in Tableau Prep Builder viene utilizzato un layout predefinito. Ogni flusso viene disposto ed elaborato da sinistra a destra, con i passaggi di input che iniziano all’estrema sinistra del canvas e i passaggi di output che terminano sul lato destro dello stesso. Tuttavia, se i flussi creati sono complessi e di grandi dimensioni, possono diventare difficili da seguire.

Puoi ripulire il layout del flusso selezionando e spostando le fasi in modo da organizzare il layout del flusso come preferisci. Ad esempio, puoi correggere le linee di flusso incrociate, spostare le fasi di flusso per ripulire lo spazio bianco extra, o riorganizzare le fasi di flusso per mostrare una chiara sequenza di eventi.

Ad esempio, il seguente flusso è confuso e difficile da seguire:

![Un diagramma di flusso con le fasi di preparazione e pulizia dei dati.](/tableau/current/it-it/prep/it-it/Img/prep_messy_flow.png)

Per ripulire questo flusso, seleziona e trascina le fasi su, giù, a sinistra o a destra e rilasciale in una nuova posizione nel canvas. Le fasi del flusso non possono essere spostate in una posizione che interrompe il flusso di processo da sinistra a destra. Ad esempio, non è possibile trascinare una fase di unificazione posizionata prima di una fase di join in una posizione che si trova dopo quella fase di join nel flusso.

Quando trascini le fasi di flusso in una posizione consentita, viene visualizzata una casella arancione. Se la posizione non è consentita, non viene visualizzata alcuna casella arancione e le fasi ritornano alla loro posizione originale quando provi a rilasciarle.

Per spostare le fasi nel flusso, procedi come segue:

1. Nel riquadro di flusso, seleziona le fasi che desideri spostare. Puoi fare clic su una fase specifica, trascinare per selezionare più fasi oppure fare clic tenendo premuto CTRL o Command (MacOS) per selezionare fasi che non si trovano una accanto all’altra.
2. Trascina e rilascia le fasi per raggiungere la nuova posizione.
    
    **Nota**: se non sei soddisfatto degli spostamenti effettuati, puoi fare clic su Annulla nel menu in alto per tornare indietro. Tuttavia, se tra una fase e l’altra esegui azioni di pulizia, potrebbero essere annullate anche queste. L’opzione Annulla annulla le azioni nell’ordine in cui sono state eseguite.

Guarda "Riorganizzare le fasi del flusso" nella pratica

L’esempio seguente mostra come riorganizzare un flusso mediante il trascinamento della selezione.

## Utilizzare lo strumento di navigazione del flusso

Quando lavori con flussi di grandi dimensioni, può essere frustrante usare lo scorrimento avanti e indietro per cercare una particolare area del flusso a cui devi tornare. Lo strumento di navigazione del flusso rende l’operazione più facile. Lo strumento di navigazione del flusso è una versione in miniatura del flusso che viene visualizzata nell’angolo in basso a destra del canvas.

![Un diagramma di flusso che mostra le trasformazioni dei dati per varie origini dati in Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_navigator.png)

Fai clic in qualsiasi area del grafico per passare a quell’area del flusso o utilizza le opzioni della barra degli strumenti ![Una barra degli strumenti con controlli zoom al 100%.](/tableau/current/it-it/prep/it-it/Img/prep_flow_nav_toolbar.png) indicate di seguito per navigare:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Opzione della barra degli strumenti</th><th>Descrizione</th></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_flow_nav_hide.png" alt="Un'icona a forma di freccia verso il basso."></td><td>Comprime la grafica dello strumento di navigazione del flusso. Quando lo strumento è compresso, viene visualizzato solo l’indicatore della percentuale. È sufficiente passare il puntatore del mouse sull’indicatore per espandere la barra degli strumenti e fare clic sulla freccia verso l’alto <img src="https://help.tableau.com/current/prep/it-it/Img/prep_flow_nav_show.png" alt="Una freccia rivolta verso l'alto che, se selezionata, espande la grafica dello strumento di navigazione del flusso."> per espandere nuovamente la grafica.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_flow_nav_show.png" alt="Una freccia rivolta verso l'alto che, se selezionata, espande la grafica dello strumento di navigazione del flusso."></td><td>Espande la grafica dello strumento di navigazione del flusso.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_flow_nav_fit.png" alt="L'icona delle dimensioni per modificare il flusso in modo che si adatti allo schermo."></td><td>Modifica la dimensione del flusso per adattarlo allo schermo.</td></tr><tr><td><img src="https://help.tableau.com/current/prep/it-it/Img/prep_flow_nav_percentage.png" alt="Un segno meno, un segno più e una percentuale numerica per regolare lo zoom sul canvas del flusso."></td><td>Consente di ingrandire e diminuire il flusso. Puoi fare clic sull’indicatore della percentuale per ripristinare la visualizzazione al 100%.</td></tr></tbody></table>