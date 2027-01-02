---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adb9f607ed050da7448eb47562e3deac81d4119b47191912ee3e2e3e25c9be8e
title: HTTP 401 – Nicht autorisiert
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/trusted_auth_trouble_401.md
canonical_url: https://help.tableau.com/current/server/de-de/trusted_auth_trouble_401.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1eeaa910fc87d540776d0dabc8378a10a750e0cc21f6cfa0a66faffa323e38ea
description: Understand the HTTP 401 Not Authorized error in trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# HTTP 401 – Nicht autorisiert

Wenn Sie den **Fehler 401 – Nicht autorisiert**, kann dies einen der folgenden Gründe haben: 

- Möglicherweise haben Sie Tableau Server für die Verwendung von Active Directory mit SSPI konfiguriert. Wenn Ihr Webserver SSPI verwendet, müssen Sie die vertrauenswürdige Authentifizierung nicht einrichten. Sie können Ansichten einbetten, und die Benutzer können darauf zugreifen, sofern Sie lizenzierte Benutzer von Tableau-Server und Mitglieder von Active Directory sind. Weitere Informationen finden Sie unter [tsm authentication sspi <commands>](https://help.tableau.com/current/server/de-de/cli_authentication_tsm.htm#TSMSspi).
    
    **Hinweis:** SSPI kann nur auf Tableau Server für Windows konfiguriert werden.
- Oder wenn nach der Bereitstellung von Tableau Server ein **Umleitungsfehler 302** gemeldet wird, liegt das wahrscheinlich daran, dass der Code für das vertrauenswürdige Ticket, den Sie zum Erstellen der URL für den Client geschrieben haben, nicht so aktualisiert wurde, dass er das zweiteilige Ticket-URL-Format berücksichtigt. Weitere Informationen finden Sie unter [Empfang von Tickets von Tableau Server](https://help.tableau.com/current/server/de-de/trusted_auth_webrequ.htm).