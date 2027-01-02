---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28c1d10d939c70d07a2777c8c8c299b0ee50f0bee94d7f9b8574d363ed57408d
title: HTTP 401 – Nicht autorisiert
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8da331adcc74e87351b1fbfa699629b605c2d3adc5afe2b5c655c1b7eb36f8e2
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# HTTP 401 – Nicht autorisiert

Wenn Sie den **Fehler 401 – Nicht autorisiert**, kann dies einen der folgenden Gründe haben: 

- Möglicherweise haben Sie Tableau Server für die Verwendung von Active Directory mit SSPI konfiguriert. Wenn Ihr Webserver SSPI verwendet, müssen Sie die vertrauenswürdige Authentifizierung nicht einrichten. Sie können Ansichten einbetten, und die Benutzer können darauf zugreifen, sofern Sie lizenzierte Benutzer von Tableau-Server und Mitglieder von Active Directory sind. Weitere Informationen finden Sie unter [tsm authentication sspi <commands>](https://help.tableau.com/v0.0/server-linux/de-de/cli_authentication_tsm.htm#TSMSspi).
    
    **Hinweis:** SSPI kann nur auf Tableau Server für Windows konfiguriert werden.
- Oder wenn nach der Bereitstellung von Tableau Server ein **Umleitungsfehler 302** gemeldet wird, liegt das wahrscheinlich daran, dass der Code für das vertrauenswürdige Ticket, den Sie zum Erstellen der URL für den Client geschrieben haben, nicht so aktualisiert wurde, dass er das zweiteilige Ticket-URL-Format berücksichtigt. Weitere Informationen finden Sie unter [Empfang von Tickets von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_webrequ.htm).