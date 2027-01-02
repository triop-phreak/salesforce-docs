---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1765f95f0fe744a27a9999659b452f2e373d08f93fdfe0d46390a22a8f667798
title: Convertire un campo in un campo data
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c6369a59ae05ffe660047ab206a46d27d341769b9cf7150b05ac6af8a56544b
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Convertire un campo in un campo data

Ogni database memorizza i campi data in modi leggermente diversi. Tableau fa del suo meglio per interpretare i campi data, ma a volte un campo viene importato in Tableau come stringa di testo o campo numerico. Se questo accade, è possibile eseguire alcune operazioni per risolvere il problema.

> [!TIP]
> 
> **Suggerimento**: le seguenti informazioni riguardano la modifica del tipo di dati di un campo in una data. Per formattare un campo data esistente e controllarne l’aspetto in una visualizzazione, consulta [Formati data personalizzati](https://help.tableau.com/current/pro/desktop/it-it/dates_custom_date_formats.htm).

## Verificare i campi data

Un campo data è simile a una stringa con l’icona del tipo di dati Abc ![Valori testo oppure stringa.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_text_row.png).

Quando le date vengono interpretate come stringhe, perdi tutte le caratteristiche e le comodità dell’utilizzo dei campi data, come ad esempio l’operazione di drill down, l’utilizzo di calcoli di data e il passaggio tra misure continue e misure discrete.

Se le date non vengono interpretate correttamente, esegui i seguenti passaggi nell’ordine indicato:

1. [Modifica il tipo di dati del campo](#type)
2. [Crea un calcolo utilizzando la funzione DATEPARSE](#dateparse)
3. [Creare un calcolo utilizzando la funzione DATA](#date)

## Modifica il tipo di dati del campo

Il primo passaggio per risolvere un problema di interpretazione di un campo data consiste nel verificare che il tipo di dati sia impostato su Data o Data & Ora.

1. Nel riquadro Origine dati o Dati, fai clic sull’icona del tipo di dati per il campo data e modifica il tipo di dati in Data o Data e ora.
    
    ![Un menu a discesa mostra i tipi di dati per un campo, con l’opzione Data e ora evidenziata.](/tableau/current/it-it/public/desktop/it-it/Img/dateparse_type.png)
2. Verifica i dati nel riquadro della vista o dell’origine dati. Se vedi molti valori NULL, riporta il tipo di dati a Stringa e continua a [Crea un calcolo utilizzando la funzione DATEPARSE](#dateparse) per correggere il problema.
    
    ![Valori Null visualizzati nella schermata Origine dati.](/tableau/current/it-it/public/desktop/it-it/Img/dateparse_example_3.png "I valori NULL sono presenti")

## Crea un calcolo utilizzando la funzione DATEPARSE

Le date vengono memorizzate in una gamma quasi infinita di formati. In alcuni campi data gli anni vengono prima dei mesi, in altri le parti della data sono separate da punti e altri ancora utilizzano una combinazione di formati. Quando Tableau non può interpretare un campo data, può darsi che ciò avvenga perché quel particolare formato non può essere tradotto.

La funzione DATEPARSE ti consente di definire chiaramente a quali parti del campo corrispondono le parti di una data. In pratica, stai creando una mappa che Tableau può utilizzare per tradurre la stringa in un campo data. Questa mappa è definita formato.

**Nota:** questa funzione è disponibile attraverso i seguenti connettori: connessioni non legacy Excel e file di testo, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Sheets, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL ed estrazioni di Tableau. Alcuni formati potrebbero non essere disponibili per tutte le connessioni.  
  
DATEPARSE non è supportato nelle varianti di Hive. Sono supportati solo Denodo, Drill e Snowflake.

### Creazione del calcolo DATEPARSE

1. Verifica il formato attuale del campo data. Nota in quale punto del tuo campo compaiono mesi, anni, ore e giorni. Tali informazioni ti serviranno per la funzione DATEPARSE.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dateparse_example4.png" alt="Formula di DATEPARSE con parti della formula etichettate A, B, C e D."></td><td><p><span class="uicontrol">A</span>. Giorno del mese</p><p><span class="uicontrol">B</span>. Mese</p><p><span class="uicontrol">C</span>. Anno</p><p><span class="uicontrol">D</span>. Ora, minuto, secondo, millisecondo, periodo</p></td></tr></tbody></table>
2. Fai clic con il pulsante destro del mouse sul campo della data nel riquadro Dimensioni e seleziona Crea \> Campo calcolato.
3. Nella finestra di dialogo scrivi la funzione DATEPARSE. La funzione DATEPARSE ha due parti: il formato e la stringa. La stringa è il campo da convertire, che deve essere del tipo dati di stringa ![Valori testo oppure stringa.](/tableau/current/it-it/public/desktop/it-it/Img/symbol_text_row.png).
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/dateparse_example_5.png" alt="Formula DATEPARSE con parti della formula etichettate A e B."></td><td><p><span class="uicontrol">A</span>. Formato</p><p><span class="uicontrol">B</span>. Stringa</p></td></tr></tbody></table>
    
    Il formato è la guida che Tableau utilizzerà per interpretare la stringa come data. Ogni parte di una stringa di data o di ora ha un simbolo corrispondente, come si vede nella tabella seguente. Il formato deve corrispondere esattamente al modo in cui viene visualizzata la data. Se, ad esempio, si utilizza un codice anno singolo (“Y”) quando la stringa ha un codice anno a due cifre (“26”), il calcolo potrebbe dare valori NULL.
    
    Nota: l’eccezione al formato che corrisponde esattamente alla stringa visualizzata è che le parti lunghe delle date ("Settembre") possono essere formattate con quattro simboli ("Settembre" = "MMMM").
    
    Il formato deve includere tutti gli spazi, i trattini e altri simboli non alfanumerici per interpretare la stringa in modo corretto.
    
    ### Simboli del campo data
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">Parte della data</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Simbolo</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Esempio di output</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Anno</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (utilizzato per i calendari basati su Settimana dell’anno)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Trimestre dell’anno</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2° trimestre</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Mese</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>Set</p><p>Settembre</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Settimana dell’anno</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Giorno della settimana</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Lu</p><p>Lunedì</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Giorno del mese</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Giorno dell’anno (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Ora (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Ora (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Minuto</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Secondo di un minuto</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Secondo frazionario</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Millisecondi nel giorno</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Periodo (marcatore AM/PM)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Fuso orario</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Ora legale del Pacifico</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    Per un elenco più completo dei simboli di data, vedi la sezione [Formatting Date and Times Overview on the International Components](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) per la pagina Unicode.
    
    **Nota:** alcuni formati di data non sono supportati da tutti i database e i tipi di file.
4. Verifica il formato con quello della stringa visualizzata in Tableau. Se i simboli e la formattazione sono corretti, seleziona OK per creare il nuovo campo calcolato. Il campo calcolato fungerà da campo data nella visualizzazione.
    
    ![Schema della funzione DATEPARSE.](/tableau/current/it-it/public/desktop/it-it/Img/dateparse_example_6.png "Confronta il formato con quello della stringa.")

### Estrazioni Hyper

Per le origini dati estratte con .hyper, i simboli vengono definiti da Unicode Consortium. Per maggiori informazioni, consulta [Sintassi del formato nella funzione DATEPARSE per estrarre le origini dati](https://help.tableau.com/current/public/desktop/it-it/dates_custom_date_formats.htm#dateparse) per vedere un sottoinsieme di tipi di campo e simboli che possono essere utilizzati con la funzione DATEPARSE in estrazioni .hyper.

### Considerazioni sulle impostazioni locali

La funzione DATEPARSE si basa sulle impostazioni locali specificate dalle impostazioni del computer per interpretare e quindi visualizzare le stringhe che desideri convertire. Più precisamente, le impostazioni locali influiscono sulla possibilità di riconoscere un determinato formato. Ciò significa che, se un formato non è supportato dalle impostazioni locali, potresti visualizzare un valore NULL o nessun valore. Ad esempio, supponi di avere la seguente stringa nei dati:

`12Sep2026:9:8:8.6546`

I valori dati dalla funzione DATEPARSE per questa stringa sono diversi in base alle impostazioni locali. Nelle impostazioni locali dell’inglese, avrai un valore specifico, mentre con le impostazioni locali giapponesi non verrà visualizzato alcun valore. In questo caso, non si ottiene alcun valore perché le impostazioni locali giapponesi non riconoscono “Sep”.

**Valore di Datetime**

| Impostazioni locali dell’inglese | Impostazioni locali giapponesi |
| --- | --- |
| #9/12/2026 9:08:09 AM# | \- |

Come per tutte le date, se hai utilizzato la funzione DATEPARSE per convertire una stringa in un tipo Datetime, Tableau mostrerà di default il valore di Datetime nel formato predefinito per le tue impostazioni locali. Se le impostazioni locali cambiano, il risultato della funzione DATEPARSE potrebbe mostrare il nuovo valore di Datetime in un formato diverso.

## Creare un calcolo utilizzando la funzione DATA

Se la funzione DATEPARSE non è disponibile per i dati su cui stai lavorando oppure il campo che stai tentando di convertire è un tipo di dati numerico, puoi utilizzare la funzione DATA.

La funzione DATA converte un numero, una stringa o un’espressione data in un tipo di data. Quando crei un calcolo che utilizza la funzione DATA, Tableau crea un nuovo campo nell’origine dati di Tableau che ti consente di interagire con i dati della data come data. Per generare correttamente valori di data da un numero, una stringa o un’espressione data utilizzando la funzione DATA, Tableau deve essere in grado di interpretare i componenti della stringa in parti data. Dopo aver identificato i componenti della data, Tableau utilizza le impostazioni locali del computer per determinare il formato predefinito della data.

Supponi ad esempio che la tabella che utilizzi contenga una colonna per i dati della data denominata "Data originale". La colonna "Data originale" è un tipo di stringa.

- **Data originale**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

In questo caso, puoi creare un campo calcolato denominato "Nuova Data" che utilizza un’espressione in una funzione DATA per convertire i valori stringa nel campo "Data originale" in valori data.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

Per questo esempio, l’espressione della data comprende la funzione LEFT per isolare la componente giorno, la funzione MID per isolare la componente mese e la funzione RIGHT per isolare la componente anno.

Il calcolo "Nuova data" produce la colonna seguente:

- **Nuova data**: 1/3/2026, 1/5/2026, 3/7/2026, 3/19/2026, 4/30/2026

In questo esempio i nuovi valori di data sono basati su impostazioni locali e formattazioni predefinite.

## Vedi anche

[Formati data personalizzati](https://help.tableau.com/current/public/desktop/it-it/dates_custom_date_formats.htm)

[Formattare le date utilizzando settimane e anni secondo lo standard ISO-8601](https://help.tableau.com/current/public/desktop/it-it/dates_custom_date_formats_week.htm)

[Funzioni data](https://help.tableau.com/current/public/desktop/it-it/functions_functions_date.htm)

[Tutte le funzioni (per categoria): Data](https://help.tableau.com/current/public/desktop/it-it/functions_all_categories.htm#Date)

[STR() Function Ignores the Default Date and Number Formatting](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=it-it) (Nozioni base di Tableau).