---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e26fee44c9259a43c2785f3e6f82806101db40bfae05d9a73e274f3f10e4ea0
title: Spazio su disco del server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/adminview_space_all_nodes.md
canonical_url: https://help.tableau.com/current/server/it-it/adminview_space_all_nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e72bb713932c181a7fe118a534f4bcf627e0ebb930f84b97c0852d83cebc8ee
description: Use the Server Disk Space view to monitor disk space in use across Tableau Server nodes.
---
[Passa al contenuto principale](#main-content)

# Spazio su disco del server

**Nota:** questa vista è disponibile solo per gli amministratori del server. Per accedere alle viste del server nelle distribuzioni multi-sito, fai clic sul menu del sito e seleziona **Gestisci tutti i siti**. Per informazioni su come passare alle viste amministrative, consulta [Viste amministrative](https://help.tableau.com/current/server/it-it/adminview.htm) .

Utilizza la vista Spazio su disco del server per vedere quanto spazio su disco è in uso sul computer o sui computer su cui è in esecuzione Tableau Server, dove lo spazio su disco si riferisce solo alla partizione su cui è installato Tableau Server. È possibile utilizzare questa vista anche per individuare variazioni improvvise dell’utilizzo dello spazio su disco.

Questa vista segnala l’utilizzo dello spazio su disco come valore in GB decimali. Se il sistema operativo dei computer Tableau Server segnala il valore utilizzando GB binari, i numeri possono essere diversi.

Per un’installazione distribuita, la vista mostra informazioni su ogni computer nel cluster.

![Il grafico a barre mostra l'utilizzo più recente dello spazio su disco, mentre un grafico a linee mostra l'utilizzo dello spazio libero su disco in gigabyte nell'ultimo mese per cinque server distinti.](/tableau/current/it-it/server/it-it/Img/adminview_space_all_nodes.png)

La vista Spazio su disco del server include due grafici:

- **Qual è l’utilizzo più recente dello spazio su disco?**: questo grafico mostra l’utilizzo dello spazio su disco negli ultimi 30 giorni sia in gigabyte che in percentuale. Lo spazio su disco si riferisce solo alla partizione su cui è installato Tableau Server.
- **Qual è stato l’andamento dello spazio libero su disco nell’ultimo mese?**:questo grafico mostra le modifiche all’utilizzo dello spazio su disco nell’ultimo mese. Posiziona il puntatore su una linea per visualizzare l’esatta quantità di spazio libero su disco per un punto nel tempo.

Quando Tableau Server ha poco spazio su disco, puoi rimuovere dei file per liberare spazio.

Per maggiori informazioni, consulta [Risolvere problemi relativi all’utilizzo dello spazio su disco nei nodi di Tableau Server](https://help.tableau.com/current/server/it-it/trouble_disk_space.htm)

**Suggerimento:** puoi richiedere di ricevere una notifica da Tableau Server quando lo spazio libero su disco scende al di sotto di una soglia specificata. Per maggiori informazioni, consulta [Configurare la notifica degli eventi del server](https://help.tableau.com/current/server/it-it/email.htm).