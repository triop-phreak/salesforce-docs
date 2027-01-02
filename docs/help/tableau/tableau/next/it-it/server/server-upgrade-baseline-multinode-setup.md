---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0d4c194b306f09f2c57c46d9b7eee47728b8c1f027efcae0ffef87e58f5d0b0
title: "Upgrade multi-nodo: eseguire il programma di installazione"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 475f51ac43ce883dc771695c20a901e02f6d1b26ad73a7501950cc7deba6ad6e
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

Passa a [Upgrade multi-nodo: eseguire il programma di installazione in ogni nodo](https://help.tableau.com/v0.0/server/it-it/server-upgrade-baseline-multinode-setup-add-nodes.htm).