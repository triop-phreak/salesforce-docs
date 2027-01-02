---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f1fb75f794d87a82e3ac7a99469768de3d69b9eb9693a93a3c647a8c95c18d4
title: Calcolare valori su più righe
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/prep/prep_multirow_calculations.md
canonical_url: https://help.tableau.com/current/prep/it-it/prep_multirow_calculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28195532ed852ef22683ebfe8349fae43219eb242bdecb4c3f0dd0a607d51ccc
description: Create multi-row calculations such as moving average and running totals in Tableau Prep.
---
[Passa al contenuto principale](#main-content)

# Calcolare valori su più righe

**Nota:** a partire dalla versione 2020.4.1, è possibile creare e modificare flussi in Tableau Server e Tableau Cloud. Il contenuto di questo argomento si applica a tutte le piattaforme, a meno che non venga indicato diversamente. Per maggiori informazioni sulla creazione di flussi sul web, consulta **Tableau Prep sul web** nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/prep_web_auth.htm).

I calcoli su più righe ti consentono di calcolare i valori tra più righe di dati nel flusso. Sebbene siano simili ai calcoli tabella in Tableau, i calcoli su più righe si applicano all’intero insieme di dati quando esegui il flusso. Puoi anche elaborare i risultati utilizzando altri tipi di calcoli.

**Nota**: durante la creazione di un campo calcolato non utilizzare il nome riservato “Numero di record”. L’utilizzo di questo nome riservato causerà un errore correlato alle autorizzazioni.

In Tableau, i calcoli tabella si applicano solo ai valori nella visualizzazione. Sebbene sia possibile elaborare il risultato, è necessario utilizzare un altro calcolo tabella per farlo. Per maggiori informazioni sull’utilizzo dei calcoli tabella in Tableau, consulta [Trasformare i valori con i calcoli tabella](https://help.tableau.com/current/pro/desktop/it-it/calculations_tablecalculations.htm) nella Guida di Tableau.

L’esecuzione di calcoli tabella durante la preparazione dei dati può fornire una maggiore flessibilità durante l’analisi dei dati in Tableau. Puoi facilmente riutilizzare il calcolo durante la creazione della vista e il calcolo sottostante non viene influenzato dal filtro. I tempi di caricamento delle cartelle di lavoro per gli insiemi di dati di grandi dimensioni possono essere più rapidi poiché il calcolo tabella non viene ricalcolato dopo l’esecuzione della query.

Tableau Prep attualmente supporta i seguenti calcoli su più righe:

- Differenza da: calcola la differenza tra il valore della riga corrente e un altro valore.
- Differenza percentuale da: calcola la differenza tra il valore della riga corrente e un altro valore in percentuale.
- Calcoli mobili: restituisce la somma o la media di un campo numerico all’interno di un insieme flessibile di righe.
- Calcoli con riempimento: calcola e inserisce i dati mancanti dalle righe precedenti.
- Calcoli in esecuzione: calcola la somma o la media dei valori in una colonna.

Utilizza l’editor di calcolo visivo per generare rapidamente il calcolo o scrivi il calcolo personalizzato nell’editor di calcolo.

## Calcolare la differenza

_Supportato in Tableau Prep 2023.2 e versioni successive e sul Web in Tableau Cloud. Supportato anche in Tableau Server 2023.3 e versioni successive._

Un calcolo Differenza da calcola la differenza tra il valore corrente e un valore N righe prima o dopo la riga corrente.

#### Editor di calcolo visivo

Seleziona i campi da un elenco e Tableau Prep crea automaticamente il calcolo mentre effettui le selezioni. Un’anteprima dei risultati del nuovo campo viene mostrata nel riquadro di sinistra e puoi controllare i risultati del calcolo nella parte destra del riquadro.

1. In una scheda di profilo o nel riquadro dei risultati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Differenza da.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Differenza da evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_menu2.png)
2. Nella sezione Raggruppa per seleziona i campi con le righe che vuoi includere nel calcolo. In tal modo, verrà eseguito il partizionamento della tabella durante l’esecuzione del calcolo. Per applicare il calcolo a tutte le righe della tabella, accetta il valore predefinito Tabella completa.
    
    Dopo aver selezionato il primo campo, fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere alla partizione eventuali campi aggiuntivi Raggruppa per. Per riordinare o rimuovere i campi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona un’azione dal menu.
    
    ![Menu Riordina nella finestra di dialogo Differenza da utilizzato per modificare l’ordine dei campi selezionati.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_reorder_menu.png)
3. Nella sezione Ordina per seleziona i campi da utilizzare per l’ordinamento. Questo campo viene utilizzato per specificare in che modo la funzione `LOOKUP` ordina le righe nella tabella.
    
    Se il campo in cui hai selezionato l’opzione di menu Crea campo calcolato > Differenza da è un campo data o ora, questo campo viene aggiunto per impostazione predefinita, ma puoi modificarlo.
    
    Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere altri campi Ordina per al calcolo. Fai clic sull’icona di ordinamento ![Icona di ordinamento. Modifica l’ordine del campo Ordina per da crescente (ASC) a decrescente (DESC).](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_sort.png) per modificare l’ordine da decrescente (ASC) a crescente (DESC). Puoi anche fare clic con il pulsante destro del mouse o Control-clic (MacOS) e selezionare un’azione dal menu per riordinare o rimuovere i campi.
4. Nella sezione Calcola utilizzando seleziona il campo con i valori che desideri utilizzare per calcolare i risultati.
5. Nella sezione Differenza da seleziona le righe da utilizzare per calcolare la differenza. Ad esempio, seleziona Valore precedente, 2 per calcolare la differenza tra il valore corrente e un valore 2 righe prima di tale valore. Le annotazioni evidenziano le righe utilizzate per eseguire il calcolo.
    
    Per impostazione predefinita, l’anteprima del calcolo mostrerà la prima riga non Null. Tuttavia, puoi fare clic su qualsiasi riga nella tabella dei risultati e visualizzare un’anteprima aggiornata del valore selezionato.
    
    ![Finestra di dialogo Differenza da che mostra un’anteprima dei risultati del calcolo.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from.png)
    
    Se il calcolo non può essere eseguito con le impostazioni correnti, viene visualizzata l’annotazione Valori insufficienti. Per risolvere questo problema, seleziona un valore corrente diverso o modifica la configurazione nella sezione Differenza da.
    
    ![Finestra di dialogo Differenza da che mostra il messaggio di informazioni “Valori insufficienti” quando non sono disponibili valori sufficienti per calcolare la differenza tra le righe.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_no_values.png)
6. Nel riquadro a sinistra fai doppio clic nell’intestazione del campo e immetti un nome per il calcolo.
7. Fai clic su Fine per aggiungere il nuovo campo calcolato. Nel riquadro Modifiche puoi visualizzare il calcolo generato da Tableau Prep. Fai clic su Modifica per aprire l’editor di calcolo visivo in modo da apportare eventuali modifiche.
    
    ![Riquadro Modifiche in un flusso che mostra la formula per un calcolo di Differenza da generato da Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_changes_pane.png)

#### Editor di calcolo

Se vuoi scrivere un calcolo per calcolare la differenza tra due valori, usa la funzione `LOOKUP` nell’editor di calcolo.

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Calcolo personalizzato evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_custom.png)
2. Immetti l’espressione nell’editor di calcolo. Ad esempio, per trovare la differenza tra le vendite correnti e le vendite del giorno precedente per regione, crea un calcolo come quello mostrato di seguito.
    
    {PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],1)}}
    
    ![Editor di calcolo che mostra la sintassi per calcolare la differenza nelle vendite giornaliere tra le regioni.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_syntax.png)
3. Immetti un nome per il calcolo e fai clic su Salva.

## Calcolare la differenza percentuale

_Supportato in Tableau Prep 2023.2 e versioni successive e sul Web in Tableau Cloud. Supportato anche in Tableau Server 2023.3 e versioni successive._

Un calcolo Differenza percentuale da calcola la differenza tra il valore corrente e un valore N righe prima o dopo la riga corrente in percentuale. Ad esempio, `Value1-Value2/Value2`.

#### Editor di calcolo visivo

Seleziona i campi da un elenco e Tableau Prep crea automaticamente il calcolo mentre effettui le selezioni. Un’anteprima dei risultati del nuovo campo viene mostrata nel riquadro di sinistra e puoi controllare i risultati del calcolo nella parte destra del riquadro.

1. In una scheda di profilo o nel riquadro dei risultati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Differenza percentuale da.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Differenza percentuale da evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_pct_diff_from_menu.png)
2. Nella sezione Raggruppa per seleziona i campi con le righe che vuoi includere nel calcolo. In tal modo, verrà eseguito il partizionamento della tabella durante l’esecuzione del calcolo. Per applicare il calcolo a tutte le righe della tabella, accetta il valore predefinito Tabella completa.
    
    Dopo aver selezionato il primo campo, fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere alla partizione eventuali campi aggiuntivi Raggruppa per. Per riordinare o rimuovere i campi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona un’azione dal menu.
    
    ![Menu Riordina nella finestra di dialogo Differenza da utilizzato per modificare l’ordine dei campi selezionati.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_reorder_menu.png)
3. Nella sezione Ordina per seleziona i campi da utilizzare per l’ordinamento. Questo campo viene utilizzato per specificare in che modo la funzione `LOOKUP` ordina le righe nella tabella.
    
    Se il campo in cui hai selezionato l’opzione di menu Crea campo calcolato > Differenza percentuale da è un campo data o ora, questo campo viene aggiunto per impostazione predefinita, ma puoi modificarlo.
    
    Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere altri campi Ordina per al calcolo. Fai clic sull’icona di ordinamento ![Icona di ordinamento. Modifica l’ordine del campo Ordina per da crescente (ASC) a decrescente (DESC).](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_sort.png) per modificare l’ordine da decrescente (ASC) a crescente (DESC). Puoi anche fare clic con il pulsante destro del mouse o Control-clic (MacOS) e selezionare un’azione dal menu per riordinare o rimuovere i campi.
4. Nella sezione Calcola utilizzando seleziona il campo con i valori che desideri utilizzare per calcolare i risultati.
5. Nella sezione Differenza percentuale da seleziona le righe da utilizzare per calcolare il risultato. Ad esempio, seleziona Valore precedente, 2 per calcolare la differenza percentuale tra il valore corrente e un valore 2 righe prima di tale valore. Le annotazioni evidenziano le righe utilizzate per eseguire il calcolo.
    
    Per impostazione predefinita, l’anteprima del calcolo mostrerà la prima riga non Null. Tuttavia, puoi fare clic su qualsiasi riga nella tabella dei risultati e visualizzare un’anteprima aggiornata del valore selezionato.
    
    ![Finestra di dialogo Differenza percentuale da che mostra un’anteprima dei risultati del calcolo relativo alla differenza percentuale tra due righe.](/tableau/current/it-it/prep/it-it/Img/prep_calc_pct_diff_from_visual_calc.png)
    
    Se il calcolo non può essere eseguito con le impostazioni correnti, verrà visualizzata l’annotazione Valori insufficienti. Per risolvere questo problema, seleziona un valore corrente diverso o modifica la configurazione nella sezione Differenza percentuale da.
    
    ![Finestra di dialogo Differenza percentuale da che mostra il messaggio di informazioni “Valori insufficienti” quando non sono disponibili valori sufficienti per calcolare la differenza percentuale.](/tableau/current/it-it/prep/it-it/Img/prep_calc_pct_diff_from_no_values.png)
6. Nel riquadro a sinistra fai doppio clic nell’intestazione del campo e immetti un nome per il calcolo.
7. Fai clic su Fine per aggiungere il nuovo campo calcolato. Nel riquadro Modifiche puoi visualizzare il calcolo generato da Tableau Prep. Fai clic su Modifica per aprire l’editor di calcolo visivo in modo da apportare eventuali modifiche.
    
    ![Riquadro Modifiche che mostra la formula generata da Tableau Prep per calcolare la differenza percentuale rispetto a un periodo precedente per i dati di vendita.](/tableau/current/it-it/prep/it-it/Img/prep_calc_pct_diff_from_changes_pane.png)

#### Editor di calcolo

Se vuoi scrivere un calcolo per calcolare la differenza percentuale tra due valori, usa la funzione `LOOKUP` nell’editor di calcolo.

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Calcolo personalizzato evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_custom.png)
2. Immetti l’espressione nell’editor di calcolo. Ad esempio, per trovare la differenza percentuale tra le vendite correnti e le vendite del giorno precedente per regione, crea un calcolo come quello mostrato di seguito.
    
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],0)}}
    -
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    /
    { PARTITION \[Region\]:{ ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}}
    
    ![Editor di calcolo che mostra la sintassi di calcolo per trovare la differenza percentuale tra le vendite correnti e quelle dei giorni precedenti per regione.](/tableau/current/it-it/prep/it-it/Img/prep_calc_pct_diff_from_syntax.png)
3. Immetti un nome per il calcolo e fai clic su Salva.

## Calcolare la somma o la media mobile

_Supportato in Tableau Prep 2023.2 e versioni successive e sul Web in Tableau Cloud. Supportato anche in Tableau Server 2023.3 e versioni successive._

Crea un calcolo mobile per comprendere meglio le tendenze nei dati e ridurre le fluttuazioni complessive. In Tableau Prep puoi calcolare una somma o una media mobile per un numero specificato di valori prima o dopo il valore corrente. Ad esempio, puoi monitorare la media mobile su tre mesi delle vendite per regione.

#### Editor di calcolo visivo

Seleziona i campi da un elenco e Tableau Prep crea automaticamente il calcolo mentre effettui le selezioni. Un’anteprima dei risultati del nuovo campo viene mostrata nel riquadro di sinistra e puoi controllare i risultati del calcolo nella parte destra del riquadro.

1. In una scheda di profilo o nel riquadro dei risultati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo mobile.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Calcolo mobile evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg_menu.png)
2. Nella sezione Raggruppa per seleziona i campi con le righe che vuoi includere nel calcolo. In tal modo, verrà eseguito il partizionamento della tabella durante l’esecuzione del calcolo. Per applicare il calcolo a tutte le righe della tabella, accetta il valore predefinito Tabella completa.
    
    Dopo aver selezionato il primo campo, fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere al calcolo eventuali campi aggiuntivi Raggruppa per. Per riordinare o rimuovere i campi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona un’azione dal menu.
    
    ![Menu Riordina nella finestra di dialogo Differenza da utilizzato per modificare l’ordine dei campi selezionati.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_reorder_menu.png)
3. Nella sezione Ordina per seleziona i campi da utilizzare per l’ordinamento. Questo campo viene utilizzato per specificare in che modo la funzione `LOOKUP` ordina le righe nella tabella.
    
    Se il campo in cui hai selezionato l’opzione di menu Crea campo calcolato > Calcolo mobile è un campo data o ora, questo campo viene aggiunto per impostazione predefinita, ma puoi modificarlo.
    
    Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere altri campi Ordina per al calcolo. Fai clic sull’icona di ordinamento ![Icona di ordinamento. Modifica l’ordine del campo Ordina per da crescente (ASC) a decrescente (DESC).](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_sort.png) per modificare l’ordine da decrescente (ASC) a crescente (DESC). Puoi anche fare clic con il pulsante destro del mouse o Control-clic (MacOS) e selezionare un’azione dal menu per riordinare o rimuovere i campi.
4. Nella sezione Calcola utilizzando seleziona il campo con i valori che desideri utilizzare per calcolare i risultati.
5. Nella sezione Risultati seleziona l’aggregazione da eseguire (somma o media), il numero di righe da includere nel calcolo e se includere o escludere la riga corrente.
    
    Per modificare le impostazioni dei risultati, fai clic sull’elenco a discesa nel campo Valori. Ad esempio, per calcolare la media mobile delle vendite nel mese corrente e nei 2 mesi precedenti, imposta il valore Valori precedenti su 2 e chiudi la finestra di dialogo.
    
    ![Finestra di dialogo Calcolo mobile che mostra il menu delle impostazioni in cui è possibile regolare il numero di valori utilizzati nel calcolo.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg_settings.png)
6. Per impostazione predefinita, l’anteprima del calcolo mostra la prima riga non NULL. Tuttavia, puoi fare clic su qualsiasi riga nella tabella dei risultati e visualizzare un’anteprima aggiornata del valore selezionato. Le annotazioni evidenziano le righe utilizzate per eseguire il calcolo.
    
    ![Finestra di dialogo Calcolo mobile che mostra un’anteprima dei risultati per una media mobile trimestrale dei dati di vendita.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg.png)
    
    Se il calcolo non può essere eseguito con le impostazioni correnti, verrà visualizzata l’annotazione Valori insufficienti. Per risolvere questo problema, fai clic sul menu a discesa nel campo Valori per modificare la configurazione in Impostazioni dei risultati.
    
    ![Finestra di dialogo Calcolo mobile che mostra il messaggio di informazioni “Valori insufficienti” quando non sono disponibili valori sufficienti per calcolare la media mobile.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg_no_values.png)
7. Nel riquadro a sinistra fai doppio clic nell’intestazione del campo e immetti un nome per il calcolo.
8. Fai clic su Fine per aggiungere il nuovo campo calcolato. Nel riquadro Modifiche puoi visualizzare il calcolo generato da Tableau Prep. Fai clic su Modifica per aprire l’editor di calcolo visivo in modo da apportare eventuali modifiche.
    
    ![Riquadro Modifiche che mostra la formula per una media mobile trimestrale generata da Tableau Prep.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg_changes_pane.png)

#### Editor di calcolo

Se vuoi scrivere un calcolo per calcolare la somma o la media mobile, usa la funzione `LOOKUP` nell’editor di calcolo.

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Calcolo personalizzato evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_custom.png)
2. Immetti l’espressione nell’editor di calcolo. Ad esempio, per trovare la media mobile su tre mesi delle vendite per regione, crea un calcolo come quello mostrato di seguito.
    
    **Nota**: questo esempio presuppone che l’insieme di dati sia al livello di dettaglio corretto (una riga per ogni mese). Se l’insieme di dati non è al livello di dettaglio corretto, valuta la possibilità di utilizzare una fase di aggregazione per modificarlo prima di applicare il calcolo.
    
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-2)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-1)}}
    +
    { PARTITION \[Region\]:{ ORDERBY \[Year of Sale\]ASC,\[Order Month\]ASC:LOOKUP(\[Sales\],-0)}}
    /
    3
    
    ![Editor di calcolo che mostra la sintassi di calcolo per trovare la media mobile trimestrale delle vendite per regione.](/tableau/current/it-it/prep/it-it/Img/prep_calc_moving_avg_syntax.png)
3. Immetti un nome per il calcolo e fai clic su Salva.

## Ottenere il valore precedente

_Supportato in Tableau Prep 2023.2 e versioni successive e sul Web in Tableau Cloud. Supportato anche in Tableau Server 2023.3 e versioni successive._

Se devi creare un campo con il valore di una riga precedente, puoi creare un calcolo personalizzato utilizzando la funzione `LOOKUP`.

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
    
    ![In una fase del flusso in una scheda Profilo, sottomenu Crea campo calcolato con la voce di menu Calcolo personalizzato evidenziata.](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_custom.png)
2. Immetti l’espressione nell’editor di calcolo. Ad esempio, per trovare il valore delle vendite precedenti in base alla data dell’ordine, crea un calcolo simile a quello riportato di seguito.
    
    **Nota**: questo esempio presuppone che l’insieme di dati sia al livello di dettaglio corretto (una riga per ogni giorno). Se l’insieme di dati non è al livello di dettaglio corretto, valuta la possibilità di utilizzare una fase di aggregazione per modificarlo prima di applicare il calcolo.
    
    { ORDERBY \[Order Date\]ASC:LOOKUP(\[Sales\],-1)}
    
    ![Editor di calcolo che mostra la sintassi di calcolo per trovare il valore delle vendite precedenti in base alla data dell’ordine utilizzando l’espressione LOOKUP.](/tableau/current/it-it/prep/it-it/Img/prep_calc_LOOKUP.png)
3. Immetti un nome per il calcolo e fai clic su Salva.

## Calcolo con riempimento

_Supportato in Tableau Prep Builder versione 2023.3 e successive, in Tableau Server 2023.3 e versioni successive e sul Web in Tableau Cloud._

Un calcolo con riempimento calcola e inserisce i dati mancanti, in modo che i valori NULL vengano sostituiti con i valori delle righe precedenti, consentendo di visualizzare facilmente i dati. L’esempio seguente mostra i risultati di un calcolo con riempimento sostituendo i valori NULL del campo Student (Studente) con valori basati sulle righe precedenti.

![Due tabelle mostrano i voti degli studenti; la seconda tabella raggruppa gli studenti più comuni.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_int.png)

#### Editor di calcolo visivo di Prep

1. In una scheda di profilo o nel riquadro dei risultati fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Riempimento.

![Opzione di menu Crea campo calcolato, Riempimento.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_create.png)

3. Nella sezione Raggruppa per puoi selezionare i campi per partizionare i dati durante l’esecuzione del calcolo. Se non vuoi che i tuoi dati vengano partizionati, accetta il valore predefinito Tabella completa.

Dopo aver selezionato il primo campo, puoi aggiungere ulteriori campi Raggruppa per alla partizione facendo clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png). Per riordinare o rimuovere i campi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona un’azione dal menu.

![Menu di scelta rapida per riordinare o rimuovere i campi.](/tableau/current/it-it/prep/it-it/Img/prep_filldown_reorder_menu.png)

6. Nella sezione Ordina per seleziona uno o più campi da utilizzare per l’ordinamento. Questo campo viene utilizzato per specificare l’ordine delle righe in una tabella.

Puoi anche aggiungere un numero di riga di origine nella fase di input dei file di testo, CSV o Excel per ordinare i dati secondo l’ordinamento dell’origine dati.

8. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere altri campi Ordina per al calcolo. Devi scegliere almeno un campo. Fai clic sull’icona di ordinamento ![Icona di ordinamento. Modifica l’ordine del campo Ordina per da crescente (ASC) a decrescente (DESC).](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_sort.png) per modificare l’ordine da decrescente (ASC) a crescente (DESC). Puoi anche fare clic con il pulsante destro del mouse o Control-clic (MacOS) e selezionare un’azione dal menu per riordinare o rimuovere i campi.
9. Nella sezione Calcola utilizzando seleziona il campo con i valori che desideri utilizzare per il riempimento. Nel campo Risultati i valori inseriti sono visualizzati in grassetto.
    
    ![Editor di calcolo visivo che mostra i risultati del calcolo di riempimento.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_results.png)
10. Nel riquadro a sinistra fai doppio clic nell’intestazione del campo e immetti un nome per il calcolo.
11. Fai clic su Fine per aggiungere il nuovo campo calcolato. Nel riquadro Modifiche puoi visualizzare il calcolo generato da Tableau Prep. Fai clic su Modifica per aprire l’editor di calcolo visivo in modo da apportare eventuali modifiche.

![Riquadro Modifiche che mostra la sintassi di calcolo di Riempimento.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_syntaxCalc.png)

#### Editor di calcolo

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
2. Immetti l’espressione nell’editor di calcolo.
3. Immetti un nome per il calcolo e fai clic su Salva.

#### Esempi

Esempio di riempimento con una partizione: in base ai seguenti dati è possibile inserire i valori mancanti nel campo Categoria sensore utilizzando la funzione `LAST_VALUE`. In questo esempio _Sensor ID_ (ID sensore) viene utilizzato per partizionare i dati, _Time Stamp_ viene utilizzato per ordinare i dati e _Sensor Category_ (Categoria sensore) viene utilizzato per calcolare i dati.

![Viene visualizzata una tabella con del sensore, timestamp, categoria del sensore e osservazione.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_sensorId.png)

![Finestra di dialogo Editor di calcolo che mostra come utilizzare la funzione Last\_Value per eseguire un calcolo di riempimento con una partizione.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_lastValue.png)

I risultati del riempimento vengono evidenziati nel riquadro dei calcoli.

![Tabella di dati dei sensori, inclusi timestamp, categoria del sensore e valori di osservazione, con righe vuote compilate.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_syntaxResults.png)

Esempio di riempimento senza partizione: in base ai seguenti dati è possibile inserire i valori mancanti del campo _Student_ (Studente). Il campo _Numero di riga origine_ è stato aggiunto in una fase di input e viene utilizzato per ordinare i dati secondo l’ordinamento dell’origine dati. _Student_ (Studente) viene utilizzato per calcolare i dati.

![Tabella degli studenti, delle materie e dei relativi voti.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_int1.png)

![Finestra di dialogo Editor di calcolo che mostra come utilizzare la funzione Last\_Value per eseguire un calcolo di riempimento senza una partizione.](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_withoutPart.png)

I risultati del riempimento vengono evidenziati nel riquadro dei calcoli.

![I valori mancanti nel campo Student (Studente) vengono compilati con i risultati di Riempimento](/tableau/current/it-it/prep/it-it/Img/prep_fillDown_calcResults.png)

## Calcolo in esecuzione

_Supportato in Tableau Prep Builder versione 2023.3 e successive, in Tableau Server 2023.3 e versioni successive e sul Web in Tableau Cloud._

Un calcolo in esecuzione calcola la somma cumulativa o la media di un valore e di tutti i valori precedenti nella colonna. L’esempio seguente mostra i risultati di un calcolo con totale parziale per la somma di Vendite nel tempo.

![Tabella con la somma di Vendite.](/tableau/current/it-it/prep/it-it/Img/prep_runnngSum_int1.png)

![Calcolo con totale parziale della somma di Vendite.](/tableau/current/it-it/prep/it-it/Img/prep_runningSum_int2.png)

#### Editor di calcolo visivo di Prep

1. In una scheda di profilo o nel riquadro dei risultati fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Riempimento.

![Crea un calcolo con totale parziale.](/tableau/current/it-it/prep/it-it/Img/prep_runningCalc_create.png)

3. Nella sezione Raggruppa per puoi selezionare i campi per partizionare i dati durante l’esecuzione del calcolo. Se non vuoi che i tuoi dati vengano partizionati, accetta il valore predefinito Tabella completa.

Dopo aver selezionato il primo campo, puoi aggiungere ulteriori campi Raggruppa per alla partizione facendo clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png). Per riordinare o rimuovere i campi, fai clic con il pulsante destro del mouse o Control-clic (MacOS) e seleziona un’azione dal menu.

![Menu di scelta rapida per riordinare o rimuovere i campi.](/tableau/current/it-it/prep/it-it/Img/prep_filldown_reorder_menu.png)

6. Nella sezione Ordina per seleziona uno o più campi da utilizzare per l’ordinamento. Questo campo viene utilizzato per specificare l’ordine delle righe in una tabella.

Puoi anche aggiungere un numero di riga di origine nella fase di input dei file di testo, CSV o Excel per ordinare i dati secondo l’ordinamento dell’origine dati.

8. Fai clic sull’icona del segno più ![Pulsante con il segno più.](/tableau/current/it-it/prep/it-it/Img/prep_addicon.png) per aggiungere altri campi Ordina per al calcolo. Devi scegliere almeno un campo. Fai clic sull’icona di ordinamento ![Icona di ordinamento. Modifica l’ordine del campo Ordina per da crescente (ASC) a decrescente (DESC).](/tableau/current/it-it/prep/it-it/Img/prep_calc_diff_from_sort.png) per modificare l’ordine da decrescente (ASC) a crescente (DESC). Puoi anche fare clic con il pulsante destro del mouse o Control-clic (MacOS) e selezionare un’azione dal menu per riordinare o rimuovere i campi.
9. Nella sezione Risultati seleziona l’aggregazione che desideri eseguire (SOMMA o MEDIA), per una somma corrente o una media corrente.
10. Fai clic sulle righe nella tabella dei risultati per visualizzare un’anteprima aggiornata del valore selezionato. Le annotazioni evidenziano le righe utilizzate per eseguire il calcolo.
    
    ![Somma di un calcolo con totale parziale di Vendite.](/tableau/current/it-it/prep/it-it/Img/prep_runningCalc_sum.png)
11. Nel riquadro a sinistra fai doppio clic nell’intestazione del campo e immetti un nome per il calcolo.
12. Fai clic su Fine per aggiungere il nuovo campo calcolato. Nel riquadro Modifiche puoi visualizzare il calcolo generato da Tableau Prep. Fai clic su Modifica per aprire l’editor di calcolo visivo in modo da apportare eventuali modifiche.

![Editor di calcolo con totale parziale che visualizza i calcoli.](/tableau/current/it-it/prep/it-it/Img/prep_runningCalc_syntax.png)

#### Editor di calcolo

1. Nella barra degli strumenti del riquadro del profilo fai clic su Crea campo calcolato oppure, in una scheda di profilo o una griglia di dati, fai clic sul menu Altre opzioni![Menu Altre opzioni rappresentato da tre punti.](/tableau/current/it-it/prep/it-it/Img/prep_moreoptions_icon.png) e seleziona Crea campo calcolato > Calcolo personalizzato.
2. Immetti l’espressione nell’editor di calcolo. Ad esempio, in base ai seguenti dati, puoi calcolare il totale di _Vendite_ nel tempo utilizzando la funzione `RUNNING_SUM`. I dati non sono partizionati e vengono raggruppati utilizzando Tabella completa. Il campo _Ordine_ viene utilizzato per applicare l’ordinamento cronologico, mentre _Vendite_ viene utilizzato per calcolare i dati.
    
    ![Tabella con la somma di Vendite.](/tableau/current/it-it/prep/it-it/Img/prep_runnngSum_int1.png)
    
    ![Calcolo che utilizza una somma corrente.](/tableau/current/it-it/prep/it-it/Img/prep_runningCalc_withOutPart.png)
3. Immetti un nome per il calcolo e fai clic su Salva.
    
    I risultati della somma corrente vengono evidenziati nel riquadro dei calcoli.
    
    ![Calcolo con totale parziale della somma di Vendite.](/tableau/current/it-it/prep/it-it/Img/prep_runningCalc_sumOfSales.png)