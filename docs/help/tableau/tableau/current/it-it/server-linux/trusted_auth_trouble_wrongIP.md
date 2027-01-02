---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8236673fd635ba8b29bce10ceaad847a00b8c504e13cb2e8de392cbb3ef7d11
title: Tentativo di riscattare il ticket dall’indirizzo IP errato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trusted_auth_trouble_wrongIP.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trusted_auth_trouble_wrongIP.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff659a5a3b0092b9b1f548bc0b23a9369fa36e96dfc6804987deb4b0854a8e58
description: Resolve ticket redemption issues from the wrong IP address.
---
[Passa al contenuto principale](#main-content)

# Tentativo di riscattare il ticket dall’indirizzo IP errato

Dopo aver configurato Tableau Server per l’autenticazione attendibile, potresti riscontrare problemi con il riscatto del ticket.

Questo problema può verificarsi quando Tableau Server è configurato per imporre la corrispondenza degli indirizzi IP dei client. Poiché l’indirizzo IP del browser Web del client non viene considerato per impostazione predefinita al momento del riscatto del ticket, assicurati che l’indirizzo IP del browser Web del client che viene inviato a Tableau Server nella richiesta POST sia lo stesso che il browser usa per recuperare la vista incorporata.

Nel diagramma Autenticazione attendibile, ad esempio, se la [richiesta POST della fase 3](https://help.tableau.com/current/server-linux/it-it/trusted_auth.htm) invia il parametro `client_ip=74.125.19.147`, la [richiesta GET della fase 5](https://help.tableau.com/current/server-linux/it-it/trusted_auth.htm) deve provenire dallo stesso indirizzo IP.

Consulta [Facoltativo: Configurare la corrispondenza IP dei client](https://help.tableau.com/current/server-linux/it-it/trusted_auth_optional.htm) per informazioni su come configurare Tableau Server in modo che imponga la corrispondenza tra gli indirizzi IP dei client.