---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c86af3ca520fe14fb01b40bbcaf8d6fef4cce2adfc724490f4a93af0b544e308
title: "Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7916aab2fcc883a047441e11b4747362cc55e628a3714bf946d9d0c6f0b77742
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo

## Eseguire il programma di installazione

Su ogni nodo aggiuntivo, passa alla cartella in cui è stato copiato il programma di installazione di Tableau Server ed eseguilo come hai fatto nel nodo iniziale. In questo modo si installerà la nuova versione di Tableau Server su ciascun nodo, affiancata alla versione esistente in esecuzione.

Al termine dell’installazione su ogni nodo aggiuntivo, l’ultima pagina del programma di installazione indica che l’upgrade non è ancora terminato. Verifica che Avvia automaticamente lo script di upgrade _non_ sia selezionato, quindi premi OK per chiudere la finestra del programma di installazione. Lo script di upgrade verrà eseguito dopo l’installazione della nuova versione su tutti i nodi.

Passa a [Upgrade multi-nodo: eseguire lo script di upgrade](https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-multinode-run-script.htm).