---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4039c32ffd58fc5dd88643f304cedf05eb717d65c50d5c39633048227c84834f
title: Campi analizzati in Interpreta i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/explain_data_lm_status.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/explain_data_lm_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd3f8f63998a93c0654a19be2dee396c0a8163d526c02b81246436a8b76d3c4e
description: View and change the fields Explain Data uses for its statistical analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Campi analizzati in Interpreta i dati

Interpreta i dati esegue un’analisi statistica su una dashboard o un foglio per individuare indicatori che sono outlier oppure in modo specifico su un indicatore selezionato. L’analisi prende in considerazione anche gli eventuali punti dati correlati dell’origine dati che non sono rappresentati nella vista corrente.

Interpreta i dati potrebbe non includere tutte le colonne dell’origine dati nell’analisi. In molti casi, alcuni tipi di campi saranno automaticamente esclusi dall’analisi. Per maggiori informazioni, consulta [Campi esclusi per impostazione predefinita](#DefaultExcFields).

![Campi analizzati nella vista Interpreta i dati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_viewfields.gif)

**Nota**: le dimensioni con più di 500 valori univoci non verranno prese in considerazione per l’analisi (a meno che non sia consentito dall’autore in Impostazioni di Interpreta i dati).

Tutti gli utenti possono visualizzare informazioni su quali campi sono inclusi o esclusi nell’analisi corrente. Gli utenti Creator ed Explorer che dispongono delle autorizzazioni di modifica possono modificare i campi utilizzati da Interpreta i dati per l’analisi statistica.

## Visualizzare i campi analizzati da Interpreta i dati

Quando espandi una spiegazione per una misura che contribuisce al valore dell’indicatore, nella parte inferiore del riquadro Guida ai dati viene visualizzato un collegamento che indica il numero di campi considerati nell’analisi.

![Dettagli di Interpreta i dati con un collegamento per visualizzare 14 dei 23 campi rilevanti per il valore della somma più elevato.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_fieldslink.png)

Fai clic sul collegamento per visualizzare l’elenco dei campi inclusi o esclusi nell’analisi statistica corrente.

Quando un’origine dati contiene più di 1.000 dimensioni o misure non visualizzate, potresti vedere un avviso che richiede se considerare più campi in Interpreta i dati. Fai clic su Interpreta tutto per eseguire un’analisi che includa più campi. Il completamento dell’analisi potrebbe richiedere più tempo.

#### Per visualizzare i campi utilizzati da Interpreta i dati per l’analisi statistica

1. [Eseguire Interpreta i dati su una dashboard, un foglio o un indicatore](https://help.tableau.com/current/public/desktop/it-it/explain_data_basics.htm#RunExD).
2. Nel riquadro Guida ai dati, in **Contribuiscono al valore di**, fai clic sul nome di una misura.  
      
    ![Dettagli di Interpreta i dati relativi a un indicatore analizzato, con il testo evidenziato che descrive un valore della somma della distanza percorsa superiore al previsto, pari a 8.800.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_viewfields1.png)
3. Fai clic sul collegamento del _numero di campi_ nella parte inferiore dell’area di lavoro.  
      
    ![Dettagli di Interpreta i dati relativi a un indicatore analizzato, con il testo evidenziato che indica “12 di 23 campi”.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_viewfields2.png)

## Modificare i campi utilizzati per l’analisi statistica

Gli utenti Creator ed Explorer che dispongono delle autorizzazioni di modifica possono selezionare i campi da includere o escludere nell’analisi statistica nella scheda Campi della finestra di dialogo Impostazioni di Interpreta i dati.

![Finestra Impostazioni di Interpreta i dati che fornisce informazioni sulle impostazioni dei dati, inclusi campi e tipi di dati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_settings.png)

Quando un’origine dati contiene dimensioni con un numero elevato di valori univoci (fino a 500), tali campi non verranno considerati per l’analisi.

#### Per modificare i campi utilizzati da Interpreta i dati per l’analisi statistica

Le impostazioni per i campi analizzati vengono applicate a livello di origine dati.

1. Esegui Interpreta i dati su un indicatore durante la modifica di una vista.
2. Fai clic sull’icona delle impostazioni nella parte inferiore del riquadro Guida ai dati. In alternativa, fai clic sul pulsante Modifica nella vista Campi analizzati ([come aprire i campi analizzati](#ViewAnalyzed)).  
      
    ![Pulsante Modifica nel riquadro Campi analizzati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_editfields.png)
3. Nella finestra di dialogo Impostazioni di Interpreta i dati fai clic sulla scheda Campi.
4. Fai clic sulla freccia a discesa accanto al nome di un campo, seleziona Automatico o Non includere mai, quindi fai clic su OK.  
      
    Tieni presente che i campi devono contenere meno di 500 valori univoci per essere inclusi nell’analisi.  
      
    ![Finestra Impostazioni di Interpreta i dati con una misura selezionata e il menu a discesa espanso per visualizzare le opzioni per includere o escludere il campo.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_excludefield.png)

## Campi esclusi per impostazione predefinita

<table class="table--stripes" style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 45%;"><col style="width: 55%;"></colgroup><thead><tr><th>Campi esclusi per impostazione predefinita</th><th>Motivi per l’esclusione</th></tr></thead><tbody><tr><td><p>Tutte le misure non visualizzate quando sono presenti più di 1.000 misure nell’origine dati.</p><p>Tutte le dimensioni non visualizzate quando sono presenti più di 1.000 dimensioni nell’origine dati.</p></td><td><p>L’elaborazione delle spiegazioni per più di 1.000 misure o dimensioni non visualizzate può richiedere più tempo, talvolta diversi minuti. Questi campi sono esclusi per impostazione predefinita durante l’analisi iniziale, ma puoi scegliere di includerli per ulteriori analisi.</p><p>In questa situazione, potresti vedere un avviso che richiede se considerare più campi in Interpreta i dati. Fai clic sul collegamento nell’avviso per ottenere ulteriori informazioni. Fai clic su <span class="uicontrol">Interpreta tutto</span> per eseguire un’analisi che includa più campi.</p></td></tr><tr><td>Campi che utilizzano la geometria, la latitudine o la longitudine</td><td>La geometria, la latitudine o la longitudine da sole non possono mai essere spiegazioni. È molto probabile che una spiegazione che coinvolga la latitudine o la longitudine sia dovuta a una correlazione spuria e non rappresenti una probabile spiegazione.</td></tr><tr><td>Dimensioni con una cardinalità elevata (dimensioni con più di 500 membri)</td><td><p>L’elaborazione delle dimensioni con una cardinalità elevata richiede più tempo. Le dimensioni con più di 500 valori univoci non verranno considerate per l’analisi.</p></td></tr><tr><td>Gruppi, raggruppamenti o insiemi</td><td>Attualmente non sono supportati.</td></tr><tr><td>Calcoli tabella</td><td>Non è possibile eseguire l’analisi dei calcoli tabella quando sono a un livello di dettaglio diverso da quello della vista.</td></tr><tr><td>Misure non visualizzate per cui non è possibile calcolare una media</td><td>Le misure non visualizzate per cui non è possibile calcolare una media includono le misure che sono campi calcolati in cui l’espressione di calcolo include aggregazioni (visualizzate come campi AGG() quando vengono aggiunte al foglio).</td></tr><tr><td>Misure distinte e dimensioni continue</td><td>Attualmente non sono supportati.</td></tr><tr><td>Campi nascosti</td><td>Non disponibili.</td></tr><tr><td>Campi calcolati con errori</td><td>Nessun valore presente da analizzare.</td></tr></tbody></table>