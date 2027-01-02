---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e8c771049151881ddcfd3883f60232c6e8f2897468aa218ea2c6326ffba6ea1
title: Creare e utilizzare parametri nei flussi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_parameters.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 458e80a9ea1fc1cd355a6a3acefcc080a201d53c7ca77cee6f9e543837919d2b
description: Create and use parameters in Tableau Prep flows.
products:
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Creare e utilizzare parametri nei flussi

_Supportato in Tableau Prep Builder versione 2021.4.1 e successive e sul web in Tableau Cloud e Tableau Server versione 2021.4 e successive_

**Nota**: il contenuto di questo argomento si applica all’authoring dei flussi in Tableau Prep Builder e sul Web, se non diversamente specificato. Per maggiori informazioni sulla creazione di flussi sul web, consulta Tableau Prep sul web nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

Se riutilizzi spesso i flussi utilizzando dati diversi con lo stesso schema, puoi creare e applicare parametri utente ai flussi per passare facilmente da uno scenario all’altro. Un parametro è un valore segnaposto globale come un numero, un valore di testo o un valore booleano che può sostituire un valore costante in un flusso.

Invece di creare e gestire più flussi, ora puoi creare un solo flusso e utilizzare i parametri per eseguire il flusso con i tuoi diversi insiemi di dati. Ad esempio, puoi creare un parametro per varie regioni di vendita, quindi applicare un valore di parametro al percorso del file di input per eseguire il flusso utilizzando solo i dati relativi a tale regione.

![Tableau Prep Builder con la finestra di dialogo “Crea parametro” aperta. Viene creato un parametro denominato “Regioni”.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_add.png)

A partire da Tableau Prep Builder e Tableau Cloud versione 2023.2, puoi anche aggiungere parametri di sistema al nome dell’output del file o dell’origine dati pubblicata per aggiungere automaticamente un timestamp ogni volta che esegui il flusso.

![Aggiungi parametri di sistema al nome dell’output del file o dell’origine dati pubblicata per aggiungere automaticamente un timestamp ogni volta che esegui il flusso.](/tableau/current/it-it/prep/it-it/Img/prep_system_parameters.png)

## Dove posso applicare i parametri?

I parametri utente possono essere applicati a nomi di file, percorsi, nomi di tabelle, espressioni di filtro e campi calcolati, a seconda del tipo di fase. A partire dalla versione 2022.1.1, puoi anche includere valori di override dei parametri durante l’esecuzione di flussi tramite l’API REST. Per ulteriori informazioni, consulta [Metodi di flusso](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) nella Guida dell’API REST di Tableau.

I parametri di sistema (versione 2023.2 e successive) possono essere applicati ai nomi degli output per i tipi di output di file e origini dati pubblicate.

Nella tabella seguente sono elencate le posizioni in cui è possibile applicare i parametri per ogni tipo di fase.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tipo di fase</th><th>Posizione del parametro</th></tr><tr><td>Input</td><td><p>Parametri utente:</p><ul><li>Connessione a file: utilizza i parametri nel nome o nel percorso del file</li><li>Connessione a database: utilizza i parametri per il nome della tabella e in SQL personalizzato</li><li>Editor di espressioni: filtri</li></ul></td></tr><tr><td>Output</td><td><p>Parametri utente o di sistema:</p><ul><li>Output su file: applica i parametri utente al nome del file o al percorso del file e, a partire dalla versione 2022.1.1, al nome del foglio di lavoro di Microsoft Excel. Applica i parametri di sistema al nome del file.</li><li>Output su server: applica i parametri utente o di sistema al nome dell’origine dati pubblicata</li><li>Output su database: applica i parametri utente al nome della tabella e, a partire dalla versione 2022.1.1, agli script SQL eseguiti prima o dopo la scrittura dell’output del flusso in un database.</li></ul></td></tr><tr><td>Pulisci, Nuove righe, Pivot, Join, Unificazione</td><td><p>Parametri utente:</p><ul><li>Editor di espressioni: filtri e valori dei campi calcolati</li></ul></td></tr><tr><td>Aggrega</td><td><p>Parametri utente:</p><ul><li>Editor di espressioni: filtri</li></ul></td></tr><tr><td>Script</td><td><p>Parametri utente:</p><ul><li>Editor di espressioni: filtri e valori dei campi calcolati</li></ul></td></tr><tr><td>Previsione</td><td><p>Parametri utente:</p><ul><li>Editor di espressioni: filtri e valori dei campi calcolati</li></ul></td></tr></tbody></table>

## Creare i parametri utente

I parametri utente sono specifici del flusso in cui vengono utilizzati. Puoi creare i parametri dal menu superiore, quindi definire i valori applicabili. Puoi anche definire parametri che accettino tutti i valori, il che significa che qualsiasi utente del flusso può immettere qualsiasi valore durante l’esecuzione del flusso.

È possibile rendere i valori dei parametri di flusso obbligatori o facoltativi. Durante l’esecuzione del flusso, agli utenti viene richiesto di immettere i valori dei parametri. I valori dei parametri obbligatori devono essere inseriti prima che l’utente possa eseguire il flusso. È possibile immettere valori di parametro opzionali o accettare il valore corrente (predefinito). I valori dei parametri vengono quindi applicati all’esecuzione del flusso ovunque venga utilizzato il parametro.

**Nota**: per eseguire o pianificare flussi che includono parametri in Tableau Server o Tableau Cloud, l’amministratore deve abilitare le impostazioni Parametri del flusso sul server. Per maggiori informazioni, consulta **Creare e interagire con i flussi sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/web_author_flows.htm#flow-parameters) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/web_author_flows.htm#flow-parameters).

1. Dal menu superiore fai clic sull’icona Parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png), quindi su Crea parametro.
    
    ![Finestra di dialogo “Crea un parametro” con la descrizione “Definisci le variabili che gli utenti possono specificare durante l'esecuzione di flussi su Tableau Prep Builder o sul Web”. Il pulsante “Crea parametro” è selezionato.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_create.png)
2. Nella finestra di dialogo Crea parametro immetti un nome e una descrizione (facoltativa). Il nome del parametro deve essere univoco. Questo è il valore che viene mostrato nell’interfaccia utente quando si aggiunge un parametro.
    
    Se includi una descrizione, gli utenti possono visualizzare queste informazioni al passaggio del mouse (a partire dalla versione 2022.1.1) nell’elenco dei parametri e dove vengono utilizzati i parametri.
    
    ![Si apre la finestra di dialogo “Crea parametro” e viene creato un parametro denominato “Regioni”. La descrizione è “Regioni di vendita”, il tipo di dati è “Stringa” e il valore corrente è “Sud”. I valori consentiti sono impostati su “Elenco”. La casella “Richiedi selezione in fase di esecuzione” è selezionata. ](/tableau/current/it-it/prep/it-it/Img/prep_parameters_create2.png)
3. Seleziona uno dei seguenti tipi di dati. I valori dei parametri devono corrispondere al tipo di dati selezionato.
    - Numero (intero o decimale)
    - Stringa
    - Booleano
4. Specifica i valori consentiti. Sono i valori che gli utenti possono immettere nel parametro.
    - Tutto: questa opzione consente agli utenti di digitare qualsiasi valore per il parametro, anche durante l’esecuzione del flusso.
        
        **Nota**: l’utilizzo di questa opzione per i parametri che possono essere utilizzati nelle fasi di input e output può rappresentare un rischio per la sicurezza. Ad esempio, le query SQL personalizzate che consentono l’immissione di qualsiasi valore possono esporre le risorse di dati ad attacchi SQL injection.
    - Elenco: immetti un elenco di valori tra cui gli utenti possono scegliere quando applicano il parametro. Per immettere più valori, premi **INVIO** dopo ogni voce.
5. (facoltativo) Seleziona Richiedi selezione in fase di esecuzione (Richiedi valore in fase di esecuzione nelle versioni precedenti). Questo rende il parametro obbligatorio. L’utente deve immettere un valore durante l’esecuzione o la pianificazione del flusso.
6. Immetti un valore corrente. Questo è un valore obbligatorio e opera come valore predefinito per il parametro.
    - Tutto: immetti un valore.
    - Elenco: Tableau utilizza il primo valore nell’elenco. Utilizza l’opzione a discesa per modificarlo.
    - Booleano: seleziona True o False.
7. Fai clic su OK per salvare il parametro.

### Modificare il valore predefinito del parametro utente

Quando crei un parametro utente, devi specificare un valore corrente (predefinito). Se un parametro è incluso in un flusso, questo valore viene utilizzato per:

- Eseguire query SQL personalizzate definite in una fase di input.
- Compilare i parametri facoltativi che non sono specificati in fase di esecuzione.
- Sostituire il parametro come valore statico nelle fasi salvate (versione 2022.1.1 e successive).
- Sostituire il parametro come valore statico nei percorsi dei file durante la pubblicazione di flussi con insiemi di dati compressi.

Puoi modificare il valore in qualsiasi momento. Dal menu superiore è possibile modificare il parametro o utilizzare il pulsante Imposta nell’elenco dei parametri. Dall’interno del flusso, puoi utilizzare il pulsante Imposta ovunque venga applicato il parametro. Quando si esegue questa operazione, viene reimpostato il valore corrente (predefinito) del parametro ovunque venga utilizzato il parametro, anche nelle query SQL personalizzate.

#### Modificare i parametri utente

1. Dal menu superiore, fai clic sull’icona Parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png).
2. Fai clic su Modifica parametro.
3. Nella finestra di dialogo Modifica parametro apporta le modifiche, quindi fai clic su OK.
    
    ![Si apre la finestra di dialogo “Modifica parametro” e viene modificato un parametro denominato “Regioni”. La descrizione è “Regioni di vendita”, il tipo di dati è “Stringa” e il valore corrente è “Centrale”. I valori consentiti sono impostati su “Elenco”. La casella “Richiedi selezione in fase di esecuzione” è selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_edit2.jpg)

#### Reimpostare i valori predefiniti dei parametri utente

Per ripristinare rapidamente il valore predefinito del parametro, utilizza il pulsante Imposta. Il pulsante mostra un conteggio che indica il numero di posizioni nel flusso in cui viene utilizzato il parametro.

Per evidenziare i passaggi nel flusso che utilizzano il parametro, fai clic su Vista nel flusso nella finestra di dialogo del parametro. Se è presente un solo punto in cui viene utilizzato il parametro, verrai indirizzato direttamente a tale fase con il riquadro del profilo aperto.

1. Esegui una di queste operazioni:
    - Dal menu superiore, seleziona l’icona Parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png). Utilizza questa opzione per reimpostare i valori dei parametri usati in qualsiasi punto del flusso o quando utilizzati nei filtri e nei campi calcolati.
        
        ![Si apre la finestra di dialogo “Parametro” e la descrizione “Stringa qualsiasi” è “CoffeeChain”. L'opzione “Visualizza nel flusso” mostra che esiste in 4 flussi. La descrizione di “Elenco stringhe” è “Nord” e l'opzione “Visualizza nel flusso” mostra che esiste in 5 flussi.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_edit3.jpg)
    - Seleziona il parametro nel punto in cui viene applicato nel flusso. Puoi utilizzare questa opzione per i parametri usati in nomi di file, percorsi di file, nomi di tabelle, SQL personalizzato e script precedenti e successivi a SQL.
        
        ![Una finestra di dialogo con la Regione impostata su Centrale.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_set2.png)
2. Selezionare o immettere il valore del parametro.
3. Seleziona Imposta per applicare la modifica.

## Applicare parametri al flusso

Dopo aver creato i parametri utente, puoi applicarli in vari punti del flusso, a seconda del tipo di fase. Quando il flusso viene eseguito, i valori dei parametri vengono applicati a tale flusso per produrre l’output per lo scenario di dati specifico.

I parametri di sistema (versione 2023.2 e successive) vengono generati automaticamente quando esegui il flusso. Basta applicarli al nome della fase di output: a ogni esecuzione del flusso, il parametro verrà aggiornato dinamicamente con la data o l’ora di inizio dell’esecuzione del flusso.

### Applicare parametri alle fasi di input

In una fase di input è possibile utilizzare i parametri utente per sostituire un nome file, sezioni del percorso del file, il nome di una tabella del database o quando si utilizza SQL personalizzato.

#### Nome del file o percorso del file

_Questa opzione non è disponibile durante la modifica o l’authoring di flussi sul Web._

Puoi includere i parametri utente nel percorso del file con alcune eccezioni. A partire dalla versione 2022.1.1, puoi anche visualizzare un’anteprima dei valori dei parametri.

**Eccezioni**

- A partire dalla versione 2022.1.1, puoi pianificare ed eseguire flussi sul Web che includono parametri nel percorso del file di input. Se utilizzi una versione precedente, esegui i flussi in Tableau Prep Builder o dalla riga di comando.
- Per includere i parametri nel percorso del file durante la pubblicazione di flussi sul Web, è necessaria una connessione diretta al file. In caso contrario, il parametro viene convertito in un valore statico utilizzando il valore Corrente.
    
    **Nota**: le connessioni dirette ai file richiedono che i percorsi dei file siano inclusi nell’elenco consentiti dell’organizzazione. Per maggiori informazioni, consulta [Inserire i percorsi di input e output in un elenco consentiti](https://help.tableau.com/current/server/it-it/prep_conductor_configure_network_shares.htm) nella Guida di Tableau Server.

**Applicare un parametro utente a un nome di file o a un percorso**

1. Nella scheda Impostazioni, nel percorso del file, posiziona il cursore nella posizione in cui desideri aggiungere il parametro.
2. Seleziona l’icona dei parametri ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona il parametro.
    
    ![Viene selezionata la scheda “Impostazioni” e viene scelta l’icona “Parametro”. Le opzioni elencate sono “Regioni” e “Anno di vendita”](/tableau/current/it-it/prep/it-it/Img/prep_parameters_file2.png)
3. Visualizza un’anteprima del valore del parametro. Il valore corrente (predefinito) viene mostrato nell’anteprima. Ti verrà chiesto di selezionare o inserire il valore del parametro quando esegui il flusso.
    
    ![Viene selezionata la scheda “Impostazioni” e vengono visualizzati i dettagli della connessione, inclusa la posizione del file.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_file_preview.jpg)

#### Tabella di database

Quando si utilizzano parametri utente nei nomi delle tabelle, il parametro deve essere l’intero nome della tabella. L’utilizzo di parametri per parti di un nome di tabella non è attualmente supportato.

**Nota**: l’utilizzo di un parametro per un nome di tabella in una connessione di input di Google BigQuery non è ancora supportato.

1. Nella scheda Impostazioni, nel campo Tabella, fai clic sul menu a discesa.
2. Seleziona Usa parametro, quindi seleziona il parametro dall’elenco.
    
    ![Il campo Tabella elenca i possibili resi.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_table.png)

#### SQL personalizzato

1. Nel riquadro Connessioni fai clic su SQL personalizzato.
2. Nella scheda SQL personalizzato digita o incolla la query nella casella di testo.
3. Seleziona l’icona dei parametri ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona il parametro.
    
    ![È selezionata la scheda “SQL personalizzato”, che mostra un editor di query SQL con la query “SELECT \* FROM \[dbo\]. \[Ordini\] WHERE \[Ordini\]." ](Img/prep_parameters_CustomSQL.png)
4. Seleziona Esegui per eseguire la query. Non verrà richiesto di inserire il valore del parametro finché non esegui il flusso. La query verrà invece eseguita inizialmente utilizzando il valore corrente del parametro.
    
    **Nota**: se il parametro viene utilizzato altrove nel flusso e il valore corrente viene reimpostato, tale modifica può influire sulla query.

### Applicare parametri utente alle fasi di output

In una fase di output è possibile applicare i parametri utente nelle seguenti posizioni:

- Nome file
- Sezioni del percorso del file
- Nome dell’origine dati pubblicata
- Nome della tabella di database
- Nome del foglio di lavoro di Microsoft Excel (versione 2022.1.1 e successive)
- Script SQL personalizzati eseguiti prima o dopo la scrittura dei dati di output del flusso in un database (versione 2022.1.1 e successive)

#### Nome del file o percorso del file

_Questa opzione di output non è disponibile durante la creazione o la modifica di flussi sul Web_

1. Nel riquadro Output seleziona File dell’elenco a discesa Salva output in.
2. Nel campo Nome o Posizione fai clic sull’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona il parametro.
    
    Per il percorso del file, posiziona il cursore nella posizione in cui desideri aggiungere il parametro.
    
    ![La finestra di dialogo “Salva output in” è impostata su “File”.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_output_file_name2.png)
    
    Quando esegui il flusso, ti verrà richiesto di immettere i valori dei parametri.

#### Nome dell’origine dati pubblicata

1. Nel riquadro Output, nell’elenco a discesa Salva output in, seleziona Origine dati pubblicata.
2. Nel campo Nome fai clic sull’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona il parametro.
    
    ![Si apre la finestra di dialogo “Salva output in”. È stata scelta l'icona “Parametro” e il menu per scegliere il parametro è aperto. ](/tableau/current/it-it/prep/it-it/Img/prep_parameters_output_pds_name.png)
    
    Quando esegui il flusso, ti verrà richiesto di immettere i valori dei parametri.

#### Tabella del database e SQL personalizzato prima e dopo

1. Nella scheda Output, nell’elenco a discesa Salva output in, seleziona Tabella di database.
2. Nel campo Tabella seleziona Usa parametro, quindi seleziona il parametro dall’elenco.
    
    ![La finestra di dialogo “Salva output in” è impostata su “Tabella di database”. Si apre l'opzione Tabella ed è selezionata la voce “Usa parametro”.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_output_table_name.png)
3. (Facoltativo) Fai clic sulla scheda SQL personalizzato. A partire dalla versione 2022.1.1, è possibile inserire uno script SQL con parametri da eseguire prima e dopo la scrittura dei dati nella tabella. Per includere un parametro, fai clic su Inserisci parametro e seleziona il parametro.
    
    Per maggiori informazioni sull’utilizzo degli script SQL durante la scrittura dell’output in un database, consulta [Salvare i dati di output del flusso in database esterni](https://help.tableau.com/current/prep/it-it/prep_save_share.htm#write_to_DB).
    
    **Nota**: i parametri utilizzati negli script SQL devono essere eliminati manualmente. Per maggiori informazioni, consulta [Eliminare manualmente i parametri utente](#delete_earlier_version).
    
    ![L'opzione "Salva output in" è impostata su “Tabella di database”. Viene selezionata la scheda “SQL personalizzato” e viene inserito un parametro.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_before_after_sql.jpg)
    
    Quando esegui il flusso, ti verrà richiesto di immettere i valori dei parametri.

### Applicare parametri di sistema alle fasi di output

In una fase di output è possibile applicare parametri di sistema di data e ora nelle seguenti posizioni:

- Nome file
- Nome dell’origine dati pubblicata

#### Nome file

_Questa opzione di output non è disponibile durante la creazione o la modifica di flussi sul Web_

1. Nel riquadro Output seleziona File dell’elenco a discesa Salva output in.
2. Nel campo Nome fai clic sull’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona dai seguenti parametri per la data o l’ora di esecuzione. Puoi combinare più parametri di sistema per creare qualsiasi timestamp di cui hai bisogno.
    
    **Data di esecuzione**
    
    - Data: AAAA-MM-GG, AAAAMMGG, GG-MM-AAAA
    - Mese: Nome del mese, Numero del mese
    - Numero della settimana
    - Numero del trimestre
    - Numero dell’anno
    
    Ora di esecuzione
    
    - AAAA-MM-GG\_HH-MM-SS (24 ore)
    - AAAAMMGG\_HHMMSS (24 ore)
    
    Quando esegui il flusso, Tableau Prep applica l’ora di inizio dell’esecuzione del flusso utilizzando il fuso orario locale o il fuso orario del server.

#### Nome dell’origine dati pubblicata

1. Nel riquadro Output, nell’elenco a discesa Salva output in, seleziona Origine dati pubblicata.
2. Nel campo Nome fai clic sull’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e seleziona dai seguenti parametri per la data o l’ora di esecuzione. Puoi combinare più parametri di sistema per creare qualsiasi timestamp di cui hai bisogno.
    
    **Data di esecuzione**
    
    - Data: AAAA-MM-GG, AAAAMMGG, GG-MM-AAAA
    - Mese: Nome del mese, Numero del mese
    - Numero della settimana
    - Numero del trimestre
    - Numero dell’anno
    
    Ora di esecuzione
    
    - AAAA-MM-GG\_HH-MM-SS (24 ore)
    - AAAAMMGG\_HHMMSS (24 ore)
    
    Quando esegui il flusso, Tableau Prep applica l’ora di inizio dell’esecuzione del flusso utilizzando il fuso orario locale o il fuso orario del server.

### Applicare parametri utente per filtrare i calcoli

I parametri utente possono essere utilizzati per filtrare i dati in tutto il flusso. Filtra il tuo insieme di dati nella fase di input o applica i parametri di filtro a livello di fase o valore del campo. Ad esempio, utilizza un parametro di filtro per immettere solo i dati per una regione specifica o filtra i dati in una fase per un reparto specifico.

**Nota**: a partire dalla versione 2022.1, puoi utilizzare i comandi Copia e Incolla per riutilizzare i calcoli dei filtri con parametri in altri flussi quando lo stesso parametro esiste con lo stesso nome e tipo di dati.

1. Nella fase di input o nella barra degli strumenti del riquadro del profilo fai clic su Filtra valori. Per aggiungere un parametro di filtro a un campo, dal menu Altre opzioni ![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) seleziona Filtri > Calcolo.
2. Nell’editor di calcolo Aggiungi filtro digita il nome del parametro per selezionarlo dall’elenco (il parametro è visualizzato in viola), quindi fai clic su Salva per salvare il filtro.
    
    ![Finestra di dialogo “Aggiungi filtro” con il calcolo "\[Regione\]=\[Regioni\]".](Img/prep_parameters_filter.png)
    
    Quando esegui il flusso, ti verrà richiesto di immettere i valori dei parametri.

### Applicare parametri utente ai campi calcolati

Utilizza i parametri utente per sostituire i valori costanti nei calcoli che utilizzi in tutto il flusso. Puoi applicare i parametri di calcolo a livello di fase o di valore del campo.

**Nota**: a partire dalla versione 2022.1, puoi utilizzare i comandi Copia e Incolla per riutilizzare i calcoli dei filtri con parametri in altri flussi quando lo stesso parametro esiste con lo stesso nome e tipo di dati.

1. Dalla barra degli strumenti nel riquadro del profilo fai clic su Crea campo calcolato. Per aggiungere un parametro a un calcolo su un campo, dal menu Altre opzioni ![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) seleziona Crea campo calcolato > Calcolo personalizzato.
2. Nell’editor di calcolo Aggiungi campo inserisci il calcolo, digita il nome del parametro per selezionarlo dall’elenco, quindi fai clic su Salva per salvare il calcolo.
    
    ![Si apre la finestra di dialogo “Aggiungi campo”. Il “Nome campo” è “Nell'anno di vendita?” L'area di calcolo mostra la formula YEAR(\[Data ordine\]) = \[anno di vendita\]. La finestra di dialogo conferma la validità del calcolo e restituisce l'anno di una data specificata come numero intero. ](Img/prep_parameters_calc.png)
    
    Quando esegui il flusso, ti verrà richiesto di immettere i valori dei parametri.

## Eliminare i parametri utente

Per eliminare i parametri utente che non sono più necessari, fai clic su Elimina parametro nella finestra di dialogo Modifica parametro. Verrà rimossa qualsiasi istanza del parametro utilizzato in tutto il flusso, che verrà sostituito con il valore corrente del parametro. Questa azione non può essere annullata.

**Nota**: le opzioni per eliminare i parametri in un flusso variano a seconda della versione. Utilizza le istruzioni seguenti per la versione 2022.1 e successive. Utilizza [Eliminare manualmente i parametri utente](#delete_earlier_version) per le versioni precedenti e per eliminare i parametri utilizzati negli script SQL personalizzati eseguiti prima o dopo la scrittura dell’output in un database.

1. Dal menu superiore, fai clic sull’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) nel menu a discesa dell’icona, quindi fai clic su Modifica parametro per il parametro che desideri eliminare.
2. Nella finestra di dialogo Modifica parametro fai clic su Elimina parametro.
    
    ![Si apre la finestra di dialogo “Modifica parametro” e il pulsante “Elimina parametro” è selezionato. ](/tableau/current/it-it/prep/it-it/Img/prep_parameters_delete.png)
3. Nella finestra di dialogo di conferma fai clic nuovamente Elimina. Puoi fare clic su Visualizza nel flusso per evidenziare le fasi e verifica dove viene utilizzato il parametro prima di eliminarlo.
    
    ![Si apre la finestra di dialogo di conferma "Elimina parametro" e la descrizione indica "Eliminare il parametro? Due istanze del parametro verranno rimosse dal flusso e sostituite con il valore corrente 'Sud'." Nella finestra di dialogo viene visualizzato il nome del parametro “Regione” ed è selezionata l'opzione per visualizzare le due istanze del parametro.](/tableau/current/it-it/prep/it-it/Img/prep_parameters_delete3.jpg)

Eliminare manualmente i parametri utente

_Si applica alla versione 2021.4.4 e precedenti e ai parametri utilizzati negli script SQL personalizzati prima e dopo_

Per poter eliminare un parametro utente dall’elenco dei parametri, devi prima trovare e rimuovere tutte le istanze dei parametri dal flusso, anche dal riquadro Modifiche.

1. Dal menu superiore fai clic sul menu a discesa dell’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png).
2. Per il parametro che desideri eliminare, fai clic su Visualizza nel flusso per trovare tutte le istanze in cui viene utilizzato il parametro nel flusso.
    
    Se il parametro non è utilizzato in alcuna parte del flusso, procedi alla fase 4.
3. Per ogni fase in cui viene utilizzato il parametro, rimuovi il parametro, eliminando anche eventuali modifiche elencate nel riquadro Modifiche.
4. Dal menu superiore fai clic sul menu a discesa dell’icona del parametro ![Icona dei parametri di Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_icon.png) e per il parametro che desideri eliminare fai clic su Modifica parametro.
5. Nella finestra di dialogo Modifica parametro fai clic su Elimina parametro.
    
    ![Si apre la finestra di dialogo “Modifica parametro” e il pulsante “Elimina parametro” è selezionato. ](/tableau/current/it-it/prep/it-it/Img/prep_parameters_delete.png)
    
    Il parametro verrà sostituito con il valore corrente del parametro.

## Eseguire i flussi con parametri

L’esecuzione di flussi che includono parametri equivale all’esecuzione di flussi che non ne dispongono, tranne per il fatto che agli utenti viene richiesto di immettere i valori dei parametri utente in fase di esecuzione o quando si aggiunge il flusso a una pianificazione in Tableau Server o Tableau Cloud.

I parametri di sistema vengono applicati automaticamente al momento dell’esecuzione del flusso.

Se un parametro utente è contrassegnato come obbligatorio, gli utenti devono immettere un valore prima di poter eseguire il flusso. Se un parametro è facoltativo, gli utenti possono immettere un valore o accettare il valore corrente del parametro per impostazione predefinita.

I parametri obbligatori sono quelli per cui la casella di controllo Richiedi selezione in fase di esecuzione (Richiedi valore in fase di esecuzione nelle versioni precedenti) è selezionata.

![Finestra di dialogo Modifica parametro di Tableau con opzioni per definire il parametro “Regione”. La casella “Richiedi selezione in fase di esecuzione” è selezionata.](/tableau/current/it-it/prep/it-it/Img/prep_parameter_required.png)

Se esegui flussi utilizzando l’interfaccia a riga di comando e desideri sovrascrivere i valori dei parametri (predefiniti) correnti, crea un file .json di override dei parametri e includi la sintassi -p --parameters nella riga di comando. Per maggiori informazioni, consulta [Aggiornare i file di output del flusso dalla riga di comando](https://help.tableau.com/current/prep/it-it/prep_run_commandline.htm).

### Eseguire i flussi manualmente

Quando esegui un flusso da Tableau Prep Builder o manualmente in Tableau Server o Tableau Cloud, facendo clic su Esegui viene visualizzata la finestra di dialogo Parametri.

1. Immetti o seleziona i valori dei parametri utente. Se sono presenti parametri facoltativi nel flusso, è possibile immettere i valori in questo momento o accettare il valore del parametro corrente (predefinito).
2. Fai clic su Esegui flusso per eseguire il flusso.

![La finestra di dialogo “Parametri” con due parametri obbligatori: Regioni e Anni](/tableau/current/it-it/prep/it-it/Img/prep_parameters_required_run.png)

Per maggiori informazioni sull’esecuzione dei flussi, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm#run_flows).

### Eseguire i flussi in base a una pianificazione

Quando pianifichi l’esecuzione di flussi in Tableau Server o Tableau Cloud, sarà necessario immettere i valori dei parametri utente obbligatori durante la pianificazione dei flussi.

1. Nella scheda Nuove attività o Attività collegate, nella sezione Parametri impostati, immetti o seleziona i valori dei parametri. Se nel flusso sono presenti parametri facoltativi, puoi immettere i valori desiderati o lasciare vuoto il campo per utilizzare il valore del parametro (predefinito) corrente.
2. Fai clic su Crea attività per pianificare il flusso.