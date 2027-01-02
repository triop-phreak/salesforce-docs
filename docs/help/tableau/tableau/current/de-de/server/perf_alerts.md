---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57795806780d727b4e25464c65e109fa0e893baa009c5a9f8cd248bb732ab28d
title: Benachrichtigungen von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/de-de/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d65147d643bde3978c021b9cbab46f3bfc6c1a7534e251996ddb901b5d4ad800
description: Set up email notifications for disk space and process events on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Benachrichtigungen von Tableau Server

Sie können E-Mail-Benachrichtigungen einrichten, die angezeigt werden, wenn sich nur noch wenig verbleibender Speicherplatz auf dem Server befindet und wenn Serverprozesse anhalten oder starten. Diese Bedingungen weisen häufig darauf hin, dass ein direktes Problem besteht.

Zum Senden von Benachrichtigungen muss Tableau Server eine Verbindung zu einem E-Mail-Server (auch als SMTP-Server (Simple Mail Transfer Protocol) bezeichnet) herstellen können. Bei einem SMTP-Server handelt es sich um einen Dienst, an den Sie ausgehende E-Mails senden können (eingehende E-Mails werden von einem SMTP-Server nicht unterstützt). Vor der Konfiguration von Benachrichtigungen müssen Sie Tableau Server für die Kommunikation mit Ihrem SMTP-Mail-Server einrichten. Weitere Informationen finden Sie unter [Konfigurieren des SMTP-Setups](https://help.tableau.com/current/server/de-de/config_smtp.htm).

Nach der Konfiguration Ihres SMTP-Mail-Servers können Sie Benachrichtigungen für die Überwachung des Serverzustands einrichten. Weitere Informationen finden Sie unter [Konfigurieren von Serverereignisbenachrichtigungen](https://help.tableau.com/current/server/de-de/email.htm).