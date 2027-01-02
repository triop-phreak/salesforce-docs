---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3836dc3d5def87aced8de8d92e7e0e830c80c4805185cf5646f7d1bfbdd76b9
title: Previsioni in assenza di data nella vista
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 307fe61107ed2a3408df60961894e1198dd41cea94d6800b933bc8192a198721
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

![Finestra di dialogo con opzioni per impostare la durata della previsione, l’aggregazione dei dati di origine e il modello di previsione.](/tableau/current/it-it/public/desktop/it-it/Img/forecast_integer1.png)