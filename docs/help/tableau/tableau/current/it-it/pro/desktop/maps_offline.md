---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7067451186af623aaa29830a5bb7d1bd76250286818f6440f75a76e9def824d
title: Archiviazione delle mappe
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df07b18f4e48a7177c687971973b34e55e98877360f716c0705658f2ae610c8e
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Archiviazione delle mappe

Quando si creano viste mappa utilizzando il provider di mappe online, le immagini che compongono la mappa vengono archiviate in una cache. In tal modo, quando si procede all’analisi non è necessario attendere che le mappe vengano recuperate. Inoltre, archiviando le mappe, puoi eseguire alcune operazioni anche offline. Per maggiori informazioni, consulta [Selezionare le mappe di sfondo](https://help.tableau.com/current/pro/desktop/it-it/maps_mapsources.htm).

La cache delle mappe viene archiviata con i file temporanei di Internet e può essere cancellata in qualsiasi momento eliminando tali file dal browser in uso.

Le immagini e le legende delle mappe archiviate restano valide per circa trenta giorni. Trascorso questo periodo di tempo, l’immagine archiviata non verrà più utilizzata e sarà invece richiesta la riconnessione e il recupero di una mappa aggiornata. Questo serve a impedire che le immagini delle mappe diventino obsolete.