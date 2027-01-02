---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd891280e0c333e475081f212f4e24e8f5c691cc9076ec5f3c9c80fe6da884b0
title: Date continue
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d208d00eaa1ff84c8175dd06e1ab8c79b06cf7b83c463fbec6c1558ae95905c1
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Date continue

Per impostazione predefinita, le date vengono visualizzate come campo distinto. Le parti della data (come l’anno o il mese) possono essere utilizzate come qualsiasi altro campo distinto e creare etichette nella vista.

Puoi comunque cambiare le date in continue, se lo desideri. Seleziona una delle opzioni Data continua nel menu di scelta rapida del campo per utilizzare i troncamenti della data (come Marzo 2020 o 25/03/2022) invece delle parti della data. Le date continue creano un asse nella vista.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Parte della data distinta</td><td>Troncamento della data continuo</td></tr><tr><td><img src="https://help.tableau.com/v0.0/pro/desktop/it-it/Img/date_level_date_part.png" alt="Menu a discesa con evidenziate le seguenti opzioni per la data: anno, trimestre, mese, giorno e altro."></td><td><img src="https://help.tableau.com/v0.0/pro/desktop/it-it/Img/date_level_date_value.png" alt="Menu a discesa con evidenziati i seguenti valori per la data: anno, trimestre, mese, numero di settimana, giorno e altro."></td></tr></tbody></table>

## Modificare l’impostazione predefinita

Per configurare un determinato campo di data come continuo per impostazione predefinita, fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) nel riquadro Dati e seleziona Converti in continuo. Il campo diventa verde e per impostazione predefinita mostra una data continua quando viene utilizzato nella vista. Per riportarlo alla modalità distinta, fai clic con il pulsante destro del mouse (Ctrl+clic su Mac) nel riquadro Dati e seleziona Converti in distinto.

## Vedi anche

Per maggiori informazioni sull’impatto dell’utilizzo di un campo continuo o distinto, fai riferimento a [Dimensioni e misure, blu e verde](https://help.tableau.com/v0.0/pro/desktop/it-it/datafields_typesandroles.htm).