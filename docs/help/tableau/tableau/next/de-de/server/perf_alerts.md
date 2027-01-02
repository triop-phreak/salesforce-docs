---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a0dcb0047782a0e9ebe1441dc0a0c1e9b22b53dd068b95eb2fdd6e9305b18eb
title: Benachrichtigungen von Tableau Server
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e17623bef5c0711339dfd7dc4a086cce9538129eb3df192e8579d299af4066d7
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Benachrichtigungen von Tableau Server

Sie können E-Mail-Benachrichtigungen einrichten, die angezeigt werden, wenn sich nur noch wenig verbleibender Speicherplatz auf dem Server befindet und wenn Serverprozesse anhalten oder starten. Diese Bedingungen weisen häufig darauf hin, dass ein direktes Problem besteht.

Zum Senden von Benachrichtigungen muss Tableau Server eine Verbindung zu einem E-Mail-Server (auch als SMTP-Server (Simple Mail Transfer Protocol) bezeichnet) herstellen können. Bei einem SMTP-Server handelt es sich um einen Dienst, an den Sie ausgehende E-Mails senden können (eingehende E-Mails werden von einem SMTP-Server nicht unterstützt). Vor der Konfiguration von Benachrichtigungen müssen Sie Tableau Server für die Kommunikation mit Ihrem SMTP-Mail-Server einrichten. Weitere Informationen finden Sie unter [Konfigurieren des SMTP-Setups](https://help.tableau.com/v0.0/server/de-de/config_smtp.htm).

Nach der Konfiguration Ihres SMTP-Mail-Servers können Sie Benachrichtigungen für die Überwachung des Serverzustands einrichten. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/v0.0/server/de-de/email.htm).