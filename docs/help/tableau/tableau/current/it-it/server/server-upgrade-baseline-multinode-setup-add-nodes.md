---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0c3a183c0077390f640315d2dcef11af1a4a9700587d8706eae36cd5f703136
title: "Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0afd7bff5145e24d601bdd2b4df14ffc281caa3023205ff26cba95a58e515cf2
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo

## Eseguire il programma di installazione

Su ogni nodo aggiuntivo, passa alla cartella in cui è stato copiato il programma di installazione di Tableau Server ed eseguilo come hai fatto nel nodo iniziale. In questo modo si installerà la nuova versione di Tableau Server su ciascun nodo, affiancata alla versione esistente in esecuzione.

Al termine dell’installazione su ogni nodo aggiuntivo, l’ultima pagina del programma di installazione indica che l’upgrade non è ancora terminato. Verifica che Avvia automaticamente lo script di upgrade _non_ sia selezionato, quindi premi OK per chiudere la finestra del programma di installazione. Lo script di upgrade verrà eseguito dopo l’installazione della nuova versione su tutti i nodi.

Passa a [Upgrade multi-nodo: eseguire lo script di upgrade](https://help.tableau.com/current/server/it-it/server-upgrade-baseline-multinode-run-script.htm).