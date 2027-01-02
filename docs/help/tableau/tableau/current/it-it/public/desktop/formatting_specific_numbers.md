---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9fb52f561a8e10adfe75f7dafefc129879afe3af746ddc5d4a2b5a4f1283c93
title: Formattare numeri e valori NULL
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86681f0e17be7c5847bfa20ee7a8d46bf83cfa932da5d9e8a2f160f49648aece
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Formattare numeri e valori NULL

È possibile specificare il formato per i valori numerici visualizzati nella visualizzazione, inclusi misure, dimensioni, parametri, campi calcolati ed etichette degli assi.Quando si specifica un formato numerico, è possibile selezionare da un insieme di formati standard, come numero, valuta, scientifico e percentuale.Puoi anche definire un formato numerico personalizzato la possibilità di includere caratteri speciali.

Quando una misura contiene valori NULL, è possibile utilizzare la formattazione per gestire tali valori in modo diverso, ad esempio sostituendo i valori NULL con zeri o nascondendoli.

## Per Tableau Desktop

### Specificare un formato del numero

1. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) su un numero nella vista e seleziona Formato.
2. Nel riquadro Formato , fai clic sul menu a discesa Numeri.
3. Specifica un formato del numero.
    
    Per alcuni formati sono necessarie impostazioni aggiuntive.Ad esempio, se selezioni Scientifico, devi inoltre specificare il numero di posizioni decimali.
    
    ![Riquadro di formattazione con opzioni per selezionare il numero di cifre decimali per i numeri in notazione scientifica.](/tableau/current/it-it/public/desktop/it-it/Img/numbers1.png)

Ecco i formati dei numeri e le relative opzioni disponibili in Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO NUMERO</td><td style="text-align: center;">OPZIONI FORMATO</td></tr><tr><td><b>Automatico:</b> il formato viene selezionato automaticamente in base al formato specificato dall’origine dati o ai dati contenuti nel campo.</td><td>Nessuna.</td></tr><tr><td><b>Numero (standard)</b>: il formato si basa sulle impostazioni locali selezionate.</td><td><b>Impostazioni locali</b>: il formato del numero varia in base alla posizione geografica selezionata.</td></tr><tr><td><b>Numero (personalizzato):</b> il formato è personalizzato a tua scelta.</td><td><p><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</p><p><b>Valori negativi</b>: come visualizzare i valori negativi.</p><p><b>Unità</b>: il numero viene visualizzato utilizzando le unità specificate.Ad esempio, se il numero è 20.000 e le unità sono migliaia, il numero sarà visualizzato come 20K.</p><p><b>Prefisso/Suffisso</b>: caratteri che precedono e seguono ogni numero visualizzato.</p><p><b>Includi separatori migliaia</b>: se il numero deve mostrare separatori ogni migliaia (esempio: 100.000 o 100000).</p></td></tr><tr><td><b>Valuta (standard)</b>: il formato e il simbolo della valuta si basano sulle impostazioni locali selezionate.</td><td><b>Impostazioni locali</b>: il formato della valuta si basa sulla posizione geografica selezionata.</td></tr><tr><td><b>Valuta (personalizzata):</b> il formato e il simbolo della valuta sono personalizzati a tua scelta.</td><td><p><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</p><p><b>Valori negativi</b>: come visualizzare i valori negativi.</p><p><b>Unità</b>: il numero viene visualizzato utilizzando le unità specificate.Ad esempio, se il numero è 20.000 e le unità sono migliaia, il numero sarà visualizzato come 20K.</p><p><b>Prefisso/Suffisso</b>: caratteri che precedono e seguono ogni numero visualizzato.</p><p><b>Includi separatori migliaia</b>: se il numero deve mostrare separatori ogni migliaia (esempio: 100.000 o 100000).</p></td></tr><tr><td><b>Scientifico</b>: i numeri vengono visualizzati in notazione scientifica.</td><td><b>Decimali</b>: il numero di cifre decimali da visualizzare.</td></tr><tr><td><b>Percentuale</b>: i numeri vengono visualizzati come percentuale con il simbolo percentuale.Il valore di 1 viene interpretato come 100% e 0 come 0%.</td><td><b>Decimali</b>: il numero di cifre decimali da visualizzare.</td></tr><tr><td><b>Personalizza</b>: il formato si basa interamente sulle opzioni di formato specificate.</td><td><b>Personalizza</b>: digita il formato che desideri utilizzare, inclusi caratteri speciali (facoltativo).Per maggiori informazioni, consulta “Definire un formato numerico personalizzato” in questo argomento.</td></tr></tbody></table>

### Adattare i valori automaticamente

Con il token `[scale]` puoi formattare stringhe numeriche personalizzate per adattare dinamicamente i valori e aggiungere i suffissi appropriati del Sistema Internazionale di Unità di Misura (SI) in base alla loro grandezza.

Questo separatore è perfetto quando un singolo campo copre più ordini di grandezza (come migliaia e milioni), perché garantisce che ogni valore venga visualizzato in modo chiaro e leggibile, evitando di dover usare un’unità di misura unica per tutta la colonna.

Mentre le unità di visualizzazione (come Migliaia, Milioni o Miliardi) impongono un’unica unità fissa per tutti i valori di un campo, il token `[scale]` applica una scala dinamica a ogni singolo valore.

- **Unità di visualizzazione**: ideale per garantire l’uniformità delle unità in tutti i numeri.
- **Token `[scale]`**: ideale per la formattazione adattiva a livello di valore all’interno di un singolo campo.

#### Funzionamento del token `[scale]`

Applicando `[scale]` a un formato personalizzato viene attivata il seguente processo:

- Tableau valuta ogni punto dati singolarmente.
- I valori vengono divisi per il multiplo appropriato di 1.000, a seconda dei casi.
- All’output viene aggiunto un suffisso SI corrispondente.

#### Esempi di formattazione di valori adattati

Utilizzando 0,0`[scale]`:

- 12 viene visualizzato come 12,0
- 1.000 viene visualizzato come 1,0k
- 1.500.000 viene visualizzato come 1,5M
- 2.300.000.000 viene visualizzato come 2,3G
- 0,004 viene visualizzato come 4,0m

#### Utilizzare `[scale]` in una stringa di valore personalizzata

1. Fai clic con il pulsante destro del mouse (o CTRL+clic su Mac) sul numero di destinazione nella vista e scegli Formato.
2. Passa al riquadro Formato, apri il menu a discesa Numeri e seleziona Personalizzato.
3. Inserisci il token `[scale]` nella casella di input Formato (ad esempio, `0.0[scale]`).

#### Note importanti su suffissi e unità

- `[scale]` utilizza prefissi SI standard, tra cui `k`, `M`, `G`, e `T` per numeri più grandi e `m`, `µ` e `n` per numeri più piccoli.
- I prefissi delle unità SI sono diversi dalle etichette standard delle unità di visualizzazione.Ad esempio, 1.000.000.000 viene visualizzato utilizzando `G` (giga) anziché `B` (miliardi).
- Il token `[scale]` viene digitato direttamente nella stringa di testo per la formattazione dei numeri personalizzata.

### Definire un formato numerico personalizzato

Per applicare un formato numerico personalizzato nella visualizzazione:

1. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) su un numero nella vista e seleziona Formato.
2. Nel riquadro Formato , fai clic sul menu a discesa Numeri e seleziona Personalizzato.
3. Nel campo Formato , definisci le tue preferenze di formattazione utilizzando la seguente sintassi: `Positive number format;Negative number format;Zero values`.

Quando definisci il codice del formato numero, ricorda che:

- Puoi specificare la formattazione per un massimo di tre tipi di numeri nel seguente ordine: numeri positivi, numeri negativi e zeri.
- Ciascun tipo di numero deve essere separato da un punto e virgola (;).
- Se specifichi un solo tipo di numero, il formato per quel tipo viene utilizzato per tutti i numeri.
- Se specifichi due tipi di numeri, il formato per il primo tipo viene applicato ai numeri positivi e zeri, mentre il formato per il secondo tipo viene applicato ai numeri negativi.
- Se salti i tipi nel codice del formato numero, devi includere un punto e virgola (;) per ciascuno dei tipi mancanti.

#### Esempi di formati numero personalizzati

Consulta la tabella seguente per esempi di codici di formato numero personalizzati comunemente utilizzati che è possibile utilizzare nella visualizzazione.

La sintassi è composta da tre parti: `<positive number format>;<negative number format>;<zero format>` separati da punto e virgola.

<table class="table--plain"><tbody><tr><td style="text-align: center;">CASO DI UTILIZZO</td><td><p style="text-align: center;">SINTASSI DEL CODICE NUMERO</p></td><td style="text-align: center;">ESEMPIO DI OUTPUT</td></tr></tbody><tbody><tr><td>Mostra solo valori positivi</td><td><p>#,##; ;</p><p>(nota uno spazio vuoto dopo il secondo e il terzo punto e virgola)</p></td><td>Valori positivi: 1.234<br>Valori negativi: (viene visualizzato solo lo spazio vuoto)<br>Valori zero: (viene visualizzato solo lo spazio vuoto)</td></tr><tr><td>Mostra solo valori negativi</td><td>;-#,##;</td><td>Valori positivi: (non viene visualizzato nulla)<br>Valori negativi: -1.234<br>Valori zero: (non viene visualizzato nulla)</td></tr><tr><td>Mostra solo valori zero</td><td>;;0;</td><td>Valori positivi: (non viene visualizzato nulla)<br>Valori negativi: (non viene visualizzato nulla)<br>Valori zero: 0</td></tr><tr><td>Nascondi i valori zero</td><td>#,###;-#,###;;</td><td>Valori positivi: 1.234<br>Valori negativi: -1.234<br>Valori zero: (non viene visualizzato nulla)</td></tr><tr><td>Mostra i valori negativi tra parentesi</td><td>#,###;(#,###);;</td><td>Valori positivi: 1.234<br>Valori negativi: (1.234)<br>Valori zero: (non viene visualizzato nulla)</td></tr><tr><td>Aggiungi un prefisso di carattere a un valore</td><td>$#,###.##;-$#,###.##;$0;</td><td>Valori positivi: $ 1.234,56<br>Valori negativi: -$ 1.234,56<br>Valori zero: $0</td></tr><tr><td>Aggiungi un suffisso di carattere a un valore</td><td>#%;-#%;0%;</td><td>Valori positivi: 12%<br>Valori negativi: -34%<br>Valori zero: 0%</td></tr><tr><td>Aggiungi descrittori di testo</td><td>"$"#,#" Surplus";"$"-##" Carenza"; "$"0;</td><td>Valori positivi: eccedenza di $ 1.234<br>Valori negativi: carenza di $-1.234<br>Valori zero: $0</td></tr></tbody></table>

Esistono diversi modi per personalizzare il formato del numero in base alle proprie esigenze.Per ulteriori indicazioni sul codice ed esempi, consulta [Revisione delle linee guida per la personalizzazione di un formato numerico](https://support.microsoft.com/it-it/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) nella Microsoft Knowledge Base.

**Nota:** esistono lievi differenze tra le opzioni descritte da Microsoft e quelle disponibili in Tableau.Ad esempio, i formati numerici personalizzati che allineano il testo all’interno delle colonne non sono pertinenti in Tableau.Inoltre, i formati numerici personalizzati per il testo del codice colore non sono applicabili perché puoi applicare il colore al testo utilizzando la scheda Indicatori.Per maggiori informazioni sull’applicazione del colore, consulta [Controllo dell’aspetto degli indicatori nella vista](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties.htm).Assicurati di utilizzare solo i formati numero personalizzati applicabili in Tableau.

#### Includere caratteri speciali in un formato numero personalizzato

Uno dei vantaggi della formattazione dei numeri personalizzati è la possibilità di includere caratteri o simboli speciali.I simboli possono semplificare la comprensione rapida dei confronti tra misure e calcoli nella visualizzazione.

Ad esempio, supponiamo che tu voglia mostrare un confronto mese per mese dei profitti di tre dei prodotti più venduti della tua azienda.Anziché utilizzare l’etichetta standard per mostrare che il profitto di questi prodotti è cambiato di +5%, -2% e 0% rispetto all’etichetta del mese scorso, puoi impostare il formato numerico personalizzato come segue per visualizzare queste modifiche come ▲5%,▼ 2% e ►0.

![Formato numero personalizzato definito mediante caratteri speciali](/tableau/current/it-it/public/desktop/it-it/Img/CustomNumberFormatCode.png)

### Impostare il formato numero predefinito per un campo

Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) sul campo nel riquadro Dati e seleziona Proprietà predefinite \> Formato numero.

Nella finestra di dialogo successiva, specifica un formato del numero da utilizzare quando il campo viene aggiunto alla vista.Il formato numero predefinito viene salvato con la cartella di lavoro.Viene inoltre esportato quando si esportano le informazioni di connessione.

**Nota:** la formattazione di numeri utilizzando il riquadro Formato sostituisce qualsiasi altra formattazione applicata altrove.

### Formattare una misura come valuta

La vista nell’immagine seguente mostra il profitto nel tempo.Nota che le cifre di profitto sull’asse verticale non sono formattate come valuta.

![](/tableau/current/it-it/public/desktop/it-it/Img/FormattingNumbersDates_InitialView.png)

**Per formattare i numeri come valuta:**

1. Fai clic con il pulsante destro del mouse sull’asse Profitto e scegli **Formato**.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/FormattingNumbersDates_FormatAxis.png)
2. Nella scheda Asse del riquadro Formato, in Scala, seleziona l’elenco a discesa **Numeri** e quindi seleziona una delle opzioni seguenti:
    
    **Valuta (standard)** per aggiungere un segno di dollaro e due cifre decimali ai numeri.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Valuta (personalizzato)** per specificare il numero di posizioni decimali, la modalità di visualizzazione di valori negativi, le unità, se includere o meno un prefisso o un suffisso e se includere o meno un carattere separatore.

### Utilizzare le impostazioni locali per specificare i formati del numero

Per impostazione predefinita, Tableau utilizza le impostazioni locali e linguistiche del computer per formattare i numeri.Puoi anche impostare in modo esplicito un’altra impostazione locale nel riquadro **Formato**.

Nei passaggi seguenti viene illustrato come impostare la valuta tedesca della Svizzera, utilizzando la stessa vista della sezione precedente.

1. Fai clic con il pulsante destro del mouse sull’asse Profitto e seleziona **Formato**.
2. Nella scheda Asse, in Scala, seleziona l’elenco a discesa **Numeri**, quindi seleziona **Valuta (standard)**.
3. Nell’elenco a discesa **Locale**, gli elementi vengono visualizzati nel formato **Lingua (paese)**.Per questo esempio, seleziona **Tedesco (Svizzera)**.La vista si aggiorna per mostrare le cifre di vendita come franco svizzero, formattato per la lingua tedesca.

**Suggerimento:** puoi modificare l’impostazione della valuta predefinita in modo che ogni volta che trascini la misura Profitto su una vista utilizzerà le impostazioni desiderate.Nel riquadro Dati, fai clic con il pulsante destro del mouse su **Profitto** (o su un’altra misura monetaria) e seleziona **Proprietà predefinite** > **Formato numero.**Formatta quindi il campo come mostrato in precedenza.

### Formattare i valori NULL

Quando una misura contiene valori NULL, questi ultimi vengono normalmente indicati come zero nella vista.Tuttavia, a volte ciò modifica la vista, per cui potresti scegliere di sopprimere completamente i valori NULL.Puoi formattare ogni misura per gestire i valori NULL in modo univoco.

**Per formattare i valori NULL per un campo specifico:**

1. Fai clic con il pulsante destro del mouse (CTRL+clic su Mac) nella vista contenente il valore NULL e scegli Formato.
2. Vai alla scheda **Riquadro**.
3. Nell’area Valori speciali, specifica se visualizzare o meno il valore NULL utilizzando un indicatore nell’angolo inferiore destro della vista, traccialo in base a un valore predefinito (ad esempio zero per campi numerici), nascondi il valore e collega la linea o nascondi e interrompi la linea per indicare che esiste un valore NULL.
    
    ![Riquadro di formattazione con opzioni per la modalità di visualizzazione dei valori NULL.](/tableau/current/it-it/public/desktop/it-it/Img/nullvalues3.png)
4. Se specifichi un testo nel campo **Testo**, questo appare nella vista per un valore NULL quando le etichette dell’indicatore sono attive.Vedi [Mostra e nascondi le etichette degli indicatori](https://help.tableau.com/current/pro/desktop/it-it/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Nota**: l’area Valori speciali non è disponibile per le dimensioni o le misure discrete.

## Per Tableau Server o Tableau Cloud

### Specificare un formato del numero

Quando crei una vista sul Web, puoi specificare il formato del numero per un campo utilizzato nella vista.

1. In modalità di modifica Web, fai clic con il pulsante destro del mouse su una misura nella vista e seleziona **Formato numero**.
    
    ![Menu di scelta rapida della misura con l’opzione per la formattazione dei numeri.](/tableau/current/it-it/public/desktop/it-it/Img/format_numbers_web1.png)
2. Nella finestra di dialogo visualizzata, seleziona un formato del numero.
    
    Alcuni formati forniscono impostazioni aggiuntive.Ad esempio, se selezioni Valuta, puoi anche specificare il numero di posizioni decimali, nonché le unità e se includere o meno separatori, come le virgole.
    
    In questo esempio, le vendite hanno il formato Valuta senza decimali e l’unità Migliaia (K).I numeri delle vendite nella vista si aggiornano con queste impostazioni.Si aggiornano inoltre etichette e informazioni.
    
    ![Menu a discesa con opzioni per il formato dei numeri: automatico, numero standard, numero personalizzato, valuta standard, valuta personalizzata, percentuale, notazione scientifica o personalizzato.](/tableau/current/it-it/public/desktop/it-it/Img/format_numbers_web2.png)
    
    Ecco i formati dei numeri e le relative opzioni disponibili in Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">FORMATO NUMERO</td><td style="text-align: center;">OPZIONI FORMATO</td></tr></tbody><tbody><tr><td><b>Automatico:</b> il formato viene selezionato automaticamente in base al formato specificato dall’origine dati o ai dati contenuti nel campo.</td><td>Nessuna.</td></tr><tr><td><b>Numero (personalizzato):</b> il formato è personalizzato a tua scelta.</td><td><p><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</p><p><b>Unità</b>: il numero viene visualizzato utilizzando le unità specificate.Ad esempio, se il numero è 20.000 e le unità sono migliaia, il numero sarà visualizzato come 20K.</p><p><b>Includi separatori</b>: se il numero deve mostrare separatori ogni migliaia (esempio: 100.000 o 100000).</p></td></tr><tr><td><b>Valuta (personalizzata):</b> il formato e il simbolo della valuta sono personalizzati a tua scelta.</td><td><p><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</p><p><b>Unità</b>: il numero viene visualizzato utilizzando le unità specificate.Ad esempio, se il numero è 20.000 e le unità sono migliaia, il numero sarà visualizzato come 20K.</p><p><b>Includi separatori</b>: se il numero deve mostrare separatori ogni migliaia (esempio: 100.000 o 100000).</p></td></tr><tr><td><b>Percentuale (personalizzata)</b>: i numeri vengono visualizzati come percentuale con il simbolo percentuale.Il valore di 1 viene interpretato come 100% e 0 come 0%.</td><td><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</td></tr><tr><td><b>Scientifico (personalizzato)</b>: i numeri vengono visualizzati nella notazione scientifica.</td><td><b>Posizioni decimali</b>: il numero di cifre decimali da visualizzare.</td></tr></tbody></table>