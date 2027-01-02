---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 203d7932d086258f8e260a23431a0d66f078189e82899e7f229351bbb54536b8
title: Ogiltig användare (SharePoint eller C#)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72c170aba34b2177ae852b0da849e885bd6d45f87d0350816f1fe481a219eff0
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Hoppa till huvudinnehåll](#main-content)

# Ogiltig användare (SharePoint eller C#)

Du kan råka ut för det här felet om du har konfigurerat Tableau Server för betrodd autentisering.

Exempelkoden för SharePoints .dll hänvisar till följande GET-begäran:

SPContext.Current.Web.CurrentUser.Name

Ovanstående begäran returnerar visningsnamnet för den aktuella Windows Active Directory-användaren. Om du vill använda inloggnings-ID:t måste du ändra koden till:

SPContext.Current.Web.CurrentUser.LoginName

När du har gjort ändringen kompilerar du om SharePoints .dll.