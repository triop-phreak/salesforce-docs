---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 547b59695c68e570c7290cc4eee857b856f7936f1817249f6708659e945a3fd7
title: Configura cache di dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 925785ea36322c60a7090f4d4e4603513662873f2448ae9f00b03923eb210d31
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Passa al contenuto principale](#main-content)

# Configura cache di dati

Le viste pubblicate su Tableau Server sono interattive e talvolta dispongono di una connessione live a un database. Quando gli utenti interagiscono con le viste in un browser web, i dati vengono archiviati nella cache. Le visite successive estrarranno i dati da questa cache, se disponibile. Per impostazione predefinita, Tableau Server memorizza nella cache e riutilizza i dati il più a lungo possibile. Puoi modificare questo comportamento configurando l’opzione di memorizzazione nella cache utilizzando il comando `[tsm data-access caching set](https://help.tableau.com/v0.0/server/it-it/cli_data-access.htm#caching-set)`.

1. Esegui questo comando:
    
    `tsm data-access caching set -r <value>`
    
    Dove <value> è una di queste opzioni:
    
    - **low o stringa vuota (“ )**. È il valore predefinito e indica che Tableau Server deve configurare la cache e utilizzare sempre i dati al suo interno quando disponibili.
    - <value>. “<value>” specifica il numero massimo di minuti per la memorizzazione dei dati nella cache.
    - **always** o **0** (zero). Questi valori indicano che Tableau Server deve sempre ricevere gli ultimi dati e che la cache deve essere aggiornata a ogni nuovo caricamento di una pagina.
2. Applica le modifiche con il comando `tsm pending-changes apply`. Ciò riavvierà Tableau Server.