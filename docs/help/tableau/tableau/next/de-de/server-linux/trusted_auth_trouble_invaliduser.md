---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0930a5f78b37c54591f414965e753f681a6f70a0e7a729ff7ce80933edd381b
title: Ungültiger Benutzer (SharePoint oder C#)
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_trouble_invaliduser.htm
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