---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58860be8ec67b41b6aeac107a5cc33200099a0049e9849e21e5e6b1b1fcddce6
title: Modificare gli IdP in Tableau Server per OpenID Connect
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/openid_auth_changing_idp.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/openid_auth_changing_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2a34078be27d0822d0bae6722c1eff24df19a473ba2e4a8ad6157ab5ccb1260
description: Change the identity provider (IdP) for OpenID Connect on Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Modificare gli IdP in Tableau Server per OpenID Connect

In questo argomento vengono fornite informazioni su come modificare un provider di identità (IdP) se hai configurato Tableau Server per l’utilizzo di OpenID Connect.

## Modificare i provider

Potresti decidere di modificare l’IdP che hai configurato per l’uso in Tableau Server. A tale scopo, segui la procedura utilizzata per configurare il primo IdP: stabilisci un account, ottieni un ID cliente e un segreto, configura Tableau Server con le informazioni raccolte e fornisci l’IdP con l’URL di reindirizzamento per Tableau Server. Per maggiori informazioni, consulta [Configurare Tableau Server per OpenID Connect](https://help.tableau.com/current/server-linux/it-it/openid_auth_server_config.htm).

### Reimpostare gli identificatori utente

Tuttavia, dovrai eseguire un ulteriore passaggio: cancella tutti gli identificatori utente (valori o attestazioni `sub`) già associati agli utenti di Tableau Server. Il nuovo IdP avrà valori `sub` diversi per ciascun utente e dovrai cancellare quelli esistenti in modo che Tableau Server possa archiviare un nuovo valore `sub` quando l’utente accede utilizzando il nuovo IdP.

Per cancellare i valori sub degli utenti, utilizza il comando `tabcmd reset_openid_sub`. Puoi ripristinare (ossia, cancellare) i valori `sub` per un singolo utente, come nell’esempio seguente:

`tabcmd reset_openid_sub --target-username jsmith`

Puoi cancellare il valore sub anche per tutti gli utenti, utilizzando questo comando:

`tabcmd reset_openid_sub --all`

**Nota:** la cancellazione degli identificatori utente per i membri di un [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm) non è supportata.