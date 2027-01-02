---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75721a3885718af1e30c7927e6954d8929ff02fd19b57c2ccd918f0bfe759379
title: Suggerimenti per lavorare con i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_tips.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_tips.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38276c51577bcade22aac2c63825ba4b106cd934bc1ca6d9a6960fc18adf6baf
description: Tips for formatting data for analysis, like pivoting crosstabs and removing blank cells.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Suggerimenti per lavorare con i dati

I dati possono essere organizzati in diversi modi. Per trarre vantaggio da Tableau Desktop, Tableau consiglia di collegarsi ai dati formattati per l’analisi. In particolare, i dati che sono:

- il più granulari possibile piuttosto che aggregati (come i dati meteorologici giornalieri piuttosto che le medie mensili)
- organizzati come una tabella di database (piuttosto che una tabella a colonne, come una tabella a campi incrociati)
- privati di informazioni estranee (tutto ciò che non sono i dati e le relative intestazioni)

Quando i dati sono strutturati per l’analisi, è molto più facile porre e rispondere alle domande. Tableau può aggregare i dati non elaborati al livello desiderato, piuttosto che essere limitato dalle aggregazioni già presenti nei dati. I gruppi e le gerarchie possono essere creati in base alle necessità e i calcoli possono essere eseguiti nel flusso di analisi.

Tableau Desktop dispone di opzioni di pulizia di base e di uno Interprete dei dati. Tableau Prep può essere necessario per problemi di formattazione più complessi.

Le seguenti sezioni specifiche di Tableau Desktop evidenziano e forniscono suggerimenti per risolvere alcuni problemi o formattazioni comuni che possono rendere difficile l’analisi dei dati.

## Pivot dei dati in formato a campi incrociati

Quando i dati vengono formattati in formato a campi incrociati, la tabella è a colonne. In una tabella a colonne, le variabili sono memorizzate come intestazioni di colonna. Tuttavia, Tableau Desktop è ottimizzato per i dati disposti a righe. In una tabella a righe, le variabili sono archiviate nei valori delle righe.

Ad esempio, supponiamo di avere una tabella a colonne che mostra i voti di matematica, scienze e storia per gli studenti delle scuole elementari.

![Tabella a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola e tre materie scolastiche (matematica, scienze e storia) per tre studenti. Le colonne dedicate alle materie scolastiche sono evidenziate in arancione chiaro.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_crosstab.png)

Tableau Desktop è ottimizzato per connettersi alle tabelle a righe, dove i valori di matematica, scienze e storia sono organizzati sotto una colonna denominata "Materia" e i voti di ogni studente sono organizzati sotto una colonna denominata "Voto". Puoi trasformare tramite pivot le colonne in righe modificando manualmente i dati di Excel. In alternativa, esegui la connessione ai dati Excel da Desktop e quindi utilizza l’opzione di rotazione. Per maggiori informazioni sull’opzione pivot, consulta [Ruotare i dati da colonne a righe](https://help.tableau.com/current/public/desktop/it-it/pivot.htm).

![Esempio di tabella pivot a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola, la materia e il punteggio di valutazione dello studente.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_crosstab_pivot.png)

## Rimuovere i dati pre-aggregati

I dati possono spesso essere pre-aggregati. Vale a dire che i dati possono contenere somme, medie, mediane, ecc. Un esempio comune di dati pre-aggregati si presenta sotto forma di subtotali e totali complessivi. I subtotali e i totali complessivi sono calcolati a partire dai dati grezzi, ma non fanno parte dei dati grezzi stessi.

Ad esempio, supponiamo di avere una tabella che contiene una riga di informazioni sui subtotali.

![Tabella a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola e tre materie scolastiche (matematica, scienze e storia) per cinque studenti. Nella parte finale della tabella è presente una riga di subtotali evidenziata in arancione chiaro che mostra la somma dei punteggi degli studenti in ogni materia.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_preagg.png)

In questo caso, i dati pre-aggregati devono essere rimossi. Per utilizzare i subtotali e i totali complessivi nell’analisi, rimuovi manualmente questo tipo di informazioni dalla tabella. Esegui quindi la connessione ai dati Excel da Desktop e calcola i subtotali e i totali complessivi utilizzando l’opzione Totali. Per maggiori informazioni, consulta [Mostra totali in una visualizzazione](https://help.tableau.com/current/public/desktop/it-it/calculations_totals_grandtotal_turnon.htm). In alternativa, esegui la connessione ai dati Excel da Desktop, attiva lo Interprete dei dati e quindi utilizza l’opzione Totali. Per maggiori informazioni, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/public/desktop/it-it/data_interpreter.htm).

![Tabella a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola e tre materie scolastiche (matematica, scienze e storia) per cinque studenti. Nella parte finale della tabella è presente una riga di subtotali evidenziata in arancione chiaro che mostra la somma dei punteggi degli studenti in ogni materia. La riga è barrata in rosso.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_preagg_remove.png)

## Rimuovere o escludere testo introduttivo

I dati Excel forniti sotto forma di report possono contenere titoli o blocchi di testo introduttivo. Poiché Desktop prevede intestazioni di colonna o valori di riga nella prima riga di una tabella, queste informazioni possono causare problemi durante l’analisi.

Ad esempio, supponiamo di avere una tabella che contiene un titolo e una data del report.

![Esempio di tabella a campi incrociati con i dettagli nell’angolo superiore evidenziati in arancione chiaro con la dicitura “Report Excel, gennaio 2017”.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_introstuff.png)

In questo caso, il titolo e la data devono essere rimossi. Per utilizzare un titolo e una data per un report, esegui una delle seguenti operazioni:

- Rimuovi manualmente queste informazioni dai dati Excel. Esegui quindi la connessione ai dati Excel da Desktop e aggiungi un titolo del report utilizzando l’opzione Titolo. Per maggiori informazioni, consulta [Formattare singole parti della vista](https://help.tableau.com/current/public/desktop/it-it/formatting_specific_titlecaption.htm).
- Esegui quindi la connessione ai dati Excel da Desktop, attiva lo Interprete dei dati e quindi utilizza l’opzione Titolo. Per maggiori informazioni, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/public/desktop/it-it/data_interpreter.htm).
- Se non è possibile rimuovere queste informazioni dai dati di Excel, crea un intervallo con nome ed esegui la connessione all’intervallo con nome da Desktop. Per maggiori informazioni, consulta [Excel](https://help.tableau.com/current/public/desktop/it-it/examples_excel.htm).

![Esempio di tabella a campi incrociati con dettagli non necessari nell’angolo superiore barrati in rosso. Questi dettagli riportano la dicitura “Report Excel, gennaio 2017”.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_introstuff_remove.png)

## Compattare le intestazioni gerarchiche in una singola riga

In generale, Tableau Desktop prevede che solo la prima riga dei dati Excel contenga intestazioni di colonna. I dati che contengono più livelli di intestazioni di colonna possono causare problemi durante l’analisi.

Ad esempio, supponiamo di avere una tabella che contiene un’intestazione principale e più intestazioni secondarie.

![Tabella a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola e tre materie scolastiche (matematica, scienze e storia) per quattro studenti. Nella parte superiore della tabella è presente un’intestazione con la dicitura “California” evidenziata in arancione chiaro.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_hierheaders.png)

In questo caso, la gerarchia delle intestazioni deve essere compattata o rimossa. A tale scopo, puoi creare manualmente una nuova colonna per ogni intestazione nella gerarchia direttamente nei dati di Excel. In alternativa, esegui la connessione ai dati Excel da Tableau Desktop e quindi attiva lo Interprete dei dati. Verifica che le intestazioni siano compattate correttamente. Per maggiori informazioni sullo Interprete dei dati, consulta [Pulire dati importati da Excel, CSV, PDF e Fogli Google con Interprete dei dati](https://help.tableau.com/current/public/desktop/it-it/data_interpreter.htm).

![Tabella a campi incrociati che mostra il numero di matricola, stati, generi, scuole e punteggi dei test degli studenti. La colonna Stato è evidenziata in verde chiaro.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_hierheaders_flat.png)

### Non creare celle vuote

Se crei nuove colonne per le intestazioni gerarchiche, fai in modo che ogni cella nelle nuove colonne contenga valori.

![Esempio di tabella pivot a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola, la materia e il punteggio di valutazione dello studente. La colonna Stato è evidenziata in arancione chiaro e, delle dieci righe totali della colonna, solo otto contengono testo.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_blankcells.png)

Potresti ripetere lo stesso valore per ogni riga, ma è comunque importante che ogni riga contenga i dati che la associano ai dati memorizzati nell’intestazione gerarchica. È necessario rimuovere manualmente le celle vuote dai dati Excel.

![Esempio di tabella pivot a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola, la materia e il punteggio di valutazione dello studente. La colonna Stato è evidenziata in verde chiaro e in ciascuna delle dieci righe sono riportati gli stati.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_blankcells_none.png)

## Rimuovere le righe vuote

Verifica che nei dati non siano presenti righe vuote. Per correggere le righe vuote, è necessario rimuovere le righe vuote dai dati Excel.

![Esempio di tabella pivot a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola, la materia e il punteggio di valutazione dello studente. Sono presenti due righe vuote evidenziate in arancione chiaro.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_blankrows.png)

## Aggiungere intestazioni mancanti

Verifica che non vi siano intestazioni di colonna mancanti. Per correggere le intestazioni mancanti, devi aggiungere manualmente le intestazioni mancanti ai dati di Excel.

![Esempio di tabella pivot a campi incrociati che mostra il numero di matricola, il sesso, la regione della scuola, la materia e il punteggio di valutazione dello studente. Sono presenti due intestazioni di colonna vuote evidenziate in arancione chiaro.](/tableau/current/it-it/public/desktop/it-it/Img/excel_tips_blankheaders.png)