---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3905706299fd3393d653bf08efffce441e5b23696d0a3109ae4cd4a0631d01a
title: Statistiche per i tempi di caricamento
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b81061cca599e4c67335922f6d103a6358063b39c0a732cd44b8310101bbcab3
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Passa al contenuto principale](#main-content)

# Statistiche per i tempi di caricamento

La vista Statistiche per i tempi di caricamento indica quali sono le viste più costose in termini di prestazioni del server. Puoi filtrare i risultati in base alla vista e all’intervallo di tempo. Gli amministratori dei server possono filtrare per sito. Inoltre, puoi limitare la vista in base al tempo di caricamento in secondi, utilizzando il filtro Tempo di caricamento. I tempi di caricamento sono per il server. Il tempo di caricamento effettivo può variare leggermente a seconda del browser client e della rete.

Il grafico Tempi di caricamento medi mostra i tempi di caricamento medi per le viste basate sui filtri impostati. Passa il puntatore del mouse su un punto per vedere i dettagli. Seleziona un punto sulla riga per aggiornare il resto della vista per la selezione:

![Il grafico a linee mostra i tempi di caricamento delle viste nell'ultima ora, mentre il grafico a dispersione mostra i tempi di caricamento delle singole viste.](/tableau/next/it-it/server/it-it/Img/adminview_loadtime.png)

La vista Tempi di caricamento esatti mostra il tempo esatto per caricare le viste elencate. Una riga verticale indica il tempo di caricamento medio per ogni vista. Seleziona un indicatore per vedere i dettagli di un’istanza specifica del caricamento della vista:

![Una tabella con un elenco di viste e i relativi tempi di caricamento.](/tableau/next/it-it/server/it-it/Img/adminview_load_time_exact.png)