---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10258f2ea02e95a32388ed8fab0b10bd7db1dfd246c4546b4d0b9821b90d319d
title: Problembehebung für "Als Benutzer ausführen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/de-de/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 731b433f0169c766c9070d870900129e1b8e4869f317688b7e1b7d28ff250434
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung für "Als Benutzer ausführen"

Wie im Thema ["Ausführen als"-Dienstkonto](https://help.tableau.com/current/server/de-de/runas.htm) behandelt, braucht Tableau Server einen administratorähnlichen Zugriff auf den Computer, auf dem er installiert ist. Wenn Sie das Konto "Als Dienst ausführen" aktualisieren, konfiguriert ein Hintergrundprozess die Berechtigungen auf dem Tableau-Computer für das angegebene Konto. In einigen komplexen Bereitstellungsszenarien müssen Sie jedoch möglicherweise die Berechtigungen für "Als Dienst ausführen" auf dem lokalen Tableau Server-Computer prüfen oder manuell konfigurieren. Prüfen Sie anhand dieses Abschnitts, wie die Berechtigungen auf den Computern in Ihrer Bereitstellung, die Tableau Server ausführen, konfiguriert sind. Dieser Abschnitt enthält auch Vorgehensweisen, die beschreiben, wie Berechtigungen festgelegt und Sicherheitsrichtlinien für das Konto "Als Dienst ausführen" konfiguriert werden.

## Andere Artikel in diesem Abschnitt