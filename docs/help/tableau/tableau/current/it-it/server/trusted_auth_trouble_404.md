---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 139b13f51e470d89be6d529a80474d08c019287ccf65fa22ecd76ee026d26c20
title: HTTP 404 - File non trovato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/it-it/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ccc0e345cba89542424c9b09b616c8c767adfd3784bd6b97e8290ac2bdf8fe4a
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Passa al contenuto principale](#main-content)

# HTTP 404 - File non trovato

Questo errore può essere visualizzato se il tuo codice di programma fa riferimento a un URL di Tableau Server che non esiste. Ad esempio, il tuo server Web potrebbe creare un URL non valido che non è possibile trovare quando la pagina Web tenta di recuperarlo.

Un’altra causa di questo errore è il mancato inserimento dei server Web attendibili, come specificato in [Aggiungere indirizzi IP attendibili o nomi host a Tableau Server](https://help.tableau.com/current/server/it-it/trusted_auth_trustIP.htm). Se sono già stati inseriti i server Web attendibili, verifica che gli indirizzi IP o i nomi host siano corretti.