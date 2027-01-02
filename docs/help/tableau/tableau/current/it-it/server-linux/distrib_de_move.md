---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32695c40a7420e27716cf435651a331e87f04ac77c3d41e0f53ac9332234ef73
title: Spostare il processo di Archivio file
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/distrib_de_move.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/distrib_de_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 548e28bf062136f3483c1985029bcfcdd13900f264108aef61ebca5f63428c22
description: Add, decommission, or move the File Store process across Tableau Server nodes.
---
[Passa al contenuto principale](#main-content)

# Spostare il processo di Archivio file

Questo argomento descrive il processo dell’archivio file quando è configurato per l’esecuzione in locale su Tableau Server. Tuttavia, l’archivio file può essere eseguito sia in locale che esternamente a Tableau Server. Per maggiori informazioni sull’archivio file esterno di Tableau Server, consulta [Archivio file esterno di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage.htm).

Non puoi rimuovere un’istanza di Archivio file se è l’unica istanza presente sul server. Non puoi eseguire Tableau Server senza almeno un’istanza di Archivio file. Pertanto, se è necessario spostare Archivio file o se stai eliminando un nodo del server che ospita l’unica istanza di Archivio file, è innanzitutto necessario spostare Archivio file in un altro nodo.

Lo spostamento di Archivio file è un processo in due fasi:

- Aggiungi una seconda istanza di Archivio file (se non esiste una seconda istanza).
- Disattiva e rimuovi l’istanza originale di Archivio file.

In questo articolo si presuppone che Tableau Server sia stato installato in un nodo iniziale e almeno in un nodo aggiuntivo. Per maggiori informazioni sull’aggiunta di nodi a Tableau Server, consulta [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm).

### Aggiunta di una seconda istanza di Archivio file

In questa procedura si presuppone che tu abbia aggiunto un nodo aggiuntivo. Per maggiori informazioni sull’aggiunta di nodi a Tableau Server, consulta [Installare e configurare nodi aggiuntivi](https://help.tableau.com/current/server-linux/it-it/install_additional_nodes.htm).

1. Apri TSM in un browser:
    
    https://<nome-computer-tsm>:8850
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Fai clic sulla scheda Configurazione.
3. Per il nodo a cui desideri aggiungere un’istanza di Archivio file, seleziona Archivio file.
    
    L’aggiunta di Archivio file a un nodo inserirà anche un’istanza del motore dati, se questo non è già presente sul nodo.
4. Fai clic su Modifiche in sospeso nella parte superiore della pagina:
    
    ![Barra degli strumenti di Tableau Server Manager che indica la presenza di modifiche in sospeso.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-pending-changes-btn.png)
    
    Viene visualizzato l’elenco delle modifiche in sospeso.
    
    Viene mostrato un avviso relativo all’insieme dei servizi di coordinamento poiché si sta configurando un cluster a tre nodi. Puoi continuare. L’implementazione dell’insieme dei servizi di coordinamento avverrà in un passaggio successivo.
5. Fai clic su Applica modifiche e riavvia, quindi su Conferma per confermare il riavvio di Tableau Server.

### Disattivare e rimuovere un’istanza di Archivio file

1. In TSM, nella scheda Stato, verifica che tutti i processi siano attivi.
2. Fai clic sulla scheda Configurazione.
3. Per il nodo da cui si sta rimuovendo Archivio file, deseleziona la casella Archivio file.
    
    Verrà generato un avviso relativo alla disattivazione di Archivio file prima della rimozione. Non puoi rimuovere un’istanza di Archivio file, a meno che non sia stato disattivato. Fai clic su OK per disattivare e rimuovere Archivio file. Verrà rimosso anche il motore dati, a meno che sul nodo non sia installata un’istanza di uno dei seguenti processi: VizQL Server, Server applicazioni (Vizportal), Data Server o Gestione componenti in background.
4. Se rimuovi Archivio file da un nodo che contiene anche il Controller di amministrazione di TSM (in genere, il nodo iniziale), un avviso segnalerà l’impatto sulle prestazioni di backup del server.
    
    Fai clic su Continua per disattivare Archivio file.
5. Per visualizzare lo stato della disattivazione, fai clic sulla scheda Stato. Quando l’istanza di Archivio file è contrassegnata come "Pronto per la rimozione", potrai continuare.
    
    ![Messaggio che indica che l’archivio file è pronto per la rimozione.](/tableau/current/it-it/server-linux/it-it/Img/tsm-file-store-ready-for-removal.png)
6. Fai clic su Modifiche in sospeso nella parte superiore della pagina.
    
    Nota: se stai configurando un cluster a tre o cinque nodi e non hai implementato un insieme dei servizi di coordinamento, ti verrà mostrato un avviso. Puoi procedere con l’applicazione delle modifiche in sospeso e implementare un insieme dei servizi di coordinamento in un passaggio distinto. Per maggiori informazioni sull’implementazione di un insieme dei servizi di coordinamento, consulta [Implementare un insieme dei servizi di coordinamento](https://help.tableau.com/current/server-linux/it-it/distrib_ha_zk.htm).
7. Fai clic su Applica modifiche e riavvia, quindi su Conferma per confermare il riavvio di Tableau Server.

### Aggiunta di una seconda istanza di Archivio file

1. Crea un backup completo di Tableau Server. Per maggiori informazioni, consulta [Eseguire il backup dei dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/db_backup.htm).
2. Aggiungi Archivio file a un secondo nodo.
    
    `tsm topology set-process -n <nodeID> -pr filestore -c 1`
    
    Archivio file viene aggiunto automaticamente. Viene inserito anche il motore dati, se non è già presente nel nodo.
    
    Applica le modifiche alla configurazione:
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).
3. Verifica lo stato della nuova istanza di Archivio file.
    
    `tsm status -v`
    
    Attendi che il nuovo Archivio file si sincronizzi con l’Archivio file presente sul primo nodo. Al termine della sincronizzazione, il nuovo Archivio file presenterà lo stato "in esecuzione" anziché "sincronizzazione in corso".

### Disattivare e rimuovere un’istanza di Archivio file

Dopo aver installato e sincronizzato una seconda istanza di Archivio file, è possibile disattivare e rimuovere l’istanza originale. È necessario disattivare l’istanza originale prima di rimuoverla. In questo modo, tutti i file univoci nel nodo Archivio file verranno duplicati in un altro nodo di Archivio file.

1. Disattiva l’Archivio file originale:
    
    `[tsm topology filestore decommission](https://help.tableau.com/current/server-linux/it-it/cli_topology_tsm.htm#TSMDecommission) -n <nodeID> --override`
2. Al termine del comando di disattivazione, rimuovi Archivio file dal nodo applicando le modifiche di configurazione in sospeso. Archivio file viene rimosso automaticamente. Viene rimosso anche il motore dati, a meno che sul nodo non sia installata un’istanza di uno dei seguenti processi: VizQL Server, Server applicazioni (Vizportal), Data Server o Gestione componenti in background.
    
    `tsm pending-changes apply`
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).