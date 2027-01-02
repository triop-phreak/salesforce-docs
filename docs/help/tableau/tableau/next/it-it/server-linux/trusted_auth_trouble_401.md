---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9faa9b5a3e69948af2493d43eaea12d87574a75e52e04a89dca1927614340e9
title: HTTP 401 - Non autorizzato
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 022b585a7ff6d4afeef9fe4419f0adc3de256957ca6ff85015f4ffc7d4a1df82
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Passa al contenuto principale](#main-content)

# HTTP 401 - Non autorizzato

Se viene visualizzato un **errore 401 - Non autorizzato**, il motivo potrebbe essere uno dei seguenti: 

- Potresti aver configurato Tableau Server per utilizzare Active Directory con SSPI. Se il tuo server Web utilizza SSPI, non devi configurare l’autenticazione attendibile. Puoi incorporare le viste, gli utenti potranno accedervi se dispongono una licenza di Tableau Server e sono membri della tua Active Directory. Per maggiori informazioni, consulta [tsm authentication sspi <comandi>](https://help.tableau.com/v0.0/server-linux/it-it/cli_authentication_tsm.htm#TSMSspi).
    
    **Nota:** SSPI può essere configurato solo in Tableau Server per Windows.
- In alternativa, se viene visualizzato l’**errore di reindirizzamento 302** dopo che hai distribuito Tableau Server, è probabile che il codice ticket attendibile che hai scritto per creare l’URL del client non sia stato aggiornato con il formato a due parti dell’URL del ticket. Per maggiori informazioni, consulta [Ottenere un ticket da Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_webrequ.htm).