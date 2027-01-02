---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7d5337c751afc559348becd977b7a6a9e90a7879ae57ac6503733ef312fd784
title: Archiviazione delle mappe
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2ef53c76d6b4981e92ec28c165d2e20a4707291c0dd4724659ed7e1bda32574
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Archiviazione delle mappe

Quando si creano viste mappa utilizzando il provider di mappe online, le immagini che compongono la mappa vengono archiviate in una cache. In tal modo, quando si procede all’analisi non è necessario attendere che le mappe vengano recuperate. Inoltre, archiviando le mappe, puoi eseguire alcune operazioni anche offline. Per maggiori informazioni, consulta [Selezionare le mappe di sfondo](https://help.tableau.com/v0.0/public/desktop/it-it/maps_mapsources.htm).

La cache delle mappe viene archiviata con i file temporanei di Internet e può essere cancellata in qualsiasi momento eliminando tali file dal browser in uso.

Le immagini e le legende delle mappe archiviate restano valide per circa trenta giorni. Trascorso questo periodo di tempo, l’immagine archiviata non verrà più utilizzata e sarà invece richiesta la riconnessione e il recupero di una mappa aggiornata. Questo serve a impedire che le immagini delle mappe diventino obsolete.