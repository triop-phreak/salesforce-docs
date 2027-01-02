---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fef7d3f1bccb05dee63c742ca813478975a8b3451ff28ac932a5fc4a3998c947
title: Problembehebung für "Als Benutzer ausführen"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e0f0eb8ba0e8dc9d135659085590f338e3570f6796c847771f16945a1838302
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Problembehebung für "Als Benutzer ausführen"

Wie im Thema ["Ausführen als"-Dienstkonto](https://help.tableau.com/v0.0/server/de-de/runas.htm) behandelt, braucht Tableau Server einen administratorähnlichen Zugriff auf den Computer, auf dem er installiert ist. Wenn Sie das Konto "Als Dienst ausführen" aktualisieren, konfiguriert ein Hintergrundprozess die Berechtigungen auf dem Tableau-Computer für das angegebene Konto. In einigen komplexen Bereitstellungsszenarien müssen Sie jedoch möglicherweise die Berechtigungen für "Als Dienst ausführen" auf dem lokalen Tableau Server-Computer prüfen oder manuell konfigurieren. Prüfen Sie anhand dieses Abschnitts, wie die Berechtigungen auf den Computern in Ihrer Bereitstellung, die Tableau Server ausführen, konfiguriert sind. Dieser Abschnitt enthält auch Vorgehensweisen, die beschreiben, wie Berechtigungen festgelegt und Sicherheitsrichtlinien für das Konto "Als Dienst ausführen" konfiguriert werden.

## Andere Artikel in diesem Abschnitt