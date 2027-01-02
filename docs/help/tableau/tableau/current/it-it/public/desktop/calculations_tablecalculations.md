---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37bb647e9943cba65115ab8e35735457d42ac511a6f2f29f7ffe6da67c7d99ac
title: Trasformare i valori con i calcoli tabella
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_tablecalculations.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46d4e8573329ebda059c62f1e9ab0d224b813d18f9deafb68f027784911ece45
description: Transform values with table calculations using addressing and partitioning across the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Trasformare i valori con i calcoli tabella

Questo articolo spiega le nozioni fondamentali sui calcoli tabella e su come crearli in Tableau.

## Che cos’è un calcolo tabella

  

Un calcolo tabella è una trasformazione applicata ai valori di una visualizzazione. I calcoli tabella sono un tipo speciale di campo calcolato che calcola sui dati locali in Tableau. Vengono calcolati in base a ciò che è attualmente presente nella visualizzazione, senza considerare alcuna misura o dimensione filtrata dalla visualizzazione.

Puoi utilizzare i calcoli tabella per diversi scopi, tra cui:

- Trasformare i valori in classifiche.
- Trasformare i valori per mostrare i totali parziali.
- Trasformare i valori per mostrare la percentuale del totale.

Per ogni visualizzazione di Tableau, c’è una tabella virtuale che è determinata dalle dimensioni nella vista. Questa tabella non è uguale alle tabelle dell’origine dati. In particolare, la tabella virtuale è determinata dalle dimensioni all’interno del "livello di dettaglio", ovvero le dimensioni su uno dei seguenti spazi o schede in un foglio di lavoro Tableau:

![Spazi e sezioni visualizzazione correlati a espressioni LOD sono evidenziati in una dashboard di Tableau vuota. Le aree evidenziate sono Pagine, Colonne, Righe, un’area del foglio e i seguenti indicatori nella scheda Indicatori: Colore, Dimensione, Etichetta, Dettaglio e Percorso.](/tableau/current/it-it/public/desktop/it-it/Img/calculations_lod_shelves.png)

## Nozioni fondamentali: indirizzamento e partizionamento

Quando aggiungi un calcolo tabella, devi utilizzare tutte le dimensioni del livello di dettaglio per il partizionamento (individuazione dell’ambito di applicazione) o per l’indirizzamento (direzione).

Le dimensioni che definiscono come raggruppare il calcolo (l’ambito dei dati su cui viene eseguito) sono chiamate **campi di partizionamento**. Il calcolo tabella viene eseguito separatamente in ogni partizione.

Le dimensioni rimanenti, su cui viene eseguito il calcolo tabella, sono chiamate **campi di indirizzamento** e determinano la direzione del calcolo.

I campi di partizionamento suddividono la vista in più sottoviste (o sottotabelle), e poi il calcolo tabella viene applicato agli indicatori all’interno di ciascuna di queste partizioni. La direzione in cui si muove il calcolo (ad esempio, nel calcolo di una somma in esecuzione o nel computo della differenza tra i valori) dipende dai campi di indirizzamento. Quindi, quando ordini i campi nella sezione Dimensioni specifiche della finestra di dialogo Calcolo tabella dall’alto verso il basso, stai specificando la direzione in cui il calcolo si muove attraverso i vari indicatori della partizione.

Quando aggiungi un calcolo tabella utilizzando le opzioni Calcola con, Tableau identifica alcune dimensioni come indirizzamento e altre come partizionamento automatico, come risultato delle selezioni effettuate. Ma quando utilizzi Dimensioni specifiche, sei tu a determinare quali dimensioni sono per l’indirizzamento e quali per il partizionamento.

### Tabella (attraverso)

Calcola su tutta la lunghezza della tabella orizzontalmente e si riavvia dopo ogni partizione.

Ad esempio, nella tabella seguente, il calcolo viene eseguito orizzontalmente sulle colonne (YEAR(Data ordine)) per ogni riga (MONTH(Data ordine)).

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations1.png)

### Tabella (giù)

Calcola su tutta la lunghezza della tabella dall’alto verso il basso e si riavvia dopo ogni partizione.

Ad esempio, nella tabella seguente, il calcolo viene eseguito dall’alto verso il basso nelle righe (MONTH(Data ordine)) per ogni colonna (YEAR(Data ordine)).

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations2.png)

### Tabella (attraverso e poi in giù)

Calcola su tutta la lunghezza della tabella da una parte all’altra e poi dall’alto verso il basso.

Ad esempio, nella tabella seguente, il calcolo viene eseguito da una parte all’altra tra le colonne (YEAR(Data ordine)), verso il basso su una riga (MONTH(Data ordine)) e quindi di nuovo tra le colonne per l’intera tabella.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations3.png)

### Tabella (giù e poi attraverso)

Calcola su tutta la lunghezza della tabella dall’alto verso il basso e poi da una parte all’altra.

Ad esempio, nella tabella seguente, il calcolo viene eseguito dall’alto verso il basso sulle righe (MONTH(Data ordine)), orizzontalmente in una colonna (YEAR(Data ordine)) e quindi di nuovo sulle righe verso il basso.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations4.png)

### Riquadro (giù)

Calcola in un intero riquadro dall’alto verso il basso.

Nella tabella seguente, ad esempio, il calcolo è eseguito dall’alto verso il basso sulle righe (MONTH(Data ordine)), per un singolo riquadro.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations5.png)

### Riquadro (attraverso e poi in giù)

Calcola in un intero riquadro da una parte all’altra e poi dall’alto verso il basso.

Ad esempio, nella tabella seguente, il calcolo viene eseguito da una parte all’altra tra le colonne (YEAR(Data ordine)) per tutta la lunghezza del riquadro, dall’alto verso il basso su una riga (MONTH(Data ordine)) e quindi di nuovo da una parte all’altra tra le colonne per tutta la lunghezza del riquadro.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations6.png)

### Riquadro (giù e poi attraverso)

Calcola in un intero riquadro dall’alto verso il basso e quindi da una parte all’altra.

Nella tabella seguente, ad esempio, il calcolo viene eseguito dall’alto verso il basso sulle righe (MONTH(Data ordine)) per tutta la lunghezza del riquadro, da una parte all’altra su una colonna (YEAR(Data ordine)) e quindi di nuovo dall’alto verso il basso su tutta la lunghezza del riquadro.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations7.png)

### Cella

Calcola all’interno di una singola cella.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations8.png)

### Dimensioni specifiche

Calcola solo all’interno delle dimensioni specificate.

Nella seguente visualizzazione, ad esempio, le dimensioni, Mese di Data ordine e Trimestre di Data ordine, sono i campi di indirizzamento (dato che sono selezionati), e Anno di Data ordine è il campo di partizionamento (dato che non è selezionato). Così facendo, il calcolo trasforma la differenza tra un mese e l’altro in tutti i trimestri dell’anno. Il calcolo ricomincia per ogni anno.

Nota che se tutte le dimensioni sono selezionate, allora l’intera tabella è nell’ambito di applicazione.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations11.png)

#### Al livello

L’opzione Al livello è disponibile solo quando selezioni Dimensioni specifiche nella finestra di dialogo Calcoli tabella e quando selezioni una dimensione nel campo immediatamente sotto le opzioni Calcola utilizzando, ovvero quando definisci più di un’opzione come campo di indirizzamento.

Questa opzione non è disponibile quando definisci un calcolo tabella con Calcola utilizzando, in quanto tali valori stabiliscono partizionamenti per posizione. Con Dimensioni specifiche, invece, poiché la struttura visiva e il calcolo tabella non sono necessariamente allineati, l’opzione Al livello è disponibile per consentire di perfezionare il calcolo.

Utilizza questa impostazione per definire un’interruzione (ovvero, un riavvio del calcolo) nella vista in base a una particolare dimensione. Che cosa cambia rispetto al semplice utilizzo di quella dimensione per il partizionamento? Di fatto, si tratta di partizionamento, ma è un partizionamento per posizione anziché per valore, che è il modo in cui viene definito il partizionamento tramite le opzioni Calcola utilizzando.

Le scelte disponibili dall’elenco a discesa Al livello nell’esempio precedente sono:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Massimo</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifica che il calcolo deve essere eseguito al livello massimo di granularità. Questa è l’opzione predefinita.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Trimestre di Data ordine</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Specifica che il calcolo deve essere eseguito a livello trimestrale.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Mese di Data ordine</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Specifica che il calcolo deve essere eseguito a livello mensile.</p><p>&nbsp;</p></td></tr></tbody></table>

## Creare un calcolo tabella

Per imparare a creare un calcolo tabella, segui le operazioni descritte nell’esempio seguente. Per imparare a creare calcoli tabella rapidi, vedi [Calcoli tabella rapidi](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_quick.htm).

### Fase 1: crea la visualizzazione

1. Apri Tableau ed esegui la connessione all’origine dati di **Sample-Superstore** salvata.
2. Passa a un nuovo foglio di lavoro.
3. Nel riquadro **Dati** trascina Data ordine nello spazio Righe. La dimensione si aggiorna in base a **YEAR(Data ordine)**.
4. Nello spazio Righe, fai clic con il pulsante destro del mouse su YEAR(Data ordine) e seleziona Trimestre.
5. Nello spazio Righe fai clic sull’icona + su QUARTER(Data ordine). **MONTH(Order Date)** viene aggiunta allo spazio.
6. Dal riquadro **Dati**, sotto Dimensioni, trascina Data ordine sullo spazio Colonne. La dimensione si aggiorna di nuovo in base a **YEAR(Data ordine)**.
7. Nel riquadro **Dati**, trascina Vendite in Testo nella scheda Indicatori.

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations10.png)

### Fase 2: aggiungi il calcolo tabella

1. Nella scheda Indicatori, fai clic con il pulsante destro del mouse su Somma(Vendite) e seleziona Aggiungi Calcolo Tabella.
2. Nella finestra di dialogo di Calcoli tabella che si apre, esegui le seguenti operazioni:

- Per **Tipo di calcolo**: seleziona Differenza da.  
    Per maggiori informazioni sui tipi di calcoli tabella che puoi utilizzare in Tableau e su come configurarli, consulta [Tipi di calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm).
- Per **Calcola con**, seleziona Tabella (attraverso). Nota che quando selezioni come eseguire il calcolo, la visualizzazione si aggiorna con indicatori visivi per guidarti.  
    Per maggiori informazioni su queste opzioni, consulta la sezione [Nozioni fondamentali: indirizzamento e partizionamento](#Basics).
- Al termine, fai clic sulla X nell’angolo superiore della finestra di dialogo Calcolo tabella per uscire.

Il calcolo viene applicato ai valori della visualizzazione.

#### Controlla il tuo lavoro!

![](/tableau/current/it-it/public/desktop/it-it/Img/table_calculations9.gif)

## Modifica un calcolo tabella

Per modificare un calcolo tabella:

1. Fai clic con il pulsante destro del mouse sulla misura nella vista con il calcolo tabella ad essa applicato e seleziona Modifica calcolo tabella.
2. Nella finestra di dialogo Calcolo tabella che compare, puoi apportare le modifiche desiderate.
3. Al termine, fai clic sulla X nell’angolo superiore della finestra di dialogo Calcolo tabella per uscire.

## Rimuovi un calcolo tabella

Per rimuovere un calcolo tabella:

- Fai clic con il pulsante destro del mouse sulla misura con il calcolo tabella ad essa applicato e seleziona Cancella calcolo tabella. Il calcolo tabella viene rimosso dalla misura e la visualizzazione si aggiorna con i valori originali.

## Vedi anche

[Calcoli tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_understand_types.htm#Table)

[Calcoli tabella rapidi](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_quick.htm)

[Tipi di calcolo tabella](https://help.tableau.com/current/public/desktop/it-it/calculations_tablecalculations_definebasic_runningtotal.htm)

## Altri articoli in questa sezione