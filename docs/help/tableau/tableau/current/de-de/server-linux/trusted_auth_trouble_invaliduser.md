---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed8c9d7f230906a6dd0f6cf285e652018189503259144c5bf74d2af6850c3fb7
title: Ungültiger Benutzer (SharePoint oder C#)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24ca7282455edb58bc7417982e473630c8ee63eca8d8cd66166579d95933730d
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# Ungültiger Benutzer (SharePoint oder C#)

Dieser Fehler kann auftreten, wenn Tableau Server für die vertrauenswürdige Authentifizierung konfiguriert worden ist.

Im Beispielcode für die SharePoint .dll wird auf die folgende GET-Anforderung Bezug genommen:

SPContext.Current.Web.CurrentUser.Name

Die obige Anforderung gibt den Anzeigenamen des aktuellen Windows Active Directory-Benutzers zurück. Wenn Sie die Anmelde-ID verwenden möchten, müssen Sie den Code wie folgt abändern:

SPContext.Current.Web.CurrentUser.LoginName

Nachdem Sie die Änderung vorgenommen haben, müssen Sie die SharePoint.dll neu kompilieren.