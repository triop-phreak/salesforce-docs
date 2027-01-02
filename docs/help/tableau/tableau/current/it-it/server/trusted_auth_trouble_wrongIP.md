---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c77815b5cc83db8600fe5ed30562e85593a765187772ffc3508608dd7a5487e
title: Tentativo di riscattare il ticket dall’indirizzo IP errato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server/it-it/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99e2ecaaeda6ad3fa5c9a9a3e6bc4d94eb7140561f38cc498b3aa11a1141c684
description: Resolve ticket redemption issues from the wrong IP address.
---
[Passa al contenuto principale](#main-content)

# Tentativo di riscattare il ticket dall’indirizzo IP errato

Dopo aver configurato Tableau Server per l’autenticazione attendibile, potresti riscontrare problemi con il riscatto del ticket.

Questo problema può verificarsi quando Tableau Server è configurato per imporre la corrispondenza degli indirizzi IP dei client. Poiché l’indirizzo IP del browser Web del client non viene considerato per impostazione predefinita al momento del riscatto del ticket, assicurati che l’indirizzo IP del browser Web del client che viene inviato a Tableau Server nella richiesta POST sia lo stesso che il browser usa per recuperare la vista incorporata.

Nel diagramma Autenticazione attendibile, ad esempio, se la [richiesta POST della fase 3](https://help.tableau.com/current/server/it-it/trusted_auth.htm) invia il parametro `client_ip=74.125.19.147`, la [richiesta GET della fase 5](https://help.tableau.com/current/server/it-it/trusted_auth.htm) deve provenire dallo stesso indirizzo IP.

Consulta [Facoltativo: Configurare la corrispondenza IP dei client](https://help.tableau.com/current/server/it-it/trusted_auth_optional.htm) per informazioni su come configurare Tableau Server in modo che imponga la corrispondenza tra gli indirizzi IP dei client.