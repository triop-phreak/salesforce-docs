---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4d353f320b1a745903663514eae38511750e0d90ee74e05ad2e08b2949ed019
title: File di testo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0a5f66b04ba4ecad66399fedcb8ccd4ca8dccf71fa2cf819007f711e12fb1b7
description: Connect Tableau to delimited text file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# File di testo

Questo articolo descrive come connettere Tableau a dati di un file di testo e impostare l’origine dati. Tableau si collega ai file di testo delimitato (\*.txt, \*.csv, \*.tab, \*.tsv).

## Effettuare la connessione e impostare l’origine dati

1. Dopo aver aperto Tableau, in Connetti, fai clic su File di testo.
2. Seleziona la cartella di lavoro a cui desideri connetterti, quindi fai clic su Apri.
    
    **NOTA:** a partire da Tableau 2020.2, le connessioni legacy a Excel e file di testo non sono più supportate. Consulta il documento [Legacy Connection Alternatives](https://community.tableau.com/s/question/0D54T00000CWdGaSAL/legacy-connection-alternatives) in Tableau Community per le alternative all’utilizzo di connessioni obsolete.
3. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi. Il nome predefinito viene generato automaticamente in base al nome del file.
    2. Fai clic sulla scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).
        
        Nota: per i file di testo, l’SQL personalizzato è disponibile solo quando si utilizza la connessione legacy o nelle cartelle di lavoro create prima di Tableau Desktop 8.2.

### Esempio di origine dati di file di testo

Di seguito è riportato un esempio di origine dati di file di testo:

![Tabella di testo con Foglio 1 selezionato e l’opzione Vai al foglio di lavoro visualizzata.](/tableau/current/it-it/pro/desktop/it-it/Img/example_text1.png)

## Impostazioni facoltative

Prima di creare la vista, puoi configurare le seguenti opzioni.

### Ottenere più dati

Ottieni più dati nell’origine dati aggiungendo più tabelle o connettendoti ai dati di un altro database.

- **Aggiungi altri dati dal file corrente:** dal riquadro di sinistra, trascina le tabelle aggiuntive nel canvas per combinare i dati tramite join o unificazione. Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.htm) o [Unificare i dati](https://help.tableau.com/current/pro/desktop/it-it/union.htm).
- **Aggiungi altri dati da database diversi:** nel riquadro a sinistra, fai clic su Aggiungi accanto a Connessioni. Per maggiori informazioni, consulta [Creare un join dei dati](https://help.tableau.com/current/pro/desktop/it-it/joining_tables.htm).
    
    Se il connettore che desideri non è elencato nel riquadro di sinistra, seleziona Dati > Nuova origine dati per aggiungere una nuova origine dati. Per maggiori informazioni, consulta [Combinare i dati](https://help.tableau.com/current/pro/desktop/it-it/multiple_connections.htm).

### Pulizia dei dati con lo Interprete dei dati

Se Tableau rileva la possibilità di ottimizzare l’origine dati per l’analisi, ti richiede l’utilizzo dello Interprete dei dati. Lo Interprete dei dati è in grado di rilevare sottotabelle utilizzabili e rimuovere la formattazione univoca che, in un secondo momento, potrebbe causare problemi all’analisi. Per maggiori informazioni, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/pro/desktop/it-it/data_interpreter.htm).

### Impostazione delle opzioni per file di testo

Nell’canvas, fai clic sulla freccia a discesa della tabella e scegli se la prima riga deve contenere nomi di colonna. Questa opzione è selezionata per impostazione predefinita. In alternativa, puoi fare in modo che Tableau generi i nomi al momento della connessione. Questi nomi possono essere modificati in seguito. Puoi anche selezionare Proprietà file di testo per specificare quanto segue:

- Il carattere di testo da usare per separare le colonne. Puoi selezionarlo dall’elenco di caratteri oppure fare clic su Altro per digitarne uno personalizzato.
- Il qualificatore di testo che racchiude i valori nel file di testo.
- Un set di caratteri che descrive la codifica del file di testo. Le codifiche disponibili dipendono dal sistema operativo in uso. Ad esempio, in Windows, ANSI è indicato come windows-1252 e OEM è indicato come 437.
    
    **Nota:** nelle cartelle di lavoro create prima di Tableau Desktop 8.2 o che utilizzano la connessione legacy puoi selezionare ANSI, OEM, UTF-8, UTF-16 o Altro. Se selezioni Altro, devi specificare il set di caratteri nel campo di testo. Questo valore viene verificato al momento della connessione.
- Seleziona le impostazioni locali da utilizzare per l’analisi del file. Questa opzione informa Tableau su quale separatore decimale e delle migliaia utilizzare.

### Esaminare i dati, trasformare tramite pivot, dividere e creare calcoli

Le prime 1.000 righe dei dati nell’origine dati vengono visualizzate automaticamente sotto l’canvas nella griglia dati. Se aggiungi tabelle, rimuovi tabelle o si apporti modifiche alle condizioni di join, la griglia dati viene aggiornata con le modifiche. Nella griglia dati puoi eseguire anche le seguenti operazioni:

- Modificare il tipo di dati o il ruolo geografico di una colonna facendo clic sull’icona relativa al tipo di dati.
- Nascondere un campo facendo clic sulla freccia a discesa della colonna e selezionando Nascondi.
- Rinominare un campo facendo doppio clic sul nome del campo.
- Reimpostare il nome di campo facendo clic sulla freccia a discesa della colonna e selezionando Ripristina nome.
- Ordinare i campi nella griglia dati e nella griglia dei metadati selezionando un’opzione di ordinamento nell’elenco a discesa Ordina campi.
- Ordinare le righe della griglia dati facendo clic sul pulsante di ordinamento accanto al nome della colonna.
- Trasformare i campi per trasformare il formato dei dati da formato a campi incrociati a un formato a colonne. Disponibile esclusivamente per i tipi di connessione non legacy. Per maggiori informazioni, consulta [Ruotare i dati da colonne a righe](https://help.tableau.com/current/pro/desktop/it-it/pivot.htm).
- Dividere un campo a stringa in più campi. Disponibile esclusivamente per i tipi di connessione non legacy. Per maggiori informazioni, consulta [Dividere un campo in campi multipli](https://help.tableau.com/current/pro/desktop/it-it/split.htm).
- Creare nuovi calcoli basati sul campo esistente nell’origine dati Tableau. Fai clic sulla freccia a discesa della colonna e seleziona Crea campo calcolato.
- Copia i valori nella griglia selezionandoli e premendo Ctrl+C (Command-C su Mac). In alternativa, per copiare i valori nella griglia dei metadati, selezionali, fai clic con il pulsante destro del mouse (Control-clic su Mac), quindi seleziona Copia.

### Esaminare la struttura dell’origine dati ed eseguire le attività di gestione

Utilizza l’area dei metadati per esaminare rapidamente la struttura generale dell’origine dati Tableau e i relativi campi. Se utilizzi un’origine dati particolarmente grande, utilizza l’area dei metadati per eseguire attività di gestione dei dati di routine, ad esempio per nascondere più campi contemporaneamente o rinominare o reimpostare campi rapidamente.

### Connessione live o con un’estrazione

Nella parte superiore della pagina Origine dati, seleziona la modalità Live o Estrazione. Se scegli di creare un’estrazione, viene visualizzato il collegamento Modifica. Fai clic su Modifica per impostare i filtri che definiscono un sottoinsieme dei dati da includere nell’estrazione. Per maggiori informazioni, consulta [Estrarre i dati](https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm).

### Aggiungere filtri all’origine dati

Nella parte superiore della pagina dell’origine dati, fai clic su Aggiungi per aggiungere filtri all’origine dati in modo da controllare quali dati vengono utilizzati nell’origine dati e quindi limitare la visibilità e l’utilizzo dei campi nell’origine dati.

## Procedure consigliate

### Raccogliere file in una singola directory

Raccogli tutti i file di testo pertinenti per una connessione a più tabelle in una sola directory, senza che nella directory siano presenti altri elementi, in modo che gli altri utenti non possano inavvertitamente selezionare un file non appropriato per la connessione.

### Considerazioni sulla larghezza e sulle dimensioni dei file di testo

Se il file di testo contiene colonne di larghezza superiore a 254 caratteri, Tableau non può utilizzare tali campi per le cartelle di lavoro create prima di Tableau Desktop 8.2 o che utilizzano la connessione legacy. Rimuovi le colonne o modificale in modo da rientrare nei 254 caratteri prima di eseguire la connessione a Tableau, oppure aggiorna l’origine dati del file di testo.

Le prestazioni dei file di testo di grandi dimensioni usati come origine dati spesso non sono soddisfacenti perché le query possono richiedere molto tempo.

## Informazioni sui file .ttde e .hhyper

Potresti notare file .ttde o .hhyper durante la navigazione nella directory del tuo computer. Quando crei un’origine dati Tableau che si collega ai tuoi dati, Tableau crea un file .ttde o .hhyper. Questo file, noto anche come estrazione shadow, si utilizza per migliorare la velocità di caricamento dell’origine dati in Tableau Desktop. Anche se contiene dati di base e altre informazioni simili all’estrazione standard di Tableau, un’estrazione shadow viene salvata in un formato diverso e non puoi utilizzarla per recuperare i dati.

**Nota**: i file .tde non sono più supportati per le versioni di Tableau successive alla 2024.2. Tutte le estrazioni sono ora in formato .hyper.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.