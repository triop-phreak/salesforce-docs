---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4c887acab0b8be95f09d272cfe3296f47048c34df8ba5dab6c3fb873e638f1b
title: Configurare SSL Postgres per consentire le connessioni dirette da client
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ssl_config_direct_cx.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec05c57e847091d35a3df8d9d8c49947478ea77bfb458f625c141b304e810513
description: Configure Postgres SSL to allow direct client connections to the repository.
---
[Passa al contenuto principale](#main-content)

# Configurare SSL Postgres per consentire le connessioni dirette da client

Quando Tableau Server è configurato per l’utilizzo di SSL per la comunicazione interna con il repository Postgres, è anche possibile richiedere che i client Tableau e i client Postgres esterni che si connettono direttamente al repository verifichino l’identità del repository Postgres di Tableau confrontando il certificato SSL presentato dall’istanza Postgres interna con il certificato distribuito al client Tableau o Postgres esterno.

Le connessioni dirette includono le connessioni tramite l’utente **tableau** o l’utente **readonly**. Esempi di client Tableau includono Tableau Desktop, Tableau Mobile, API REST e browser Web.

1. Abilita SSL interno per il repository eseguendo questi comandi:
    
    `tsm security repository-ssl enable`
    
    `tsm pending-changes apply`
    
    Ciò consente il supporto SSL interno, genera nuovi certificati server e file chiave e richiede che tutti i client Tableau utilizzino SSL per connettersi al repository. Per ulteriori comandi e opzioni repository-ssl, consulta [tsm security](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm).
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).
2. (Facoltativo) Se il computer client è stato configurato per convalidare le connessioni SSL Postgres, devi importare il certificato generato da Tableau Server nei computer che eseguono Tableau Desktop. Per ogni computer client che eseguirà la connessione direttamente al repository, esegui le operazioni seguenti:
    
    - Copia il file **server.crt** nel computer client. Questo file è disponibile nella directory seguente:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version_code>/security`
        
        **Nota**: non copiare **server.key** nel computer client. Questo file deve trovarsi solo nel server.
    - Importa il certificato nell’archivio certificati del computer.
        
        Per maggiori informazioni, consulta la documentazione del produttore del sistema operativo.
3. (Facoltativo) Configura eventuali client Postgres esterni (non Tableau), ad esempio PgAdmin o Dbeaver, per verificare l’identità del repository Postgres di Tableau Server. Esegui questa operazione nel driver JDBC Postgresql utilizzato dal client per connettersi impostando la direttiva "sslmode" su "verify-ca" o "verify-full". Le opzioni disponibili potrebbero essere diverse a seconda della versione del driver Postgres in uso. Per maggiori informazioni, consulta la documentazione del driver sul supporto SSL.