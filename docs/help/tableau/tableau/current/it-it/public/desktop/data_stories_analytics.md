---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9fd7f9bc7551fe375664f998b169d605ee6bc518556ce7f87c919b81c7a4f63
title: "Configurare le impostazioni di Storie basate sui dati di Tableau: analisi"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4675f3ecc658625433f29efb398b8e24586e1c36cdc3acb2e7bbcf13faa5a36c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni di Storie basate sui dati di Tableau: analisi

**Modifiche importanti della funzionalità Storie basate sui dati di Tableau**

La funzionalità Storie basate sui dati di Tableau è stata ritirata in Tableau Desktop, Tableau Cloud e Tableau Server nel gennaio 2025 (2025.1). Con i progressi nelle tecnologie di elaborazione del linguaggio naturale, stiamo sviluppando un’interfaccia migliorata che renderà più semplice porre domande sui dati e rimanere aggiornato sulle modifiche. Per maggiori informazioni, consulta [Come Tableau Pulse basato su Tableau AI sta ridefinendo l’esperienza dei dati](https://www.tableau.com/it-it/blog/tableau-pulse-and-tableau-ai).

All’interno della tua storia basata sui dati di Tableau, puoi scegliere le analisi sulle quali scrivere e quando scrivere tali analisi. Sono disponibili diversi tipi di analisi a seconda del tipo di storia e del numero di dimensioni e misure della tua storia. Tuttavia, le analisi non sono attualmente supportate per i tipi di storie con grafici a dispersione. Per ulteriori informazioni, consulta [Scegliere il tipo di storie più adatto per la Storia basata sui dati di Tableau Desktop](https://help.tableau.com/current/public/desktop/it-it/data_stories_story_types.htm).

## Configurare le analisi per la storia

1. [Aggiungere una storia basata sui dati a una dashboard](https://help.tableau.com/current/public/desktop/it-it/data_stories_create.htm).
2. Dalla dashboard, fai clic sull’icona Impostazioni nell’angolo in alto a sinistra dell’oggetto Storia basata sui dati.
3. Nella finestra di dialogo Storia basata sui dati fai clic sulla scheda Analisi.
4. Fai clic sugli interruttori per attivare i diversi tipi di analisi.
5. Per Segmenti e Linea di tendenza espandi Impostazioni per impostare le soglie per l’esecuzione di queste analisi.
6. Fai clic su Salva.

## Comprendere i diversi tipi di analisi

### Correlazione

Utilizza Correlazione per identificare le reali correlazioni statistiche tra due serie. Se sono presenti più di due serie, vengono analizzate tutte le combinazioni per determinare le correlazioni. Ad esempio, puoi attivare Correlazione per identificare quando due prodotti vengono spesso acquistati insieme.

### Clustering

Utilizza Clustering per identificare gruppi distinti di punti dati (cluster) utilizzando un’unica analisi statistica. Ad esempio, puoi attivare Clustering per identificare quando un prodotto è molto popolare in una specifica area geografica.

### Distribuzione

Utilizza Distribuzione per classificare i punti dati l’uno rispetto all’altro utilizzando osservazioni non statistiche, come media, mediana, asimmetria e così via. Ad esempio, puoi attivare Distribuzione per identificare quale prodotto ha il rapporto di profitto più alto.

### Segmenti

Utilizza Segmenti per evidenziare le modifiche significative ai punti dati all’interno di una serie. Innanzitutto, imposta la percentuale minima di modifica per cui eseguire la scrittura in un segmento. Le modifiche al di sotto della soglia definita non vengono scritte. Ad esempio, se imposti la soglia del segmento per le modifiche superiori al 60%, la storia non eseguirà la scrittura di un calo in una serie temporale che presenta una diminuzione del 30%.

Dopo aver impostato la soglia, scegli se applicare la formattazione e imposta la percentuale minima di modifica per cui desideri applicarla.

### Linea di tendenza

Utilizza Linea di tendenza per calcolare una linea di tendenza lineare e identificare i dati che rientrano in una determinata percentuale di confidenza. I dati con un’elevata variabilità hanno un livello di confidenza inferiore rispetto ai dati più coerenti e tale livello di confidenza influisce sulla scrittura delle linee di tendenza. Puoi utilizzare le linee di tendenza per le storie che hanno una dimensione e una misura oppure in un drill-down. Per maggiori informazioni sui drill-down, consulta [Configurare le impostazioni della Storia basata sui dati di Tableau. Narrazione](https://help.tableau.com/current/public/desktop/it-it/data_stories_narrative.htm).

Imposta la percentuale minima di confidenza per la linea di tendenza. Se imposti la soglia al 95%, ma una linea di tendenza potrebbe essere tracciata con una confidenza del 90%, la storia non eseguirà la scrittura della linea di tendenza. Dopo aver impostato la soglia, scegli se applicare la formattazione. Imposta quindi la percentuale minima di modifica per cui desideri applicarla.

Le Storie basate sui dati di Tableau relative alle linee di tendenza comunicano il cambiamento assoluto in un periodo. La storia scritta sulla linea di tendenza varia a seconda del livello di dettaglio che hai impostato per la storia. Se la storia utilizza un livello di dettaglio elevato, verrà eseguita la scrittura del valore R al quadrato, che è un concetto statistico che quantifica quanto bene si adattano i dati alla linea di tendenza. Per maggiori informazioni sulle impostazioni del livello di dettaglio, consulta [Configurare le impostazioni della Storia basata sui dati di Tableau. Narrazione](https://help.tableau.com/current/public/desktop/it-it/data_stories_narrative.htm).

Nelle impostazioni Linea di tendenza puoi anche scegliere per quanti periodi futuri desideri che nella storia vengano scritte le previsioni. Quando utilizzi le previsioni, la storia utilizza la pendenza e l’intercetta della linea di tendenza per calcolare i valori previsti per i periodi futuri. La confidenza della previsione aggiunge i limiti superiore e inferiore alla soglia di confidenza impostata per le linee di tendenza. Puoi utilizzare le previsioni quando la storia contiene almeno 30 punti dati lineari.

### Volatilità

Utilizza Volatilità per analizzare le deviazioni standard nel tempo. Ad esempio, utilizza Volatilità quando vuoi che nella storia venga eseguita la scrittura dei valori che non rientrano nell’intervallo medio per i dati.

## Analizzare il modo in cui vengono utilizzate le analisi per generare le storie

A questo punto, ti starai chiedendo come funzionano le analisi per i diversi tipi di storie. Diamo un’occhiata a un esempio per ogni tipo di storia e analizziamo ogni frase della storia.

### Comprendere le analisi per le storie discrete

Poiché le storie continue misurano le tendenze nel tempo, Storie basate sui dati esegue la scrittura di prestazioni, progressione, medie, totali, serie, volatilità, segmenti e previsioni.

Il seguente esempio di una storia continua riguarda le vendite mensili:

![Una storia di esempio con approfondimenti testuali sulle vendite mensili. Il testo di questa immagine è trascritto nella tabella seguente.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Storia di esempio</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Scomposizione della storia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Le vendite medie sono state di <b>47.858 $</b> in tutti i <b>48</b> mesi.</li><li>Il valore minimo è stato di <b>4.520 $</b> (febbraio 2014) e il massimo è stato di <b>118.448 $</b> (novembre 2017).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le prime due frasi utilizzano le funzioni di media e intervallo per scrivere i valori medio, massimo e minimo nel periodo preso in esame.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Le vendite sono aumentate del <b>489%</b> nel corso della serie, ma si sono concluse con una tendenza al ribasso, diminuendo nell’ultimo mese.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La terza frase riguarda le prestazioni complessive della misura nel periodo. Ad esempio, una frase può indicare se le vendite sono aumentate, diminuite o hanno avuto un andamento diverso durante un periodo specifico.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Il maggiore incremento singolo su base percentuale si è verificato a marzo 2014 (<b>+1.132%</b>). Tuttavia, il maggiore incremento singolo su base assoluta si è verificato a settembre 2014 (<b>+53.868 $</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La quarta frase utilizza l’analisi della progressione. Questa frase esegue la scrittura del maggiore aumento e della maggiore diminuzione in base alla misura durante il periodo, utilizzando sia una base percentuale che una base assoluta.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Delle <b>tre</b> serie, la relazione più significativa è stata tra Corporate e Home Office, con una correlazione moderatamente positiva, che suggerisce che all’aumentare di una (Corporate), generalmente aumenta anche l’altra (Home Office) o viceversa.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Questa frase offre informazioni sulla <b>correlazione</b>. Questo tipo di informazioni analitiche esegue la scrittura di correlazioni significative tra diverse serie nei dati.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Le vendite hanno sperimentato una ciclicità, con un ciclo che si ripete ogni <b>12</b> mesi circa. Si è verificato anche uno schema di cicli più piccoli che si sono ripetuti ogni <b>tre</b> mesi circa.</li><li>Le vendite hanno avuto un <b>picco positivo significativo tra ottobre 2014 (31.453 $) e febbraio 2015 (11.951 $), aumentando a 78.629 $ a novembre 2014</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Questa frase offre informazioni relative al <b>segmento</b>. Questo tipo di informazioni analitiche esegue la scrittura di aumenti e diminuzioni significativi nel tempo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>La <b>tendenza lineare complessiva della serie è aumentata a 902 $ al mese</b> per un cambiamento assoluto di <b>42.394 $</b> nel corso della serie. Se questa tendenza continua per il prossimo mese, <b>le vendite previste saranno di circa 69.958 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Questa frase offre informazioni relative alla <b>linea di tendenza</b>. Questo tipo di informazioni analitiche esegue la scrittura di come le tendenze si adattano ai dati con una certa percentuale di confidenza e le linee di tendenza consentono di formulare previsioni basate sulle tendenze storiche.</td></tr></tbody></table>

### Comprendere le analisi per le storie discrete

Poiché le storie discrete consentono di confrontare i valori e comprendere la distribuzione dei dati, la storia esegue la scrittura di distribuzione, medie, totali e raggruppamenti o cluster nei dati.

Il seguente esempio di una storia discreta riguarda le vendite per prodotto:

![Una storia di esempio con approfondimenti testuali sulle vendite per prodotto. Il testo di questa immagine è trascritto nella tabella seguente.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Storia di esempio</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Scomposizione della storia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Le vendite totali sono di <b>2,3 milioni di dollari</b> per tutti i <b>17</b> prodotti.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La prima frase calcola il valore totale della misura.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Le vendite di <b>2,3 milioni di dollari</b> sono state determinate da <u>Telefoni</u> Con <b>330.007 $</b>, <u>Sedie</u> con <b>328.449 $</b> e <u>Archiviazione</u> con <b>223.844 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La seconda frase esegue la scrittura dei driver della dimensione. In questo esempio, i driver della dimensione sono i prodotti che hanno contribuito maggiormente alle vendite totali.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>La distribuzione risulta asimmetrica positivamente poiché la media di <b>135.129 $</b> è maggiore della mediana di <b>114.880 $</b>.</li><li>Le vendite sono relativamente concentrate con il <b>78%</b> del totale rappresentato da <b>otto</b> dei <b>17</b> prodotti (<b>47%</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La terza e la quarta frase analizzano la distribuzione dei dati. Vengono esaminate le medie, le mediane, la concentrazione dei dati (se presente) e l’asimmetria dei dati. Questo aiuta a identificare quanto sono equilibrate queste variabili raggruppate quando vengono confrontate tra loro.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>I primi <b>due</b> prodotti si combinano per oltre un quarto (<b>29%</b>) delle vendite complessive.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Questa frase usa il <span class="uicontrol">clustering</span> per eseguire la scrittura delle misure che possono essere raggruppate. Questo aiuta a identificare se sono presenti gruppi distinti che si distinguono nei dati.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Telefoni</u> (<b>330.007 $</b>) è più del doppio della media dei <b>17</b> prodotti.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">La frase finale esegue la scrittura degli outlier significativi.</td></tr></tbody></table>

### Comprendere le analisi per le storie con grafici a dispersione

I tipi di storie con grafici a dispersione sono particolarmente adatti per comprendere la relazione tra due misure. Per tale motivo, le storie con grafici a dispersione richiedono 2-3 misure. L’analisi del grafico a dispersione esegue la scrittura della relazione (regressione) tra due misure e dei gruppi (cluster) all’interno dei dati, se presenti.

L’esempio seguente di una storia con grafico a dispersione riguarda il profitto e le vendite in una dimensione:

![Una storia di esempio con approfondimenti testuali su profitti e vendite. Il testo di questa immagine è trascritto nella tabella seguente.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Storia di esempio</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Scomposizione della storia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Con l’incremento della quantità e dei profitti, le vendite sono aumentate sulla base dei dati forniti. In particolare, quando la quantità è aumentata di <b>1</b>, le vendite sono aumentate di <b>49,55 $</b> e quando il profitto è aumentato di <b>1,00 $</b>, le vendite sono aumentate di <b>1,20 $</b>.</li><li>Pochi clienti si sono discostati da questa relazione generale, indicando un buon adattamento.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Le prime due frasi sono basate sull’analisi della regressione. La regressione mostra come una misura influisce su un’altra. Nella prima frase la storia ha identificato una relazione tra profitto e vendite.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Organizzando i dati in base a gruppi di profitti, quantità e valori di vendita simili, spicca un gruppo distinto. <b>651</b> clienti hanno presentato valori di profitto compresi tra <b>- 6.626 $</b> e <b>1.488 $</b>, quantità tra <b>2</b> e <b>122</b> e vendite tra <b>4,83 $</b> e <b>5.690 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La terza frase deriva dal clustering. L’analisi del clustering tenta di identificare i gruppi o i cluster chiave in tutte le variabili nei dati.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u> e <u>Sanjit Chand</u>, tra gli altri, hanno rappresentato outlier con profitti e valori di vendita elevati. Sean Miller si è distinto con un basso profitto e un alto valore delle vendite.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La quarta frase esegue la scrittura degli outlier, ovvero i valori significativamente al di sopra o al di sotto della media.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Il valore minimo del profitto è <b>-6.626 $</b> (<u>Cindy Stewart</u>) e il valore massimo è <b>8.981 $</b> (<u>Tamara Chand</u>), una differenza di <b>15.608 $</b>. Il profitto medio per cliente è di <b>361 $</b> e la mediana è di <b>228 $</b>.</li><li>Il valore minimo per la quantità è <b>2</b> (<u>Anthony O’Donnell</u>) e il valore massimo è <b>150</b> (<u>Jonathan Doherty</u>), una differenza di <b>148</b>. La quantità media per cliente è <b>47,76</b> e la mediana è <b>44</b>.</li><li>La distribuzione delle vendite varia da <b>4,83 $</b> (<u>Thai Sissman</u>) a <b>25.043 $</b> (<u>Sean Miller</u>), una differenza di <b>25.038 $</b>. Le vendite medie per cliente sono <b>2.897 $</b> e la mediana è <b>2.256 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Le frasi rimanenti per le storie con grafici a dispersione utilizzano l’analisi dell’intervallo e della media per fornire informazioni.</td></tr></tbody></table>

### Comprendere le analisi per la percentuale di intere storie

I tipi con percentuale di intere storie rappresentano la soluzione migliore per capire quale parte di un tutto rappresenta una dimensione o una misura.

Il seguente esempio di una percentuale dell’intera storia riguarda le vendite per segmento:

![Una storia di esempio con approfondimenti testuali sulle vendite per segmento. Il testo di questa immagine è trascritto nella tabella seguente.](/tableau/current/it-it/public/desktop/it-it/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Storia di esempio</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Scomposizione della storia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>Il valore totale di SUM(Vendite) è di 2,3 milioni per tutte e tre le entità.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La prima frase calcola il valore totale della misura.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>Il valore di SUM(Vendite) di 2,3 milioni è stato determinato da Consumer con 1,2 milioni, Corporate con 706.146 e Home Office con 429.653.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La seconda frase esegue la scrittura dei driver. In questo esempio, i driver sono i segmenti che hanno contribuito maggiormente alle vendite totali.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Il valore minimo è 429.653 (Home Office) e il massimo è 1,2 milioni (Consumer), una differenza di 731.748, con una media di 765.734.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">L’ultima frase analizza la distribuzione dei dati.</td></tr></tbody></table>