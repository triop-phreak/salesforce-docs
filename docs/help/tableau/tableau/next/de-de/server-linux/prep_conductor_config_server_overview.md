---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 432991427d1622f7f1c673a9eb62a654e42ff5e6893fec37feca0e8c60d32410
title: Aktivieren und Konfigurieren von Tableau Prep Conductor für Tableau Server
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c624c35e5515185b5b241ea7882b45abb7a74b072418a66b02af409fab47225
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Aktivieren und Konfigurieren von Tableau Prep Conductor für Tableau Server

_Wird in Tableau Server ab Version 2019.1 unterstützt._

Tableau Prep Conductor wird über Datenmanagement pro Bereitstellung lizenziert. Dies erfolgt entweder Benutzer- oder Core-basiert. Eine Bereitstellung umfasst eine lizenzierte Tableau Server-Produktionsinstallation und lizenzierte Nicht-Produktionsinstallationen von Tableau Server, die die Produktionsinstallation unterstützen. Weitere Informationen zur Bereitstellung finden Sie im [Tableau-Bereitstellungshandbuch](https://help.tableau.com/current/desktopdeploy/de-de/desktop_deploy_welcome.htm).

Weitere Informationen zur Lizenzierung von Tableau Prep Conductor finden Sie unter [Lizenzieren von Datenmanagement](https://help.tableau.com/v0.0/server-linux/de-de/dm_license.htm).

### Servertopologie

Wenn Sie Tableau Server installieren und Tableau Prep Conductor mit dem Product Key für Datenmanagement aktivieren, wird Tableau Prep Conductor standardmäßig und automatisch durch das Setup-Programm aktiviert.

Bei verteilten Installationen ist standardmäßig eine Instanz von Tableau Prep Conductor auf den Knoten aktiviert, auf denen Hintergrundprozesskomponenten installiert sind. Im folgenden Beispiel ist Tableau Prep Conductor auf Knoten 2 und 3 aktiviert, wobei die Hintergrundprozesskomponenten ebenfalls aktiviert sind, jedoch nicht auf Knoten 1, 4 und 5.

![Die Statusseite von Tableau Server, die zeigt, dass Tableau Prep Conductor auf Knoten 2 und 3 aktiviert ist, wobei die Hintergrundprozesskomponenten ebenfalls aktiviert sind, aber nicht auf Knoten 1, 4 und 5.](/tableau/next/de-de/server-linux/de-de/Img/prep_conductor_multinode.png)

Nachfolgend finden Sie eine visuelle Darstellung dieses Workflows:

![Ein Flussdiagramm, das Sie durch den Prozess der Installation und Konfiguration eines neuen Tableau Servers sowie der Aktualisierung eines vorhandenen Servers führt.](/tableau/next/de-de/server-linux/de-de/Img/prep_conductor_config_server_workflow.png)

## Nächster Schritt:

Neue Tableau Server-Installationen: [Schritt 1 (Neuinstallation): Installieren von Tableau Server mit Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/de-de/prep_conductor_new_install.htm)

Vorhandene Tableau Server-Installationen: [Schritt 1 (Vorhandene Installation): Aktivieren von Tableau Prep Conductor](https://help.tableau.com/v0.0/server-linux/de-de/prep_conductor_add_to_existing_install.htm)

### Wer kann dies tun?

Serveradministratoren können Tableau Server installieren und Tableau Prep Conductor aktivieren.

Die Einstellungen auf Serverebene können von Tableau Server-Administratoren konfiguriert werden, während Einstellungen auf Site-Ebene von Tableau Server und Site-Administratoren konfiguriert werden können.

## Andere Artikel in diesem Abschnitt