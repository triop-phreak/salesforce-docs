---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 640692534c170a84a0957518478f7c0198085d4b5eba36dfaca84b585fba902d
title: Excel
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/examples_excel.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/examples_excel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a8e7985ff079b1ddaf0520e51aecded287346877a99a2db999af2366bcc8038
description: Connect Tableau to Microsoft Excel file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Excel

Questo articolo descrive come connettere Tableau ai dati del file di Microsoft Excel e impostare l’origine dati. Il connettore Excel è destinato ai file .xls e .xlsx.

Per connettersi a un file CSV, utilizza il connettore File di testo.

## Effettuare la connessione e impostare l’origine dati

1. Dopo aver aperto Tableau, in Connetti, fai clic su Microsoft Excel.
2. Seleziona la cartella di lavoro Excel a cui desideri connetterti, quindi fai clic su Apri.
3. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Se il file di Excel contiene una tabella, fai clic sulla scheda del foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/public/desktop/it-it/customsql.htm).
        
        Puoi anche connetterti a un intervallo denominato o a una tabella di Excel (nota anche come elenco Excel) con la stessa procedura utilizzata per connetterti a un foglio di lavoro. Sia l’intervallo denominato che la tabella di Excel funzioneranno come tabella in Tableau. Quando esegui la connessione a un intervallo denominato o a una tabella di Excel in Tableau, nella pagina Origine dati viene visualizzata un’icona accanto al foglio.
        
        ![Elenco di fogli di calcolo: Ordini, Resi, Utenti e In evidenza.](/tableau/current/it-it/public/desktop/it-it/Img/named_range.png)
    
    Puoi connetterti a più cartelle di lavoro di Excel contemporaneamente purché ogni connessione presenti un nome univoco nell’origine dati associata.
    
    **Nota:** Tableau non supporta le tabelle pivot in Excel.

### Esempio di origine dati di Microsoft Excel

Di seguito è riportato un esempio di origine dati di Microsoft Excel.

![Esempio di origine dati di Microsoft Excel.](/tableau/current/it-it/public/desktop/it-it/Img/example_excel1_public.png)

## Ottenere più dati

Ottieni più dati nell’origine dati aggiungendo più tabelle o connettendoti ai dati di un altro database.

- **Aggiungere altri dati dal file corrente:** dal riquadro di sinistra, trascina le tabelle aggiuntive nel canvas.
- **Aggiungere altri dati da database diversi:** nel riquadro di sinistra, fai clic su Aggiungi accanto a Connessioni. Ciò consente di impostare una connessione a un altro database o a un altro file.

Il metodo predefinito per combinare più tabelle in Tableau è l’utilizzo di relazioni. Per maggiori informazioni, consulta [Utilizzare le relazioni per l’analisi dei dati multi-tabella](https://help.tableau.com/current/public/desktop/it-it/datasource_multitable_normalized.htm). È anche possibile unire le tabelle tramite join o unificazione. Per maggiori informazioni, consulta [Pianificare l’origine dati](https://help.tableau.com/current/public/desktop/it-it/datasource_plan.htm#Methods).

## Impostare le opzioni della tabella di Excel

Le opzioni della tabella di Excel sono disponibili nell’ambito della connessione. Per modificare le opzioni della tabella, fai clic sulla freccia a discesa della tabella e quindi specifica se i dati includono nomi di campo nella prima riga. In tal caso, questi nomi diventeranno i nomi dei campi in Tableau. Se i nomi dei campi non sono inclusi, Tableau li genera automaticamente. È possibile rinominare i campi in seguito.

## Pulisci i dati con lo Interprete dei dati

Se Tableau rileva la possibilità di ottimizzare l’origine dati per l’analisi, ti richiede l’utilizzo dello Interprete dei dati. Lo Interprete dei dati è in grado di rilevare sottotabelle utilizzabili e rimuovere la formattazione univoca che, in un secondo momento, potrebbe causare problemi all’analisi. Per maggiori informazioni, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/public/desktop/it-it/data_interpreter.htm).

## Informazioni sui file .ttde e .hhyper

Potresti notare file .ttde o .hhyper durante la navigazione nella directory del tuo computer. Quando crei un’origine dati Tableau che si collega ai tuoi dati, Tableau crea un file .ttde o .hhyper. Questo file, noto anche come estrazione shadow, si utilizza per migliorare la velocità di caricamento dell’origine dati in Tableau Desktop. Anche se contiene dati di base e altre informazioni simili all’estrazione standard di Tableau, un’estrazione shadow viene salvata in un formato diverso e non puoi utilizzarla per recuperare i dati.

**Nota**: i file .tde non sono più supportati per le versioni di Tableau successive alla 2024.2. Tutte le estrazioni sono ora in formato .hyper.

## Modifiche alla modalità di calcolo dei valori

Potresti notare delle differenze tra i dati e gli indicatori nella vista, ad esempio per quanto riguarda la distinzione tra maiuscole e minuscole. Ai fini dell’ordinamento e del confronto, i valori non fanno distinzione tra maiuscole e minuscole. Tuttavia, i valori rispettano la distinzione maiuscole/minuscole ai fini di archiviazione. Ciò diventa evidente quando i valori vengono visualizzati nella pagina dell’origine dati.

Ad esempio, supponi di avere una colonna nei dati che contiene i valori “Casa”, “CASA” e “caSa”.

Se è necessario mantenere la distinzione tra maiuscole e minuscole per i dati durante l’esecuzione di un join, puoi attivare l’opzione Conserva maiuscole/minuscole (Excel) dal menu Dati nella scheda Origine dati.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/public/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/public/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

## Altri articoli in questa sezione