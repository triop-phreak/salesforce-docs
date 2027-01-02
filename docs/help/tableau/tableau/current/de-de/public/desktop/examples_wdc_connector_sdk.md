---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 274cf55f54601f3bbb56c3b33287620f34027d9e99364aebd33d63166b9a424f
title: Connectoren, die mit dem Web Data Connector 3.0-SDK erstellt wurden
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08f745e6551ef6e344f0b83c99097c92521840a134e077b2419f41cd974dbd8d
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Connectoren, die mit dem Web Data Connector 3.0-SDK erstellt wurden

Der Web Data Connector 3.0 ist die neueste Version des Webdaten-Connectors, Tableaus Lösung zum Herstellen einer Verbindung zu Daten in Webanwendungen und -diensten, die über APIs anstatt über ODBC/JDBC-Treiber zugänglich sind.

Das Web Data Connector 3.0-SDK stellt die Tools bereit, die Sie zum Erstellen Ihres eigenen benutzerdefinierten Connectors für Webdaten benötigen.Darüber hinaus können Connectoren verwendet werden, die von Partnern erstellt wurden und in Tableau Exchange verfügbar sind.

**Hinweis:** Der Web Data Connector 3.0 war Bestandteil der Tableau-Version 2022.3.

## Über den Web Data Connector 3.0

Ausgehend von früheren Verbesserungen des Webdaten-Connectors und analog zum Tableau Connector-SDK ermöglicht es Ihnen der Web Data Connector 3.0, einen benutzerdefinierten Connector für Webdaten zu erstellen und als .taco-Datei zu packen.WDC 3.0-Connectoren können wie beliebige treiberbasierte Connectoren verwendet werden, die mit dem Tableau Connector-SDK erstellt wurden, und erfordern nicht, dass Sie den Connector auf Ihrem eigenen Webserver hosten.

WDC 3.0-Connectoren sind wie andere .taco-Connectoren verpackte und signierte .jar-Dateien, die eine Reihe von XML- und Javascript-/TypeScript-Dateien enthalten.Diese Dateien definieren das Aussehen und Verhalten des Connectors. Dazu gehören die folgenden Punkte:

- Eine webbasierte Benutzeroberfläche für den Connector
- API-Aufrufe zum Abrufen von Daten aus Ihrer Anwendung oder Ihrem Dienstendpunkt
- Anweisungen zum Zuordnen der abgerufenen Daten in Tableau-Extrakte

### Einschränkungen des WDC 3.0-Connectors

- Bei Verwendung einer WDC 3.0-Datenquelle in einer Verbindung in Tableau wird das Hinzufügen mehrerer Verbindungen zu anderen Datenquellen _nicht_ unterstützt.
- Web Data Connector 3.0 ist weiterhin nur zum Extrahieren in der Lage, ermöglicht Ihnen aber ansonsten, Ihre Daten zu visualisieren und Ihre Analysen wie jede andere Datenquelle zu veröffentlichen.

## Erstellen Ihres eigenen Connectors

Informationen zum Erstellen Ihres eigenen benutzerdefinierten Connectors finden Sie in der offiziellen [Dokumentation zum Web Data Connector 3.0](https://help.tableau.com/current/api/webdataconnector/de-de/index.html).

## Verwenden eines Connectors, der mit dem Web Data Connector 3.0-SDK erstellt wurde

Nachdem Sie einen Connector mit dem Web Data Connector 3.0-SDK erstellt haben, führen Sie die folgenden Schritte aus, um ihn mit Tableau zu verwenden:

1. Laden Sie die Connector-Datei "\[Name des Connectors\].taco" herunter.
2. Platzieren Sie die .taco-Datei im folgenden Verzeichnis (Standardspeicherort):
    - Für 2021.2 und neuer:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Für <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Für Tableau Prep Builder</th><th>Für Tableau Server</th></tr><tr><td><ul><li>Windows: C:\Benutzer\[Windows-Benutzer]\Dokumente\Eigenes Tableau-Repository\Connectors</li><li>macOS: C:\Benutzer\[Benutzer]\Dokumente\Eigenes Tableau-Repository\Connectors</li></ul></td><td><ul><li>Windows: C:\Benutzer\[Windows-Benutzer]\Dokumente\Eigenes Tableau Prep-Repository\Connectors</li><li>macOS: /Benutzer/Dokumente/Eigenes Tableau Prep-Repository/Connectors</li></ul></td><td><ul><li><p>Windows: C:\Programme\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - Für 2021.1 und älter:<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>Für <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>Für Tableau Prep Builder</th><th>Für Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows: C:\Benutzer\[Windows-Benutzer]\Dokumente\Eigenes Tableau-Repository\Connectors</li><li>macOS: C:\Benutzer\[Benutzer]\Dokumente\Eigenes Tableau-Repository\Connectors</li></ul></td><td><ul><li>Windows: C:\Benutzer\[Windows-Benutzer]\Dokumente\Eigenes Tableau Prep-Repository\Connectors</li><li>macOS: /Benutzer/Dokumente/Eigenes Tableau Prep-Repository/Connectors</li></ul></td><td><ul><li>Tableau Server: [Installationsverzeichnis_von_Tableau_Server]/data/tabsvc/vizqlserver/Connectors</li></ul><p>Um Ihren Connector für Prep zu aktivieren, müssen Sie Ihre .taco-Datei auch an den folgenden Speicherorten hinzufügen:</p><ul><li>Tableau Prep Conductor: [Installationsverzeichnis_von_Tableau_Server]/data/tabsvc/flowprocessor/Connectors</li><li>Tableau Prep Flow Authoring: [Installationsverzeichnis_von_Tableau_Server]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**Hinweis:** Nachdem Sie den Connector installiert haben, wird er in der Liste der Connectoren in Tableau angezeigt.

Wenn Sie ein Problem mit der WDC-Bibliothek, dem Simulator oder einem der Entwicklerbeispiele feststellen, [melden Sie das Problem auf Github](https://github.com/tableau/wdc3/issues).

## Verbinden von Tableau mit den Daten

1. Starten Sie Tableau und wählen Sie unter Verbinden den Namen des Connectors aus, den Sie gerade installiert haben.Für eine vollständige Liste der Connectoren wählen Sie Mehr unter Mit einem Server aus.
2. Geben Sie die angeforderten Informationen ein und wählen Sie dann Anmelden aus.
3. Warten Sie, bis der Connector Ihre Daten in Tableau abgerufen hat.
4. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

## Ladereihenfolge für Connectoren

Wenn ein Connector dieselbe Klasse wie ein bereits registrierter Connector hat, wird der neue Connector abgelehnt.Zuerst geladene Connectoren haben Vorrang, wenn zwei Connectoren denselben Klassennamen verwenden.

Tableau lädt Connectoren nach Verzeichnis in der folgenden Reihenfolge:

1. Integrierte Tableau-Connectoren
2. Connectoren, die sich in `C:\Program Files\Tableau\Connectors` (Windows) bzw. `/opt/tableau/connectors` (Linux) befinden
3. Connectoren, die sich in `My Tableau Repository/Connectors` befinden
4. (Optional) Connectoren, die sich in dem per `-DConnectPluginsPath` angegebenen dev-Pfad befinden

## Bekannte Probleme (nur Tableau Server)

Bei dem Versuch, eine Verbindung mit einem WDC 3.0-basierten Connector in Tableau Server herzustellen, wird den Benutzern möglicherweise die Fehlermeldung „Beim Arbeiten mit diesem Arbeitsblatt ist in Tableau Server (Version <Versionsnummer>) ein Fehler aufgetreten“ angezeigt.

Dieser Fehler tritt auf, weil der auf Tableau-Webdaten-Connector 3.0 basierende Connector, mit dem die Arbeitsmappe erstellt wurde, nicht mit Tableau Server mit mehreren Knoten kompatibel ist.Dieses Problem wurde in einer Wartungsversion behoben.Weitere Informationen finden Sie in dem Knowledge-Artikel [When web authoring using WDC 3.0-based Connectors, receiving HTTP 503 along with error „encountered an error“](https://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving-http-status-code-503) (Beim Erstellen von Webinhalten mit WDC 3.0-basierten Connectoren wird ein HTTP 503-Fehler zusammen mit der Fehlermeldung „Es ist ein Fehler aufgetreten“ angezeigt.).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [Tableau Connector-SDK](https://github.com/tableau/connector-plugin-sdk) – Hier finden Sie Informationen und Tools zum Erstellen und Testen Ihres eigenen benutzerdefinierten Connectors.
- [Verwenden eines von Partnern erstellten Connectors aus Tableau Exchange](https://help.tableau.com/current/public/desktop/de-de/gallery_connectors.htm) – Suchen und installieren Sie einen Connector aus Tableau Exchange.