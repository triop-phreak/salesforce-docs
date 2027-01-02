---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 984a7eb5643f9647bcdab916ac72439b4f78cf7e42c9cbddd4c6bc64a61c52bd
title: Creare una previsione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 178452689b98fc567802604201264fb0b1a3738d9266aa108f5019603945dfa5
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Crea una previsione

Per creare una previsione, la vista deve usare almeno una dimensione data e una misura.

Per attivare le previsioni, fai clic con il pulsante destro del mouse (Control-clic su Mac) sulla visualizzazione e scegli Previsione >Mostra previsione oppure scegli Analisi >Previsione >Mostra previsione.

Ciascuno dei seguenti esempi indica la struttura che supporta la creazione di una previsione.

- Il campo che deve essere previsto è sullo spazio Righe, mentre un campo data continua è nello spazio Colonne.
- Il campo che deve essere previsto è sullo spazio Colonne, mentre un campo data continua è nello spazio Righe.
- Il campo che deve essere previsto sullo spazio Righe o Colonne e le date distinte si trovano sullo spazio Righe o Colonne. Almeno uno dei livelli data inclusi deve essere Anno.
- Il campo che deve essere previsto è sulla scheda Indicatori e un insieme di date continue o date distinte è su Righe, Colonne o Indicatori.

**Nota**: puoi anche creare una previsione quando non è presente una dimensione data se nella vista è presente una dimensione con valori interi. Consulta [Previsioni in assenza di data nella vista](https://help.tableau.com/current/public/desktop/it-it/forecast_no_date.htm).

Con la previsione in corso, Tableau mostra i valori futuri stimati della misura, in aggiunta ai valori storici effettivi. I valori stimati vengono visualizzati per impostazione predefinita in una tonalità più chiara del colore utilizzato per i dati storici:

![Un grafico a linee che illustra l'andamento delle vendite dal 2011 al 2016.](/tableau/current/it-it/public/desktop/it-it/Img/forecast.png)

## Intervalli di previsione

L’area ombreggiata nell’immagine in alto mostra l’intervallo di previsione del 95% per la previsione. In altre parole, il modello ha determinato che c’è una probabilità del 95% che il valore delle vendite sarà all’interno dell’area ombreggiata per il periodo di previsione. Puoi configurare il livello di confidenza percentile per le bande di previsione e se le bande di previsione sono incluse nella previsione, utilizzando l’impostazione Mostra intervalli di completamento nella finestra di dialogo Opzioni di previsione:

![Un menu a discesa con opzioni per gli intervalli di previsione: 90%, 95% e 99%.](/tableau/current/it-it/public/desktop/it-it/Img/forecast_prediction_intervals.png)

Deseleziona la casella di controllo se non desideri visualizzare le bande di previsione nelle previsioni. Per impostare l’intervallo di previsione, seleziona uno dei valori o immetti un valore personalizzato. Minore è il valore percentile impostato per il livello di confidenza, più strette saranno le bande di previsione.

La modalità di visualizzazione degli intervalli di previsione dipende dal tipo di indicatore previsto:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo di indicatore di previsione</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Intervalli di previsione visualizzati tramite</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Linea</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bande</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Forma, quadrato, cerchio, barra o torta</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Baffi</td></tr></tbody></table>

Nell’esempio seguente, i dati di previsione sono indicati da cerchi più chiari e gli intervalli di previsione sono indicati da linee che terminano in baffi:

![Un grafico a dispersione che mostra i profitti in base alle vendite per gli anni fiscali dal 2010 al 2015.](/tableau/current/it-it/public/desktop/it-it/Img/forecast_scatterplot.png)

## Miglioramento delle previsioni

Per ogni valore di previsione, considera la possibilità di verificare la qualità o la precisione della previsione trascinando un’altra istanza della misura di previsione dal riquadro Dati allo spazio Dettagli sulla scheda Indicatori e poi dopo aver fatto clic con il tasto destro del mouse sul campo per aprire il menu dei contenuti, scegliendo una delle opzioni disponibili:

![Un menu a discesa che mostra le opzioni per modificare la formula di previsione, visualizzare i risultati della previsione e controllare le informazioni.](/tableau/current/it-it/public/desktop/it-it/Img/ForecastEnhance2.png)

Per le descrizioni di queste opzioni, consulta [Risultati del campo Previsione](https://help.tableau.com/current/public/desktop/it-it/forecast_field_results.htm).

Puoi ripetere il processo per aggiungere ulteriori tipi di risultati per ogni valore di previsione. Consulta il tipo "Modificare il risultato della previsione" nel campo [Risultati del campo Previsione](https://help.tableau.com/current/public/desktop/it-it/forecast_field_results.htm) per informazioni sulla modifica del tipo di risultato.

Aggiungendo questi tipi di risultati allo spazio Dettagli, aggiungi informazioni sulle previsioni ai suggerimenti per tutti gli indicatori basati su dati previsionali.

![Informazioni di previsione per aprile 2015 che mostrano vendite per 54.753 $.](/tableau/current/it-it/public/desktop/it-it/Img/ForecastEnhance.png)