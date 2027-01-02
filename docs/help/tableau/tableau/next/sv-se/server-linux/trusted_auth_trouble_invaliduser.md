---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d8d6ef33476a265f105c0f3a1ebab9f734a55ec857a02fce866032ef992c625
title: Ogiltig användare (SharePoint eller C#)
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/trusted_auth_trouble_invaliduser.htm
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