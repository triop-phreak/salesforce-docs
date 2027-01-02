---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebfae060626158be7b02d568d0a4a773a528a2c1db35d35db885944819947879
title: Statistiche per i tempi di caricamento
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/it-it/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f0b97ab6a84b4b73e1509f8c30d6f2e58f31698b91a2510b1f732b7b9f1c99b
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[Passa al contenuto principale](#main-content)

# Statistiche per i tempi di caricamento

La vista Statistiche per i tempi di caricamento indica quali sono le viste più costose in termini di prestazioni del server. Puoi filtrare i risultati in base alla vista e all’intervallo di tempo. Gli amministratori dei server possono filtrare per sito. Inoltre, puoi limitare la vista in base al tempo di caricamento in secondi, utilizzando il filtro Tempo di caricamento. I tempi di caricamento sono per il server. Il tempo di caricamento effettivo può variare leggermente a seconda del browser client e della rete.

Il grafico Tempi di caricamento medi mostra i tempi di caricamento medi per le viste basate sui filtri impostati. Passa il puntatore del mouse su un punto per vedere i dettagli. Seleziona un punto sulla riga per aggiornare il resto della vista per la selezione:

![Il grafico a linee mostra i tempi di caricamento delle viste nell'ultima ora, mentre il grafico a dispersione mostra i tempi di caricamento delle singole viste.](/tableau/current/it-it/server/it-it/Img/adminview_loadtime.png)

La vista Tempi di caricamento esatti mostra il tempo esatto per caricare le viste elencate. Una riga verticale indica il tempo di caricamento medio per ogni vista. Seleziona un indicatore per vedere i dettagli di un’istanza specifica del caricamento della vista:

![Una tabella con un elenco di viste e i relativi tempi di caricamento.](/tableau/current/it-it/server/it-it/Img/adminview_load_time_exact.png)