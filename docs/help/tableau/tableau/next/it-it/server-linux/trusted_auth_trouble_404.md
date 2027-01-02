---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c582f354023cf7ce9e6a75557bce29d10add5a79a526dcba2415eef70bdac631
title: HTTP 404 - File non trovato
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c6d7a87cc956d1cb39aaf280c46932dbe82ad3acf3d663b0a41f40655bec553
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Passa al contenuto principale](#main-content)

# HTTP 404 - File non trovato

Questo errore può essere visualizzato se il tuo codice di programma fa riferimento a un URL di Tableau Server che non esiste. Ad esempio, il tuo server Web potrebbe creare un URL non valido che non è possibile trovare quando la pagina Web tenta di recuperarlo.

Un’altra causa di questo errore è il mancato inserimento dei server Web attendibili, come specificato in [Aggiungere indirizzi IP attendibili o nomi host a Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_trustIP.htm). Se sono già stati inseriti i server Web attendibili, verifica che gli indirizzi IP o i nomi host siano corretti.