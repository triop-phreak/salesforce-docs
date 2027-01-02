---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb7c949c37ff9951bbe700db238d2ffa6e7a71b2cf62184df0ed76b845a4d08d
title: Aktualisieren von Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8a9026a58c3d2bc4ed4ba518dcbc37c107a8fdda332e0637c5e7b293db0fcb2
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Tableau

Beim Aktualisieren einer Tableau Server-Installation, die von Tableau Resource Monitoring Tool überwacht wird, sind einige zusätzliche Schritte erforderlich.

## Sicherstellen, dass Resource Monitoring Tool die neue Tableau-Version unterstützt

Bevor Sie Tableau aktualisieren, sollten Sie sicherstellen, dass die von Ihnen installierte Version von Resource Monitoring Tool die Version von Tableau unterstützt, auf die Sie aktualisieren.

Am schnellsten überprüfen Sie dies, indem Sie sich bei der Resource Monitoring Tool Webschnittstelle anmelden und zu dem Bildschirm _Admin_ | _Environments_ navigieren. Bearbeiten Sie die Umgebung, die Sie aktualisieren, und überprüfen Sie die _Tableau Version_ Dropdown-Liste für die Version, auf die Sie aktualisieren.

## Agenten stoppen

Resource Monitoring Tool Agenten sollten gestoppt werden, während Sie Tableau Server aktualisieren. Führen Sie diese Schritte auf jedem Computer Ihres Tableau Server-Cluster aus:

Führen Sie den folgenden Befehl als `tabrmt-master`\-Benutzer aus:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Tableau aktualisieren

Befolgen Sie den normalen Prozess für das Aktualisieren von Tableau Server. Dieser Prozess ist in [der Tableau Server-Dokumentation](https://help.tableau.com/current/server/de-de/upgrade.htm) beschrieben.

## Tableau Version in Resource Monitoring Tool aktualisieren

1. Melden Sie sich bei der Resource Monitoring Tool Webschnittstelle an.
2. Gehen Sie zu _Admin_ | _Environments_
3. Bearbeiten Sie die Umgebung, die Sie aktualisiert haben.
4. Modifizieren Sie die _Tableau Version_ so, dass sie mit der Version übereinstimmt

## Agenten neu starten

Nach Abschluss des Upgrades sind Sie bereit, die Resource Monitoring Tool Agenten neu zu starten. Führen Sie diese Schritte auf jedem Computer Ihres Tableau Server-Cluster aus:

Führen Sie den folgenden Befehl als `tabrmt-master`\-Benutzer aus:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## Wer kann dies tun?

Zum Aktualisieren des Resource Monitoring Tools müssen Sie über Folgendes verfügen:

- Voller sudo-Zugriff für den Benutzer auf dem Computer, den Sie Resource Monitoring Toolinstallieren.
- Site-Rolle „Tableau Server-Administrator“
- Resource Monitoring Tool\-Administratorkonto.