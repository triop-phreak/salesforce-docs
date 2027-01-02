---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9befec1b7af99084e083bd956852d6a9716d033aac99110a433d4b21dbdc9629
title: Beheben von SSL-Zertifikatsfehlern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-troubleshoot-ssl-certificate.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-troubleshoot-ssl-certificate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b684060f5121390002eb15d6a81775d90be6ebcd145554d0a5af3a4665556263
description: Troubleshoot SSL certificate errors in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Beheben von SSL-Zertifikatsfehlern

Wenn Sie versuchen, der RMT-Server-Konfiguration einen benutzerdefinierten SSL-Zertifikatfingerabdruck hinzuzufügen und Sie **Testserverkonfiguration** auswählen, wird der folgende Fehler angezeigt:

_Das Zertifikat enthält keinen barrierefreien privaten Schlüssel._

Dies liegt daran, dass der Resource Monitoring Tool nicht auf den privaten Schlüssel zugreifen kann, da der Schlüssel nicht mit Nur-Text exportiert werden kann. Gehen Sie wie folgt vor, um das Problem zu beheben:

1. Stellen Sie mit dem **Windows-Zertifikat-Manager** sicher, dass Sie den privaten Schlüssel verwenden.
2. Führen Sie nach dem Empfang des Zertifikats mit certreq.exe den folgenden Befehl in dem Ordner aus, in dem das Zertifikat gespeichert ist:
    
    `certreq -accept <name of certificate file>`

Dadurch sollte das Problem behoben werden und Sie können einen benutzerdefinierten SSL-Zertifikatfingerabdruck hinzufügen, der mit Resource Monitoring Tool verwendet werden soll.

## Wer kann dies tun?

Sie müssen Administrator auf dem Computer und ein Resource Monitoring Tool\-Administrator sein, um WMI-Abfrageprobleme zu beheben.