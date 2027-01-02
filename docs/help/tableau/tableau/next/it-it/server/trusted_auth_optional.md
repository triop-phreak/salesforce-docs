---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ca741d8c9f4c326ebd6bd6d9a14c86ba98c3aa6fe479291ab05173c739b7c29
title: "Facoltativo: Configurare la corrispondenza IP dei client"
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/trusted_auth_optional.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/trusted_auth_optional.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9d7db001010ef135b8ee072e514e0d12720f4dc64e7cfb62ff37a365b5d47ea
description: Configure client IP matching for trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Facoltativo: Configurare la corrispondenza IP dei client

Per impostazione predefinita, Tableau Server non considera l’indirizzo IP del browser Web client quando crea o riscatta i ticket. Per modificare questa impostazione, è necessario eseguire due operazioni: specificare un indirizzo IP utilizzando il parametro `client_ip` nella richiesta POST che ottiene il ticket e seguire i passaggi riportati di seguito per configurare Tableau Server in modo tale che applichi l’indirizzo IP del client corrispondente.

1. Apri la CLI di TSM e digita il seguente comando:
    
    tsm configuration set -k wgserver.extended\_trusted\_ip\_checking -v true
2. Quindi digita il comando seguente:
    
    tsm pending-changes apply 
    
    Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/v0.0/server/it-it/cli_pending-changes.htm#pending-changes-apply).