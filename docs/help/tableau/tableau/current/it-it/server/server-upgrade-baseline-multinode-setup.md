---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e671264c7041fe9dfe6663fa453f51fa448d8e412647cbf0e7a94ed8f08a67ad
title: "Upgrade multi-nodo: eseguire il programma di installazione"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/it-it/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbecf5e5516b289eb54547ff0c09cbea53fcf28b957ee9f846efc27e495d7dd4
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade multi-nodo: eseguire il programma di installazione

## Eseguire il programma di installazione

1. Accedi al nodo iniziale con un account membro del gruppo di amministratori locali.
    
    **Nota:** se Tableau Server utilizza Active Directory/LDAP per l’autenticazione, al momento dell’accesso devi utilizzare un account di dominio. L’utilizzo di un account amministratore locale comporterà errori durante l’esecuzione dello script di upgrade.
2. Passa alla cartella in cui è stato copiato il programma di installazione di Tableau Server ed eseguilo. In questo modo si installerà la nuova versione di Tableau Server, affiancata alla versione esistente in esecuzione.
3. Il programma di installazione controlla le risorse di sistema per verificare che il computer soddisfi i requisiti minimi e consigliati.
4. Il programma di installazione mostra la posizione in cui è installata la versione esistente e installa la nuova versione nella stessa posizione. Non puoi modificare la directory di installazione.
5. Al termine dell’installazione sul nodo iniziale, l’ultima pagina del programma di installazione indica che l’upgrade non è ancora terminato. Per completarlo, devi eseguire uno script di upgrade. Lascia aperta la finestra del programma di installazione sul nodo iniziale e continua con l’installazione in tutti gli altri nodi del cluster.
    
    **Importante:** è _necessario_ installare la nuova versione in ogni nodo prima di eseguire lo script di upgrade. _Non eseguire lo script di upgrade_ finché non è stata installata la nuova versione in tutti i nodi del cluster.

Passa a [Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo](https://help.tableau.com/current/server/it-it/server-upgrade-baseline-multinode-setup-add-nodes.htm).