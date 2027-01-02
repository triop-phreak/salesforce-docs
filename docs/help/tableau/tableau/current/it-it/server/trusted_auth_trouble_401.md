---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e4497f22b97639c3b540c710e59fef6a6dba499caa47f2868ca6fc316e09ca1
title: HTTP 401 - Non autorizzato
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/it-it/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f50ab6a4f5c39182fcd2855264b3370927e71bdd4feea5100b7172d19c2c2580
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Passa al contenuto principale](#main-content)

# HTTP 401 - Non autorizzato

Se viene visualizzato un **errore 401 - Non autorizzato**, il motivo potrebbe essere uno dei seguenti: 

- Potresti aver configurato Tableau Server per utilizzare Active Directory con SSPI. Se il tuo server Web utilizza SSPI, non devi configurare l’autenticazione attendibile. Puoi incorporare le viste, gli utenti potranno accedervi se dispongono una licenza di Tableau Server e sono membri della tua Active Directory. Per maggiori informazioni, consulta [tsm authentication sspi <comandi>](https://help.tableau.com/current/server/it-it/cli_authentication_tsm.htm#TSMSspi).
    
    **Nota:** SSPI può essere configurato solo in Tableau Server per Windows.
- In alternativa, se viene visualizzato l’**errore di reindirizzamento 302** dopo che hai distribuito Tableau Server, è probabile che il codice ticket attendibile che hai scritto per creare l’URL del client non sia stato aggiornato con il formato a due parti dell’URL del ticket. Per maggiori informazioni, consulta [Ottenere un ticket da Tableau Server](https://help.tableau.com/current/server/it-it/trusted_auth_webrequ.htm).