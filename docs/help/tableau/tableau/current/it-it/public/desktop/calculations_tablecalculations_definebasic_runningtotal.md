---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37778a05fc97ffb04fd310c33c331e705c8f42af91fdf09476a622fc2b13f8f7
title: Tipi di calcolo tabella
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_tablecalculations_definebasic_runningtotal.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed08acd8ea21ad2f924dd2e994c585b9f8b585dafa37cab10c7f823d6f70eac0
description: Reference of table calculation types like Difference From, Moving, and Percent of Total.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Tipi di calcolo tabella

In questo articolo vengono descritti i tipi di calcoli tabella disponibili in Tableau e quando utilizzarli. Utilizzano semplici esempi per dimostrare come ciascun calcolo trasforma i dati in una tabella. Per maggiori informazioni sulla creazione e sulla configurazione dei calcoli tabella, consulta [Creare un calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm#Create).

## Calcolo Differenza da

Un calcolo tabella Differenza da consente di calcolare la differenza tra il valore corrente e un altro valore nella tabella per ogni indicatore della vista.

Con un calcolo di tipo Differenza da, Differenza percentuale da o Percentuale da, ci sono due valori da tenere in considerazione: il valore corrente e il valore con cui calcolare la differenza. Nella maggior parte dei casi, bisogna calcolare la differenza tra il valore corrente e il valore precedente. In alcuni casi, però, potresti aver bisogno di altro.

Per specificare con quale valore calcolare la differenza:

1. Fai clic con il tasto destro del mouse su una misurazione nella vista e seleziona Aggiungi calcolo della tabella.
2. Nella finestra di dialogo del calcolo della tabella, per **Relativo a**, seleziona una di queste opzioni:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Precedente</td><td>Calcola la differenza tra il valore corrente e il valore <i>precedente</i> nel partizionamento. Questo è il valore predefinito.</td></tr><tr><td>Successivo</td><td>Calcola la differenza tra il valore corrente e il valore <i>successivo</i> nel partizionamento.</td></tr><tr><td>Primo</td><td>Calcola la differenza tra il valore corrente e il <i>primo</i> valore nel partizionamento.</td></tr><tr><td>Ultimo</td><td>Calcola la differenza tra il valore corrente e l’<i>ultimo</i> valore nel partizionamento.</td></tr></tbody></table>

  

### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Differenza da per calcolare la fluttuazione delle vendite (aumenti o diminuzioni) tra i diversi anni per ciascun mese.

![Tabella che mostra le vendite per trimestre e mese. È selezionata una riga e la finestra Calcolo tabella mostra le opzioni per modificare il tipo di calcolo e le specifiche di calcolo.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_type2.png)

Puoi notare che a gennaio c’è stata una differenza di 3.944 $ tra le vendite del 2022 e del 2023.

> [!TIP]
> 
> **Suggerimento**: quando calcoli la crescita rispetto all’anno precedente, il primo anno non ha un anno precedente da confrontare, quindi la colonna viene lasciata vuota. Nascondi la colonna che non desideri mostrare per mantenere intatto il calcolo. Per i dettagli, vedi [Nascondere righe e colonne](https://help.tableau.com/current/public/desktop/it-it/buildmanual_shelves.htm#HideRowCol).  
>   
> Perché? Se hai filtrato il primo anno per escluderlo e rimuoverlo dalla vista, questo viene rimosso dal calcolo. Il secondo anno non ha quindi un anno precedente da utilizzare per il confronto e viene lasciato vuoto. Invece di filtrare, nascondere la colonna mantiene intatto il calcolo.

## Calcolo mobile

Per ciascun indicatore nella vista, un calcolo tabella di tipo Calcolo mobile (o _progressivo_) determina il valore di un indicatore nella vista aggregando un determinato numero di valori prima e/o dopo il valore corrente.

Un calcolo mobile viene in genere utilizzato per accelerare le fluttuazioni a breve termine nei dati in modo da poter vedere le tendenze a lungo termine. Ad esempio, i dati relativi ai titoli subiscono ogni giorno così tante fluttuazioni che è difficile individuare le tendenze generali tra tutti questi alti e bassi. Puoi utilizzare un calcolo mobile per definire un intervallo di valori da riepilogare utilizzando un’aggregazione a tua scelta.

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo mobile per scoprire la tendenza delle vendite nel tempo. Per farlo, puoi trasformare ogni totale mensile in modo da ottenere una media del totale mensile e dei due mesi precedenti.

![Tabella di testo e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Tabella (verticale quindi orizzontale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_moving4.png)

Puoi visualizzare le vendite medie nel tempo. Ad esempio, il valore indicato per dicembre 2024 è la vendita media per ottobre, novembre e dicembre 2024. Il valore indicato per gennaio 2025 è la media delle vendite per novembre e dicembre 2025 e gennaio 2025.

### Aggiungere un calcolo secondario

Con i calcoli tabella Totale parziale e Calcolo mobile hai la possibilità di trasformare i valori due volte per ottenere il risultato desiderato, ovvero aggiungere un calcolo tabella secondario sopra al calcolo tabella principale. Ad esempio, puoi aggiungere un calcolo tabella iniziale per calcolare il totale parziale per le vendite di ogni mese in ogni singolo anno e, in seguito, un calcolo secondario per calcolare la differenza in percentuale anno per anno di ogni mese da un anno all’altro.

Per un esempio che mostra come creare un calcolo secondario, consulta [Calcolo Totale corrente](#Running).

## Calcolo Differenza percentuale da

Un calcolo tabella di tipo Differenza percentuale da consente di calcolare la differenza tra il valore corrente e un altro valore in termini di percentuale per ciascun indicatore nella visualizzazione.

Con un calcolo di tipo Differenza da, Differenza percentuale da o Percentuale da, ci sono due valori da tenere in considerazione: il valore corrente e il valore con cui calcolare la differenza. Nella maggior parte dei casi, bisogna calcolare la differenza tra il valore corrente e il valore precedente. In alcuni casi, però, potresti aver bisogno di altro.

Per specificare con quale valore calcolare la differenza:

1. Fai clic con il tasto destro del mouse su una misurazione nella vista e seleziona Aggiungi calcolo della tabella.
2. Nella finestra di dialogo del calcolo della tabella, per **Relativo a**, seleziona una di queste opzioni:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Precedente</td><td>Calcola la differenza tra il valore corrente e il valore <i>precedente</i> nel partizionamento. Questo è il valore predefinito.</td></tr><tr><td>Successivo</td><td>Calcola la differenza tra il valore corrente e il valore <i>successivo</i> nel partizionamento.</td></tr><tr><td>Primo</td><td>Calcola la differenza tra il valore corrente e il <i>primo</i> valore nel partizionamento.</td></tr><tr><td>Ultimo</td><td>Calcola la differenza tra il valore corrente e l’<i>ultimo</i> valore nel partizionamento.</td></tr></tbody></table>

  
  

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Differenza percentuale da per calcolare la fluttuazione delle vendite (aumenti o diminuzioni) tra i diversi anni per ciascun mese. I valori vengono calcolati come percentuali.

![Tabella di testo con una colonna evidenziata e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Tabella (verticale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_pctdifffrom1.png)

Nel 2022, tra gennaio e febbraio si è registrato un calo delle vendite del 69%, mentre tra febbraio e marzo si è registrato un aumento del 1.160%.

## Calcolo Percentuale da

Un calcolo tabella Percentuale da consente di calcolare un valore come percentuale di un altro valore, in genere, come percentuale del valore precedente nella tabella, per ciascun indicatore della vista.

Con un calcolo di tipo Differenza da, Differenza percentuale da o Percentuale da, ci sono due valori da tenere in considerazione: il valore corrente e il valore con cui calcolare la differenza. Nella maggior parte dei casi, bisogna calcolare la differenza tra il valore corrente e il valore precedente. In alcuni casi, però, potresti aver bisogno di altro.

Per specificare con quale valore calcolare la differenza:

1. Fai clic con il tasto destro del mouse su una misurazione nella vista e seleziona Aggiungi calcolo della tabella.
2. Nella finestra di dialogo del calcolo della tabella, per **Relativo a**, seleziona una di queste opzioni:
    
    <table style="width: 100%;" class="table--plain"><colgroup><col style="width: 15%;"><col style="width: 85%;"></colgroup><tbody><tr><td>Precedente</td><td>Calcola la differenza tra il valore corrente e il valore <i>precedente</i> nel partizionamento. Questo è il valore predefinito.</td></tr><tr><td>Successivo</td><td>Calcola la differenza tra il valore corrente e il valore <i>successivo</i> nel partizionamento.</td></tr><tr><td>Primo</td><td>Calcola la differenza tra il valore corrente e il <i>primo</i> valore nel partizionamento.</td></tr><tr><td>Ultimo</td><td>Calcola la differenza tra il valore corrente e l’<i>ultimo</i> valore nel partizionamento.</td></tr></tbody></table>

  
  

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Percentuale da per calcolare la percentuale di un valore precedente.

![Tabella di testo con una colonna evidenziata e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Tabella (verticale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_pctfrom1.png)

Nel 2022, le vendite di febbraio hanno rappresentato il 31% di quelle di gennaio; quelle di marzo hanno rappresentato il 1.260% di quelle di febbraio, e così via.

## Calcolo Percentuale del totale

Per ciascun indicatore nella vista, un calcolo tabella Percentuale del totale consente di calcolare un valore come percentuale di tutti i valori della partizione corrente.

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Percentuale del totale per calcolare la percentuale di un importo totale, ad esempio, quale percentuale delle vendite trimestrali proviene da ciascun mese tramite Riquadro (verticale). Nel 2022, le vendite di gennaio rappresentano il 19,11% di quelle effettuate nel primo trimestre.

![Tabella di testo con l’intersezione di una riga e una colonna evidenziata e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Riquadro (verticale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_pctoftotal1.png)

Utilizza Riquadro (verticale) per calcolare la percentuale di vendite totali effettuate ogni mese in un anno. Ad esempio, puoi notare che le vendite di gennaio rappresentano il 2,94% di quelle effettuate nel 2022.

![Tabella di testo con una colonna evidenziata e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Tabella (verticale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_pctoftotal2.png)

## Calcolo percentile

Per ciascun indicatore nella vista, un calcolo tabella di tipo Percentile consente di calcolare una classificazione percentile per ogni valore di una partizione.

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Percentile per classificare le vendite totali per ogni mese in un anno in termini di percentuale, anziché come numero intero (ad esempio, da 1 a 12).

![Tabella di testo con una colonna evidenziata e il menu delle opzioni di calcolo della tabella che mostra il calcolo tramite Tabella (verticale)](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_percentile1.png)

Poiché nel 2022 il mese di febbraio ha registrato un volume di vendite molto esiguo rispetto al totale complessivo, si classifica come 0,0% (ovvero al primo posto su 12). In questo esempio l’ordine è crescente, quindi gli elementi sono elencati dal più basso al più alto. Le vendite di gennaio sono state leggermente superiori alla media e si sono quindi classificate al 9,1% (ovvero al secondo posto su 12 mesi). Dato che novembre è stato il mese con il maggior volume di vendite nel 2022, si è classificato al 100% (ovvero al 12° posto su 12).

### Decrescente rispetto a crescente

L’ordine crescente classifica i valori dal più basso al più alto. L’ordine decrescente classifica i valori dal più alto al più basso.

## Calcolo Classificazione

Per ciascun indicatore nella vista, un calcolo tabella Classificazione consente di calcolare una classificazione per ogni valore di una partizione.

#### Esempio

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Utilizza un calcolo tabella Classificazione per calcolare una classificazione per ogni mese di un anno.

![table\_calculations\_rank1.png](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_rank1.png)

Dato che settembre ha registrato il maggior volume di vendite nel 2022, si è classificato al primo posto. La classificazione è in ordine decrescente, ovvero viene ordinata dal valore più alto a quello più basso. Dato che febbraio ha registrato il volume di vendite più basso del 2022, si è classificato al 12° posto.

### Decrescente rispetto a crescente

L’ordine crescente classifica i valori dal più basso al più alto. L’ordine decrescente classifica i valori dal più alto al più basso. Per il calcolo tabella Classificazione, il valore predefinito è Decrescente.

### Tipo di classificazione

Un problema con i calcoli di Classificazione è che potrebbero esserci più indicatori con lo stesso valore. Cosa succederebbe, ad esempio, se le Tabelle nella regione Centrale e gli Apparecchi nella regione Meridionale avessero entrambi un fatturato di 36.729 $? Tableau consente di specificare come gestire tali casi includendo un campo aggiuntivo quando Tipo di calcolo è impostato su Classificazione.

Le opzioni sono elencate di seguito. La sequenza di numeri mostra come ogni opzione classificherà un insieme di quattro valori in cui due dei quali sono identici:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 40%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 60%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Opzione</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Risultato</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Competizione (1, 2, 2, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A valori identici viene assegnata una classificazione identica. Il valore più alto è classificato come primo, quindi i due valori successivi, identici, sono entrambi classificati al secondo posto. L’ultimo valore viene classificato come quarto.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Competizione modificata (1, 3, 3, 4)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A valori identici viene assegnata una classificazione identica. Il valore più alto è classificato come primo, quindi i due valori successivi, identici, sono entrambi classificati al terzo posto. L’ultimo valore viene classificato come quarto.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fitta (1, 2, 2, 3)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">A valori identici viene assegnata una classificazione identica. Il valore successivo dopo i valori duplicati viene calcolato come se i valori duplicati fossero un valore singolo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Univoco (1, 2, 3, 4)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Ai valori duplicati vengono assegnate classificazioni univoche in base alla direzione in cui viene calcolata la classificazione.</td></tr></tbody></table>

## Calcolo Totale corrente

Per ciascun indicatore nella vista, un calcolo tabella Totale corrente aggrega i valori cumulativamente in una partizione. Può farlo sommando i valori, i valori medi o sostituendo tutti i valori con il valore effettivo minimo o massimo.

### Esempio passo passo

Considera questa tabella di testo. Mostra le vendite totali mensili relative a una grande catena di negozi nell’arco di quattro anni.

![Tabella che mostra i dati sulle vendite per mese e trimestre dal 2022 al 2014.](/tableau/current/it-it/public/desktop/it-it/Img/calcs_table_types1.png)

Desideri visualizzare un totale corrente delle vendite per ogni anno, in modo che le vendite di ogni mese vengano aggiunte alle vendite di tutti i mesi precedenti.

### Creare la vista di base

1. Connettiti all’origine dati Esempio - Supermercato.
2. Fai clic e trascina il campo Data ordine nel riquadro Dati e trascinalo sullo spazio Colonne.
    
    Il livello data predefinito è YEAR(Data ordine).
3. Fai clic e trascina di nuovo Data ordine e rilascialo questa volta sullo spazio Righe.
4. Fai clic sul lato destro del campo per aprire il menu contestuale. Quindi seleziona Trimestre.
    
    ![Menu contestuale di un campo data che mostra la parte data del trimestre discreto](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_base2.png)
    
    Noterai due opzioni chiamate Trimestre. Assicurati di scegliere la prima.
    
    Il campo ora è diventato QUARTER(Data ordine).
    
    **Nota**: se stai creando la vista sul Web, il menu è leggermente diverso.
5. Fai clic e trascina Data ordine una terza volta e rilasciala sullo spazio Righe a destra di QUARTER(Data ordine).
6. Fai clic sul lato destro del campo per aprire il menu contestuale. Seleziona Mese (di nuovo, seleziona la prima delle due opzioni chiamate Mese). Il campo è diventato MONTH(Data ordine).
7. Trascina Vendite dal riquadro Dati e rilascialo su Testo nella scheda indicatori.

Hai creato la vista di base, che mostra le vendite su un periodo di quattro anni, per mese, trimestre e anno.

### Aggiungere un calcolo tabella Totale corrente alla vista di base

1. Fai clic sul campo SUM(Vendite) nella scheda Indicatori e seleziona Aggiungi calcolo tabella.
2. Nella finestra di dialogo Calcolo tabella, seleziona Totale corrente come Tipo di calcolo.
3. Seleziona Tabella (verticale) dall’elenco Calcola utilizzando.
    
    L’evidenziazione nella vista mostra in che modo il valore di Calcola utilizzando imposti la portata del calcolo nella vista:
    
    ![Tabella dei totali degli ordini mensili con evidenziata la colonna di un anno](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_running1.png)
    
    Confrontando i valori nella vista di testo originale con i valori in questa vista puoi notare che il risultato è corretto. I valori mensili salgono costantemente. Il valore di dicembre (494.040) è lo stesso valore che vedi nella colonna dei totali complessivi (dal menu Analisi, seleziona Totali > Mostra totale complessivo colonna).
4. Fai clic sulla X nell’angolo superiore destro della finestra di dialogo Calcoli tabella per chiuderla.

### Totale corrente può essere un’aggregazione diversa

Per un calcolo tabella Totale corrente, Tableau può aggiornare i valori cumulativamente con aggregazioni diverse dalla somma. Seleziona una delle opzioni dall’elenco a discesa sotto il campo Tipo di calcolo:

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><span class="uicontrol">Aggregazione</span></td><td><span class="uicontrol">Significato</span></td></tr><tr><td>Somma</td><td>Ogni valore viene aggiunto al valore precedente.</td></tr><tr><td>Media</td><td>Il totale corrente calcola la media dei valori correnti e di tutti i valori precedenti.</td></tr><tr><td>Minimo</td><td>Tutti i valori vengono sostituiti con il valore più basso nella partizione originale.</td></tr><tr><td>Massimo</td><td>Tutti i valori vengono sostituiti con il valore più alto nella partizione originale.</td></tr></tbody></table>

### Opzione Riavvio ogni

L’opzione Riavvio ogni è disponibile solo quando selezioni Dimensioni specifiche nella finestra di dialogo Calcoli tabella e quando selezioni una dimensione nel campo immediatamente sotto le opzioni Calcola utilizzando, ovvero quando definisci più di un’opzione come campo di indirizzamento.

![Sezione Calcola utilizzando di una finestra di calcolo tabella con dimensioni specifiche selezionate](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_restartingevery.png)

L’opzione Riavvio ogni non è disponibile quando definisci un calcolo tabella con qualsiasi altra opzione di Calcola utilizzando.

Utilizza questa impostazione per definire un’interruzione (ovvero, un riavvio del calcolo) nella vista in base a una dimensione particolare.

#### L’opzione Riavvio ogni può essere utile nelle situazioni seguenti:

- Con date o altre gerarchie, se esegui il riavvio ogni mese quando inserisci l’anno o il trimestre, Tableau sa come eseguire il partizionamento automaticamente.
- Con elementi non in gerarchia, l’opzione Riavvio ogni influisce sull’ordinamento. Se desideri effettuare un indirizzamento su Prodotti ed eseguire un partizionamento per Stato, ma vuoi i prodotti ordinati per SUM(Sales) in ogni stato, devi includere Stati come campo di indirizzamento sotto Dimensioni specifiche, ma successivamente riavviare ogni stato. In caso contrario, l’ordinamento per SUM(Sales) si baserebbe sul totale delle vendite di ciascun prodotto in tutti gli stati.

Ad esempio, se consideri il risultato del calcolo Totale corrente, puoi vedere l’effetto di Riavvio ogni effettuando le seguenti operazioni:

1. Fai clic sul campo SUM(Vendite) nella scheda Indicatori e seleziona Modifica calcolo tabella.
2. Nella finestra di dialogo Calcolo tabella seleziona Dimensioni specifiche.
    
    Nota che due dimensioni sono ora contrassegnate nella casella di riepilogo delle dimensioni: Trimestre di Data ordine e Mese di Data ordine. Questi sono i campi di indirizzamento e poiché più di un campo viene utilizzato per l’indirizzamento, Riavvia ogni è ora disponibile.
    
    Le opzioni disponibili nell’elenco a discesa **Riavvia ogni** sono:
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Nessuno</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifica che il calcolo deve essere eseguito al livello di massima granularità. Questa è l’opzione predefinita. Questa opzione non modifica la vista.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Trimestre di Data ordine</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Specifica che il calcolo deve essere eseguito a livello trimestrale.</td></tr></tbody></table>
3. Se selezioni Trimestre di Data ordine, la vista viene aggiornata per mostrare l’effetto di questa modifica:
    
    ![Tabella di testo con l'intersezione di una riga e una colonna evidenziata](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_running2.png)
    
    Il calcolo viene ora riavviato dopo ogni trimestre. Se fai clic all’esterno della finestra di dialogo Calcoli tabella (per ignorare l’evidenziazione), puoi vederlo più chiaramente.
4. Fai clic sulla X nell’angolo superiore destro della finestra di dialogo Calcoli tabella per chiuderla.

### Aggiungere un calcolo secondario

Con i calcoli tabella Totale parziale e Calcolo mobile hai la possibilità di trasformare i valori due volte per ottenere il risultato desiderato, ovvero aggiungere un calcolo tabella secondario sopra al calcolo tabella principale. Ad esempio, puoi aggiungere un calcolo tabella iniziale per calcolare il totale parziale per le vendite di ogni mese in ogni singolo anno e, in seguito, un calcolo secondario per calcolare la differenza in percentuale anno per anno di ogni mese da un anno all’altro.

A tale scopo, per prima cosa aggiungi il calcolo tabella primario, come mostrato in precedenza. Procedi quindi come segue:

1. Fai clic sul campo SUM(Vendite) nella scheda Indicatori e seleziona Modifica calcolo tabella.
2. Nella finestra di dialogo Calcolo tabella, fai clic su Aggiungi calcolo secondario.
3. Nel secondo pannello, seleziona Differenza percentuale da come Tipo di calcolo secondario.
4. Non devi modificare la selezione Calcola utilizzando: Tabella (orizzontale) è l’opzione corretta.
    
    ![Finestra di calcolo tabella che consente di personalizzare i calcoli.](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_running3.png)
5. Fai clic sulla X nell’angolo in alto a destra per chiudere la finestra di dialogo Calcolo tabella.
    
    Ora la vista mostra ciò che è necessario: una differenza percentuale rispetto all’anno precedente di un totale corrente:
    
    ![Tabella che mostra le quantità degli ordini per mese e anno.](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations_running4.png)
    
    ## Vedi anche
    
    [Creare un calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm#Create)
    
    [Nozioni fondamentali: indirizzamento e partizionamento](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm#Basics)