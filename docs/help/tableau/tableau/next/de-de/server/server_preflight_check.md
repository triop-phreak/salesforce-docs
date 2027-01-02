---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f7ada6b79b7291817e45534502c448fc938e50e94625fde97398219a0065494
title: Tableau Server Pre-Flight-Prüfung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/server_preflight_check.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e379113e5236f5fd57367efffa305911432fb96775f5152c409d2dfcf4794dc
description: Run the Tableau Server pre-flight check before upgrades.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Pre-Flight-Prüfung

Die in Version 2020.3.0 von Tableau Server unter Windows eingeführte Pre-Flight-Prüfung (PFC) führt grundlegende Überprüfungen wichtiger Systemkonfigurationen durch, um häufige Installations- und Aktualisierungsprobleme zu vermeiden.

- Beim Installieren – während der Installation von Tableau Server für Windows werden die Berechtigungen für das Installationsverzeichnis und das Datenverzeichnis überprüft. Wenn diese Prüfung feststellt, dass die Berechtigungen für die erfolgreiche Ausführung von Tableau Server nicht ausreichen, schlägt die Installation nicht fehl, aber alle Fehler werden im Administration Controller-Protokoll protokolliert.
- Beim Upgrade – während des Upgrades von Tableau Server für Windows wird beim Ausführen des Skripts `upgrade-tsm.cmd` eine Überprüfung der Berechtigungen für die Installations- und Datenverzeichnisse sowie eine Überprüfung der für bestimmte Dienste erforderlichen Ports durchgeführt. Alle Berechtigungsprobleme werden in `app-upgrade.log` protokolliert, blockieren das Upgrade jedoch nicht. Portkonflikte beenden den Aktualisierungsprozess, bevor die Initialisierung gestartet wird, sodass Sie das Problem beheben können. Da dies _vor_ der Initialisierung der neuen Version geschieht, können Sie die vorhandene Version weiterhin verwenden, während Sie das Problem untersuchen, und dann das Skript `upgrade-tsm` erneut ausführen.

## tsm Pre-Flight-Prüfungsbefehle

Mit zwei tsm-Befehlen können Sie Berechtigungen und Ports überprüfen, bevor Sie ein Upgrade ausführen, und alle Probleme beheben:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/v0.0/server/de-de/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/v0.0/server/de-de/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`