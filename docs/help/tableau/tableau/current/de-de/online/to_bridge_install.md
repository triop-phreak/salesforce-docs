---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f045737f0743fd3e6415edbb924bb5cde781541c945fd23f8c5f378cc2dd57d
title: Installieren von Bridge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/de-de/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ee79f27207f32e2a315f932a5ddca8b52545e9a4412d468e28cc5e1c8076f69
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Bridge

Tableau Bridge ist eine Software, die Sie in Verbindung mit Tableau Cloud installieren und verwenden können. Installieren Sie immer die aktuelle Version von Bridge, um die neuesten Sicherheits- und Funktionsupdates nutzen zu können.

Tableau Bridge ist für Windows-Installationen und Linux für Docker-Container verfügbar.

**Hinweis**: Die Unterstützung für einmalig zu verwendende Aktualisierungstoken (manchmal auch als einmalig verwendbare Aktualisierungstoken, rollierende Aktualisierungstoken oder Aktualisierungstokenrotation bezeichnet) für OAuth-Verbindungen wurde in Tableau Cloud mit der Version 2025.2 (Sommer 2025) und in Tableau Server mit der Version 2025.3 hinzugefügt, vorausgesetzt der IDP des Datenquellenanbieters unterstützt dies. Diese werden bei Tableau Bridge-Verbindungen zu Tableau Cloud noch nicht unterstützt. Wenn Sie die externe OAuth-Konfiguration für die Verbindung verwenden, finden Sie weitere Informationen in der [Dokumentation zur OAuth-Konfiguration und -Verwendung](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-Konfigurationsdokumente") auf GitHub.

## Vor der Bridge-Installation

Für die Verwendung von Bridge ist kein Lizenzschlüssel erforderlich. Die Nutzung von Bridge unterliegt der Lizenzvereinbarung für Endbenutzer (EULA). Benutzer von Bridge müssen autorisierte Benutzer von Tableau Cloud sein.

Alle verfügbaren Versionen finden Sie auf der [Tableau Bridge](https://www.tableau.com/de-de/support/releases/bridge)\-Seite für Produkt-Download und Versionshinweise.

### Netzwerkzugriff

Da Bridge Ihre privaten Netzwerkdaten mit Tableau Cloud verbindet, ist ein Internetzugriff für ausgehende Verbindungen erforderlich. Nach der ersten ausgehenden Verbindung erfolgt die Kommunikation bidirektional.

#### Erforderliche Ports

Tableau Bridge verwendet Port 443 für ausgehende Internetanforderungen an Tableau Cloud und Port 80 für die Zertifikatsvalidierung.

### Tableau mit MFA

Bridge unterstützt die Multi-Faktor-Authentifizierung (MFA). Weitere Informationen zu Tableau mit MFA finden Sie unter [Über Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/security_auth.htm#mfa_requirement).

### Datenbanktreiber

Bridge verwendet Tableau-Connectoren für die Verbindung mit verschiedenen Datenbanken, die die Aktualität der Daten gewährleisten. Einige dieser Connectoren benötigen Treiber für die Kommunikation mit den Datenbanken.

Treiber für andere vom Client unterstützte Connectoren erhalten Sie auf der Seite [Treiber herunterladen](http://www.tableau.com/de-de/support/drivers) auf der Tableau-Website. Achten Sie darauf, die Liste nach dem Betriebssystem zu filtern und die Anweisungen zu verwenden, die für die Datenquelle aufgeführt sind.

## Andere Artikel in diesem Abschnitt