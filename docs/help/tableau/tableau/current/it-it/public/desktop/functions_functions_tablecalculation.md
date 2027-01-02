---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e4977f66610e67731fc0122230748c253271d46de2d1e021ec0b01c63ee08bd
title: Funzioni di calcolo tabella
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/functions_functions_tablecalculation.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/functions_functions_tablecalculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1150d823b1be97153074e15f0291eb96710a9d5ee977ca5226d55aacc539f7b9
description: Reference for table calculation functions such as INDEX, LOOKUP, and FIRST.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Funzioni di calcolo tabella

Questo articolo illustra le funzioni di calcolo tabella e i relativi utilizzi in Tableau. Mostra anche come creare un calcolo tabella utilizzando l’editor di calcolo.

## Perché utilizzare le funzioni di calcolo tabella

Le funzioni di calcolo tabella ti consentono di eseguire calcoli sui valori di una tabella.

Ad esempio, puoi calcolare la percentuale del totale di una singola vendita per l’anno oppure per diversi anni.

## Funzioni di calcolo tabella disponibili in Tableau:

Queste sono le funzioni di calcolo tabella native utilizzabili in Tableau senza un’estensione di analisi esterna.

### FIRST( )

* * *

Restituisce il numero di righe dalla riga corrente alla prima riga della partizione. Ad esempio, la seguente vista mostra le vendite trimestrali. Quando FIRST() è calcolato all’interno della partizione Data, l’offset della prima riga dalla seconda riga è -1.

![Calcolo tabella - FIRST.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_first.png)

#### Esempio

Quando l’indice di riga corrente è 3, `FIRST() = -2`.

### INDEX( )

* * *

Restituisce l’indice della riga corrente nella partizione, senza alcun ordinamento in base al valore. L’indice della prima riga inizia da 1. Ad esempio, la seguente tabella mostra le vendite trimestrali. Quando INDEX() è calcolato all’interno della partizione Data, l’indice di ogni riga è 1, 2, 3, 4....., ecc.

![Calcolo tabella - INDEX.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_index.png)

#### Esempio

Per la terza riga della partizione, `INDEX() = 3`.

### LAST( )

* * *

Restituisce il numero di righe dalla riga corrente all’ultima riga della partizione. Ad esempio, la seguente tabella mostra le vendite trimestrali. Quando LAST() è calcolato all’interno della partizione Data, l’offset dell’ultima riga dalla seconda riga è 5.

![Calcolo tabella - LAST.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_last.png)

#### Esempio

Quando l’indice di riga corrente è 3 di 7, `LAST() = 4`.

### LOOKUP(espressione, \[offset\])

* * *

Restituisce il valore dell’espressione in una riga di destinazione, specificato come offset relativo rispetto alla riga corrente. Utilizza FIRST() + n e LAST() - n come parte della definizione dell’offset per una destinazione relativa alla prima/ultima riga della partizione. Se `offset` viene omesso, la riga da confrontare può essere impostata nel menu del campo. Se la riga di destinazione non è determinabile, questa funzione restituisce NULL.

La seguente vista mostra le vendite trimestrali. Quando `LOOKUP (SUM(Sales), 2)` viene calcolato all’interno della partizione Data, ogni riga mostra il valore delle vendite da 2 trimestri nel futuro.

![Calcolo tabella - LOOKUP.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_lookup.png)

#### Esempio

`LOOKUP(SUM([Profit]), FIRST()+2)` calcola SUM(Profitto) nella terza riga della partizione.

### Funzioni MODEL\_EXTENSION

Le funzioni di estensione del modello:

- MODEL\_EXTENSION\_BOOL
- MODEL\_EXTENSION\_INT
- MODEL\_EXTENSION\_REAL
- MODEL\_EXTENSION\_STRING

vengono utilizzate per passare dati a un modello distribuito su un servizio esterno come R, TabPy o Matlab. Consulta [Passare espressioni con le estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm).

### MODEL\_PERCENTILE(espressione\_destinazione, espressione/i\_predittore)

* * *

Restituisce la probabilità (compresa tra 0 e 1) che il valore previsto sia minore o uguale all’indicatore osservato, definito dall’espressione di destinazione e da altri predittori. Questa è la funzione di distribuzione predittiva posteriore, anche nota come funzione di distribuzione cumulativa (CDF).

Questa funzione è l’inversa di MODEL\_QUANTILE. Per informazioni sulle funzioni di modellazione predittiva, consulta [Funzionamento delle funzioni di modellazione predittiva in Tableau](https://help.tableau.com/current/public/desktop/it-it/predictions_overview.htm).

#### Esempio

La formula seguente restituisce il quantile dell’indicatore per la somma delle vendite, rettificato in base al conteggio degli ordini.

`MODEL_PERCENTILE(SUM([Sales]), COUNT([Orders]))`

### MODEL\_QUANTILE(quantile, espressione\_destinazione, espressione/i\_predittore)

* * *

Restituisce un valore numerico di destinazione all’interno dell’intervallo probabile definito dall’espressione di destinazione e da altri predittori, in corrispondenza di un quantile specificato. Questo è il quantile predittivo posteriore.

Questa funzione è l’inversa di MODEL\_PERCENTILE. Per informazioni sulle funzioni di modellazione predittiva, consulta [Funzionamento delle funzioni di modellazione predittiva in Tableau](https://help.tableau.com/current/public/desktop/it-it/predictions_overview.htm).

#### Esempio

La formula seguente restituisce la somma prevista mediana (0,5) delle vendite, rettificata in base al conteggio degli ordini.

`MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))`

### PREVIOUS\_VALUE(espressione)

* * *

Restituisce il valore di questo calcolo nella riga precedente. Restituisce l’espressione data se la riga corrente è la prima riga della partizione.

#### Esempio

`SUM([Profit]) * PREVIOUS_VALUE(1)` calcola il prodotto corrente di SUM(Profitto).

### RANK(espressione, \['asc' | 'desc'\])

* * *

Restituisce la classificazione standard della concorrenza per la riga corrente della partizione. A valori identici viene assegnata una classificazione identica. Utilizza l’argomento facoltativo `'asc' | 'desc'` per specificare l’ordine crescente o decrescente. L’impostazione predefinita è decrescente.

Con questa funzione, l’insieme dei valori (6, 9, 9, 14) sarebbe classificato (4, 2, 2, 1).

I valori NULL vengono ignorati nelle funzioni di classificazione. Non sono numerati e non vengono conteggiati rispetto al numero totale di record nel calcolo della classificazione percentile.

Per informazioni sulle diverse opzioni di classificazione, consulta [Calcolo Classificazione](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

#### Esempio

L’immagine seguente mostra l’effetto delle varie funzioni di classificazione (RANK, RANK\_DENSE, RANK\_MODIFIED, RANK\_PERCENTILE e RANK\_UNIQUE) su un insieme di valori. L’insieme di dati contiene informazioni su 14 studenti (da Student A a Student N); la colonna Age (Età) mostra l’età attuale di ogni Student (studente) (tutti gli studenti hanno un’età compresa tra i 17 e i 20 anni). Le colonne rimanenti mostrano l’effetto di ogni funzione di classificazione sull’insieme dei valori di età, presumendo che la funzione conservi l’ordine predefinito (crescente o decrescente).

![Tabella che confronta la classificazione in base all’età degli studenti utilizzando diversi metodi di classificazione.](/tableau/current/it-it/public/desktop/it-it/Img/rank_compare.png)

### RANK\_DENSE(espressione, \['asc' | 'desc'\])

* * *

Restituisce la classificazione densa per la riga corrente della partizione. A valori identici è assegnata una classificazione identica, ma nella sequenza numerica non vengono inseriti intervalli. Utilizza l’argomento facoltativo `'asc' | 'desc'` per specificare l’ordine crescente o decrescente. L’impostazione predefinita è decrescente.

Con questa funzione, l’insieme dei valori (6, 9, 9, 14) sarebbe classificato (3, 2, 2, 1).

I valori NULL vengono ignorati nelle funzioni di classificazione. Non sono numerati e non vengono conteggiati rispetto al numero totale di record nel calcolo della classificazione percentile.

Per informazioni sulle diverse opzioni di classificazione, consulta [Calcolo Classificazione](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_MODIFIED(espressione, \['asc' | 'desc'\])

* * *

Restituisce la classificazione modificata della concorrenza per la riga corrente della partizione. A valori identici viene assegnata una classificazione identica. Utilizza l’argomento facoltativo `'asc' | 'desc'` per specificare l’ordine crescente o decrescente. L’impostazione predefinita è decrescente.

Con questa funzione, l’insieme dei valori (6, 9, 9, 14) sarebbe classificato (4, 3, 3, 1).

I valori NULL vengono ignorati nelle funzioni di classificazione. Non sono numerati e non vengono conteggiati rispetto al numero totale di record nel calcolo della classificazione percentile.

Per informazioni sulle diverse opzioni di classificazione, consulta [Calcolo Classificazione](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_PERCENTILE(espressione, \['asc' | 'desc'\])

* * *

Restituisce la classificazione percentile per la riga corrente della partizione. Utilizza l’argomento facoltativo `'asc' | 'desc'` per specificare l’ordine crescente o decrescente. Quello predefinito è ascendente.

Con questa funzione, l’insieme dei valori (6, 9, 9, 14) sarebbe classificato (0,00, 0,67, 0,67, 1,00).

I valori NULL vengono ignorati nelle funzioni di classificazione. Non sono numerati e non vengono conteggiati rispetto al numero totale di record nel calcolo della classificazione percentile.

Per informazioni sulle diverse opzioni di classificazione, consulta [Calcolo Classificazione](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RANK\_UNIQUE(espressione, \['asc' | 'desc'\])

* * *

Restituisce la classificazione univoca per la riga corrente della partizione. A valori identici sono assegnate classificazioni differenti. Utilizza l’argomento facoltativo `'asc' | 'desc'` per specificare l’ordine crescente o decrescente. L’impostazione predefinita è decrescente.

Con questa funzione, l’insieme dei valori (6, 9, 9, 14) sarebbe classificato (4, 2, 3, 1).

I valori NULL vengono ignorati nelle funzioni di classificazione. Non sono numerati e non vengono conteggiati rispetto al numero totale di record nel calcolo della classificazione percentile.

Per informazioni sulle diverse opzioni di classificazione, consulta [Calcolo Classificazione](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm#Rank).

### RUNNING\_AVG(espressione)

* * *

Restituisce la media mobile dell’espressione data, dalla prima riga della partizione alla riga corrente.

La seguente vista mostra le vendite trimestrali. Quando all’interno della partizione Data viene calcolato `RUNNING_AVG(SUM([Sales])`, il risultato è una media mobile dei valori di vendita per ogni trimestre.

![Calcolo tabella con media mobile.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_runningavg.png)

#### Esempio

`RUNNING_AVG(SUM([Profit]))` calcola la media mobile di SUM(Profitto).

### RUNNING\_COUNT(espressione)

* * *

Restituisce il conteggio corrente dell’espressione data, dalla prima riga della partizione alla riga corrente.

#### Esempio

`RUNNING_COUNT(SUM([Profit]))` calcola il conteggio corrente di SUM(Profitto).

### RUNNING\_MAX(espressione)

* * *

Restituisce il valore massimo corrente dell’espressione data, dalla prima riga nella partizione alla riga corrente.

![Calcolo tabella con RUNNING\_MAX.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_runningmax.png)

#### Esempio

`RUNNING_MAX(SUM([Profit]))` calcola il valore massimo corrente di SUM(Profitto).

### RUNNING\_MIN(espressione)

* * *

Restituisce il valore minimo corrente dell’espressione data, dalla prima riga della partizione alla riga corrente.

![Calcolo tabella con RUNNING\_MIN.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_runningmin.png)

#### Esempio

`RUNNING_MIN(SUM([Profit]))` calcola il valore minimo corrente di SUM(Profitto).

### RUNNING\_SUM(espressione)

* * *

Restituisce la somma corrente dell’espressione data, dalla prima riga della partizione alla riga corrente.

![Calcolo tabella con RUNNING\_SUM.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_runningsum.png)

#### Esempio

`RUNNING_SUM(SUM([Profit]))` calcola la somma corrente di SUM(Profitto)

### SIZE()

* * *

Restituisce il numero di righe della partizione. Ad esempio, la seguente vista mostra le vendite trimestrali. All’interno della partizione Data, ci sono sette righe, quindi SIZE() per la partizione Data sarà 7.

![Calcolo tabella - SIZE.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_size.png)

#### Esempio

`SIZE() = 5` quando la partizione corrente contiene cinque righe.

### Funzioni SCRIPT\_

Le funzioni SCRIPT:

- SCRIPT\_BOOL
- SCRIPT\_INT
- SCRIPT\_REAL
- SCRIPT\_STRING

vengono utilizzate per passare dati a un servizio esterno come R, TabPy o Matlab. Consulta [Passare espressioni con le estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm).

### TOTAL(espressione)

* * *

Restituisce il totale per l’espressione data in una partizione di calcolo tabella.

#### Esempio

Supponi di iniziare con questa vista:

![Calcolo tabella - TOTAL.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total.png)

Apri l’editor di calcolo e crea un nuovo campo denominato Totale:

![Calcolo tabella del totale delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total2.png)

Trascina Totale su Testo per sostituire SUM(Vendite). La vista cambia in modo tale da sommare i valori in base al valore predefinito Calcola utilizzando:

![Calcolo tabella aggiunto a una visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total3.png)

A questo punto la domanda è: qual è il valore predefinito di Calcola utilizzando? Se nel riquadro Dati fai clic con il pulsante destro del mouse (Control-clic su un Mac) su Totale e selezioni Modifica, avrai a disposizione un’ulteriore informazione:

![Calcolo tabella del totale delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total4.png)

Il valore predefinito di Calcola utilizzando è Tabella (orizzontale). Il risultato è che Totale sta sommando i valori in orizzontale su ogni riga della tabella. Quindi, il valore che vedi in ogni riga è la somma dei valori della versione originale della tabella.

I valori della riga 2011/T1 nella tabella originale erano 8601 $, 6579 $, 44262 $ e 15006 $. I valori nella tabella dopo che Totale ha sostituito SUM(Vendite) corrispondono tutti a 74.448 $, ovvero la somma dei quattro valori originali.

Nota il triangolo accanto a Totale dopo averlo trascinato su Testo:

![Calcolo tabella aggiunto a una visualizzazione e mostrato nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total5.png)

Indica che questo campo utilizza un calcolo tabella. Puoi fare clic con il pulsante destro del mouse sul campo e selezionare Modifica calcolo tabella per reindirizzare la funzione a un valore di Calcola utilizzando differente. Ad esempio, puoi impostarlo su Tabella (verticale). In questo caso, la tabella apparirebbe così:

![Calcolo tabella aggiunto a una visualizzazione e mostrato nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total6.png)

### TOTAL(espressione)

* * *

Restituisce il totale per l’espressione data in una partizione di calcolo tabella.

#### Esempio

Supponi di iniziare con questa vista:

![Calcolo tabella - TOTAL.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total.png)

Apri l’editor di calcolo e crea un nuovo campo denominato Totale:

![Calcolo tabella del totale delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total2.png)

Trascina Totale su Testo per sostituire SUM(Vendite). La vista cambia in modo tale da sommare i valori in base al valore predefinito Calcola utilizzando:

![Calcolo tabella aggiunto a una visualizzazione.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total3.png)

A questo punto la domanda è: qual è il valore predefinito di Calcola utilizzando? Se nel riquadro Dati fai clic con il pulsante destro del mouse (Control-clic su un Mac) su Totale e selezioni Modifica, avrai a disposizione un’ulteriore informazione:

![Calcolo tabella del totale delle vendite.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total4.png)

Il valore predefinito di Calcola utilizzando è Tabella (orizzontale). Il risultato è che Totale sta sommando i valori in orizzontale su ogni riga della tabella. Quindi, il valore che vedi in ogni riga è la somma dei valori della versione originale della tabella.

I valori della riga 2011/T1 nella tabella originale erano 8601 $, 6579 $, 44262 $ e 15006 $. I valori nella tabella dopo che Totale ha sostituito SUM(Vendite) corrispondono tutti a 74.448 $, ovvero la somma dei quattro valori originali.

Nota il triangolo accanto a Totale dopo averlo trascinato su Testo:

![Calcolo tabella aggiunto a una visualizzazione e mostrato nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total5.png)

Indica che questo campo utilizza un calcolo tabella. Puoi fare clic con il pulsante destro del mouse sul campo e selezionare Modifica calcolo tabella per reindirizzare la funzione a un valore di Calcola utilizzando differente. Ad esempio, puoi impostarlo su Tabella (verticale). In questo caso, la tabella apparirebbe così:

![Calcolo tabella aggiunto a una visualizzazione e mostrato nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_total6.png)

### WINDOW\_AVG(espressione, \[inizio, fine\])

* * *

Restituisce la media dell’espressione all’interno della finestra. La finestra viene definita come offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

Esiste una funzione di aggregazione equivalente: AVG. Consulta [Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm).

#### Esempio

La seguente formula restituisce la media della finestra di **SUM(Profit)** dalle due righe precedenti alla riga corrente.

`WINDOW_AVG(SUM[Profit]), -2, 0)`

### WINDOW\_CORR(espressione1, espressione2, \[inizio, fine\])

* * *

Restituisce il coefficiente di correlazione di Pearson di due espressioni all’interno della finestra. La finestra viene definita come offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

La correlazione di Pearson misura la relazione lineare tra due variabili. I risultati variano da -1 a +1 inclusi, dove 1 denota un’esatta relazione lineare positiva, come quando un cambiamento positivo in una variabile implica un cambiamento positivo di grandezza corrispondente nell’altra; 0 denota l’assenza di relazioni lineari tra la varianza, e -1 è un’esatta relazione negativa.

Esiste una funzione di aggregazione equivalente: CORR. Consulta [Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm).

#### Esempio

La seguente formula restituisce la correlazione di Pearson di SUM(Profitto) e SUM(Vendite) dalle cinque righe precedenti alla riga corrente.

`WINDOW_CORR(SUM[Profit]), SUM([Sales]), -5, 0)`

### WINDOW\_COUNT(espressione, \[inizio, fine\])

* * *

Restituisce il conteggio dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_COUNT(SUM([Profit]), FIRST()+1, 0)` calcola il conteggio di SUM(Profitto) dalla seconda riga a quella corrente

### WINDOW\_COVAR(espressione1, espressione2, \[inizio, fine\])

* * *

Restituisce la _covarianza del campione_ di due espressioni all’interno della finestra. La finestra viene definita come offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se gli argomenti di inizio e fine vengono omessi, la finestra è l’intera partizione.

Per normalizzare il calcolo della covarianza, la covarianza del campione utilizza il numero di punti dati non NULL n - 1 al posto di n, che viene invece utilizzato dalla covarianza della popolazione (con la funzione WINDOW\_COVARP). La covarianza del campione è la scelta appropriata quando i dati sono un campione casuale che viene utilizzato per stimare la covarianza per una popolazione più numerosa.

Esiste una funzione di aggregazione equivalente: COVAR. Consulta [Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm).

#### Esempio

La seguente formula restituisce la covarianza del campione di SUM(Profitto) e SUM(Vendite) dalle due righe precedenti alla riga corrente.

`WINDOW_COVAR(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_COVARP(espressione1, espressione2, \[inizio, fine\])

* * *

Restituisce la _covarianza della popolazione_ di due espressioni all’interno della finestra. La finestra viene definita come offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

La covarianza della popolazione è la covarianza del campione moltiplicata per (n-1)/n, dove n è il numero totale di punti dati non NULL. La covarianza della popolazione è la scelta appropriata quando sono disponibili dati per tutti gli elementi di interesse. Al contrario, quando è presente solo un sottoinsieme casuale di elementi, è preferibile utilizzare la covarianza del campione (con la funzione WINDOW\_COVAR).

Esiste una funzione di aggregazione equivalente: COVARP. [Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm).

#### Esempio

La seguente formula restituisce la covarianza della popolazione di SUM(Profitto) e SUM(Vendite) dalle due righe precedenti alla riga corrente.

`WINDOW_COVARP(SUM([Profit]), SUM([Sales]), -2, 0)`

### WINDOW\_MEDIAN(espressione, \[inizio, fine\])

* * *

Restituisce il valore mediano dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

Ad esempio, la seguente vista mostra i profitti trimestrali. Un valore mediano della finestra all’interno della partizione Data restituisce il profitto mediano in tutte le date.

![Calcolo tabella con un operatore WINDOW\_MEDIAN.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_windowmedian.png)

#### Esempio

`WINDOW_MEDIAN(SUM([Profit]), FIRST()+1, 0)` calcola la mediana di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_MAX(espressione, \[inizio, fine\])

* * *

Restituisce il valore massimo dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

Ad esempio, la seguente vista mostra le vendite trimestrali. Un valore massimo della finestra all’interno della partizione Data restituisce il valore massimo delle vendite in tutte le date.

![Calcolo tabella con un operatore WINDOW\_MAX.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_windowmax.png)

#### Esempio

`WINDOW_MAX(SUM([Profit]), FIRST()+1, 0)` calcola il massimo di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_MIN(espressione, \[inizio, fine\])

* * *

Restituisce il valore minimo dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

Ad esempio, la seguente vista mostra le vendite trimestrali. Un valore minimo della finestra all’interno della partizione Data restituisce il valore minimo delle vendite in tutte le date.

![Calcolo tabella con un operatore WINDOW\_MIN.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_windowmin.png)

#### Esempio

`WINDOW_MIN(SUM([Profit]), FIRST()+1, 0)` calcola il minimo di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_PERCENTILE(espressione, numero, \[inizio, fine\])

* * *

Restituisce il valore corrispondente al percentile specificato all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_PERCENTILE(SUM([Profit]), 0.75, -2, 0)` calcola il 75° percentile di SUM(Profitto) dalle due righe precedenti a quella corrente.

### WINDOW\_STDEV(espressione, \[inizio, fine\])

* * *

Restituisce la deviazione standard del campione dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_STDEV(SUM([Profit]), FIRST()+1, 0)` calcola la deviazione standard di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_STDEVP(espressione, \[inizio, fine\])

* * *

Restituisce la deviazione standard distorta dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_STDEVP(SUM([Profit]), FIRST()+1, 0)` calcola la deviazione standard di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_SUM(espressione, \[inizio, fine\])

* * *

Restituisce la somma dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

Ad esempio, la seguente vista mostra le vendite trimestrali. Una somma della finestra calcolata all’interno della partizione Data restituisce la somma delle vendite in tutti i trimestri.

![Calcolo tabella con un operatore WINDOW\_SUM.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_windowsum.png)

#### Esempio

`WINDOW_SUM(SUM([Profit]), FIRST()+1, 0)` calcola la somma di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_VAR(espressione, \[inizio, fine\])

* * *

Restituisce la varianza del campione dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_VAR((SUM([Profit])), FIRST()+1, 0)` calcola la varianza di SUM(Profitto) dalla seconda riga a quella corrente.

### WINDOW\_VARP(espressione, \[inizio, fine\])

* * *

Restituisce la varianza distorta dell’espressione all’interno della finestra. La finestra viene definita mediante offset dalla riga corrente. Utilizza FIRST()+n e LAST()-n per gli offset dalla prima o dall’ultima riga della partizione. Se l’inizio e la fine sono omessi, viene utilizzata l’intera partizione.

#### Esempio

`WINDOW_VARP(SUM([Profit]), FIRST()+1, 0)` calcola la varianza di SUM(Profitto) dalla seconda riga a quella corrente.

## Funzioni di calcolo tabella di estensione di analisi disponibili in Tableau

Le estensioni di analisi sono connessioni tra Tableau e un servizio esterno come TabPy per Python, Matlab e R. Per utilizzare le estensioni di analisi nella tua analisi, devi prima [configurare una connessione](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm) tra Tableau e il servizio esterno, ad esempio il server TabPy. Potrai quindi utilizzare script all’interno di calcoli tabella specifici (MODEL\_EXTENSION\_ per utilizzare modelli denominati pubblicati o SCRIPT\_ per passare un’espressione al servizio esterno). I dati nella visualizzazione (la "tabella" del calcolo tabella) vengono trasmessi in modo sicuro al server esterno, lo script viene eseguito e i risultati vengono ritrasmessi come output del calcolo.

## Funzioni di estensione del modello

Da utilizzare con modelli denominati distribuiti su un servizio TabPy esterno.

### MODEL\_EXTENSION\_BOOL (nome\_modello, argomenti, espressione)

* * *

Restituisce il risultato booleano di un’espressione calcolata da un modello con nome distribuito su un servizio esterno TabPy.

nome\_modello è il nome del modello di analisi distribuito che si desidera utilizzare.

Ogni argomento è una singola stringa che imposta i valori di input accettati dal modello distribuito ed è definita dal modello di analisi.

Utilizza le espressioni per definire i valori inviati da Tableau al modello di analisi. Assicurati di utilizzare le funzioni di aggregazione (SUM, AVG e così via) per aggregare i risultati.

Quando si utilizza la funzione, i tipi di dati e l’ordine delle espressioni devono corrispondere a quelli degli argomenti di input.

#### Esempio

`MODEL_EXTENSION_BOOL ("isProfitable","inputSales", "inputCosts", SUM([Sales]), SUM([Costs]))`

### MODEL\_EXTENSION\_INT (nome\_modello, argomenti, espressione)

* * *

Restituisce il risultato booleano di un’espressione calcolata da un modello con nome distribuito su un servizio esterno TabPy.

nome\_modello è il nome del modello di analisi distribuito che si desidera utilizzare.

Ogni argomento è una singola stringa che imposta i valori di input accettati dal modello distribuito ed è definita dal modello di analisi.

Utilizza le espressioni per definire i valori inviati da Tableau al modello di analisi. Assicurati di utilizzare le funzioni di aggregazione (SUM, AVG e così via) per aggregare i risultati.

Quando si utilizza la funzione, i tipi di dati e l’ordine delle espressioni devono corrispondere a quelli degli argomenti di input.

#### Esempio

`MODEL_EXTENSION_INT ("getPopulation", "inputCity", "inputState", MAX([City]), MAX ([State]))`

### MODEL\_EXTENSION\_REAL (nome\_modello, argomenti, espressione)

* * *

Restituisce un risultato reale di un’espressione calcolata da un modello con nome distribuito su un servizio esterno TabPy.

nome\_modello è il nome del modello di analisi distribuito che si desidera utilizzare.

Ogni argomento è una singola stringa che imposta i valori di input accettati dal modello distribuito ed è definita dal modello di analisi.

Utilizza le espressioni per definire i valori inviati da Tableau al modello di analisi. Assicurati di utilizzare le funzioni di aggregazione (SUM, AVG e così via) per aggregare i risultati.

Quando si utilizza la funzione, i tipi di dati e l’ordine delle espressioni devono corrispondere a quelli degli argomenti di input.

#### Esempio

`MODEL_EXTENSION_REAL ("profitRatio", "inputSales", "inputCosts", SUM([Sales]), SUM([Costs]))`

### MODEL\_EXTENSION\_STRING (nome\_modello, argomenti, espressione)

* * *

Restituisce il risultato stringa di un’espressione calcolata da un modello con nome distribuito su un servizio esterno TabPy.

nome\_modello è il nome del modello di analisi distribuito che si desidera utilizzare.

Ogni argomento è una singola stringa che imposta i valori di input accettati dal modello distribuito ed è definita dal modello di analisi.

Utilizza le espressioni per definire i valori inviati da Tableau al modello di analisi. Assicurati di utilizzare le funzioni di aggregazione (SUM, AVG e così via) per aggregare i risultati.

Quando si utilizza la funzione, i tipi di dati e l’ordine delle espressioni devono corrispondere a quelli degli argomenti di input.

#### Esempio

`MODEL_EXTENSION_STR ("mostPopulatedCity", "inputCountry", "inputYear", MAX ([Country]), MAX([Year]))`

## Funzioni SCRIPT

Invece di utilizzare un modello esterno definito come le funzioni MODEL\_EXPRESSION, le funzioni SCRIPT vengono utilizzate per specificare l'espressione direttamente nel calcolo della tabella.

**Nota**: in seguito alle chiamate è prevista la restituzione di una singola colonna contenente lo stesso numero di righe inviate alla funzione.

### SCRIPT\_BOOL

* * *

Restituisce come risultato un valore booleano dall’espressione specificata. L’espressione viene passata direttamente a un’istanza di servizio di estensione di analisi in esecuzione.

Nelle espressioni R, utilizza .arg_n_ (con un punto iniziale) per fare riferimento ai parametri (.arg1, .arg2, ecc.).

Nelle espressioni Python, utilizza \_arg_n_ (con un carattere di sottolineatura iniziale).

#### Esempi

Nell’esempio R, .arg1 è uguale a SUM(\[Profitto\]):

`SCRIPT_BOOL("is.finite(.arg1)", SUM([Profit]))`

Nell’esempio successivo, la funzione restituisce True per gli ID dei negozi nello stato di Washington e False negli altri casi. Questo esempio potrebbe essere la definizione di un campo calcolato intitolato IsStoreInWA.

`SCRIPT_BOOL('grepl(".*_WA", .arg1, perl=TRUE)',ATTR([Store ID]))`

Un comando per Python assumerebbe questa forma:

`SCRIPT_BOOL("return map(lambda x : x > 0, _arg1)", SUM([Profit]))`

### SCRIPT\_INT

* * *

Restituisce come risultato un numero intero dall’espressione specificata. L’espressione viene passata direttamente a un’istanza di servizio di estensione di analisi in esecuzione.

Nelle espressioni R, utilizza .arg_n_ (con un punto iniziale) per fare riferimento ai parametri (.arg1, .arg2, ecc.)

Nelle espressioni Python, utilizza \_arg_n_ (con un carattere di sottolineatura iniziale).

#### Esempi

Nell’esempio R, .arg1 è uguale a SUM(\[Profitto\]):

`SCRIPT_INT("is.finite(.arg1)", SUM([Profit]))`

Nell’esempio seguente, il clustering k-viene utilizzato per creare tre cluster:

`SCRIPT_INT('result <- kmeans(data.frame(.arg1,.arg2,.arg3,.arg4), 3);result$cluster;', SUM([Petal length]), SUM([Petal width]),SUM([Sepal length]),SUM([Sepal width]))`

Un comando per Python assumerebbe questa forma:

`SCRIPT_INT("return map(lambda x : int(x * 5), _arg1)", SUM([Profit]))`

### SCRIPT\_REAL

* * *

Restituisce come risultato un numero reale dall’espressione specificata. L’espressione viene passata direttamente a un’istanza di servizio di estensione di analisi in esecuzione. Nelle

espressioni R, utilizza .arg_n_ (con un punto iniziale) per fare riferimento ai parametri (.arg1, .arg2, ecc.)

Nelle espressioni Python, utilizza \_arg_n_ (con un carattere di sottolineatura iniziale).

#### Esempi

Nell’esempio R, .arg1 è uguale a SUM(\[Profitto\]):

`SCRIPT_REAL("is.finite(.arg1)", SUM([Profit]))`

L’esempio seguente converte i valori di temperatura da Celsius a Fahrenheit.

`SCRIPT_REAL('library(udunits2);ud.convert(.arg1, "celsius", "degree_fahrenheit")',AVG([Temperature]))`

Un comando per Python assumerebbe questa forma:

`SCRIPT_REAL("return map(lambda x : x * 0.5, _arg1)", SUM([Profit]))`

### SCRIPT\_STR

* * *

Restituisce come risultato una stringa dall’espressione specificata. L’espressione viene passata direttamente a un’istanza di servizio di estensione di analisi in esecuzione.

Nelle espressioni R, utilizza .arg_n_ (con un punto iniziale) per fare riferimento ai parametri (.arg1, .arg2, ecc.)

Nelle espressioni Python, utilizza \_arg_n_ (con un carattere di sottolineatura iniziale).

#### Esempi

Nell’esempio R, .arg1 è uguale a SUM(\[Profitto\]):

`SCRIPT_STR("is.finite(.arg1)", SUM([Profit]))`

L’esempio seguente estrae un’abbreviazione di stato da una stringa più complicata (nella forma originale 13XSL\_CA, A13\_WA):

`SCRIPT_STR('gsub(".*_", "", .arg1)',ATTR([Store ID]))`

Un comando per Python assumerebbe questa forma:

`SCRIPT_STR("return map(lambda x : x[:2], _arg1)", ATTR([Region]))`

## Creare un calcolo tabella utilizzando l’editor di calcolo

Per informazioni su come creare un calcolo tabella utilizzando l’editor di calcolo, segui i passaggi seguenti.

**Nota**: è possibile creare calcoli tabella in Tableau in diversi modi. In questo esempio, viene mostrato solo uno di questi modi. Per maggiori informazioni, consulta [Trasformare i valori con i calcoli tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm).

### Fase 1: creare la visualizzazione

1. In Tableau Desktop, connettiti all’origine dati salvata **Sample - Superstore**, fornita con Tableau.
2. Passa a un foglio di lavoro.
3. Dal riquadro **Dati**, sotto Dimensioni, trascina Data ordine sullo spazio Colonne.
4. Dal riquadro **Dati**, sotto Dimensioni, trascina Sottocategoria sullo spazio Righe.
5. Dal riquadro **Dati**, in Misure, trascina Vendite su Testo nella scheda Indicatori.
    
    La visualizzazione viene aggiornata in una tabella di testo.
    
    ![Una visualizzazione di Tableau con una tabella.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_functions1.png)

### Fase 2: creare il calcolo tabella

1. Seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo che si apre, esegui le seguenti operazioni:

- Denomina il campo calcolato Somma corrente del profitto.
- Immetti la seguente formula:
    
    `RUNNING_SUM(SUM([Profit]))`
    
    Questa formula calcola la somma corrente delle vendite del profitto. Il calcolo si riferisce a tutta la tabella.
- Al termine, fai clic su OK.
    
    Visualizzerai il nuovo campo calcolo tabella in Misure nel riquadro Dati. Proprio come gli altri campi, puoi utilizzarlo in una o più visualizzazioni.

### Fase 3: utilizzare il calcolo tabella nella visualizzazione

1. Dal riquadro Dati, in Misure, trascina Somma corrente del profitto su Colore nella scheda Indicatori.
2. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Quadrato.
    
    La visualizzazione viene aggiornata in una tabella evidenziata:
    
    ![Campo a cui è applicato un calcolo tabella nella scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_functions2.png)

### Fase 4: modificare il calcolo tabella

1. Sulla scheda Indicatori, fai clic con il pulsante destro del mouse su Somma corrente del profitto e seleziona Modifica calcolo della tabella.
2. Nella finestra di dialogo Calcolo tabella che si apre, sotto Calcola usando, seleziona Tabella (giù).
    
    La visualizzazione si aggiorna come segue:
    
    ![Campo a cui è applicato un calcolo di Tableau sulla scheda Indicatori.](/tableau/current/it-it/public/desktop/it-it/Img/tablecalc_functions3.png)

## Vedi anche

[Creare un calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm#Create)

[Tipi di calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm)

[Personalizzare i calcoli tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_custom.htm)

[Calcoli tabella rapidi](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_quick.htm)

[Funzioni in Tableau](https://help.tableau.com/current/public/desktop/it-it/functions.htm)

[Funzioni di Tableau (per categoria)](https://help.tableau.com/current/public/desktop/it-it/functions_all_categories.htm)

[Funzioni di Tableau (in ordine alfabetico)](https://help.tableau.com/current/public/desktop/it-it/functions_all_alphabetical.htm)