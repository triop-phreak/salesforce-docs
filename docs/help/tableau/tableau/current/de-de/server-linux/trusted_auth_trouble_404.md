---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27402c83ae6df3a12459f4269ac4b82e20a312bdc247f9e55d0a2bdede852e7e
title: HTTP 404 – Datei nicht gefunden
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 145d480d14b435cd296de7f3266976b23c9ce64dc55d46372cd975034dd947ca
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# HTTP 404 – Datei nicht gefunden

Dieser Fehler kann auftreten, wenn der Programmcode auf eine nicht vorhandene Tableau Server-URL verweist. Beispielsweise ist es möglich, dass der Webserver eine ungültige URL erstellt, die nicht gefunden werden kann, wenn die Webseite sie abzurufen versucht.

Eine weitere Ursache für diesen Fehler ist, wenn Sie die vertrauenswürdigen Webserver nicht wie unter [Hinzufügen vertrauenswürdiger IP-Adressen oder Hostnamen zu Tableau Server](https://help.tableau.com/current/server-linux/de-de/trusted_auth_trustIP.htm) beschrieben eingeben. Wenn Sie die vertrauenswürdigen Webserver bereits eingegeben haben, überprüfen Sie, ob die IP-Adressen oder Hostnamen korrekt sind.