---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1d3608656dd55fe180c283a4aa7f3a997ecb0fa1abb396ac1042233f21e58f0
title: Previsioni in assenza di data nella vista
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce3c18d069cd072d67d2fba3d2f6fa09c136db0d2f68ecffee2fd2f52b1d85bf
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

![Finestra di dialogo con opzioni per impostare la durata della previsione, l’aggregazione dei dati di origine e il modello di previsione.](/tableau/next/it-it/pro/desktop/it-it/Img/forecast_integer1.png)