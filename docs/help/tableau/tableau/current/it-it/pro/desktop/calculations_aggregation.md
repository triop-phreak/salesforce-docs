---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d580e1943c120eac3a83af055179f672e6eb8dd4f66250c27ef8f8308adfd03d
title: Aggregazione di dati in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/calculations_aggregation.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84c4a04c3def8889a4be8a69a91b834d48bc86cb7fe834529d1c0d151223a6d1
description: Understand data aggregation in Tableau, change measure aggregations, and disaggregate data.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Aggregazione di dati in Tableau

In Tableau puoi aggregare misure o dimensioni, anche se è più comune aggregare misure. Ogni volta che viene aggiunta una misura alla vista, un’aggregazione viene applicata per impostazione predefinita a quella misura. Il tipo di aggregazione applicato varia a seconda del contesto della vista.

## Modificare l’aggregazione di una misura nella vista

Quando si aggiunge una misura alla vista, Tableau aggrega automaticamente i suoi valori. Somma, media e mediana sono aggregazioni comuni; per un elenco completo, consulta [Elenco di aggregazioni predefinite in Tableau](#AggFuncs).

L’aggregazione corrente appare nella vista come parte del nome della misura. Per esempio, Vendite diventa SUM(Sales). Ogni misura ha un’aggregazione predefinita impostata da Tableau quando esegui la connessione a un’origine dati. Puoi visualizzare o modificare l’aggregazione predefinita per una misura: consulta [Impostare l’Aggregazione predefinita per una misura](#DefaultAgg).

Puoi aggregare misure utilizzando Tableau solo per le origini dati relazionali. Le origini dati multidimensionali contengono dati già aggregati. In Tableau, le origini dati multidimensionali sono supportate solo in Windows.

Puoi modificare l’aggregazione di una misura nella vista dal relativo menu di scelta rapida:

![Immagine che illustra come modificare l’aggregazione di una misura utilizzando il menu di scelta rapida del campo.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg2.png)

## Aggregare le dimensioni

Puoi aggregare una dimensione nella vista come Minima, Massima, Conteggio o Conteggio (valori univoci). Quando aggreghi una dimensione, crei una nuova colonna di misura temporanea, in questo modo la dimensione assume effettivamente le caratteristiche di una misura.

![Immagine che illustra come aggregare una dimensione utilizzando le opzioni nel menu di scelta rapida del campo.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg4.png)

Un altro modo per visualizzare una dimensione è quello di gestirla come un attributo, scegliendo Attributo dal menu di scelta rapida della dimensione. L’aggregazione degli Attributi ha diversi utilizzi:

- Può garantire un livello di dettaglio costante durante l’unione di più origini dati.
- Può fornire un modo per aggregare le dimensioni durante l’elaborazione dei calcoli tabella, che richiedono un’espressione aggregata.
- Può migliorare le prestazioni delle query in quanto viene effettuato il calcolo

Tableau calcola l’attributo utilizzando la formula seguente:

`IF MIN([dimension]) = MAX([dimension]) THEN MIN([dimension]) ELSE "*" END`

La formula viene calcolata in Tableau dopo che i dati vengono recuperati dalla query iniziale. L’asterisco (\*) è in effetti un indicatore visivo di un tipo particolare di valore NULL che si verifica in presenza di più valori. Per maggiori informazioni sull’asterisco, consulta [Risoluzione dei problemi della combinazione dei dati](https://help.tableau.com/current/pro/desktop/it-it/multipleconnections_troubleshooting.htm).

Di seguito è riportato un esempio dell’utilizzo dell’attributo in un calcolo tabella. La tabella mostra le vendite per mercato, dimensioni del mercato e stato. Supponiamo che desideri calcolare la percentuale delle vendite totali che ogni stato ha contribuito a realizzare sul mercato. Quando aggiungi una percentuale del totale del calcolo rapido tabella (consulta [Calcoli tabella rapidi](https://help.tableau.com/current/pro/desktop/it-it/calculations_tablecalculations_quick.htm)) che calcola a livello di Stato, il conteggio avviene all’interno dell’area rossa. Ciò è dovuto al fatto che la dimensione della Quota di mercato effettua il partizionamento dei dati.

![Una tabella mostra i dati di vendita in dollari per i mercati più piccoli e più grandi in diversi stati degli Stati Uniti Sono evidenziati i principali mercati della regione orientale (Florida, Massachusetts e New York) insieme ai relativi totali delle vendite.](/tableau/current/it-it/pro/desktop/it-it/Img/attribute1.png)

Quando aggreghi la quota di mercato come attributo, il calcolo viene effettuato all’interno del mercato (Est, nell’immagine seguente) e la quota di mercato viene utilizzata esclusivamente come etichetta.

![Una tabella mostra i dati di vendita in dollari per i mercati più piccoli e più grandi in diversi stati degli Stati Uniti Sono evidenziati i mercati principali e secondari della regione orientale, insieme ai relativi totali delle vendite.](/tableau/current/it-it/pro/desktop/it-it/Img/attribute2.png)

## Elenco di aggregazioni predefinite in Tableau

A volte è utile guardare i dati numerici in forma aggregata, come una somma o una media. Le funzioni matematiche che producono dati aggregati vengono chiamate funzioni di aggregazione. Le funzioni di aggregazione eseguono un calcolo su un insieme di valori e restituiscono un valore singolo. Per esempio, una misura contenente i valori 1, 2, 3, 3, 4 aggregati come somma restituisce un valore singolo: 13. In alternativa, se disponi di 3.000 transazioni di vendita di 50 prodotti, puoi visualizzare la somma delle vendite per ogni prodotto, in modo da determinare quali prodotti hanno i ricavi maggiori.

**Nota**: l’utilizzo dei valori a virgola mobile con le aggregazioni può talvolta portare a risultati imprevisti. Per maggiori dettagli, consulta [Comprensione dei tipi di dati nei calcoli](https://help.tableau.com/current/pro/desktop/it-it/functions_operators.htm#Data).

Tableau fornisce un insieme di aggregazioni predefinite che vengono mostrate nella tabella. Puoi impostare l’aggregazione predefinita per ogni misura che non corrisponde a un campo calcolato che di per sé contiene un’aggregazione, come ad esempio `AVG([Discount])`. Consulta [Impostare l’Aggregazione predefinita per una misura](#DefaultAgg). Inoltre, puoi impostare l’aggregazione per un campo già presente nella vista. Per maggiori dettagli, consulta [Modificare l’aggregazione di una misura nella vista](#Measures).

<table class="Basic-NoTitle" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left: none; border-right: none; border-collapse: collapse;"><colgroup><col title="1" style="width: 20%;"><col title="2" style="width: 60%;"><col title="3" style="width: 20%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Aggregazione</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Descrizione</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">Risultato per una misura contenente 1, 2, 2, 3</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Attributo</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Restituisce il valore dell’espressione data se ha un solo valore per tutte le righe del gruppo, altrimenti visualizza un simbolo asterisco (*). I valori NULL vengono ignorati. Tale aggregazione è utile per l’aggregazione di una dimensione. Per impostare una misura nella vista in questa aggregazione, fai clic con il pulsante destro del mouse (Control-clic su Mac) sulla misura e scegli <span class="uicontrol">Attributo</span>. Il campo cambia per visualizzare il testo ATTR:</p><p><img src="https://help.tableau.com/current/pro/desktop/it-it/Img/calc_agg_attr.png" alt="Attributo del campo Vendite."></p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">*&nbsp;</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Dimensione</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce tutti i valori univoci di una misura o di una dimensione.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">3 valori (1, 2, 3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Somma</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce la somma dei numeri in una misura. I valori NULL vengono ignorati.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (8)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Media</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce la media aritmetica dei numeri in una misura. I valori NULL vengono ignorati.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (2)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Conteggio (valori univoci)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Restituisce il numero di valori univoci in una misura o in una dimensione. Quando applicato a una dimensione, Tableau crea una nuova colonna temporanea che rappresenta una misura perché il risultato di un conteggio è un numero. Puoi conteggiare numeri, date, valori booleani e stringhe. I valori NULL vengono ignorati in tutti i casi.</p><p>Questa aggregazione non è disponibile per i seguenti tipi di cartelle di lavoro:</p><ul><li>Cartelle di lavoro create prima dell’utilizzo di <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 8.2 e che utilizzano origini dati di file di testo o Microsoft Excel.</li><li>Cartelle di lavoro che utilizzano connessioni legacy.</li><li>Cartelle di lavoro che utilizzano origini dati di Microsoft Access.</li></ul><p>Se sei connesso a una cartella di lavoro che utilizza uno di questi tipi, Conteggio (valori univoci) non è disponibile e verrà visualizzato il messaggio “Richiede l’estrazione”. Per utilizzare questa aggregazione, estrarre i dati. Vedi <a href="https://help.tableau.com/current/pro/desktop/it-it/extracting_data.htm" class="xref">Estrarre i dati</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Minimo</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce il numero più piccolo in una misura o in una dimensione continua. I valori NULL vengono ignorati.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (1)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Massimo</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce il numero più grande in una misura o nell’espressione data basata su un campione di popolazione. I valori NULL vengono ignorati. Restituisce un valore NULL se nel campione sono presenti meno di 2 membri che non sono NULL. Utilizza questa funzione se i tuoi dati rappresentano un campione della popolazione.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Std. Dev (Pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce la deviazione standard di tutti i valori dell’espressione data basata su una popolazione di parte. Suppone che i suoi argomenti siano costituiti dall’intera popolazione. Utilizza questa funzione per campioni di grandi dimensioni.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (0,7071)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varianza</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce la varianza di tutti i valori dell’espressione data basata su un campione. I valori NULL vengono ignorati. Restituisce un valore NULL se nel campione sono presenti meno di 2 membri che non sono NULL. Utilizza questa funzione se i tuoi dati rappresentano un campione della popolazione.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (0,6667)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varianza (Pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Restituisce la varianza standard di tutti i valori dell’espressione data basata su una popolazione di parte. Suppone che i suoi argomenti siano costituiti dall’intera popolazione. Utilizza questa funzione per campioni di grandi dimensioni.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1 valore (0,5000)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Disaggregazione</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Restituisce tutti i record dell’origine dati sottostante. Per disaggregare tutte le misure nella vista, seleziona <span class="uicontrol">Aggrega misure</span> dal menu Analisi (per cancellare il segno di spunta).</p><p>Tableau consente di visualizzare i dati in forma disaggregata (solo database relazionali). Quando i dati sono disaggregati, puoi visualizzare le singole righe dell’origine dati. Ad esempio, dopo aver scoperto che la somma delle vendite per le fasce di gomma è di 14.600 $, potresti voler visualizzare la distribuzione delle singole transazioni di vendita. Per rispondere a questa domanda, devi creare una vista che mostri singole righe di dati. Ciò significa che devi disaggregare i dati (consulta <a href="#DisAggData" class="xref">Come disaggregare i dati</a>). Un altro modo per esaminare i dati disaggregati consiste nel visualizzare i dati sottostanti per tutte o parte di una vista. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/pro/desktop/it-it/inspectdata_viewdata.htm" class="xref">Visualizzare i dati sottostanti</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">4 valori (1, 2, 2, 3)</td></tr></tbody></table>

Inoltre, puoi definire aggregazioni personalizzate come descritto in [Funzioni aggregate in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_calculatedfields_aggregate_create.htm). A seconda del tipo di vista dei dati creata, Tableau applica le aggregazioni al livello di dettaglio appropriato. Ad esempio, Tableau applica l’aggregazione ai singoli membri della dimensione (il tempo medio di consegna nella regione orientale), tutti i membri di una determinata dimensione (il tempo medio di consegna nelle regioni orientali, occidentali e centrali) o gruppi di dimensione (la somma delle vendite per tutte le regioni e per tutti i mercati).

## Impostare l’Aggregazione predefinita per una misura

Puoi impostare l’aggregazione predefinita per ogni misura che non corrisponde a un campo calcolato che di per sé contiene un’aggregazione, come ad esempio `AVG([Discount])`. Un’aggregazione predefinita è un calcolo preferito per riepilogare un campo continuo o distinto. L’aggregazione predefinita viene utilizzata automaticamente quando trascini una misura in una vista.

Per modificare l’aggregazione predefinita:

Fai clic con il pulsante destro del mouse (Control-clic su Mac) su una misura nel riquadro Dati e seleziona Proprietà predefinite > Aggregazione, quindi seleziona una delle opzioni di aggregazione.

![Serie di selezioni del menu contestuale che inizia con la selezione della misura Margine di budget, quindi Proprietà predefinite, quindi Aggregazione e Somma.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg_function.png)

**Nota**: puoi utilizzare il Tableau per aggregare misure solo con origini dati relazionali. Le origini dati multidimensionali contengono solo dati aggregati.  
  
Non puoi impostare aggregazioni predefinite per le origini dati pubblicate. L’aggregazione predefinita viene impostata quando l’origine dati viene pubblicata inizialmente. [Creare una copia locale](http://kb.tableau.com/articles/howto/edit-a-published-data-source?lang=it-it) dell’origine dati pubblicata per regolare l’aggregazione predefinita.

## Come disaggregare i dati

Ogni volta che viene aggiunta una misura alla vista, un’aggregazione viene applicata per impostazione predefinita a quella misura. Questa impostazione predefinita è controllata dall’impostazione di Aggrega misure nel menu Analisi.

Se decidi di visualizzare tutti gli indicatori nella vista al livello più dettagliato di granularità, puoi disaggregare la vista. Disaggregare i dati significa che Tableau visualizza un indicatore distinto per ogni valore di dati in ogni riga dell’origine dati.

Per disaggregare tutte le misure nella vista:

- Deseleziona l’opzione Analisi >Aggrega misure. Se è già selezionato, fai clic una volta su Aggrega misure per deselezionarlo.
    
    ![Menu Analisi con Misure aggregate selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg3.png)

Quando Aggrega misure è selezionato, Tableau tenta di aggregare le misure nella vista per impostazione predefinita. I valori delle singole righe dell’origine dati vengono aggregati in un unico valore (un unico indicatore) al livello di dettaglio della vista.

Le diverse aggregazioni disponibili per una misura determinano il modo in cui i singoli valori vengono raccolti: possono essere sommati (SUM), ptò essere calcolata la media (AVG) o impostati sul valore massimo (MAX) o su un valore minimo (MIN) dai valori delle singole righe.

Per un elenco completo delle aggregazioni disponibili, [Elenco di aggregazioni predefinite in Tableau](#AggFuncs).

Il livello di dettaglio è determinato dalle dimensioni nella vista, per informazioni sul concetto di livello di dettaglio, consulta [In che modo le dimensioni influenzano il livello di dettaglio nella vista](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm#DimLOD).

Disaggregare i dati può essere utile per analizzare le misure che desideri utilizzare nella vista sia in modo indipendente che in modo dipendente. Per esempio, puoi analizzare i risultati di un’indagine sulla soddisfazione del prodotto in relazione all’età dei partecipanti lungo un asse. Puoi aggregare il campo Età per determinare l’età media dei partecipanti o disaggregare i dati per determinare a che età i partecipanti erano più soddisfatti del prodotto.

I dati disaggregati possono essere utili quando visualizzi i dati come grafico a dispersione. Consulta [Esempio: grafici a dispersione, aggregazione e granularità](#ExampleScatter).

**Nota:** se l’origine dati è molto grande, la disaggregazione dei dati può causare una riduzione significativa delle prestazioni.

## Esempio: grafici a dispersione, aggregazione e granularità

Se inserisci una misura nello spazio Righe e un’altra misura nello spazio Colonne, chiedi a Tableau di confrontare due valori numerici. In genere, Tableau sceglie un grafico a dispersione come visualizzazione predefinita di questi casi. Con ogni probabilità, la vista iniziale sarà un unico indicatore, che mostra la somma di tutti i valori per le due misure. Questo perché devi aumentare il livello di dettaglio nella vista.

[Iniziare a creare il grafico a dispersione](#InitialView)

[Usare le dimensioni per aggiungere dettagli](#DimOnDetail)

[Provare ad aggiungere altri campi agli spazi di righe e colonne](#RowColOpt2)

[Provare a disaggregare i dati](#TryDisAgg)

### Iniziare a creare il grafico a dispersione

Esistono diversi modi per aggiungere dettagli a un grafico a dispersione di base: **puoi usare le dimensioni per aggiungere ulteriori dettagli**, puoi aggiungere altri campi agli spazi Righe e Colonne oppure puoi **disaggregare i dati**. Inoltre, puoi utilizzare qualsiasi combinazione di queste opzioni. Questo argomento analizza queste alternative utilizzando l’origine dati **Sample-Superstore**.

Per creare la vista iniziale, segui questi passaggi:

1. Inserisci la misura delle Vendite sullo spazio Colonne.
2. Inserisci la misura Profitto sullo spazio Righe.

Le misure vengono raggruppate automaticamente come somme. L’aggregazione predefinita (SUM) è indicata nei nomi dei campi. I valori mostrati nelle informazioni mostrano la somma delle vendite e dei valori di profitto relativa a tutte le righe dell’origine dati.

![Grafico che mostra la correlazione tra vendite e profitti.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg10.png)

Esegui le operazioni riportate di seguito per utilizzare le dimensioni per aggiungere un dettaglio alla vista e disaggregare i dati.

### Usare le dimensioni per aggiungere dettagli

Esegui queste operazioni per sviluppare la vista del grafico a dispersione che hai creato aggiungendo dimensioni per mostrare ulteriori livelli di dettaglio.

1. Trascina la dimensione Categoria su Colore sulla scheda Indicatori.
    
    In questo modo i dati vengono separati in tre indicatori: uno per ogni membro di dimensione, mentre gli indicatori vengono codificati usando i colori.
    
    ![Un grafico che mostra la correlazione tra vendite e profitti, con il cursore che passa sopra un punto dati per mostrare che questo punto rappresenta la categoria delle forniture per ufficio, con un profitto di 122.491 $ e vendite per 719.047 $.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg11.png)
2. Trascina la dimensione Stato su Dettaglio nella scheda Indicatori.
    
    Ora nella vista sono presenti molti più indicatori. Il numero di indicatori è uguale al numero di stati distinti nell’origine dati moltiplicato per il numero di categorie.
    
    ![Un grafico che mostra la correlazione tra vendite e profitti, con il cursore che passa sopra un punto dati che rappresenta la categoria delle forniture per ufficio nello stato di New York, con un profitto di 25.994 $ e vendite per 90.020 $.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg24.png)

Nonostante la visualizzazione di un maggior numero di indicatori, le misure sono ancora aggregate. Quindi, indipendentemente dal fatto che vi sia una riga nell’origine dati dove Stato = Dakota del Nord e Categoria = Mobili, o 100 di queste righe, il risultato è sempre un singolo indicatore.

Questo processo potrebbe consentire di sviluppare la vista in un modo che ritieni utile o forse preferisci procedere in una direzione diversa. Sei tu a decidere le domande da porre.

### Provare ad aggiungere altri campi agli spazi di righe e colonne

Ripristinare la vista originale a un indicatore e segui questi passaggi per sviluppare la vista del grafico a dispersione aggiungendo campi agli spazi di Righe e Colonne.

1. Trascina la dimensione Stato sullo spazio Colonne.
    
    Anche se trascini Continente a destra di SUM(Sales), Tableau lo sposta a sinistra di SUM(Sales). Questo perché non puoi inserire una dimensione in un asse continuo. Invece, la vista mostra un asse separato per ogni membro della dimensione.
    
    ![Una visualizzazione con Stato e Somma (Vendite) nello spazio Colonne e Somma (Profitto) nello spazio Righe, e un grafico che mostra le vendite confrontate con il profitto per stato.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg26.png)
2. Trascina la dimensione Segmento sullo spazio Righe.
    
    Ora disponi di una vista che fornisce una panoramica delle vendite e dei profitti tra stati e segmenti di clientela. Potrebbe essere interessante passare sopra gli indicatori nella vista per visualizzare i dati delle informazioni per i vari segmenti:
    
    ![Un grafico che mostra la correlazione tra vendite e profitti, con il cursore che passa sopra un punto dati che rappresenta il segmento aziendale in Arizona con un profitto di -789 $ e vendite per 11.736 $.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg27.png)

### Provare a disaggregare i dati

Un altro modo per modificare il grafico a dispersione originale a un indicatore per visualizzare più indicatori è disaggregare i dati.

Deseleziona l’opzione Analisi >Aggrega misure. Se è già selezionato, fai clic una volta su Aggrega misure per deselezionarlo.

![Menu Analisi con Misure aggregate selezionato.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg3.png)

Quello che hai fatto è stato disaggregare i dati, perché questo comando è un’opzione originariamente selezionata (segno di spunta presente). Tableau aggrega i dati nella vista per impostazione predefinita.

Ora vedi molti indicatori, uno per ogni riga dell’origine dati originale:

![Un grafico che mostra la correlazione tra vendite e profitti, con il cursore che passa sopra un punto dati che rappresenta un profitto di 328 $ e vendite per 8.188 $.](/tableau/current/it-it/pro/desktop/it-it/Img/calc_agg25.png)

Quando disaggreghi le misure, non vengono più mostrate la media o la somma dei valori nelle righe dell’origine dati. La vista mostra invece un indicatore per ogni riga dell’origine dati. La disaggregazione dei dati è un modo per analizzare l’intera superficie dei dati. È un modo rapido per capire la forma dei tuoi dati e per identificare i valori erratici. In questo caso, vi è una relazione coerente tra vendite e profitto, indicata dalla linea di indicatori allineati a un angolo di quarantacinque gradi.