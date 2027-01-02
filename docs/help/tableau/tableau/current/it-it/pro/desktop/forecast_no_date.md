---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c9d88e0f032a29a6b94c630cb0295e6e44e0af290af19dce5c9fe877293b9e5
title: Previsioni in assenza di data nella vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc5fa156d451ab691cadcd21a1b12ff78d0867a63b7717e4c59254a26f8100ba
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Previsioni in assenza di data nella vista

Se una data valida non è inclusa nella vista, Tableau cercherà una dimensione nella vista contenente valori interi. Se trova una dimensione di questo tipo, la utilizzerà per prevedere valori aggiuntivi relativi alle misurazioni nella vista. Come per una data, quando è selezionata una dimensione di numero intero per ordinare le misurazioni da prevedere, questa non può essere più utilizzata per il partizionamento di dati. Se è presente più di una dimensione di numero intero, Tableau seguirà questo ordine:

- Una dimensione di numero intero nello spazio Colonne. Se è presente più di una dimensione di questo tipo, utilizzerà la prima (quella situata più a sinistra nello spazio).
- Una dimensione di numero intero nello spazio Righe.
- Una dimensione di numero intero nello spazio Pagine.
- Una dimensione di numero intero nella scheda Indicatori.

Quando Tableau utilizza una dimensione di numero intero per la previsione, le finestre di dialogo Opzioni di previsione e Descrizioni delle previsioni specificano automaticamente che queste previsioni sono aggregate per periodi:

![Finestra di dialogo con opzioni per impostare la durata della previsione, l’aggregazione dei dati di origine e il modello di previsione.](/tableau/current/it-it/pro/desktop/it-it/Img/forecast_integer1.png)