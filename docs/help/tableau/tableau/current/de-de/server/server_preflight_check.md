---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfd5e00f77e40030967b9c91348aaf540aa202c1dcfd45841ace3636c4774cbb
title: Tableau Server Pre-Flight-Prüfung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/de-de/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 813bd2637784b8578a80ea1529f03c1288a800b6a330960afd3f923bc59b7b80
description: Run the Tableau Server pre-flight check before upgrades.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server Pre-Flight-Prüfung

Die in Version 2020.3.0 von Tableau Server unter Windows eingeführte Pre-Flight-Prüfung (PFC) führt grundlegende Überprüfungen wichtiger Systemkonfigurationen durch, um häufige Installations- und Aktualisierungsprobleme zu vermeiden.

- Beim Installieren – während der Installation von Tableau Server für Windows werden die Berechtigungen für das Installationsverzeichnis und das Datenverzeichnis überprüft. Wenn diese Prüfung feststellt, dass die Berechtigungen für die erfolgreiche Ausführung von Tableau Server nicht ausreichen, schlägt die Installation nicht fehl, aber alle Fehler werden im Administration Controller-Protokoll protokolliert.
- Beim Upgrade – während des Upgrades von Tableau Server für Windows wird beim Ausführen des Skripts `upgrade-tsm.cmd` eine Überprüfung der Berechtigungen für die Installations- und Datenverzeichnisse sowie eine Überprüfung der für bestimmte Dienste erforderlichen Ports durchgeführt. Alle Berechtigungsprobleme werden in `app-upgrade.log` protokolliert, blockieren das Upgrade jedoch nicht. Portkonflikte beenden den Aktualisierungsprozess, bevor die Initialisierung gestartet wird, sodass Sie das Problem beheben können. Da dies _vor_ der Initialisierung der neuen Version geschieht, können Sie die vorhandene Version weiterhin verwenden, während Sie das Problem untersuchen, und dann das Skript `upgrade-tsm` erneut ausführen.

## tsm Pre-Flight-Prüfungsbefehle

Mit zwei tsm-Befehlen können Sie Berechtigungen und Ports überprüfen, bevor Sie ein Upgrade ausführen, und alle Probleme beheben:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`