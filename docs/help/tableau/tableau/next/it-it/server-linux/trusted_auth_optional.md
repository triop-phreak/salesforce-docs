---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40a0134ef98139bdbdf283466c397bd1b3dafe320cb3ce06edb5ed5fa619be5a
title: "Facoltativo: Configurare la corrispondenza IP dei client"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a28f19a9356f4fe0b9f52c661aae4e9522c55cc0ecfc8cc07fedc13e2654188b
description: Configure client IP matching for trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Facoltativo: Configurare la corrispondenza IP dei client

Per impostazione predefinita, Tableau Server non considera l’indirizzo IP del browser Web client quando crea o riscatta i ticket. Per modificare questa impostazione, è necessario eseguire due operazioni: specificare un indirizzo IP utilizzando il parametro `client_ip` nella richiesta POST che ottiene il ticket e seguire i passaggi riportati di seguito per configurare Tableau Server in modo tale che applichi l’indirizzo IP del client corrispondente.

1. Apri la CLI di TSM e digita il seguente comando:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Quindi digita il comando seguente:
    
    tsm pending-changes apply 
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).