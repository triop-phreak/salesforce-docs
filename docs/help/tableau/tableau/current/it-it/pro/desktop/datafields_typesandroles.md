---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a94f46db53a8490df359f318aa77fe271ef4dd51098b30fba5ebbd1e2c6c2853
title: Dimensioni e misure, blu e verde
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b3cb7a3b3cd0b73578989aaa87b5b6ffbcce78e6da8cd654fa72eb2309205ed9
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Passa al contenuto principale](#main-content)

# Dimensioni e misure, blu e verde

Tableau identifica ciascun campo come dimensione o misura nel riquadro Dati, a seconda del tipo di dati contenuti nel campo.Questi campi vengono utilizzati per creare l’analisi.

Per risorse e video correlati, consulta [Dimensioni e misure rispetto a variabili continue e discrete](Https://www.tableau.com/it-it/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (in inglese).

## Informazioni sui ruoli e i tipi di campi dati

I campi dati vengono creati dalle colonne dell’origine dati.A ogni campo viene assegnato automaticamente un tipo di dati (ad esempio, numero intero, stringa o data) e un ruolo: dimensione discreta o misura continua (oppure, meno comunemente, una dimensione continua o una misura discreta).

- Le _dimensioni_ consentono di raggruppare o segmentare i dati.Le dimensioni contengono in genere valori qualitativi (come nomi, date o dati geografici).Puoi usare le dimensioni per classificare i tuoi dati.Le dimensioni influenzano il livello di dettaglio nella vista.
- Le _misure_ vengono aggregate.Le misure contengono in genere valori numerici quantitativi che è possibile misurare.Quando trascini una misura nella vista, Tableau applica un’aggregazione sul campo.
    - Per maggiori informazioni sull’aggregazione, consulta [Elenco di aggregazioni predefinite in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm#AggFuncs) e [Funzioni aggregate in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_aggregate_create.htm).

### Confronto tra campi blu e verdi

Tableau rappresenta i dati in modo diverso nella vista a seconda che il campo sia discreto o continuo.I termini _continuo_ e _discreto_ appartengono all’ambito matematico.

- Per _continuo_ si intende un valore che “costituisce un intero, senza interruzione”.Questi campi sono colorati di verde.Quando un campo continuo viene inserito nello spazio Righe o Colonne, nella vista viene creato un asse.
- _Discreto_ significa “separato individualmente e distinto”.Questi campi sono colorati di blu.Quando un campo discreto viene inserito nello spazio Righe o Colonne, nella vista viene creata un’intestazione.

### Tipi di campi possibili in Tableau

Questa tabella mostra esempi relativi all’aspetto dei quattro diversi tipi di campo nella vista.Per ulteriori informazioni sulla differenza tra questi tipi di campi, guarda il video di formazione [Differenze tra dimensioni e misure discrete e continue](Https://www.tableau.com/it-it/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (3 minuti, in inglese).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Dimensioni distinte</td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/discrete_dim.png" alt="Pulsante blu denominato “Nome prodotto”"></td></tr><tr><td>Dimensioni continue*</td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/continuous_dim.png" alt="Campo verde di dimensione continua."></td></tr><tr><td>Misure distinte</td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/discrete_meas.png" alt="Pulsante blu denominato “SUM(Profit)”"></td></tr><tr><td>Misure continue</td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/continuous_meas.png" alt="Campo verde di misura continua."></td></tr></tbody></table>

\*Le dimensioni con tipo di dati Stringa o Booleano non possono essere continue.Le date sono la dimensione continua più comune.

### Riconoscere una misura

È possibile riconoscere visivamente un campo relativo a una misura per il fatto che l’istanza del campo nella vista ("pill") è aggregata con una funzione.L’aggregazione è indicata prima del nome del campo, ad esempio `AVG([Age])`.

Esistono tuttavia eccezioni:

- Le date presentano in genere indicatori di granularità, ad esempio “WEEK” in `WEEK([Order Date])` anche quando sono dimensioni.
- Talvolta le dimensioni possono essere aggregate con aggregazioni specifiche come CNT o ATTR, che le trasformano di fatto in misure.
- I calcoli tabella sono misure.Sono contraddistinti da un’icona delta e possono includere o meno un’aggregazione: ![](/tableau/current/it-it/pro/desktop/it-it/Img/field_tablecalc.png "Un indicatore di campo verde con un’icona a forma di triangolo")
- Se la vista completa è disaggregata, per definizione tutti i campi sono dimensioni.Per maggiori dettagli, consulta [Come disaggregare i dati](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm#DisAggData).
- Se utilizzi un’origine dati multidimensionale, i campi vengono aggregati nell’origine dati e l’aggregazione non viene mostrata nel campo (pill).
    - Con un’origine dati (multidimensionale) del cubo, le opzioni per la modifica dei ruoli dei dati sono limitate.In Tableau Desktop i cubi sono supportati solo su Windows.Puoi modificare alcune misure da continue a discrete, ma, in generale, non puoi modificare il ruolo dei dati per i campi nelle origini dati cubo.Per maggiori informazioni, consulta [Origini dati cubo](https://help.tableau.com/current/pro/desktop/it-it/cubes.htm).

> [!TIP]
> 
> **Suggerimento**: puoi impostare l’aggregazione predefinita e altre proprietà e impostazioni per i campi.Per i dettagli su come personalizzare i campi nel riquadro Dati, consulta [Organizzare e personalizzare i campi nel riquadro Dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_dwfeatures.htm), [Modificare le impostazioni predefinite per i campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_fieldproperties.htm) e [Lavorare con i campi dati nel riquadro Dati](https://help.tableau.com/current/pro/desktop/it-it/datafields_understanddatawindow.htm).

## Esempi di campi continui e distinti utilizzati in una vista

Per informazioni dettagliate sulla conversione dei campi tra continuo e distinto, consulta [Convertire i campi tra distinto e continuo](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles_convertdisctocont.htm).

Nell’esempio a sinistra, poiché il campo Quantità è **Continuo**, viene creato un asse orizzontale lungo la parte inferiore della vista.Il campo verde e l’asse consentono di sapere che si tratta di un campo continuo.

Nell’esempio sulla destra, il campo **Quantità** è Discreto.Questo crea un’intestazione orizzontale invece di un asse.Il campo blu e le intestazioni orizzontali consentono di sapere che il campo è discreto.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Campo Quantità <b>Continuo</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Campo Quantità <b>Discreto</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/cont_disct_1.png" alt="Grafico a linee che mostra le vendite rispetto alla quantità."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/cont_disct_2.png" alt="Grafico a barre che mostra le vendite in base al volume."></td></tr></tbody></table>

In entrambi gli esempi, il campo **Vendite** è impostato su **Continuo**.Questo crea un asse verticale, in quanto il campo è continuo e si trova nello spazio Righe.Se fosse nello spazio Colonne, l’asse sarebbe orizzontale.L’aggregazione SUM indica che si tratta di una misura.

L’assenza di una funzione di aggregazione nel nome del campo **Quantità** indica che si tratta di una dimensione.

## Campi dimensione nella vista

Spesso, i campi dell’area Dimensioni sono discreti quando vengono aggiunti a una vista, con uno sfondo blu.Le dimensioni data e le dimensioni numeriche possono essere distinte o continue e tutte le misure possono essere distinte o continue.

Quando trascini un campo di dimensione distinto in Righe o Colonne, Tableau crea intestazioni di colonna o di riga.

![Dimensione Categoria con intestazioni di colonna per Arredamento, Forniture per ufficio e Tecnologia](/tableau/current/it-it/pro/desktop/it-it/Img/dim_meas1.png)

Dopo aver trascinato una dimensione in Righe o Colonne, puoi modificare il campo in una misura.Fai clic sul campo e scegli Misura, quindi seleziona un’aggregazione.Ora la vista contiene un asse continuo invece di intestazioni di colonna o di riga e il campo è verde:

![Grafico a barre orizzontale che mostra l’asse continuo per un conteggio di tre categorie](/tableau/current/it-it/pro/desktop/it-it/Img/dim_meas2.png)

Le dimensioni data possono essere distinte o continue.Le dimensioni contenenti stringhe o valori booleani non possono essere continue.

Tableau non aggrega le dimensioni.Per scoprire i diversi tipi di aggregazione che possono essere eseguiti da Tableau, consulta l’[Elenco di aggregazioni predefinite in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm#AggFuncs).

Nelle query di Tableau, le dimensioni nella vista sono espresse in SQL come clausole "Raggruppa per".

## In che modo le dimensioni influenzano il livello di dettaglio nella vista

Il livello di dettaglio in una vista si riferisce al livello di granularità dei dati in base alla dimensione e ai dati di misura nella vista.

Man mano che si aggiungono le dimensioni a Righe o Colonne, il numero di indicatori nella vista può aumentare.

Per comprendere perché l’aggiunta di dimensioni aumenta il numero di indicatori nella vista, esegui le operazioni descritte di seguito:

1. Trascina Segmento su Colonne.
    
    La barra di stato nella parte inferiore della finestra di Tableau mostra che sono adesso presenti tre indicatori nella vista:
    
    ![La scheda dell’origine dati mostra 3 indicatori e una tabella di 1 riga per 3 colonne.](/tableau/current/it-it/pro/desktop/it-it/Img/add_dims1.png)
    
    Questi indicatori contengono testo segnaposto, `Abc`, perché in questa fase si sta creando solo la struttura della vista.
2. Trascina Regione su Colonne.
    
    A questo punto sono disponibili 12 indicatori.Tre valori in Segmento moltiplicati per quattro valori in Regione dà come risultato 12.
3. Trascina \[Data di spedizione\] nelle righe.
    
    Il totale è ora di 57 indicatori (tre segmenti per quattro regioni in cinque anni fanno 60, ma non ci sono dati su tre possibili combinazioni).
    
    Potremmo continuare ad aggiungere dimensioni alle righe e alle colonne per osservare come il numero di indicatori totali continui a crescere.La codifica di una dimensione mediante una proprietà nella scheda Indicatori (ad esempio Colore o Dimensione) aumenta il numero di indicatori senza aggiungere intestazioni.Questo utilizzo delle dimensioni per determinare la scomposizione degli indicatori è noto come impostazione del _livello di dettaglio_.
    
    L’aggiunta di una dimensione a una delle posizioni seguenti in Tableau ha effetto sul livello di dettaglio:
    
    ![Spazi e sezioni visualizzazione correlati a espressioni LOD sono evidenziati in una dashboard di Tableau vuota.Le aree evidenziate sono Pagine, Colonne, Righe, un’area del foglio e i seguenti indicatori nella scheda Indicatori: Colore, Dimensione, Etichetta, Dettaglio e Percorso.](/tableau/current/it-it/pro/desktop/it-it/Img/calculations_lod_shelves.png)
4. la vista contiene ora 57 istanze separate di `Abc`, essendo solo struttura senza contenuto.Trascina Vendite su Testo per visualizzare i valori.La vista può ora essere considerata completa:
    
    ![Un foglio di lavoro Tableau con una tabella di testo della somma delle vendite per segmento e regione rispetto all’anno precedente.](/tableau/current/it-it/pro/desktop/it-it/Img/add_dims2.png)

### Note

- Talvolta l’aggiunta di una misura alla vista può aumentare il numero di indicatori nella vista.Ad esempio, con Vendite in Righe, il numero di indicatori è 57.Se però inserisci anche Profitto in Righe, il numero di indicatori aumenta a 114.Tuttavia, questo non equivale a cambiare il livello di dettaglio della vista.
- Il numero di indicatori nella vista non è sempre uguale a quello ottenuto moltiplicando il numero di membri di ciascuna dimensione.Esistono molteplici ragioni per cui il numero di indicatori potrebbe essere inferiore.Per forzare un indicatore a visualizzare ogni possibile combinazione, puoi utilizzare Mostra valori mancanti.Per maggiori informazioni su come mostrare i valori mancanti, consulta [Mostrare o nascondere valori mancanti o righe e colonne vuote](https://help.tableau.com/current/pro/desktop/it-it/missing_values.htm).
    
    ![Menu contestuale per un asse con opzioni per mantenere solo, escludere, nascondere, eseguire il drill-down, formattare, ruotare l'etichetta, mostrare l'intestazione e mostrare i valori mancanti.](/tableau/current/it-it/pro/desktop/it-it/Img/add_dims3.png)

## Campi misura nella vista

Quando trascini una misura nella vista, questa viene aggregata per impostazione predefinita.Il tipo di aggregazione varia a seconda del tipo di vista.Verifica sempre l’aggregazione e modificala se necessario.Per i dettagli, consulta "Modificare l’aggregazione predefinita" in [Modificare le impostazioni predefinite per i campi](https://help.tableau.com/current/pro/desktop/it-it/datafields_fieldproperties.htm).Per maggiori informazioni sull’aggregazione, consulta [Aggregazione di dati in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm).

Quando trascini un campo continuo dal riquadro Dati in Righe o Colonne, Tableau crea un asse continuo per tale campo.

![Grafico a barre orizzontale che mostra le vendite per le categorie di Arredamento, Forniture per ufficio e Tecnologia](/tableau/current/it-it/pro/desktop/it-it/Img/dim_meas3.png)

Se fai clic sul campo e lo modifichi in Distinto, i valori diventano intestazioni di colonna.

![Tabella dei dati di vendita discreti per categoria](/tableau/current/it-it/pro/desktop/it-it/Img/dim_meas4.png)

Tableau continua ad aggregare i valori per il campo.Anche se il campo ora è discreto, si tratta ancora di una misura e Tableau aggrega le misure per impostazione predefinita.

Quando Tableau classifica erroneamente un campo come dimensione o misura, puoi convertirlo e modificarne il ruolo.Se non è previsto che una misura venga aggregata (ad esempio, gli ID numerici), converti il campo in una dimensione.

Per informazioni correlate, consulta [Convertire una misura in una dimensione](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles_convertdimtomeas.htm).

Per informazioni dettagliate sulla conversione dei campi tra continuo e distinto, consulta [Convertire i campi tra distinto e continuo](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles_convertdisctocont.htm).

## In che modo i campi continui e distinti modificano la vista

I termini _continuo_ e _discreto_ appartengono all’ambito matematico.Per continuo si intende un valore che “costituisce un intero, senza interruzione”; discreto indica invece “individualmente separato e distinto”.

I campi possono essere continui o discreti.Quando trascini un campo verde in Colonne o Righe, i valori sono continui e Tableau crea un asse.Quando trascini un campo blu in Colonne o Righe, i valori sono discreti e Tableau crea intestazioni di colonna o di riga.

### Campi continui generano assi

Se un campo contiene valori che sono numeri che possono essere aggiunti, aggregati o di cui può essere eseguita la media, il campo viene aggiunto come campo di misura nel riquadro Dati quando esegui per la prima volta la connessione a un’origine dati.Tableau presuppone che i valori siano continui.

Tableau mostra un asse quando trascini un campo continuo su Righe o Colonne.Un asse è una linea di misurazione che mostra i valori tra un minimo e un massimo.I righelli e i termometri analogici sono esempi di oggetti fisici che presentano assi in tal senso.

Mentre sono presenti etichette di valore su un asse continuo (0, 0,5, ...3,0 nell’immagine seguente), gli indicatori di dati non devono essere allineati con questi segni di graduazione.Ad esempio, in questa immagine, la barra blu si estende effettivamente fino a un valore di 6,940 sull’asse orizzontale, non esattamente a 7,0.

![Grafico a barre che rappresenta le valutazioni medie di IMDb](/tableau/current/it-it/pro/desktop/it-it/Img/dim_meas5.png)

Il numero di valori potenziali per i campi continui è impossibile da prevedere.Ad esempio, se disponi di un campo denominato Valutazioni e i valori iniziali sono 1, 3, 3,5, 3,6 e 4, si tratta di cinque valori distinti.Se tuttavia inserisci Valutazioni in Righe, il valore aggregato è un sesto valore (3,02) che non esisteva finché non hai aggiunto il campo alla vista.Se poi applichi un filtro che elimina due dei valori iniziali, la media cambia in un valore diverso.E se hai modificato l’aggregazione ...puoi farti un’idea.Il numero di valori potenziali è enorme, se non infinito.

Il fatto che un campo contenga numeri non indica automaticamente che tali valori sono continui.I CAP sono il classico esempio: anche se spesso sono composti interamente da numeri, in realtà sono valori stringa che non devono essere sommati o di cui non deve essere eseguita la media.Se Tableau assegna un campo di questo tipo come misura al riquadro Dati, trascinalo in un’area delle dimensioni per modificarlo in una dimensione.

### I campi distinti creano intestazioni

Se un campo contiene valori che non sono numeri, viene identificato come una dimensione nel riquadro Dati.Tableau considera i valori come distinti.

Tableau crea intestazioni quando trascini un campo distinto in Colonne o Righe.I singoli valori per un campo distinto diventano le intestazioni di riga o colonna.

### Confronto tra campi distinti e continui sui filtri

- Quando rilasci un campo dimensione discreta nello spazio Filtri, Tableau richiederà di scegliere quali membri del campo discreto includere nella vista.
    
    ![Scheda Generale nella finestra di dialogo Impostazioni filtro.](/tableau/current/it-it/pro/desktop/it-it/Img/cont_disct4.png)
- Quando rilasci un campo Data su Filtri, il risultato può essere un filtro distinto o un filtro continuo.Per maggiori informazioni, consulta [Filtrare le date](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#FilterDates).
- Quando trascini una misura continua in Filtri, Tableau richiede innanzitutto di scegliere un’aggregazione per il filtro.
- Quando rilasci una dimensione continua sui filtri (che non sia una data), Tableau richiederà di specificare come filtrare l’intervallo di valori continuo.

Per maggiori informazioni sui vari tipi di campi, consulta [Trascinare dimensioni, misure e campi data allo spazio Filtri](https://help.tableau.com/current/pro/desktop/it-it/filtering.htm#Drag).

### Confronto tra campi discreti e continui in base al colore

Quando rilasci un campo discreto su Colore nella scheda Indicatori, Tableau utilizza una tavolozza categorica in cui viene assegnato un colore a ciascun valore del campo.

Quando rilasci un campo continuo su Colore, Tableau utilizza una legenda quantitativa con un intervallo continuo di colori.

Per maggiori informazioni sulle tavolozze dei colori, consulta [Tavolozze di colori ed effetti](https://help.tableau.com/current/pro/desktop/it-it/viewparts_marks_markproperties_color.htm).