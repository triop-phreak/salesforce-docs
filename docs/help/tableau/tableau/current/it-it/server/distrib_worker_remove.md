---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cecf4f42ea7308d9c34dd0d7d9f4318cde933fef9bd5be7cb0d27e6c7058975b
title: Rimuovere un nodo
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/distrib_worker_remove.md
canonical_url: https://help.tableau.com/current/server/it-it/distrib_worker_remove.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 006322542580030151b656cd5253113cff3811997eef9bc07fd9c9cfeec0ab0d
description: Remove an unneeded node from a Tableau Server installation to free resources.
---
[Passa al contenuto principale](#main-content)

# Rimuovere un nodo

Se l’installazione di Tableau Server include un nodo non più necessario, puoi rimuoverlo per semplificare l’installazione e liberare le risorse hardware dedicate a quel nodo.

**Nota:** se su questo nodo è installato l’agente di Tableau Resource Monitoring Tool, è necessario rimuoverlo dall’ambiente del server master dello Resource Monitoring Tool. Per maggiori informazioni, consulta [Modifiche alla topologia di Tableau Server](https://help.tableau.com/current/server/it-it/rmt-tableau-server-topology-changes.htm).

## Prerequisiti per la rimozione di un nodo

Esistono alcuni prerequisiti che è necessario soddisfare prima di poter rimuovere un nodo dal cluster di Tableau Server. Se il nodo presenta una o più limitazioni, devi risolvere tali problemi prima di poter rimuovere il nodo. Le limitazioni includono la conferma che il nodo è stato aggiunto con almeno un processo e che il nodo non include alcun processo che non sia installato anche in un altro nodo.

Se è applicabile una delle seguenti limitazioni di configurazione, è necessario intervenire prima di poter rimuovere il nodo:

- Se il nodo è stato appena aggiunto utilizzando l’interfaccia utente Web, devi applicare le modifiche in sospeso prima di poterlo rimuovere. Se hai aggiunto il nodo tramite la riga di comando, devi configurarlo con almeno un processo prima di poterlo rimuovere.
- Se il nodo include l’unica istanza del repository, devi spostare il repository in un altro nodo. Vedi [Spostare il processo di repository](https://help.tableau.com/current/server/it-it/distrib_rep_move.htm).
- Se il nodo esegue l’unica istanza di Archivio file, devi spostare Archivio file in un altro nodo. Vedi [Spostare il processo di Archivio file](https://help.tableau.com/current/server/it-it/distrib_de_move.htm).
- Se il nodo esegue un’istanza del servizio di coordinamento, devi implementare un nuovo insieme dei servizi di coordinamento che non includa il nodo. Vedi [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server/it-it/distrib_ha_zk.htm).
- Se il nodo esegue il servizio di messaggistica, devi spostare il servizio di messaggistica in un altro nodo. Vedi [Spostare il processo del servizio di messaggistica](https://help.tableau.com/current/server/it-it/distrib_msg_svc_move.htm).

> [!IMPORTANT]
> 
> **Importante:** non utilizzare lo script `tableau-server-obliterate``.cmd` per rimuovere un nodo. Per prima cosa, rimuovi il nodo usando l’interfaccia utente TSM o il comando remove-nodes di tsm topology. In questo modo, il resto del cluster rimarrà in buono stato. Se in seguito desideri aggiungere nuovamente il nodo al cluster, esegui lo script `tableau-server-obliterate``.cmd` sul nodo per rimuovere completamente Tableau. Dopo aver rimosso Tableau dal nodo, riavvia il computer e aggiungi nuovamente il nodo utilizzando i normali passaggi di aggiunta e configurazione di un nodo. Per maggiori dettagli sull’esecuzione dello script, consulta [Rimuovere Tableau Server dal computer](https://help.tableau.com/current/server/it-it/remove_tableau.htm).

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione e, nel nodo che desideri rimuovere, fai clic su Rimuovi nodo:
    
    ![Pulsante Rimuovi nodo.](/tableau/current/it-it/server/it-it/Img/tsm-remove-node-btn.png)
    
    Se una limitazione di configurazione non consente di rimuovere il nodo (ad esempio, se include un archivio file che deve prima essere rimosso), verrà visualizzato un messaggio che indica tale condizione. Per maggiori informazioni, consulta **Prerequisiti** più indietro.
    
    **Nota:** se hai appena aggiunto il nodo e non l’hai configurato, devi applicare le modifiche in sospeso prima di poter rimuovere il nodo.
3. Fai clic su Modifiche in sospeso in alto a destra, quindi su Applica le modifiche e riavvia.

Utilizza il comando `[tsm topology remove-nodes](https://help.tableau.com/current/server/it-it/cli_topology_tsm.htm#TSMRemoveNodes)` per rimuovere un nodo da un cluster.

Per rimuovere un nodo da un cluster, questo deve essere già stato configurato mediante un processo. Se hai aggiunto un nodo utilizzando la CLI e desideri rimuoverlo ma non hai configurato alcun processo, devi aggiungere un processo, eseguire il comando `[tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply)`, quindi rimuovere il nodo. Ad esempio, è possibile aggiungere un’istanza del controller cluster al nodo: `tsm topology set-process -n <nodeID> -pr clustercontroller -c 1`.

Se rimuovi un nodo aggiunto utilizzando l’interfaccia utente Web, il processo di controller cluster viene aggiunto automaticamente in modo da non doverlo aggiungere prima di rimuovere il nodo.

1. Sul nodo iniziale, apri un prompt dei comandi come amministratore.
2. Individua l’ID del nodo che stai modificando:
    
    `tsm topology list-nodes -v`
3. Rimuovi un nodo utilizzando il comando remove-nodes.
    
    Ad esempio, per rimuovere `node2` da un cluster esistente:
    
    `tsm topology remove-nodes --node-names "node2"`
    
    Se una limitazione di configurazione non consente di rimuovere il nodo (ad esempio, se include un archivio file che deve prima essere rimosso), verrà visualizzato un messaggio che indica tale condizione. Per maggiori informazioni, consulta **Prerequisiti** più indietro.
4. Applica le modifiche:
    
    `tsm pending-changes apply`