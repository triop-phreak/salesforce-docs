---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08b603adb9c6028417e0a090d55abea1c7f43aabc7c7685a14b5bc708a88229
title: Creare una visualizzazione delle occorrenze concomitanti usando un parametro e un insieme
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/co_occurrence.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/co_occurrence.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f71bbceee11624387ced59ce25ef0d0dfd23e6b830c602ee76d216b7d1d7b35c
description: Create a co-occurrence visualization with a parameter and a set for market basket analysis.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Creare una visualizzazione delle occorrenze concomitanti usando un parametro e un insieme

Puoi creare visualizzazioni delle occorrenze concomitanti in Tableau. Con una visualizzazione delle occorrenze concomitanti, gli utenti possono selezionare un valore di campo e quindi vedere quali altri campi sono occorrenze concomitanti e con quale frequenza. Una pratica applicazione di tale analisi è l’analisi del paniere, che può essere utilizzata per individuare e comprendere il comportamento degli acquisti dei clienti. Puoi utilizzare l’analisi del paniere per rispondere a domande come le seguenti:

- Quante persone hanno acquistato il prodotto A e il prodotto B?
- Quali altri prodotti vengono generalmente acquistati da chi ha acquistato il prodotto A?
- A quali altri corsi frequentano spesso gli studenti iscritti al Corso A?

Esegui i passaggi descritti in questo articolo per creare una visualizzazione delle occorrenze concomitanti (in questo caso una vista di analisi del paniere) utilizzando un parametro, i campi calcolati e un insieme. A livello generale. i passaggi sono i seguenti:

1. Crea un parametro che utilizzerai per modificare dinamicamente la vista in base all’articolo selezionato.
2. Crea campi calcolati che utilizzerai per restituire gli articoli che vengono ordinati insieme ad altri.
3. Crea un insieme per determinare se un ordine include l’articolo selezionato nel controllo del parametro.
4. Crea la vista per visualizzare gli articoli inclusi in un ordine con l’articolo selezionato.

Lo scenario utilizza l’origine dati Esempio - Supermercato fornita con Tableau Desktop. I dettagli sono trattati nelle sezioni seguenti.

## Creare un parametro

Esegui la seguente procedura per creare un parametro e quindi visualizzare un controllo del parametro che gli utenti possono utilizzare per selezionare un valore di Sottocategoria.

1. Connettiti all’origine dati Esempio - Supermercato.
2. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sul riquadro Dati e seleziona Crea > Parametro.
3. Nella finestra di dialogo Crea parametro, procedi come segue:
    
    1. Rinomina il parametro Ordine contiene.
    2. Per Tipo di dati, seleziona Stringa.
    3. Per Valori consentiti, seleziona Elenco.
    4. Nella sezione Elenco di valori, fai clic su Aggiungi da campo > Sottocategoria.
    5. Fai clic su OK.
4. Fai clic con il pulsante destro del mouse sul parametro Ordine contiene nel riquadro Dati e scegli Mostra controllo del parametro.

## Creare campi calcolati

Esegui questa procedura per creare i campi calcolati che verranno utilizzati per mostrare quali altri articoli sono ordinati quando viene ordinato l’articolo selezionato dall’utente (tramite il controllo dei parametri).

1. Crea un campo calcolato per identificare quali altri prodotti contiene l’ordine (oltre a quelli selezionati dall’utente).
    
    Seleziona Analisi > Crea campo calcolato per aprire l’editor di calcolo. Rinomina il campo calcolato L’ordine contiene anche e digita o incolla quanto segue nell’area della formula:
    
    `IF [Sub-Category] <> [Order Contains] THEN [Sub-Category] END`
    
    Potresti dover sostituire `&lt;&gt;` con `<>` dopo aver incolla.
2. Crea un altro campo calcolato per identificare i prodotti corrispondenti.
    
    Rinomina il campo Corrispondenze prodotto e digita o incolla quanto segue nell’area della formula:
    
    `IF [Sub-Category] = [Order Contains] THEN 1 END`

## Crea un insieme

1. Ora crea un insieme per determinare se un ordine include l’articolo selezionato nel controllo del parametro.
2. Passa con il cursore del mouse sulla dimensione dell’ID ordine nel riquadro Dati, fai clic sulla freccia in giù sull’estremità destra del campo e scegli Crea \> Insieme.
    
    ![Menu a discesa con l’opzione per creare un insieme.](/tableau/current/it-it/public/desktop/it-it/Img/cooccurrence_create_set.png)
3. Nella finestra di dialogo Crea insieme, digitaOrdine contenente prodotto selezionato nella casella di testo Nome.
4. Vai alla scheda Condizione, seleziona Per campo e nell’elenco a discesa effettua le seguenti selezioni e voci per creare la condizione:
    
    1. Nel primo elenco a discesa, seleziona Corrispondenze prodotto.
    2. Nel secondo elenco a discesa, seleziona Somma.
    3. Nell’elenco a discesa successivo, seleziona \>=.
    4. Nell’ultima casella di testo, digita 1.
    5. Fai clic su OK.
5. Fai clic su OK.

## Creare la vista

Infine, crea la vista per visualizzare quali altri articoli sono contenuti in un ordine con un articolo selezionato.

1. Trascina Ordine contiene anche su Colonne.
2. Trascina ID ordine su Righe.
    
    Nella finestra di dialogo di avviso, fai clic su Aggiungi tutti i membri.
3. Fai clic sul campo ID ordine sulle Righe, quindi seleziona Misura > per Conteggio (distinto) per cambiare l’aggregazione.
4. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sulla barra Null e scegli Escludi.
5. Trascina l’insieme di Ordine include prodotto selezionato sul riquadro Filtri.
6. Premi Ctrl+W per scambiare i campi delle Righe e delle Colonne.

A questo punto, puoi utilizzare il controllo di parametro Ordine contiene per selezionare un articolo in un ordine e quindi visualizzare un grafico a barre in cui vengono mostrati gli altri articoli inclusi nell’ordine con l’elemento selezionato.

![Un grafico a barre mostra il conteggio (valori univoci) degli ID ordine per articoli quali raccoglitori, sedie e tavoli.](/tableau/current/it-it/public/desktop/it-it/Img/cooccurrence_result.png)