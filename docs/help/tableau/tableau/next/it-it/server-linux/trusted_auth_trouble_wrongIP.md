---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fad283ad116e6d5341526fec51991ff4f38de377c70fb463f085a9d774d83880
title: Tentativo di riscattare il ticket dall’indirizzo IP errato
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ed4f1f6d3929d5dc273a9f0d98c604f1c31190912faad9a86803abb907552f2
description: Resolve ticket redemption issues from the wrong IP address.
---
[Passa al contenuto principale](#main-content)

# Tentativo di riscattare il ticket dall’indirizzo IP errato

Dopo aver configurato Tableau Server per l’autenticazione attendibile, potresti riscontrare problemi con il riscatto del ticket.

Questo problema può verificarsi quando Tableau Server è configurato per imporre la corrispondenza degli indirizzi IP dei client. Poiché l’indirizzo IP del browser Web del client non viene considerato per impostazione predefinita al momento del riscatto del ticket, assicurati che l’indirizzo IP del browser Web del client che viene inviato a Tableau Server nella richiesta POST sia lo stesso che il browser usa per recuperare la vista incorporata.

Nel diagramma Autenticazione attendibile, ad esempio, se la [richiesta POST della fase 3](https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth.htm) invia il parametro `client_ip=74.125.19.147`, la [richiesta GET della fase 5](https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth.htm) deve provenire dallo stesso indirizzo IP.

Consulta [Facoltativo: Configurare la corrispondenza IP dei client](https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_optional.htm) per informazioni su come configurare Tableau Server in modo che imponga la corrispondenza tra gli indirizzi IP dei client.