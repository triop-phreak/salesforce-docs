---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0869f1d4cc9e95b1a9e15256ba4cc229f8e467d393029c84f85e05c77da628e7
title: HTTP 404 – Datei nicht gefunden
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bdd5098ff65164b4989b5fb4d07dc645be3882336d62f38f6643630bae44d03
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Zum Hauptinhalt springen](#main-content)

# HTTP 404 – Datei nicht gefunden

Dieser Fehler kann auftreten, wenn der Programmcode auf eine nicht vorhandene Tableau Server-URL verweist. Beispielsweise ist es möglich, dass der Webserver eine ungültige URL erstellt, die nicht gefunden werden kann, wenn die Webseite sie abzurufen versucht.

Eine weitere Ursache für diesen Fehler ist, wenn Sie die vertrauenswürdigen Webserver nicht wie unter [Hinzufügen vertrauenswürdiger IP-Adressen oder Hostnamen zu Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/trusted_auth_trustIP.htm) beschrieben eingeben. Wenn Sie die vertrauenswürdigen Webserver bereits eingegeben haben, überprüfen Sie, ob die IP-Adressen oder Hostnamen korrekt sind.