---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00e3679334a9deff175b5d40e7d4bb2b0ef80f5860017a65c98f47c936f11a09
title: Tableau Prep Conductor
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dfdb8a89d62361e1cb7f2e6056b25cecdfff82eaee3c24f167c43fa9f2c11ec
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ermöglicht es Ihnen, die Planungs- und Verfolgungsfunktionalität in Tableau Server zu nutzen, um Ihre Schemas automatisch auszuführen und die Schemaausgabe zu aktualisieren. Tableau Prep Conductor ist Teil von Tableau Datenmanagement, das in Tableau Server, Version 2019.1, eingeführt wurde, und muss aktiviert werden, um die Ausführung Ihrer Schemas zu planen.

Weitere Informationen zum Tableau Prep Conductor-Prozess auf Tableau Server finden Sie unter [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/de-de/server_process_prep_conductor.htm).

**Hinweis**: Ab Version 2020.4 ist die Datenmanagement\-Lizenz erforderlich, um Schemas zeitplangesteuert oder mithilfe der REST API auszuführen.  
Datenmanagement ist nicht mehr erforderlich, um Schemas zu veröffentlichen und manuell im Web auszuführen. Und als Creator können Sie Schemas direkt auf Ihrem Server erstellen und bearbeiten.  

In Tableau Prep Builder erstellte Schemas müssen in Tableau Server veröffentlicht werden, bevor sie zur Ausführung geplant werden können.

Das Veröffentlichen von Schemas ist ähnlich wie das Veröffentlichen von Datenquellen und Arbeitsmappen mit Tableau Desktop. Sie können Dateien mit dem Schema packen oder eine direkte Verbindung zu Datenquellen angeben, um die Schemaeingabe bei Datenänderungen zu aktualisieren. Wenn Ihr Schema eine Verbindung zu Datenbanken herstellt, geben Sie den Authentifizierungstyp an und legen Sie die Anmeldeinformationen für den Zugriff auf die Daten fest.

Sie können ein Schema auch veröffentlichen, um ihn für andere freizugeben oder im Internet weiter zu bearbeiten. Veröffentlichen Sie z. B. ein unvollständiges Schema in Tableau Server und öffnen Sie das Schema dann im Internet im Bearbeitungsmodus, um weiter daran zu arbeiten. Sie können auch ein Schema mit nur Eingabeschritten (die ordnungsgemäß konfiguriert sind) erstellen und es für Kollegen freigeben, die das Schema dann auf ihre Computer herunterladen und ihre eigenen Schemas erstellen und veröffentlichen können.

Damit Schemas ausgeführt werden können, müssen sie Ausgabeschritte enthalten und dürfen keine Fehler oder inkompatiblen Funktionen aufweisen. Weitere Informationen zum Veröffentlichen eines Schemas finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm). Weitere Informationen zur Inkompatibilität finden Sie unter [Versionskompatibilität mit Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_conductor_compatibility.htm).

Es ist ganz einfach, den Zustand Ihrer Schemas zu verfolgen. Wenn ein Schema aufgrund von Fehlern nicht ausgeführt werden kann, z. B. aufgrund einer ungültigen Berechnung oder einer fehlgeschlagenen Verbindung, können Sie den Fehler direkt in Tableau Server beheben. Sie können die Verbindung oder das Schema bearbeiten, um den Fehler zu beheben, und sie dann erneut veröffentlichen, um dort fortzufahren, wo Sie aufgehört haben.

Die folgende Tabelle zeigt die Schemaverwaltungsfunktionen, die mit und ohne aktiviertem Datenmanagement und Tableau Prep Conductor verfügbar sind.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Datenmanagement</span> mit aktiviertem Tableau Prep Conductor</th><th>Kein <span class="mc-variable Variables.DM_sku variable">Datenmanagement</span></th></tr><tr><td><ul><li><p>Sie können Details zu Ihrem Schema anzeigen und überwachen, einschließlich der jüngsten Aktivitäten auf den <span class="uicontrol">Inhaltsseiten</span> .</p></li><li><p>Bearbeiten Sie Ihr Schema (ab Version 2020.4).</p></li><li><p>Sehen Sie sich die Ergebnisse der Schemaausführungen und Fehler auf der Registerkarte <span class="uicontrol">Ausführungsverlauf</span> an.</p></li><li><p>Verwenden Sie <span class="uicontrol">Verwaltungsansichten</span>, um Server- und Site-Aktivitäten zu überwachen, einschließlich einer neuen Ansicht, die den Verlauf der Schemaleistung verfolgt.</p></li><li><p>Führen Sie Schemas mithilfe der REST&nbsp;API aus.</p></li><li><p>Zeigen Sie detaillierte Warnmeldungen für fehlgeschlagene Schemaausführungen an.</p></li><li><p>Richten Sie E-Mail-Benachrichtigungen ein, um Schemaeigentümern mitzuteilen, dass und warum das Schema nicht ausgeführt werden konnte.</p><p>Weitere Informationen zum Einrichten von Warnungen finden Sie unter <a href="https://help.tableau.com/current/server/de-de/prep_conductor_monitor_flow.htm">Überwachen der Schemaintegrität und -leistung</a>.</p></li></ul></td><td><ul><li><p>Zeigen Sie die Details zu Ihrem Schema sowie die jüngsten Aktivitäten auf den <span class="uicontrol">Inhaltsseiten</span> an.</p></li><li><p>Bearbeiten Sie Ihr Schema (ab Version 2020.4).</p></li><li><p>Auf der Registerkarte <span class="uicontrol">Verbindungen</span> können Sie Ihre Verbindungen anzeigen und bearbeiten.</p></li></ul></td></tr></tbody></table>

## Aktivieren von Tableau Prep Conductor in Tableau Server

Bevor Sie mit dem Veröffentlichen von Schemata auf Tableau Server beginnen können, müssen Einstellungen auf Serverebene und auf Websiteebene konfiguriert oder überprüft werden, um die Vorbereitung, Planung und Überwachung von Tableau zu ermöglichen.

Überprüfen Sie die folgenden Themen, um die Lizenzierung von Tableau Prep Conductor zu verstehen, und erfahren Sie, wie Sie Tableau Prep Conductor aktivieren:

- [Aktivieren und Konfigurieren von Tableau Prep Conductor für Tableau Server](https://help.tableau.com/current/server-linux/de-de/prep_conductor_config_server_overview.htm): Dieses Thema bietet eine Schritt-für-Schritt-Anleitung zur Freigabe und Aktivierung von Tableau Prep Conductor und der Konfiguration von Tableau Server, um das Veröffentlichen, Planen, Verwalten und Pflegen von Schemata zu ermöglichen.
- [Lizenzieren von Datenmanagement](https://help.tableau.com/current/server-linux/de-de/dm_license.htm)

## Andere Artikel in diesem Abschnitt