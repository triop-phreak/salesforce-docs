---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73406a8bc60ecfc657d088ed95d3bb25b8fe6c28e00b11e817b66be1d3af932a
title: Modificare le origini dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 370fa76a9f907c296380b1c97b1e2cd096377dd99df6d9cd2783228e1a3b7996
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Modificare le origini dati

Per migliorare la funzionalità della cartella di lavoro, modifica l’origine dati su cui è basata.Modificando l’origine dati, puoi eseguire varie attività, come l’aggiunta di tabelle tramite un’operazione di join.Per informazioni dettagliate sulle attività di modifica più comuni, consulta queste risorse:

- **Aggiungere tabelle ai dati**: scopri come [combinare più tabelle](https://help.tableau.com/current/pro/desktop/it-it/relate_tables.htm) nella tua origine dati per ottenere informazioni dettagliate complete ed effettuare analisi più informate.
- **Connettersi a una query SQL personalizzato (Tableau Desktop)**: scopri come [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/public/desktop/it-it/customsql.htm) e sfruttare la potenza di SQL per estrarre e manipolare i dati in base a specifiche esigenze.
- **Utilizzare una stored procedure (Tableau Desktop)**: ottieni informazioni dettagliate sull’[Usare una procedura archiviata](https://help.tableau.com/current/public/desktop/it-it/connect_basic_stored_procedures.htm), che ti consente di eseguire insiemi predefiniti di azioni o calcoli sui dati.

## Come modificare l’origine dati

1. Nel menu Dati di un qualsiasi foglio di lavoro, seleziona un’origine dati.
2. Seleziona Modifica origine dati.
3. Nella pagina Origine Dati, apporta le modifiche all’origine dati.La tabella di dati viene aggiornata con i dati della nuova origine dati.

![Connessione a un’origine dati in Tableau.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_1.01.png)

  

## Spostarsi nella griglia dati

All’interno della pagina Origine dati sono disponibili le opzioni per analizzare e visualizzare i dati.Una di queste opzioni è l’ordinamento, che ti consente di organizzare i dati in modo strutturato.Ordinando colonne e righe, puoi facilmente organizzare e dare un senso alle informazioni disponibili.

### Ordinare le colonne

Ordinare le colonne è un modo semplice ed efficiente per mettere ordine nei dati.Che tu preferisca ordinarli in base alla tabella o all’origine dati, il processo è semplice.Nella griglia è possibile ordinare le colonne accedendo all’elenco a discesa Ordina campi e selezionando l’opzione di ordinamento desiderata.

![Menu a discesa che mostra le opzioni di ordinamento dell’origine dati.](/tableau/current/it-it/public/desktop/it-it/Img/grid_sort_columns.png)

**Nota:** quando alcune attività provocano l’aggiunta di nuove colonne alla griglia, è possibile che si verifichi uno stato di ordinamento modificato.

### Ordinare le righe

Per disporre le righe in un ordine specifico, è sufficiente utilizzare il pulsante di ordinamento.Fai clic una volta per ordinare le righe in ordine crescente.Per ordinarle in ordine decrescente, fai clic una seconda volta sul pulsante di ordinamento.Per rimuovere la selezione, fai nuovamente clic sul pulsante di ordinamento.

![Elenco a discesa di nomi di clienti, ordinati alfabeticamente in ordine crescente.](/tableau/current/it-it/public/desktop/it-it/Img/grid_sort_rows.png)

## Modificare e reimpostare i nomi campo

In Tableau è fondamentale avere nomi di colonna (campo) chiari e significativi per rendere più efficaci l’analisi e la visualizzazione dei dati.

### Rinominare un campo

Per rinominare un campo in Tableau:

1. Individua il campo di cui desideri modificare il nome.
2. Fai doppio clic sul nome corrente.
3. Immetti il nuovo nome per il campo.
4. Premi INVIO o fai clic all’esterno del campo per salvare le modifiche.

![Nome cliente ordinato in ordine crescente.](/tableau/current/it-it/public/desktop/it-it/Img/grid_rename_column.png)

### Reimpostare i nomi

Se hai apportato modifiche a un nome campo e desideri ripristinare il nome originale, Tableau fornisce un’opzione di reimpostazione.

1. Fai clic sul menu a discesa del campo.
2. Seleziona **Reimposta nome**.

Verrà ripristinato il nome originale come specificato nei dati sottostanti.

![Menu a discesa con l’opzione Reimposta nome selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/grid_reset_name.png)

### Ripristinare le modifiche automatiche del nome

Il comando Ripristina consente di reimpostare tutti i nomi di campo che sono stati modificati automaticamente dall’ottimizzazione dell’assegnazione dei nomi in Tableau.Per maggiori informazioni, consulta [Ottimizzazione del rilevamento del tipo di campo e dell’assegnazione dei nomi](https://help.tableau.com/current/public/desktop/it-it/data_clean_adm.htm).

### Creare calcoli

I calcoli ti consentono di eseguire complesse manipolazioni dei dati e ottenere nuove informazioni dall’insieme di dati esistente.Tableau offre tre tipi principali di calcoli:

- Espressioni di base
- Espressioni Level of Detail (LOD)
- Calcoli tabella

Per assistenza sulla scelta del calcolo da utilizzare, consulta [Scelta del tipo di calcolo corretto](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_understand_which.htm).

Puoi creare calcoli, gruppi o contenitori in base ai campi esistenti nell’origine dati.Per iniziare, fai clic sulla freccia del menu a discesa della colonna e seleziona una delle opzioni.

**Nota:** se crei un calcolo aggregato, i valori mostrati nella griglia non saranno significativi fino a quando il calcolo non viene utilizzato nel contesto del livello di dettaglio della vista.

![Un menu a discesa mostra l’opzione selezionata per la creazione di un campo calcolato.](/tableau/current/it-it/public/desktop/it-it/Img/grid_calcs_groups_bins.png)

### Visualizzare i dati dell’estrazione

Quando si utilizza Connettore dati Web, è possibile visualizzare i dati estratti nella griglia.Sono inclusi i calcoli di sola estrazione come MEDIAN.È importante notare che in modalità Estrazione, l’ordine delle righe nell’origine dati potrebbe essere diverso dall’ordine delle righe in modalità live.

![Visualizzazione che mostra l’estrazione dei calcoli per la mediana delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/grid_extract.png)

### Copiare i valori

Per copiare i valori nella griglia, procedi come segue.

1. Seleziona i valori desiderati.
2. Fai clic con il pulsante destro del mouse sui valori selezionati.
3. Seleziona **Copia** dal menu.

## Esaminare la semantica

Utilizza la griglia dei metadati in Tableau per analizzare e modificare la semantica dell’origine dati.La griglia offre un modo per valutare le colonne nei dati e i rispettivi tipi di dati.Puoi eseguire attività di gestione di routine come rinominare le colonne, nasconderle, cambiare i tipi di dati e modificare il ruolo geografico di una colonna.

**Nota:** nel caso di origini dati cubo (multidimensionali), le attività specifiche di gestione della semantica possono essere diverse.

### Vista della semantica predefinita

Dopo aver configurato correttamente l’origine dati, le informazioni verranno visualizzate nella griglia.In caso di connessione a un’origine dati cubo (multidimensionale), i dati verranno presentati automaticamente.La vista predefinita può essere diversa per tipi di origini dati alternativi come Salesforce o le estrazioni dati Tableau.

### Esaminare la semantica

La griglia dei metadati mostra le colonne dell’origine dati sotto forma di righe, fornendo informazioni essenziali su ciascuna colonna.Tali informazioni includono il tipo di dati della colonna, il nome campo in Tableau e il nome campo remoto.

### Gestire la semantica

A seconda del tipo di dati a cui sei connesso, puoi eseguire attività quali nascondere più colonne contemporaneamente o rinominare rapidamente le colonne.

## Modificare la posizione dell’origine dati in una cartella di lavoro

Mentre lavori con i dati nella cartella di lavoro, potrebbe arrivare il momento in cui è necessario modificare la posizione dell’origine dati.Se il nome o la posizione dell’origine dati è cambiata o se desideri applicare l’analisi a un’origine dati simile, questa sezione ti guiderà attraverso il processo di reindirizzamento della cartella di lavoro nella posizione corretta senza perdere nulla del tuo lavoro.

### Modificare la posizione di un’origine dati

1. Fai clic con il pulsante destro del mouse sull’origine dati da modificare nel riquadro Dati.
2. Dal menu scegli **Modifica connessione**.
3. Nella finestra di dialogo Modifica connessione sono disponibili due opzioni:
    - Passa alla nuova posizione dell’origine dati esplorando il file system del computer.
    - Seleziona una nuova origine dati facendo clic sul pulsante **Sfoglia** e scegliendo un file diverso.
4. Dopo aver selezionato la nuova posizione o origine dati, seleziona **OK** per salvare le modifiche.

![Finestra di Tableau che mostra una connessione a un file di Microsoft Excel.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_201.png)

## Sostituire i riferimenti ai campi

Quando sostituisci un’origine dati, tutti i fogli di lavoro della cartella di lavoro che utilizzavano quella originale, ora fanno riferimento alla nuova origine dati.Se tuttavia la nuova origine dati non contiene gli stessi nomi campo di quella originale, i campi non validi vengono contrassegnati con un punto esclamativo.Per risolvere il problema, sostituisci i riferimenti di questi campi.

Supponiamo di avere una cartella di lavoro connessa a un’origine dati che include un campo denominato “Nome cliente”.Decidi di sostituire l’origine dati e uno dei relativi nomi campo è “Nome”.In questo caso, il campo “Nome cliente” verrà comunque visualizzato nel riquadro Dati, ma sarà contrassegnato come non valido.

Per rendere nuovamente valido il campo, puoi sostituirne i riferimenti.In altre parole, puoi mappare il campo non valido a un campo valido nella nuova origine dati.In questo caso, mappa “Nome cliente” a “Nome”.

![Campi di un’origine dati.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_501.png)

### Sostituire i riferimenti ai campi

1. Fai clic con il pulsante destro del mouse (oppure Control-clic su un Mac) sul campo non valido nel riquadro Dati.
2. Seleziona **Sostituisci riferimenti**.
3. Nella finestra di dialogo Sostituisci riferimenti, scegli un campo della nuova origine dati che corrisponde al campo non valido.

![Menu di scelta rapida del campo con l’opzione per la sostituzione dei riferimenti.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_502.png)

## Rinominare l’origine dati

Quando stabilisci una connessione a un’origine dati in Tableau Desktop, ti verrà chiesto di assegnarle un nome.Questo nome viene utilizzato per identificare l’origine dati in Tableau e può essere utile in presenza di più origini dati in una singola cartella di lavoro.Ti consente di tenere traccia dei dettagli specifici di ciascuna connessione.

### Rinominare un’origine dati

1. Vai al menu Dati.
2. Seleziona **Rinomina**.

Denominando le connessioni in modo appropriato, puoi facilmente distinguere tra diverse origini dati e gestirle in modo efficiente.Inoltre, puoi esaminare le proprietà di una connessione selezionando un’origine dati nel menu Dati e quindi selezionando **Proprietà**.

![Opzioni di modifica della connessione nel riquadro dell’origine dati.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_401.png)

## Duplicare l’origine dati (Tableau Desktop)

Puoi apportare modifiche a un’origine dati, ad esempio aggiungere più tabelle, nascondere e mostrare campi o impostare campi predefiniti.Queste modifiche, influiscono su tutti i fogli che utilizzano l’origine dati.Puoi duplicare l’origine dati in modo da apportare le modifiche senza influire sui fogli esistenti.Per duplicare un’origine dati in Tableau Desktop, procedi come segue:

1. Apri la cartella di lavoro in Tableau Desktop.
2. Vai al menu Dati nella parte superiore dello schermo.
3. Seleziona l’origine dati da duplicare.
4. Dal menu a discesa scegli **Duplica**.

**Nota:** dopo aver duplicato un’origine dati, al nome del duplicato verrà aggiunta l’indicazione “copia”.In tal modo, è possibile distinguere tra l’origine originale e quella duplicata.

![Duplicazione di un’origine dati e suo trascinamento su un canvas.](/tableau/current/it-it/public/desktop/it-it/Img/howto_connect_img_301.png)