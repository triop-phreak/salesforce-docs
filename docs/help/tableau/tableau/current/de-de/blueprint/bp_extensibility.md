---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 723cf39efd36481d150c4ae0875d5ef51c7ea269e775b4947244bae1153a4d48
title: Erweiterbarkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_extensibility.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_extensibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 841a95cbc415e3b7e3ec6d228366f8d3d2530339fa495fa74327bfd2941937aa
description: "Blueprint overview of Tableau extensibility APIs: REST, Hyper, WDC, JavaScript, Extensions, and TSM."
---
[Zum Hauptinhalt springen](#main-content)

# Erweiterbarkeit

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Tableau unterstützt ein solides Erweiterungs-Framework für tiefe und komplexe Unternehmensintegrationen und Embedded Analytics-Lösungen. Die Erweiterungsmöglichkeiten reichen von der Automatisierung von Verwaltungsaufgaben über die Einbindung einer umfangreichen Visualisierung bis zu Unternehmensportalanwendungen, mit denen Daten von beliebigen Datenquellen in ein von Tableau unterstütztes Format übertragen werden und eine Systemautomatisierung mit einer steigenden Anzahl standardbasierter APIs ermöglicht wird. Weitere Informationen finden Sie unter [IT-Tools](https://www.tableau.com/de-de/enterprise-it/tools) und [Tableau-Entwicklerprogramm](https://www.tableau.com/de-de/developer).

## REST API

Mit der [REST API](https://www.tableau.com/de-de/developer/automation#reveal) von Tableau können Sie Tableau Server- und Tableau Cloud-Entitäten programmgesteuert über HTTP erstellen, lesen, aktualisieren, löschen sowie verwalten. Die API ermöglicht einen einfachen Zugriff auf die Funktionen hinter den Datenquellen, Projekten, Arbeitsmappen, Site-Benutzern und Sites auf Tableau Server oder Tableau Cloud. Über diesen Zugriff können Sie eigene benutzerdefinierte Anwendungen erstellen oder Interaktionen mit Tableau-Ressourcen per Skript definieren.

## Hyper API

Tableau Server bietet eine direkte Unterstützung für eine große Anzahl an Datenquellen und die Verbindung zu diesen. Es ist aber auch möglich, Daten von anderen Anwendungen vorzuverarbeiten oder darauf zuzugreifen und zusammenzustellen, damit Sie in Tableau damit arbeiten können. Die [Tableau Hyper API](https://help.tableau.com/current/api/hyper_api/de-de/index.html) enthält eine Reihe von Funktionen, mit denen Sie für Tableau Server 10.5 und höher sowie für Tableau Cloud Interaktionen mit Tableau-Extraktdateien (.hyper) wie die folgenden automatisieren können:

- Erstellen von Extraktdateien für Datenquellen, die aktuell nicht von Tableau unterstützt werden
- Automatisieren benutzerdefinierter ETL-Vorgänge (Extrahieren, Transformieren und Laden), z. B. das Implementieren von Aktualisierungen mit fortlaufendem Zeitfenster oder von benutzerdefinierten inkrementellen Aktualisierungen
- Abrufen von Daten aus einer Extraktdatei

Über die Unterstützung sämtlicher Features der vorherigen Extrakt-API 2.0 zum Erstellen von Extraktdateien hinaus bietet die Hyper-API Zugriff auf neue Features. Sie können Daten in .hyper-Dateien erstellen, lesen, aktualisieren sowie löschen und dabei die komplette Geschwindigkeit von Hyper für das Erstellen und Aktualisieren von Extraktdateien nutzen. Daten aus CSV-Dateien lassen sich ohne spezielle Programmierung direkt laden. Mit der Power von SQL für die Interaktion mit Daten in .hyper-Dateien bietet die API Methoden zur Ausführung von beliebigen SQL-Befehlen für .hyper-Dateien.

## Webdaten-Connector

Mit dem [Tableau-Webdaten-Connector-SDK](https://www.tableau.com/de-de/developer/data-connectivity#reveal) können Sie Connectoren für weitere Datenquellen mit Javascript und HTML in Tableau Server und Tableau Cloud erstellen. Webdaten-Connectoren (WDCs) sind Webseiten, die eine HTTP-Datenverbindung für Datenquellen zur Verfügung stellen, für die noch kein Connector in Tableau vorhanden ist. Mit WDCs können Benutzer Verbindungen zu praktisch allen Daten herstellen, die über das Internet zugänglich sind, und Extrakte für ihre Arbeitsmappen erstellen. Mögliche Datenquellen für einen WDC sind interne Webservices, JSON-Daten, REST-APIs und weitere über HTTP oder HTTPS zugängliche Quellen. Benutzer haben die Möglichkeit, ihren eigenen WDC zu erstellen oder von anderen erstellte Connectoren zu verwenden. Weitere Informationen finden Sie unter [Verwenden eines Webdaten-Connectors mit Tableau Server und Tableau Cloud](https://help.tableau.com/current/pro/desktop/de-de/examples_web_data_connector.htm#how-to-use-a-web-data-connector-on-tableau-server-and-tableau-online). Weitere Informationen zu Community-Connectors finden Sie unter [Webdaten-Connector-Forum](https://community.tableau.com/community/developers/web-data-connectors).

## JavaScript API

Mit der [JavaScript API](https://help.tableau.com/current/api/js_api/de-de/JavaScriptAPI/js_api.htm) von Tableau können Sie Tableau-Visualisierungen komplett in Ihre eigenen Webanwendungen einbinden. Die API nutzt eine ereignisbasierte Architektur, mit der Sie Benutzeraktionen in Tableau-Visualisierungen flexibel und umfassend steuern können. Beispielsweise kann Ihr Unternehmen mit einem Webportal verschiedene Geschäftsbereichsanwendungen sowie Dashboards verknüpfen. Zur Vereinfachung der Benutzerbedienung ist eine einheitliche Benutzeroberfläche für alle Anwendungen zu empfehlen. Mit der JavaScript API können Sie in Ihrem bevorzugten Stil Schaltflächen und andere Steuerelemente erstellen, mit denen sich Elemente eines Tableau-Dashboards nutzen lassen.

## Erweiterungs-API

Die [Erweiterungs-API](https://www.tableau.com/de-de/developer/extensions) von Tableau bietet Entwicklern die Möglichkeit, Dashboard-Erweiterungen zu erstellen, mit denen Benutzer Daten von anderen Anwendungen einbinden und diese direkt in einem Tableau-Dashboard interaktiv nutzen können. Zu solchen Erweiterungen gehören beispielsweise eine Zurückschreibfunktion, benutzerdefinierte interaktive Oberflächen und die Einbindung von Drittanbieterprodukten. Dashboard-Erweiterungen werden in benutzerdefinierten Dashboard-Zonen ausgeführt. Sie können mithilfe der [Tableau-Erweiterungs-API](https://tableau.github.io/extensions-api) mit dem übrigen Dashboard interagieren. In [Tableau Exchange](https://extensiongallery.tableau.com/de-DE) sind die verfügbaren Drittanbietererweiterungen aufgeführt. Zur Veröffentlichung auf Tableau Server müssen Erweiterungen auf die Zulassungsliste gesetzt werden ([Windows](https://help.tableau.com/current/server/de-de/dashboard_extensions_server.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/dashboard_extensions_server.htm)). Tableau Server-Administratoren können pro Server oder pro Site aktivieren, je nach Codeprüfung und Sicherheitsbewertung. Informationen zu Tableau Cloud erhalten Sie unter [Verwalten von Dashboard-Erweiterungen in Tableau Cloud](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm).

## Document API

Die [Document API](https://www.tableau.com/de-de/developer/tools/document-api) bietet eine Möglichkeit zur Änderung von Tableau-Arbeitsmappen und Datenquellen-XML. Sie können mithilfe von Python eine Vorlagenarbeitsmappe in Tableau erstellen und diese dann auf einfache Weise für mehrere Server bereitstellen, Datenquellen und Verbindungen aktualisieren sowie Felder einer Datenquelle evaluieren.

## TSM API

Tableau Server enthält eine Reihe von Verwaltungsdiensten mit dem Namen „Tableau Services Manager“ (TSM). Diese Dokumentation beschreibt die in der Entwicklung befindliche [TSM API (0.5 Alphaversion)](https://help.tableau.com/v0.0/api/tsm_api/de-de/index.htm). Damit können Sie eine breite Palette von Aufgaben ausführen, z. B. das Starten und Beenden von Tableau Server, die Anzeige des Status von Services und Knoten, die Sicherung und Wiederherstellung von Tableau Server, Änderungen an Konfiguration und Topologie, die Änderung der Portzuweisungen für Services sowie das Erstellen von Archiven für Protokolldateien.

## Metadaten-API

Über die [Tableau-Metadaten-API](https://help.tableau.com/current/api/metadata_api/de-de/index.html) können Tabellen, Datenquellen, Arbeitsmappen und Blätter in Tableau Server und Tableau Cloud abgefragt werden. Diese schnelle und flexible API beinhaltet gängige Attribute wie Name, Hostname und URI sowie typenspezifische Informationen wie Felddatentypen und Zertifizierung. Mit der API können Sie auch verbundene Elemente wie z. B. Tabellen und Spalten, die von einer bestimmten Datenquelle verwendet werden, abfragen. Zusätzlich zur Metadaten-API sind Metadatenmethoden auch in der Tableau-REST API enthalten. Erläuterungen dazu finden Sie im Thema [Metadatenmethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_metadata.htm).

## Bootstrap für mobile Apps

Mit Bootstrap für mobile Apps (Mobile App Bootstrap, MAB) können Sie benutzerdefinierte Apps für mobile Geräte entwickeln. Das MAB ist eine beispielhafte Open-Source-Anwendung für mobile Geräte, die zeigt, wie man sich mit Tableau Server verbinden und dort angemeldet bleiben kann, Tableau-Inhalte einbetten und mit der Tableau JavaScript API Tableau-Inhalte per Klick verfügbar machen kann. Weitere Informationen finden Sie unter [Bootstrap für mobile Apps – React Native](https://github.com/tableau/mobile-app-bootstrap-react-native), [B](https://github.com/tableau/mobile-app-bootstrap-cordova)ootstrap für mobile Apps – Cordova und [Bootstrap für mobile Apps – Objective-C](https://github.com/tableau/mobile-app-bootstrap-objc).

## Webhooks API

Webhooks sind eine gängige Möglichkeit, automatische Workflows auszulösen, die auf Ereignisse in Ihrer Tableau-Bereitstellung reagieren. Sie können Workflows mit Tableau Server 2019.4 und höher sowie mit Tableau Cloud erstellen. Weitere Informationen finden Sie in der [Webhooks-Dokumentation und in den entsprechenden Beispielen](https://github.com/tableau/rest-api-samples/tree/master/postman).