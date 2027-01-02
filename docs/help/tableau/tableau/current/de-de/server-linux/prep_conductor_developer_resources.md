---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1e52c498887de181e716d02feebe985609dd3e88a3cb705f9906d452f9fa0b3
title: Entwicklerressourcen – REST APIs
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_developer_resources.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_developer_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c219412ac83a83221bb327286534e6c1bae43cd332af08af438440742e2dad0d
description: Use Tableau Server REST APIs to automate flow management and integration.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Entwicklerressourcen – REST APIs

Mithilfe von Tableau Server REST APIs können Sie Tableau automatisieren und nahtlos in vorhandene Workflows integrieren. Über die Tableau Server REST API erhalten Sie programmgesteuerten Zugriff auf die Arbeit mit Ihren Inhalten, Benutzern, Sites und Schemata. Verwalten Sie die Bereitstellung, Berechtigungen und Veröffentlichung in Tableau Server oder Tableau Cloud via HTTP. Die REST API bietet Ihnen Zugriff auf die Funktionalität hinter den Datenquellen, Projekten, Arbeitsmappen, Site-Benutzern, Sites und Schemata. Mithilfe dieser Zugriffsmöglichkeit können Sie benutzerdefinierte Anwendungen oder Skripts für Interaktionen mit Serverressourcen erstellen.

Die Tableau REST API unterstützt die folgende Schemafunktionalität:

Es wurden neue Schemaendpunkte zur Unterstützung der Schemaveröffentlichung, Schemaplanung, bedarfsbasierten Schemaausführung, zum Verwalten von Berechtigungen, Herunterladen von Schemata usw. hinzugefügt. Eine vollständige Liste aller neuen REST API-Endpunkte für Schemata finden Sie unter [Schemamethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

Darüber hinaus wurden [vorhandene Endpunkte](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm) aktualisiert, um Schemafunktionalitäten wie das Erstellen neuer Zeitpläne für Schemata, das Erstellen neuer Sites, das Aktualisieren vorhandener Sites und das Verwalten von Standardberechtigungen zu unterstützen.

**Hinweis**: Bei Verwendung der REST API zum Ausführen von Schemas ist die Datenmanagement\-Lizenz erforderlich.