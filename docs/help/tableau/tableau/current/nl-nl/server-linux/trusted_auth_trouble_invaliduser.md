---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10bed70b91e0b3b217f4d81dbb64c989b24b7151105f47c154f26fafb83b41ce
title: Ongeldige gebruiker (SharePoint of C#)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32cc1e52f458edcadeb71cda838d8f1672df29a646377ba9db5bfec7504ad62b
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ongeldige gebruiker (SharePoint of C#)

Deze fout kan optreden als u Tableau Server hebt geconfigureerd voor vertrouwde verificatie.

De voorbeeldcode voor de SharePoint.dll verwijst naar het volgende GET-verzoek:

SPContext.Current.Web.CurrentUser.Name

Met het bovenstaande verzoek wordt de weergavenaam van de huidige Windows Active Directory-gebruiker geretourneerd. Als u de login-ID wilt gebruiken, moet u de code wijzigen in:

SPContext.Current.Web.CurrentUser.LoginName

Nadat u de wijziging hebt aangebracht, compileert u de SharePoint.dll opnieuw.