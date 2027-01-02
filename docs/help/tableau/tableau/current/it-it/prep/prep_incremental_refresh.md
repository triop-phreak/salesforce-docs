---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fb725f66c5fcb765f0e3f875e138185b5e23ce20f9206328a85805bc6677776
title: Aggiornare i dati del flusso tramite l’aggiornamento incrementale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93098f83f1f5e9465936e01005fc1b9774a9d38273106c2e98a3284185af33de
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Passa al contenuto principale](#main-content)

# Aggiornare i dati del flusso tramite l’aggiornamento incrementale

**Nota:** a partire dalla versione 2020.4.1, è ora possibile creare e modificare flussi in Tableau Server e Tableau Cloud. Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato in modo specifico. Per maggiori informazioni sull’authoring di flussi sul Web, consulta [Tableau Prep sul Web](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) nella Guida di Tableau Server.

A partire da Tableau Prep Builder versione 2020.2.1 e sul Web, è possibile configurare gli input e gli output del flusso per l’aggiornamento incrementale, in modo che solo le nuove righe vengano recuperate ed elaborate durante l’esecuzione del flusso, risparmiando tempo e risorse.

Ad esempio, se il flusso include dati su transazioni che vengono aggiornati quotidianamente, puoi impostare l’aggiornamento incrementale per recuperare ed elaborare solo le nuove transazioni ogni giorno, quindi eseguire un aggiornamento completo a cadenza settimanale o mensile per aggiornare tutti i dati del flusso.

## Requisiti e limitazioni per l’aggiornamento incrementale

### Requisiti

Per eseguire il flusso tramite l’aggiornamento incrementale, Tableau Prep richiede le seguenti informazioni:

- Il campo che rileva le nuove righe nella tabella di input.
- Il campo da utilizzare per confrontare gli ultimi valori elaborati nell’output del flusso con i valori nell’input per determinare quali righe sono nuove. Per maggiori informazioni, consulta [Aggiornamento incrementale con aggiunta](#refreshAppend).
- Come desideri scrivere i nuovi dati nelle tabelle. Puoi aggiungere i nuovi dati alle tabelle esistenti, sovrascrivere i dati delle tabelle con i nuovi dati o, a partire da Tableau Prep Builder versione 2020.3.1 e sul Web, sostituire i dati in una tabella esistente.

### Limitazioni

- È richiesto Tableau Prep 2021.1.2 o versione successiva quando si esegue l’aggiornamento incrementale sugli input di flusso tramite il connettore Salesforce.
- L’aggiornamento incrementale non è attualmente supportato durante la scrittura dell’output di flusso in Microsoft Excel, Amazon S3, CRM Analytics o Databricks.
- Con gli output in file .csv è supportato solo Crea tabella.
- Con gli output in estrazioni .hyper locali o pubblicate è supportato solo Accoda alla tabella.

## Opzioni di aggiornamento del flusso

Tableau Prep consente di selezionare la modalità di aggiornamento dei dati e la modalità di aggiornamento delle tabelle con l’output del flusso. Nella tabella seguente sono descritte le diverse opzioni e i relativi vantaggi.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Combinazione di aggiornamento</th><th>Dati elaborati</th><th>Aggiornamento della tabella</th><th>Vantaggi</th></tr><tr><td><span class="uicontrol">Aggiornamento completo</span> + <span class="uicontrol">Crea tabella</span></td><td>Tutti</td><td>Crea o sovrascrivi la tabella esistente con l’insieme di dati completo.</td><td><p>Aggiorna tutti i dati a ogni esecuzione del flusso.</p></td></tr><tr><td><span class="uicontrol">Aggiornamento completo</span> + <span class="uicontrol">Aggiungi alla tabella</span></td><td>Tutti</td><td>Aggiungi le nuove righe alla tabella esistente.</td><td>Tieni traccia dei dati nuovi ed esistenti a ogni esecuzione del flusso. <span class="uicontrol">Aggiungi alla tabella</span> non è disponibile per i tipi di output .csv.</td></tr><tr><td><span class="uicontrol">Aggiornamento completo</span> + <span class="uicontrol">Sostituisci dati</span></td><td>Tutti</td><td>Sostituisci le righe nella tabella esistente.</td><td>Mantieni la struttura dello schema della tabella esistente, ma sostituisci tutti i dati a ogni esecuzione del flusso.</td></tr><tr><td><span class="uicontrol">Aggiornamento incrementale</span> + <span class="uicontrol">Crea tabella</span></td><td>Solo le nuove righe</td><td>Crea o sovrascrivi la tabella esistente solo con le nuove righe.</td><td>Crea una nuova tabella che include solo le nuove righe come insieme di dati completo.<p>Se l’origine dati di output non esiste o non è possibile connettersi durante l’esecuzione del flusso, il flusso avrà esito negativo. È necessario un aggiornamento completo per creare l’output prima che possa essere utilizzato in modo incrementale.</p></td></tr><tr><td><span class="uicontrol">Aggiornamento incrementale</span> + <span class="uicontrol">Aggiungi alla tabella</span></td><td>Solo le nuove righe</td><td>Aggiungi le nuove righe alla tabella esistente.</td><td><p>Aggiungi solo le nuove righe alla tabella esistente. <span class="uicontrol">Aggiungi alla tabella</span> non è disponibile per i tipi di output .csv. Vedi <a href="#refreshAppend" class="xref">Aggiornamento incrementale con aggiunta</a>.</p></td></tr><tr><td><span class="uicontrol">Aggiornamento incrementale</span> + <span class="uicontrol">Sostituisci dati</span></td><td>Solo le nuove righe</td><td>Sostituisci tutte le righe della tabella esistente solo con le nuove righe.</td><td>Mantieni la struttura dello schema della tabella esistente, ma sostituisci tutti i dati solo con le nuove righe, rendendole l’insieme di dati completo.</td></tr></tbody></table>

## Configurare l’aggiornamento incrementale

Per configurare il flusso per l’utilizzo dell’aggiornamento incrementale, devi specificare le impostazioni sia nei passaggi di input che nei passaggi di output in cui vuoi usare questa opzione. Nella fase di input specifica la modalità di individuazione delle nuove righe da parte di Tableau Prep. Nel passaggio di output specifica la modalità di scrittura delle nuove righe nella tabella. Al momento dell’esecuzione del flusso, puoi selezionare un tipo di aggiornamento completo o incrementale.

> [!TIP]
> 
> **Suggerimento:** dopo aver configurato i passaggi di input e output per l’aggiornamento incrementale, puoi mantenere le configurazioni e riutilizzarle. Copia e incolla i passaggi per usarli in un altro punto del flusso corrente oppure, in Tableau Prep Builder, utilizza l’opzione Salva passaggi come flusso per salvare i passaggi selezionati in un file locale o sul server in modo da riutilizzare i passaggi in altri flussi. Per maggiori informazioni su come copiare, incollare o riutilizzare passaggi, consulta [Copiare fasi, azioni e campi](https://help.tableau.com/current/prep/it-it/prep_copy_reuse_steps.htm).

1. Nel riquadro di flusso seleziona il passaggio di input che desideri configurare per l’aggiornamento incrementale.
2. Nel riquadro Input della scheda Impostazioni, in Aggiornamento incrementale (sezione Imposta aggiornamento incrementale nelle versioni precedenti), configura le seguenti opzioni:
    
    - Seleziona Abilita aggiornamento incrementale (Abilita nelle versioni precedenti).
    - Campo di input (Identifica nuove righe utilizzando il campo nelle versioni precedenti): seleziona il campo che desideri aggiornare nei dati di input. A questo campo deve essere assegnato un tipo di dati Numero (intero), Data o Data e ora. Attualmente puoi selezionare un solo campo.
        
        **Nota**: puoi rimuovere o rinominare questo campo in un secondo momento nel flusso, purché il campo specificato in Campo di output (Nome campo nell’output nelle versioni precedenti) possa essere utilizzato per confrontare questo campo con l’output più recente al fine di trovare le nuove righe.
    - Output: seleziona l’output correlato all’input e che include il campo che verrà utilizzato per confrontare le righe.
    - Campo di output (Nome campo nell’output nelle versioni precedenti): seleziona il campo da utilizzare per confrontare gli ultimi valori elaborati nell’output del flusso con i valori nell’input per trovare le nuove righe. Questo campo deve avere lo stesso tipo di dati e lo stesso nome del campo specificato in Campo di input (Identifica nuove righe utilizzando il campo nelle versioni precedenti).
        
        ![Impostazioni della fase di input con la sezione Aggiornamento incrementale evidenziata. ](/tableau/current/it-it/prep/it-it/Img/prep_incremental_input.png)
    
    ### Aggiornamento incrementale con aggiunta
    
    L’aggiornamento incrementale cerca innanzitutto il valore massimo esistente del campo incrementale nell’output. Quindi, filtra le righe dall’input per aggiungere solo le righe con un valore superiore nel campo incrementale. Ad esempio:
    
    Tabella esistente:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 5</td><td>Riga 5</td></tr></tbody></table>
    
    Aggiungi nuove righe alla tabella in base a Col1:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 1</td><td>NewRow1</td></tr><tr><td>ID 6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 non viene aggiunto.
    - NewRow6 viene aggiunto.

## Configurare le opzioni di scrittura

Per completare la configurazione dell’aggiornamento incrementale, imposta Opzioni di scrittura per l’output in modo da specificare la modalità di scrittura delle nuove righe nelle tabelle. Per tutti gli output correlati al passaggio di input configurato è selezionata un’opzione di scrittura predefinita, ma puoi modificarla impostando un’opzione supportata.

Puoi inviare l’output delle righe in un file (solo Tableau Prep Builder), un’origine dati pubblicata o un database. Alcuni database presentano restrizioni o requisiti per i dati. Per maggiori informazioni sulle restrizioni e sui requisiti per i database, consulta [Salvare i dati di output del flusso in database esterni](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#save-flow-output-data--to-external-databases).

Per impostazione predefinita, gli output per le estrazioni .hyper locali o pubblicate sono impostati su Aggiungi alla tabella. Gli output per i tipi di file .csv sono impostati su Crea tabella.

1. Nel riquadro di flusso seleziona il passaggio di output che desideri configurare per l’aggiornamento incrementale.
2. Nella sezione Opzioni di scrittura del riquadro Output visualizza l’opzione di scrittura predefinita e apporta le modifiche necessarie.
    
    - Crea tabella: questa opzione consente di creare una nuova tabella o di sostituire la tabella esistente con il nuovo output.
    - Aggiungi alla tabella: questa opzione aggiunge i nuovi dati alla tabella esistente. Se la tabella non esiste già, al momento della prima esecuzione del flusso viene creata una nuova tabella e le esecuzioni successive aggiungeranno nuove righe a questa tabella. Non disponibile per i tipi di output .csv. Per maggiori informazioni sulle combinazioni di aggiornamento supportate, consulta [Opzioni di aggiornamento del flusso](#refresh-options).
    - Sostituisci dati (Tableau Prep Builder versione 2020.3.1 e successive e sul Web): questa opzione è disponibile quando desideri scrivere l’output in una tabella esistente in un database. Sostituisce i dati nella tabella del database con i dati del flusso, ma mantiene la struttura dello schema della tabella.
    
    ![Menu Salva output in con l’opzione Aggiungi alla tabella selezionata. ](/tableau/current/it-it/prep/it-it/Img/prep_incremental_output4.png)

## Eseguire il flusso

Puoi eseguire singoli flussi utilizzando l’aggiornamento incrementale in Tableau Prep Builder, sul Web o dalla riga di comando. Per informazioni sull’esecuzione del flusso dalla riga di comando, consulta [Eseguire il flusso con l’aggiornamento incrementale abilitato](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm#incremental-refresh).

Se è abilitato Data Management con Tableau Prep Conductor abilitato, puoi eseguire il flusso utilizzando l’aggiornamento incrementale tramite una pianificazione in Tableau Server o Tableau Cloud.

**Nota:** nella versione precedente, le opzioni di scrittura vengono impostate in Tableau Prep Builder e non possono essere modificate durante l’esecuzione del flusso in Tableau Server o Tableau Cloud. A partire da Tableau Server e Tableau Cloud versione 2020.4, puoi modificare il flusso direttamente sul Web. Per maggiori informazioni sull’utilizzo di Tableau Prep sul Web, consulta [Tableau Prep sul Web](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) nella Guida di Tableau Server.

Prima di poter eseguire il flusso utilizzando l’aggiornamento incrementale, devi eseguire un aggiornamento completo per creare l’origine dati di output nella posizione di output. Le esecuzioni successive del flusso potranno quindi utilizzare il processo di aggiornamento incrementale e recuperare ed elaborare solo le nuove righe, a meno che non manchino i dati di configurazione dell’aggiornamento incrementale o non venga rimosso l’output esistente.

Per eseguire un aggiornamento completo, seleziona Aggiornamento completo dal pulsante del menu a discesa in alto o nel riquadro Output oppure fai clic sul pulsante Esegui flusso sul flusso.

- Per eseguire il flusso in Tableau Prep utilizzando l’aggiornamento incrementale, seleziona Aggiornamento incrementale da una delle seguenti posizioni:
    - Nel menu superiore, fai clic sull’opzione a discesa del pulsante Esegui.
        
        ![Finestra che consente di scegliere tra aggiornamento completo e incrementale, con l’aggiornamento incrementale evidenziato.](/tableau/current/it-it/prep/it-it/Img/prep_incremental_run_menu.png)
    - Nel riquadro Output, fai clic sull’opzione a discesa del pulsante Esegui flusso.
        
        ![Finestra di dialogo che presenta le opzioni “Aggiornamento completo” e “Aggiornamento incrementale” per l’esecuzione di un flusso di dati.](/tableau/current/it-it/prep/it-it/Img/prep_incremental_run_button.png)
    - Nel riquadro di flusso, fai clic sull’opzione a discesa del pulsante Esegui accanto al passaggio di output.
        
        ![Finestra di dialogo con opzioni per creare una tabella utilizzando l’aggiornamento completo o l’aggiornamento incrementale.](/tableau/current/it-it/prep/it-it/Img/prep_incremental_run_menu_flow.png)
    
    Se un input per cui è abilitato l’aggiornamento incrementale è associato a più output, tali output devono essere eseguiti insieme e devono utilizzare lo stesso tipo di aggiornamento. Quando esegui l’aggiornamento in Tableau Prep, viene visualizzata una finestra di dialogo che indica che è necessario eseguire entrambi gli output insieme.
    
    ![Finestra di dialogo Esegui flusso (Aggiornamento incrementale) con una tabella contenente Output e Tipo di aggiornamento e il pulsante Esegui flusso.](/tableau/current/it-it/prep/it-it/Img/prep_incremental_warning1.png)