---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e55cdbe3b8e1c6f2901b502537e73dbe08d282c862ed7f8dd2b11cdd06ac17a0
title: Introduzione a Interpreta i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/explain_data_basics.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/explain_data_basics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71e85b62d78d447f6b50cdb0659ed7f958aa68b6898c1505ee97e893ce954b8b
description: Get started running Explain Data on a dashboard, sheet, or mark.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Introduzione a Interpreta i dati

Usa Interpreta i dati nel flusso di analisi mentre esplori gli indicatori in una vista. Interpreta i dati viene eseguito automaticamente quando il riquadro Guida ai dati è aperto e si aggiorna in base alla selezione corrente (dashboard, foglio o indicatore).

<table style="margin-left: 0; margin-right: auto; width: 100%"><colgroup><col style="width: 350px;"><col style="width: 350px;"></colgroup><tbody><tr><td class="table--plain"><p style="font-weight: bold;">Utilizzare Interpreta i dati</p><ul><li><a href="#RunExD" class="xref">Eseguire Interpreta i dati su una dashboard, foglio o indicatore</a></li><li><a href="#Drill" class="xref">Approfondire le spiegazioni</a></li><li><a href="#ViewFields" class="xref">Visualizzare i campi analizzati</a></li><li><a href="#TermsToKnow" class="xref">Termini e concetti nelle spiegazioni</a></li><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_explanation_types.htm">Tipi di spiegazioni</a></li></ul></td><td class="table--plain"><p style="font-weight: bold;">Creare cartelle di lavoro e controllare l’accesso</p><ul><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_requirements.htm" target="_blank">Requisiti e considerazioni per l’utilizzo di Interpreta i dati</a></li><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_control_access.htm" target="_blank">Modificare le impostazioni di Interpreta i dati (solo per gli autori)</a></li><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_control_access.htm" class="xref">Controllare l’accesso a Interpreta i dati</a></li><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_enable.htm" class="xref">Disabilitare o abilitare Interpreta i dati per un sito</a></li><li><a href="https://help.tableau.com/current/public/desktop/it-it/explain_data_explained.htm" class="xref">Come funziona Interpreta i dati</a></li></ul></td></tr></tbody></table>

## Eseguire Interpreta i dati su una dashboard, foglio o indicatore

Di seguito è riportata la procedura di base per eseguire Interpreta i dati in Tableau Desktop, Tableau Cloud e Tableau Server:

1. Apri una dashboard o un foglio in una cartella di lavoro.
2. Nella barra degli strumenti della vista seleziona Guida ai dati ![Icona Guida ai dati](/tableau/current/it-it/public/desktop/it-it/Img/data_guide_icon.png) per aprire il riquadro Guida ai dati.
3. Se apri una dashboard, Interpreta i dati la analizzerà alla ricerca degli outlier.  
      
    ![Outlier rilevati visualizzati nella Guida ai dati per una dashboard](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_dg_dashboard.png)  
      
    Se selezioni un foglio nella dashboard, Interpreta i dati analizza gli indicatori in quel foglio per gli outlier.  
      
    ![Spiegazione dettagliata di Interpreta i dati per un foglio selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_dg_sheet.png)  
      
    Se selezioni un indicatore nella dashboard, Interpreta i dati analizza specificamente quell’indicatore per le spiegazioni.  
      
    ![Spiegazione dettagliata di Interpreta i dati per un indicatore selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_dg_mark.png)  
      
    Gli indicatori che vengono spiegati sono evidenziati nella visualizzazione quando si fa clic sulle spiegazioni corrispondenti.

Facoltativamente, puoi selezionare un indicatore in una visualizzazione, posizionando il cursore sopra l’indicatore. Nel menu delle informazioni seleziona **Guida ai dati** ![Icona Guida ai dati](/tableau/current/it-it/public/desktop/it-it/Img/data_guide_icon.png).  
  
![Immagine delle informazioni dell’indicatore con l’icona Guida ai dati selezionata](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_tooltip_dg2.png)

In Tableau Public, seleziona la lampadina nel menu delle informazioni per eseguire Interpreta i dati.  
  
![Fai clic sull’icona a forma di lampadina nel menu delle informazioni di un indicatore per eseguire Interpreta i dati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_tooltip_button.png)  
  
Le possibili spiegazioni per il valore dell’indicatore analizzato sono visualizzate nel riquadro Guida ai dati. Seleziona i nomi delle diverse spiegazioni per espandere i dettagli e iniziare a esplorare.

### Autorizzazioni a Interpreta i dati necessarie per visualizzare le spiegazioni

Se vedi gli Outlier rilevati con una nota per contattare il proprietario della visualizzazione, significa che ti serve un’autorizzazione per vedere questo tipo di spiegazioni. Seleziona il nome del proprietario per passare alla relativa pagina dei contenuti di Tableau con l’indirizzo e-mail. Contatta il proprietario per chiedergli di concederti le autorizzazioni a Interpreta i dati per la cartella di lavoro o la visualizzazione.

Se sei il proprietario della cartella di lavoro, per ulteriori informazioni sull’impostazione delle autorizzazioni consulta [Controllare chi può utilizzare Interpreta i dati e quali elementi può visualizzare](https://help.tableau.com/current/public/desktop/it-it/explain_data_control_access.htm#Control).

### Suggerimenti per l’utilizzo di Interpreta i dati

- Non è possibile selezionare più indicatori per confrontarli.
- La vista deve contenere indicatori aggregati utilizzando SUM, AVG, COUNT, COUNTD o AGG (campo calcolato).
- Quando Interpreta i dati non è in grado di analizzare il tipo di indicatore selezionato, viene visualizzato un messaggio per indicarne il motivo. Per maggiori informazioni, consulta [Situazioni in cui Interpreta i dati non è disponibile](https://help.tableau.com/current/public/desktop/it-it/explain_data_requirements.htm#NotAvailable).
- I dati analizzati devono essere recuperati da un’unica origine dati primaria. Interpreta i dati non funziona con origini dati combinate o del cubo.
- Per informazioni su quali caratteristiche rendono un’origine dati più interessante per l’utilizzo con Interpreta i dati, consulta [Requisiti e considerazioni per l’utilizzo di Interpreta i dati](https://help.tableau.com/current/public/desktop/it-it/explain_data_requirements.htm).

## Approfondire le spiegazioni

1. Nel riquadro Guida ai dati seleziona il nome di una spiegazione per visualizzare maggiori dettagli.
    
    Seleziona una spiegazione per espandere o ridurne i dettagli.
2. Scorri per visualizzare ulteriori dettagli delle spiegazioni.
3. Passa il puntatore del mouse sui grafici nelle spiegazioni per visualizzare i dettagli dei diversi punti dati. Seleziona l’icona Apri ![Icona Apri vista.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_openviewicon.png) per una versione più ampia della visualizzazione.
    
    Gli utenti Creator o Explorer che aprono la vista per la modifica possono selezionare l’icona Apri ![Icona Apri vista.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_openviewicon.png) per aprire la visualizzazione come un nuovo foglio di lavoro ed esplorare ulteriormente i dati.
    
    **Nota**: gli utenti Creator ed Explorer che dispongono di autorizzazioni di modifica possono anche controllare le impostazioni di Interpreta i dati. Per maggiori informazioni, consulta [Controllare l’accesso a Interpreta i dati](https://help.tableau.com/current/public/desktop/it-it/explain_data_control_access.htm).
4. Posiziona il puntatore del mouse su un’icona della Guida ![Icona della Guida di Interpreta i dati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_helpicon.png) per visualizzare le informazioni della Guida per una spiegazione. Seleziona l’icona della Guida ![Icona della Guida di Interpreta i dati.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_helpicon.png) per mantenere aperte le informazioni. Seleziona un collegamento in **Ulteriori informazioni** per aprire l’argomento della Guida correlato.

## Visualizzare i campi analizzati

1. [Eseguire Interpreta i dati su una dashboard, foglio o indicatore](#RunExD).
2. Nel riquadro Guida ai dati, sotto **Esplora i valori sottostanti per**, seleziona il nome di una misura di destinazione.  
    ![Dettagli di Interpreta i dati relativi a un indicatore analizzato, con il testo evidenziato che descrive un valore della somma della distanza percorsa superiore al previsto, pari a 8.800.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_viewfields1.png)
3. Seleziona il collegamento del _numero di campi_ nella parte inferiore del riquadro.  
    ![Dettagli di Interpreta i dati relativi a un indicatore analizzato, con il testo evidenziato che indica “14 di 23 campi”.](/tableau/current/it-it/public/desktop/it-it/Img/explaindata_viewfields2.png)

Gli autori hanno la possibilità di aprire le impostazioni di Interpreta i dati per controllare quali campi sono inclusi nell’analisi. Per maggiori informazioni, consulta [Modificare i file utilizzati per l’analisi statistica](https://help.tableau.com/current/public/desktop/it-it/explain_data_lm_status.htm#IncludeExcludeFields).

## Termini e concetti nelle spiegazioni

I seguenti termini e concetti compaiono frequentemente nelle spiegazioni. Può essere utile conoscerne il significato nel contesto dell’utilizzo di Interpreta i dati.

Che cos’è un indicatore?

Un indicatore è un punto dati selezionabile che riepiloga alcuni valori dei record sottostanti nei dati. Un indicatore può essere costituito da un singolo record o da più record aggregati insieme. Gli indicatori in Tableau possono essere visualizzati in molti modi diversi, ad esempio come linee, forme, barre e testo delle celle.

Tableau ottiene i record che compongono l’indicatore in base all’intersezione dei campi nella vista.

L’**indicatore analizzato** fa riferimento a un indicatore nella dashboard o nel foglio che sono stati analizzati tramite Interpreta i dati.

Per maggiori informazioni sugli indicatori, consulta [Indicatori](https://help.tableau.com/current/pro/desktop/it-it/view_parts.htm#Marks).

Che cosa significa previsto?

Il valore previsto per un indicatore è il valore mediano dell’intervallo di valori previsto nei dati sottostanti della visualizzazione. L’intervallo previsto è l’intervallo di valori tra il 15° e l’85° percentile previsti dal modello statistico per l’indicatore analizzato. Tableau determina l’intervallo previsto ogni volta che esegue un’analisi statistica su un indicatore selezionato.

Se il riepilogo di un valore previsto indica che l’indicatore è _inferiore al previsto_ o _superiore al previsto_, significa che il valore dell’indicatore aggregato è al di fuori dell’intervallo di valori previsto per l’indicatore dal modello statistico. Se il riepilogo di un valore previsto indica che l’indicatore è _leggermente inferiore_ o _leggermente superiore_ al previsto oppure _all’interno dell’intervallo di variazione naturale_, significa che il valore aggregato dell’indicatore rientra nell’intervallo dei valori previsti, ma è inferiore o superiore alla mediana.

Per maggiori informazioni, consulta [Cos’è un intervallo previsto?](https://help.tableau.com/current/pro/desktop/it-it/explain_data_explained.htm#ExpectedRangeLM)

Cosa sono le dimensioni e le misure?

Ogni nome di colonna in un database è un campo. Ad esempio, Nome prodotto e Vendite sono entrambi i campi. In Tableau, i campi come Nome prodotto che classificano i dati sono denominati dimensioni, mentre i campi con dati quantificabili come Vendite sono denominati misure. Tableau aggrega le misure per impostazione predefinita quando le trascini in una vista.

Alcune spiegazioni descrivono come i valori dei record sottostanti e le aggregazioni di tali valori possono contribuire al valore dell’indicatore analizzato. Altre spiegazioni possono menzionare la distribuzione dei valori in una dimensione per l’indicatore analizzato.

Quando si esegue Interpreta i dati sull’indicatore, l’analisi considera le dimensioni e le misure nell’origine dati che non sono rappresentate nella vista. Questi campi sono denominati dimensioni non visualizzate e misure non visualizzate.

Per maggiori informazioni su dimensioni e misure, consulta [Dimensioni e misure](https://help.tableau.com/current/pro/desktop/it-it/datafields_typesandroles.htm).

Che cos’è un aggregato o un’aggregazione?

Un aggregato è un valore che è un riepilogo o un totale. Tableau applica automaticamente aggregazioni come SUM o AVG ogni volta che trascini una misura in Righe, Colonne, un’opzione della scheda Indicatori o nella vista. Ad esempio, le misure vengono visualizzate come SUM(Vendite) o AVG(Vendite) per indicare come viene aggregata la misura.

Per utilizzare Interpreta i dati, la visualizzazione deve usare una misura aggregata con SUM, AVG, COUNT, COUNTD o AGG.

Per maggiori informazioni sull’aggregazione, consulta [Aggregazione di dati in Tableau](https://help.tableau.com/current/pro/desktop/it-it/calculations_aggregation.htm).

Che cos’è il valore di un record?

Un record è una riga in una tabella di database. Una riga contiene valori che corrispondono a ciascun campo. In questo esempio, Categoria, Nome del prodotto e Vendite sono campi (o colonne). Mobili, Lampada da terra e 96 $ sono i valori.

<table class="table--plain" style="width: 360px"><colgroup><col style="width: 120px;"><col style="width: 120px;"><col style="width: 120px;"></colgroup><tbody><tr><td style="font-weight: bold;">Categoria</td><td style="font-weight: bold;">Nome del prodotto</td><td style="font-weight: bold;">Vendite</td></tr><tr><td>Mobili</td><td>Lampada da terra</td><td>96,00 $</td></tr></tbody></table>

Che cos’è una distribuzione?

Una distribuzione è un elenco di tutti i possibili valori (o intervalli) dei dati. Indica anche la frequenza di ciascun valore (frequenza di occorrenza).