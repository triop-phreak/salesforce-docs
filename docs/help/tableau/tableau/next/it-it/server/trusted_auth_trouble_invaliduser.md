---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7fb57f11e61b79b8359f3fa9094afee6b45380a18f79b854ab4729bd8ec4971
title: Utente non valido (SharePoint o C#)
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9864e75057250a654549101851a1d0f8938007478823ea73112ce4699d80de1
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Utente non valido (SharePoint o C#)

Questo errore potrebbe verificarsi se hai configurato Tableau Server per l’autenticazione attendibile.

Il codice di esempio per i riferimenti .dll di SharePoint fa riferimento alla seguente richiesta GET:

SPContext.Current.Web.CurrentUser.Name

Questa richiesta restituisce il nome visualizzato dell’utente corrente di Windows Active Directory. Se vuoi utilizzare l’ID di login, devi modificare il codice in questo modo:

SPContext.Current.Web.CurrentUser.LoginName

Dopo aver apportato la modifica, ricompila la .dll di SharePoint.