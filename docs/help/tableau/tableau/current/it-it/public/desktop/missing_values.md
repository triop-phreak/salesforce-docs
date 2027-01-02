---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed5126c478581d43456f04300d91461749c6512a9885dcd875409fbec0140442
title: Mostrare o nascondere valori mancanti o righe e colonne vuote
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19b9939f6b52382f8efb4ee75c12e3e1fc4e5e0eb7065132140c5e50da0cd801
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Mostrare o nascondere valori mancanti o righe e colonne vuote

Quando si utilizzano le date o i contenitori numerici, Tableau mostra solo i valori rappresentati nei dati.Se i dati non contengono l’intervallo completo di valori, i valori mancanti non verranno visualizzati.

Consideriamo il seguente insieme di dati.Contiene una colonna per **Mese** e una colonna per **Dimensione**.Sono presenti righe da gennaio a maggio e da settembre a dicembre, ma non sono registrati dati per giugno, luglio o agosto.Se crei un grafico a linee in Tableau, i mesi mancanti non verranno visualizzati.Facoltativamente puoi visualizzare i mesi mancanti in modo che risulti chiaro che non sono stati registrati dati durante tale periodo.

![](/tableau/current/it-it/public/desktop/it-it/Img/missing_values_0.png "un piccolo insieme di dati senza alcuna riga per giugno, luglio o agosto")

## Mostrare i valori mancanti da un intervallo noto

Tableau può dedurre i mesi mancanti di giugno, luglio e agosto da questo insieme di dati di esempio perché esiste un possibile dominio chiaramente definito, ad esempio per date o intervalli numerici.Se i dati contengono lunedì, martedì, mercoledì, sabato e domenica, Tableau può sostituire i valori mancanti con giovedì e venerdì.Tuttavia, se il set di dati fosse un elenco di colori quali verde acqua, verde, blu e giallo, Tableau non potrebbe dedurre i valori mancanti perché non esiste un modo definitivo per sapere quali dovrebbero essere i restanti valori.

Se non vedi l'opzione per Mostra valori mancanti, i dati non soddisfano i requisiti per cui Tableau può determinare i valori mancanti.

### Attivare/disattivare i valori mancanti

Per impostazione predefinita, i valori di intestazione mancanti in un intervallo di date o nei contenitori numerici non vengono visualizzati.In questo esempio l'asse x va da maggio a settembre.

![Grafico a linee che mostra i dati di vendita da gennaio a dicembre.](/tableau/current/it-it/public/desktop/it-it/Img/missing_values1.png)

Puoi visualizzare i valori di intestazione mancanti per indicare i dati incompleti.

- Fai clic con il tasto destro del mouse (CTRL+clic su Mac) sulla data o sulle intestazioni del contenitore e seleziona Mostra valori mancanti.

![Menu con l’opzione per visualizzare i valori mancanti.](/tableau/current/it-it/public/desktop/it-it/Img/missing_values3.png)

In questo esempio, l'asse x viene aggiornato per includere le intestazioni di giugno, luglio e agosto.

![Grafico a linee che illustra le tendenze delle vendite in un periodo di 12 mesi, con i valori mancanti al centro.](/tableau/current/it-it/public/desktop/it-it/Img/missing_values2.png)

Per tornare al comportamento predefinito, puoi disattivare nuovamente Mostra valori mancanti.

- Fai clic con il tasto destro del mouse (CTRL+clic su Mac) sulla data o sulle intestazioni del contenitore e deseleziona Mostra valori mancanti.

## Valore NULL e mancante

Esiste una differenza tra valori di intestazione mancanti e dati NULL.Nell'esempio dei mesi mancanti, giugno, luglio e agosto mancano dall'insieme di dati come righe intere.Marzo è presente come riga nei dati, ma il valore per la colonna Dimensione per marzo è vuoto.Questo è un valore NULL.

![](/tableau/current/it-it/public/desktop/it-it/Img/missing_vs_null.png "un piccolo insieme di dati con una cella vuota per febbraio e nessuna riga per giugno, luglio o agosto")

In una visualizzazione, l'indicatore NULL è presente solo per i valori NULL, non per le lacune dovute a valori di intestazione mancanti.

![](/tableau/current/it-it/public/desktop/it-it/Img/missing_vs_null_2.png "Un grafico a linee con lacune dovute a valori NULL e mancanti")

Puoi sostituire i valori mancanti con un campo calcolato utilizzando la funzione ZN().ZN sostituisce i valori NULL (ma non i valori di intestazione mancanti) con zeri.La dimensione per marzo è NULL, quindi `ZN(Size)` inserisce zero per marzo.Tuttavia non esiste alcuna riga per giugno, luglio o agosto. ZN non crea righe né aggiunge zeri per quei mesi poiché risultano mancanti e non NULL.

![](/tableau/current/it-it/public/desktop/it-it/Img/missing_vs_null_3.png "due grafici a barre con informazioni mancanti per diversi mesi.Uno ha anche un valore NULL, l'altro ha uno 0")

Consulta [Funzioni numeriche](https://help.tableau.com/current/public/desktop/it-it/functions_functions_number.htm) per maggiori informazioni sulla funzione ZN, o [Formattare i valori NULL](https://help.tableau.com/current/public/desktop/it-it/formatting_specific_numbers.htm#Format_null_values) per ulteriori informazioni su come gestire i valori NULL.

**Nota:** puoi anche possibile eseguire calcoli sui valori mancanti mostrati nella vista.A tale scopo, apri il menu Analisi nella parte superiore, quindi seleziona Deduci le proprietà dai valori mancanti.Per un esempio, consulta [Modellazione predittiva con indicatori generati](https://help.tableau.com/current/public/desktop/it-it/predictions_generated_marks.htm).

## Mostrare e nascondere righe e colonne vuote

Disponibile solo in Tableau Desktop.

Quando utilizzi campi che non sono date o contenitori numerici, per impostazione predefinita Tableau ne nasconde le righe e le colonne mancanti.

Immagina, ad esempio, di osservare i club studenteschi e gli studenti che ne fanno parte.Se c'è uno studente che non fa parte di un club, il suo nome non apparirà nella visualizzazione solo dimensionale di studenti e club.Puoi visualizzare le righe vuote selezionando Analisi > Layout tabella\> Mostra righe vuote.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Righe vuote nascoste (impostazione predefinita)</b></p><p>Jay non fa parte di nessun club, quindi non ci sono righe per lo studente Jay.Ogni riga ha un indicatore segnaposto (Abc).</p></td><td><p><b>Righe vuote visualizzate</b></p><p>Jay non fa parte di nessun club, ma vengono visualizzate delle righe vuote, quindi c'è una riga per Jay senza alcun indicatore segnaposto (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/missing_values5.png" alt="Grafico a barre orizzontali che mostra il totale delle ore lavorate da tre dipendenti."></td><td><img src="https://help.tableau.com/current/public/desktop/it-it/Img/missing_values4.png" alt="Grafico a barre orizzontali che mostra il totale delle ore lavorate da quattro dipendenti."></td></tr></tbody></table>

Analogamente, puoi visualizzare le colonne vuote selezionando Analisi > Layout tabella > Mostra colonne vuote.

**Nota**: se si lavora con relazioni multi-fatti in origini dati con più tabelle di base, potrebbe esserci una logica più complessa che determina quando vengono visualizzati valori NULL nelle righe vuote.Per maggiori informazioni, consulta [Informazioni sui modelli di dati con relazioni multi-fatti](https://help.tableau.com/current/public/desktop/it-it/datasource_mfr_multiple_base_tables.htm).