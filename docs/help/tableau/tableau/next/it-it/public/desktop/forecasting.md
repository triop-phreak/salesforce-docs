---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1715f2834c3f4932d922f55f92532cc750989f93e3c90f4cc693b2f7a99b774
title: Previsioni
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bcf34e5800d7bafe65ad1c6537c933be3bfad166b0e083a194e41f542cc51bf3
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Previsioni

Puoi aggiungere una previsione a una vista quando è presente almeno una dimensione di data e una misura nella vista. Se sei interessato alla modellazione predittiva, anch’essa disponibile in Tableau, consulta [Funzionamento delle funzioni di modellazione predittiva in Tableau](https://help.tableau.com/v0.0/public/desktop/it-it/predictions_overview.htm).

Per attivare le previsioni, fai clic con il pulsante destro del mouse (Control-clic su Mac) sulla visualizzazione e scegli Previsione >Mostra previsione oppure scegli Analisi >Previsione >Mostra previsione.

In assenza di una dimensione di data, puoi aggiungere una previsione se nella vista è presente un campo di dimensione con valori interi. Per i dettagli, consulta [Previsioni in assenza di data nella vista](https://help.tableau.com/v0.0/public/desktop/it-it/forecast_no_date.htm).

Puoi prevedere i dati di serie temporali quantitative usando i modelli di livellamento esponenziale in Tableau Desktop. Con il livellamento esponenziale, alle osservazioni recenti viene dato un peso relativamente maggiore rispetto alle osservazioni più vecchie. Questi modelli catturano la tendenza evolutiva o la stagionalità dei dati e li estrapolano in futuro. La previsione è completamente automatica, ma configurabile. Molti risultati di previsione possono diventare campi nelle visualizzazioni.

Quando viene visualizzata una previsione, i valori futuri per la misura vengono mostrati accanto ai valori effettivi.

## Vincoli di previsione

La previsione non è compatibile con le origini dati multidimensionali. In Tableau Desktop, le origini dati multidimensionali sono supportate solo in Windows.

Puoi pubblicare una vista contenente una previsione e vedere la previsione quando visualizzi o modifichi la vista sul Web, ma non puoi modificare o aggiungere una previsione quando stai modificando una vista sul Web.

Inoltre, non puoi aggiungere una previsione a una vista se contiene uno degli elementi seguenti:

- Calcoli tabella
- Misure disaggregate
- Calcoli percentuali
- Totali o Totali parziali
- Valori data con aggregazione impostata su Data esatta

## Altri articoli in questa sezione