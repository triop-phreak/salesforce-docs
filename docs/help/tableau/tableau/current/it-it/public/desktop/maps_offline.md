---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7642053c4d6727f5e9652c8c2025a503de8df416db871473fac1ebada76ea834
title: Archiviazione delle mappe
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e567034ea93137f2606cd5314441eeb93ed2ba08205a5688b605c5b0535bce6e
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Archiviazione delle mappe

Quando si creano viste mappa utilizzando il provider di mappe online, le immagini che compongono la mappa vengono archiviate in una cache. In tal modo, quando si procede all’analisi non è necessario attendere che le mappe vengano recuperate. Inoltre, archiviando le mappe, puoi eseguire alcune operazioni anche offline. Per maggiori informazioni, consulta [Selezionare le mappe di sfondo](https://help.tableau.com/current/public/desktop/it-it/maps_mapsources.htm).

La cache delle mappe viene archiviata con i file temporanei di Internet e può essere cancellata in qualsiasi momento eliminando tali file dal browser in uso.

Le immagini e le legende delle mappe archiviate restano valide per circa trenta giorni. Trascorso questo periodo di tempo, l’immagine archiviata non verrà più utilizzata e sarà invece richiesta la riconnessione e il recupero di una mappa aggiornata. Questo serve a impedire che le immagini delle mappe diventino obsolete.