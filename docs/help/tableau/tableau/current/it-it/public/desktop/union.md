---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55d782b2bac93579dfa59f84d0b969fec62c88e76002b8080af51cddea234c23
title: Unificare i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6f7dd96764906eeab5945164232e3924252a6c5c22ad60a474bfccfb53b5704
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Unificare i dati

Puoi unificare i dati per combinare due o più tabelle aggiungendo valori (righe) da una tabella all’altra.Per unificare i tuoi dati in un’origine dati Tableau, le tabelle devono provenire dalla stessa connessione.

## Connettori supportati

Se l’origine dati supporta l’unificazione, l’opzione Nuova unificazione viene visualizzata nel riquadro sinistro della pagina dell’origine dati dopo la connessione ai dati.I connettori supportati possono variare tra Tableau Desktop, Tableau Server e Tableau Cloud.

![Il riquadro Connessioni con l'icona Nuova Unificazione evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/union_new_union.png)

Per ottenere risultati ottimali, le tabelle combinate con un’unificazione devono avere la stessa struttura. Ciò significa che ogni tabella deve avere lo stesso numero di campi e i campi correlati devono avere nomi di campo e tipi di dati corrispondenti.

Supponiamo, ad esempio, di avere le seguenti informazioni di acquisto dei clienti archiviate in tre tabelle separate per mese.I nomi delle tabelle sono "Maggio2016", "Giugno2016" e "Luglio2016".

<table><tbody><tr><td><p><b>Maggio2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Corsia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Credito</td></tr></tbody></table></td><td><p><b>Giugno2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Contanti</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Credito</td></tr></tbody></table></td><td><p><b>Luglio2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Contanti</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Contanti</td></tr></tbody></table></td></tr></tbody></table>

Unificando queste tabelle viene creata la tabella seguente, che contiene tutte le righe di tutte le tabelle.

**Unificazione**

| Giorno | Cliente | Acquisti | Tipo |
| --- | --- | --- | --- |
| 4 | Corsia | 5 | Credito |
| 10 | Chris | 6 | Credito |
| 28 | Juan | 1 | Credito |
| 1 | Lisa | 3 | Credito |
| 28 | Isaac | 4 | Contanti |
| 28 | Sam | 2 | Credito |
| 2 | Mario | 2 | Credito |
| 15 | Wei | 1 | Contanti |
| 21 | Jim | 7 | Contanti |

## Unificare le tabelle manualmente

Utilizza questo metodo per unificare manualmente tabelle distinte.Questo metodo consente di trascinare singole tabelle dal riquadro sinistro della pagina Origine dati nella finestra di dialogo Unificazione.

### Per unificare le tabelle manualmente

1. Nella pagina dell’origine dati, fai doppio clic su Nuova unificazione per impostare l’unificazione.
    
    ![Sotto l'elenco dei fogli, è evidenziata l'icona Nuova Unificazione (una tabella con un ingranaggio).](/tableau/current/it-it/public/desktop/it-it/Img/union_union_new.png)
2. Trascina una tabella dal riquadro a sinistra alla finestra di dialogo Unificazione.
    
    ![Cursore che trascina una tabella nel riquadro Connessione nella finestra di dialogo Unificazione.](/tableau/current/it-it/public/desktop/it-it/Img/union_union_firsttable.png)
3. Seleziona un’altra tabella dal riquadro sinistro e trascinala direttamente sotto la prima tabella.
    
    ![Un cursore trascina una seconda tabella nel riquadro Connessione nella finestra di dialogo Unificazione.](/tableau/current/it-it/public/desktop/it-it/Img/union_union_multipletables.png)
    
    **Suggerimento:** per aggiungere contemporaneamente più tabelle a un’unificazione, premi **Maiusc** o **Ctrl** (**Maiusc** o **Comando** su Mac), seleziona le tabelle da unificare nel riquadro sinistro, quindi trascinale direttamente sotto la prima tabella.
4. Fai clic su Applica o su OK per completare l’unificazione.

## Unificare le tabelle usando la ricerca con carattere jolly (Tableau Desktop)

Utilizza questo metodo per impostare i criteri di ricerca in modo da includere automaticamente le tabelle dell’unificazione.Utilizza il carattere jolly, ovvero un asterisco (\*), al posto di una sequenza di caratteri per trovare i nomi nella cartella di lavoro e nei fogli di lavoro Excel, nella cartella di lavoro e nei fogli di lavoro Google, nei file di testo, nei file JSON, nei file PDF e nella tabella del database.

Quando lavori con Excel, dati di file di testo, file JSON e dati di file PDF, puoi anche utilizzare questo metodo per unificare i file tra cartelle e i fogli di lavoro tra cartelle di lavoro.La ricerca è limitata all’ambito della connessione selezionata.La connessione e le tabelle disponibili in una connessione sono visualizzate nel riquadro sinistro della pagina Origine dati.

### Per unificare le tabelle utilizzando la ricerca con carattere jolly

1. Nella pagina dell’origine dati, fai doppio clic su Nuova unificazione per impostare l’unificazione.
    
    ![Sotto l'elenco dei fogli, è evidenziata l'icona Nuova Unificazione (una tabella con un ingranaggio).](/tableau/current/it-it/public/desktop/it-it/Img/union_union_new.png)
2. Fai clic su Carattere jolly (automatico) nella finestra di dialogo Unificazione.
    
    ![Finestra di dialogo Unificazione con evidenziato il carattere jolly (automatico).](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_new.png)
3. Immetti i criteri di ricerca che Tableau deve utilizzare per trovare le tabelle da includere nell’unificazione.
    
    ![La finestra di dialogo Unificazione è configurata per includere fogli con corrispondenze con caratteri jolly per il 2016.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_pattern.png)
    
    Ad esempio, puoi immettere **\*2016** nella casella di testo Includi per unificare le tabelle nei fogli di lavoro di Excel il cui nome termina con "2016".Con un criterio di ricerca come questo, le tabelle Maggio2016, Giugno2016 e Luglio2016 (fogli di lavoro di Excel), verranno unite dalla connessione selezionata.In questo caso, la connessione si chiama Vendite e la connessione alla cartella di lavoro di Excel contenente i fogli di lavoro desiderati si trovava nella directory trimestre\_3 della directory delle vendite (ad esempio, Z:\\vendite\\trimestre\_3).
4. Fai clic su Applica o su OK per completare l’unificazione.

### Espandere la ricerca per trovare altri dati di file Excel, testo, JSON, PDF

Le tabelle inizialmente disponibili per l’unificazione si limitano all’ambito della connessione che hai selezionato.Se per espandere la ricerca desideri unificare più tabelle che si trovano al di fuori della cartella corrente (per file Excel, di testo, JSON o PDF) o in una cartella di lavoro diversa (fogli di lavoro di Excel), seleziona una o entrambe le caselle di controllo nella finestra di dialogo Unificazione.

Supponiamo, ad esempio, che tu voglia unificaretutti ifogli di lavoro di Excel il cui nome termina con "2016" al di fuori della cartella corrente.La connessione iniziale viene effettuata a una directory di lavoro di Excel che si trova nella stessa directory dell’esempio precedente, Z:\\vendite\\trimestre\_3.

![Finestra di dialogo Unificazione che mostra le opzioni di configurazione per le corrispondenze con caratteri jolly.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_pattern_expand.png)

- **Includi:** se immetti **\*2016** nella casella di testo Includi e lasci i rimanenti criteri di ricerca della finestra di dialogo così come sono, Tableau cerca tutti i fogli di lavoro di Excel nella cartella corrente il cui nome termina con "2016".
    
    Nel diagramma riportato di seguito, l’elemento evidenziato in giallo rappresenta la posizione corrente, ovvero la cartella di lavoro di Excel alla quale hai creato una connessione in "trimestre\_3".La casella verde rappresenta le tabelle appartenenti alle cartelle di lavoro e ai fogli che sono stati unificati in base ai criteri di ricerca.
    
    ![Immagine della struttura di un file.Sono evidenziati due file.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_default.png)
- **Includi + Espandi ricerca alle sottocartelle:** se immetti **\*2016** nella casella di testo Includi e selezioni Espandi ricerca alle sottocartelle, Tableau si comporta come segue:
    
    - Cerca tutti i fogli di lavoro di Excel il cui nome termina con "2016" all’interno della cartella corrente.
    - Cerca altri fogli di lavoro di Excel il cui nome termina con "2016" che si trovano in sottocartelle della cartella "trimestre\_3" delle cartelle di lavoro di Excel.
    
    Nel diagramma riportato di seguito, l’elemento evidenziato in giallo rappresenta la posizione corrente, ovvero la cartella di lavoro di Excel alla quale hai creato una connessione nella cartella "trimestre\_3".La casella verde rappresenta le tabelle appartenenti alle cartelle di lavoro e ai fogli di lavoro che vengono unificati come conseguenza di questo criterio di ricerca.
    
    ![Immagine della struttura di un file.Sono evidenziati tutti i file del 3° trimestre.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_subfolders.png)
- **Includi + Espandi ricerca alla cartella padre:** se immetti **\*2016** nella casella di testo Includi e selezioni Espandi ricerca alla cartella padre, Tableau si comporta come segue:
    
    - Cerca tutti i fogli di lavoro di Excel il cui nome termina con "2016" all’interno della cartella corrente "trimestre\_3".
    - Cerca altri fogli di lavoro di Excel il cui nome termina con "2016" che si trovano in cartelle parallele alla cartella "trimestre\_3".In questo esempio, "trimestre\_4" è la cartella parallela.
    
    Nel diagramma riportato di seguito, l’elemento evidenziato in giallo rappresenta la posizione corrente, ovvero la cartella di lavoro di Excel alla quale hai creato una connessione nella cartella "trimestre\_3".Le caselle verdi rappresentano le tabelle appartenenti alla cartella di lavoro e ai fogli di lavoro unificati come conseguenza di questo criterio di ricerca.
    
    ![Immagine della struttura di un file.Due file sono evidenziati nel 3° trimestre e un file è selezionato nel 4° trimestre.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_parent.png)

- **Includi + Espandi ricerca alle sottocartelle + Espandi ricerca alla cartella padre:** se immetti **\*2016** nella casella di testo Includi e selezioni sia Espandi ricerca alle sottocartelle che Espandi ricerca alla cartella padre,Tableau si comporta come segue:
    
    - Cerca tutti i fogli di lavoro di Excel il cui nome termina con "2016" all’interno della cartella corrente, "trimestre\_3".
    - Cerca le altre cartelle di lavoro di Excel memorizzate nelle sottocartelle della cartella corrente, "trimestre\_3".
    
    - Cerca altre cartelle di lavoro di Excel memorizzate in cartelle e sottocartelle parallele alla cartella "trimestre\_3".In questo esempio, "trimestre\_4" è la cartella parallela.
    
    Nel diagramma riportato di seguito, l’elemento evidenziato in giallo rappresenta la posizione corrente, ovvero la cartella di lavoro di Excel alla quale hai creato una connessione.La casella verde rappresenta le tabelle appartenenti alla cartella di lavoro e ai fogli di lavoro unificati come conseguenza di questo criterio di ricerca.
    
    ![Immagine della struttura di un file.Sono evidenziati tutti i file del 3° trimestre e del 4° trimestre.](/tableau/current/it-it/public/desktop/it-it/Img/union_pattern_subfolders_parent.png)

**Nota:** quando lavori con dati su Excel, la ricerca con caratteri jolly include gli intervalli con nomi, ma esclude le tabelle trovate dallo Interprete dei dati.

## Rinominare, modificare o rimuovere le unificazioni

Eseguire le attività di unificazione di base direttamente nel canvas della pagina dell’origine dati.

Per rinominare un’unificazione

1. Fai doppio clic sulla tabella logica che contiene le tabelle fisiche unificate.
2. Fai doppio clic sulla tabella di unificazione nel canvas del livello fisico.
3. Inserisci un nuovo nome per l’unificazione.
    
    ![Un cursore ha evidenziato il nome della tabella, che può quindi essere rinominata.](/tableau/current/it-it/public/desktop/it-it/Img/union_union_rename.png)

Per aggiungere o rimuovere tabelle nell’unificazione

1. Fai doppio clic sulla tabella logica che contiene le tabelle fisiche unificate.
2. Fai clic sulla freccia a discesa dell’unificazione e seleziona **Modifica unificazione**.
3. Puoi trascinare altre tabelle da unificare dal riquadro a sinistra o posizionare il puntatore su una tabella finché non viene visualizzata l’icona di rimozione, quindi fare clic sull’icona per rimuovere la tabella.
    
    ![Viene visualizzato l'elenco delle tabelle in un'unificazione.Accanto a Maggio2016, il cursore punta all'icona Rimuovi.](/tableau/current/it-it/public/desktop/it-it/Img/union_union_customize.png)
4. Fai clic su Applica o su OK per completare l’attività.

Per rimuovere un’unificazione

- Fai doppio clic sulla tabella logica che contiene le tabelle fisiche unificate, quindi fai clic sulla freccia dell’elenco a discesa dell’unificazione e seleziona **Rimuovi**.
    
    ![Il menu a discesa accanto ad Acquisti mostra un elenco di opzioni.È evidenziato “Rimuovi”.](/tableau/current/it-it/public/desktop/it-it/Img/union_union_remove.png)

## Corrispondenza dei nomi dei campi e ordinamento dei campi

Le tabelle di un’unificazione vengono combinate in base alla corrispondenza dei nomi dei campi.Quando lavori con Excel, Fogli Google, file di testo, file JSON o dati di file .pdf, se non sono presenti nomi di campi corrispondenti (o se nelle tabelle non sono presenti intestazioni di colonna), puoi chiedere a Tableau di combinare le tabelle in base all’ordine dei campi nei dati sottostanti creando l’unificazione e selezionando **Genera nomi campo automaticamente** nel menu a discesa dell’unificazione.

![Il menu a discesa accanto ad Acquisti mostra un elenco di opzioni.È evidenziato "Genera nomi campo automaticamente".](/tableau/current/it-it/public/desktop/it-it/Img/union_union_generatefieldnames.png)

## Metadati sulle unificazioni

Quando crei un’unificazione, campi aggiuntivi relativi all’unificazione vengono generati e aggiunti alla griglia.I nuovi campi forniscono informazioni sulla provenienza dei valori originali dell’unificazione, inclusi i fogli e i nomi delle tabelle.Questi campi sono utili quando nei fogli o nei nomi delle tabelle sono incorporate informazioni univoche fondamentali per l’analisi.

Ad esempio, le tabelle dell’esempio precedente includono informazioni univoche su mese e anno nel nome, non nei dati.In questo caso, puoi utilizzare il campo Nome tabella generato dall’unificazione per accedere a queste informazioni e utilizzarle per l’analisi.

![Una tabella con una vista ravvicinata delle colonne Foglio e Nome tabella.](/tableau/current/it-it/public/desktop/it-it/Img/union_metadata.png)

Se in un’unificazione viene utilizzato un intervallo con nomi, i valori Null vengono visualizzati sotto il campo **Foglio**.

**Nota:** puoi utilizzare i campi generati da un’unificazione, ad esempio **Foglio** o **Nome tabella**, come chiavi di join.Puoi utilizzare una tabella unificata in un join con un’altra tabella o tabella unificata.

## Unire campi non corrispondenti nell’unificazione

Quando i nomi dei campi nell’unificazione non corrispondono, i campi dell’unificazione contengono valori Null.Puoi unire i campi non corrispondenti in un singolo campo utilizzando l’opzione di unione per rimuovere i valori Null.Quando utilizzi l’opzione di unione, i campi originali vengono sostituiti da un nuovo campo in cui viene visualizzato il primo valore non Null per ogni riga dei campi non corrispondenti.

Puoi anche creare un calcolo personalizzato o, se possibile, modificare i dati sottostanti per combinare i campi non corrispondenti.

Supponiamo ad esempio che una quarta tabella, "Agosto2016", venga aggiunta ai dati sottostanti.Invece del nome del campo "Cliente", contiene una versione abbreviata denominata "Cl.".

<table><tbody><tr><td><b>Agosto2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Cl.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Tipo</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Credito</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Contanti</td></tr></tbody></table></td></tr></tbody></table>

L’unificazione di queste tabelle crea una singola tabella contenente tutte le righe delle tabelle con diversi valori null.Puoi utilizzare l’opzione di unione per combinare i campi dei clienti correlati in un unico campo.

<table><tbody><tr><td><p><b>Unificazione</b> (con valori Null)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Cliente</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cl.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Corsia</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/it-it/Img/union_arrow.png" alt="Freccia spessa che punta verso destra."></p></td><td><p><b>Unificazione</b> (con colonne unite)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Giorno</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Acquisti</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tipo</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Cliente, Cl.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Corsia</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Credito</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Contanti</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Dopo aver unito i campi, puoi utilizzare il campo generato dall’unione in un pivot o in una divisione, oppure usarlo come chiave di join.Puoi anche modificare il tipo di dati del campo generato da un’unione.

Per unire campi non corrispondenti

1. Seleziona due o più colonne nella griglia.
2. Fai clic sulla freccia a discesa della colonna e seleziona **Unisci campi non corrispondenti**.

Per rimuovere un’unione

- Fai sulla freccia a discesa della colonna del campo unito e seleziona **Rimuovi unione**.

## A colpo d’occhio: lavorare con le unificazioni

### Tableau Desktop e Web Authoring (Tableau Cloud e Tableau Server)

- Una tabella unificata può essere utilizzata in un join.
- Una tabella unificata può essere utilizzata in un join con un’altra tabella unita.
- I campi generati da un’unificazione, Foglio e Nome tabella, possono essere utilizzati come chiave di join.
- Se in un’unificazione viene utilizzato un intervallo con nomi, i valori Null vengono visualizzati sotto il campo Foglio.
- Il campo generato da un’unione può essere utilizzato in un pivot.
- Il campo generato da un’unione può essere utilizzato come chiave di join.
- Puoi modificare il tipo di dati del campo generato da un’unione.
- Puoi unificare tabelle della stessa connessione.Ovvero, non puoi unificare tabelle provenienti da database diversi.

### Solo Tableau Desktop

- Quando lavori con dati su Excel, la ricerca con caratteri jolly include gli intervalli con nomi, ma esclude le tabelle trovate dallo Interprete dei dati.
- Il campo generato da un’unione può essere utilizzato in un pivot o i una suddivisione.
- Perché un file JSON possa essere unito, deve avere un’estensione .json, .txt o .log.Per maggiori informazioni sull’uso dei dati JSON, consulta [File JSON](https://help.tableau.com/current/public/desktop/it-it/examples_json.htm).
- Quando utilizzi la ricerca con caratteri jolly per unificare le tabelle in un file PDF, il risultato dell’unificazione è limitato alle pagine sottoposte a scansione nel file PDF iniziale al quale ti sei connesso.Per maggiori informazioni sull’utilizzo dei dati nei file PDF, consulta [File PDF](https://help.tableau.com/current/public/desktop/it-it/examples_pdf.htm).
- Le procedure di archiviazione non possono essere unite.
- Quando lavori con i dati del database, puoi convertire l’unificazione in un SQL personalizzato.