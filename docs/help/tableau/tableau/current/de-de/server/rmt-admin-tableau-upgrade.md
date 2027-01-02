---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce44567cff7819d4330cbfc329edbf982a2993558c3d1fc82f4834775dff4a8b
title: Aktualisieren von Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d65ac4074587d878a1b76b54abb1a1201a55b72a841c261d589f27721d22096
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

1. Klicken Sie auf _Start_, klicken Sie in das Suchfeld, geben Sie `services.msc` ein, und drücken Sie dann die Eingabetaste.
2. Suchen Sie den Tableau Resource Monitoring Tool Agenten-Dienst und klicken Sie mit der rechten Maustaste darauf.
3. Klicken Sie im Kontextmenü auf _Stopp_.

## Tableau aktualisieren

Befolgen Sie den normalen Prozess für das Aktualisieren von Tableau Server. Dieser Prozess ist in [der Tableau Server-Dokumentation](https://help.tableau.com/current/server/de-de/upgrade.htm) beschrieben.

## Tableau Version in Resource Monitoring Tool aktualisieren

1. Melden Sie sich bei der Resource Monitoring Tool Webschnittstelle an.
2. Gehen Sie zu _Admin_ | _Environments_
3. Bearbeiten Sie die Umgebung, die Sie aktualisiert haben.
4. Modifizieren Sie die _Tableau Version_ so, dass sie mit der Version übereinstimmt

## Agenten neu starten

Nach Abschluss des Upgrades sind Sie bereit, die Resource Monitoring Tool Agenten neu zu starten. Führen Sie diese Schritte auf jedem Computer Ihres Tableau Server-Cluster aus:

1. Klicken Sie auf _Start_, klicken Sie in das Suchfeld, geben Sie `services.msc` ein, und drücken Sie dann die Eingabetaste.
2. Suchen Sie den Tableau Resource Monitoring Tool Agenten-Dienst und klicken Sie mit der rechten Maustaste darauf.
3. Klicken Sie im Kontextmenü auf _Start_ .

## Wer kann dies tun?

Zum Aktualisieren des Resource Monitoring Tools müssen Sie über Folgendes verfügen:

- Administratorberechtigungen für den Computer, auf dem Sie Resource Monitoring Tool installieren.
- Site-Rolle „Tableau Server-Administrator“
- Resource Monitoring Tool\-Administratorkonto.