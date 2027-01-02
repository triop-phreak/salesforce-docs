---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0307c38b3b527ee4965f7c8b8206bbfd744607d732dc0957406177dbcceaf80
title: Previsioni in assenza di data nella vista
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a746478708071d412ee6ff26e2b3400b12628ab48e8197a35282aa7fbc35c37c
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

![Finestra di dialogo con opzioni per impostare la durata della previsione, l’aggregazione dei dati di origine e il modello di previsione.](/tableau/next/it-it/public/desktop/it-it/Img/forecast_integer1.png)