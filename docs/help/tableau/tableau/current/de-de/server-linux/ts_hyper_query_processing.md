---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de007ae222f077060bf3c7fb9ff27a49f8fd13640d7d68240befa25d18c87f12
title: Hyper Query Processing (Beta)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 085cb0cc77b3cb670f49c15d3d207e0ff8540f66eecde6acec0199172f04a20d
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[Zum Hauptinhalt springen](#main-content)

# Hyper Query Processing (Beta)

**Hinweis:** Da es sich bei "Hyper Query Processing" (Hyper-Abfrageverarbeitung) um eine Beta-Version handelt, kann sich diese Bezeichnung vor der allgemeinen Veröffentlichung noch ändern.

Der CDP-Connector (Customer Data Platform) wird jetzt mit der Hyper Query Processing Engine (Hyper-Abfrageverarbeitungs-Modul) betrieben. Das unterstützt interaktive Analysen mit einer schnelleren Verarbeitung von Datenabfragen und vereinfacht die Arbeit mit angebundenen Daten, sodass Daten schneller erkundet werden können. Die Hyper Query Processing Engine beschleunigt die Zeitdauer beim Abfragen von CDP-Daten in Tableau mit Direkterbindungen und Extrakten.

> [!IMPORTANT]
> 
> **Beta-Funktion:** Die Beta-Funktion "Hyper Query Processing" stellt eine zusätzliche Funktionalität ohne Kosten bereit. Sie können diesen Service nach eigenem Ermessen ausprobieren. Jegliche Nutzung des Beta-Dienstes unterliegt den geltenden Bedingungen für Beta-Dienste, die in den [Vereinbarungen und Bedingungen](https://www.salesforce.com/company/legal/agreements/) angegeben sind.

## Aktivieren von Hyper Query Processing in Tableau Server

Führen Sie die folgenden Schritte aus, um Hyper Query Processing zu aktivieren.

1\. Stellen Sie eine Verbindung zu Salesforce CDP her.

2\. Folgen Sie den angezeigten Anweisungen, um den Hyper-JDBC-Treiber zu installieren.

`-Salesforce-cdp-hyper-beta-1.15.0.jar`, oder laden Sie die .jar-Datei von [hier](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases) herunter.

3\. Verschieben Sie die heruntergeladene Datei je nach Ihrem Betriebssystem in einen der folgenden Verzeichnispfade.

Windows – `C:\Program Files\Tableau\Drivers`

macOS – `/Users/[user]/Library/Tableau/Drivers`

4\. Nachdem Sie den Treiber in den korrekten Pfad verschoben haben, stellen Sie erneut eine Verbindung her. Ihr CDP-Connector ist in Tableau Server einsatzbereit.

**Hinweis:** Die Unterstützung für Hyper Query Processing ist eine Beta-Version. Sie ist für Tableau Server verfügbar. Tableau Desktop und Tableau Cloud werden ab Dezember 2022 unterstützt. Diese Daten können sich ändern.

### Siehe auch

- Tableau-Hilfe: [Verbinden von Tableau Server mit der Customer Data Platform](https://help.tableau.com/current/server-linux/de-de/config_oauth_sfdc_cdp.htm)
- Salesforce-Hilfe: [Einrichten von Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5)
- Salesforce-Hilfe: [Aktivieren von Customer Data Platform in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5)
- Salesforce-Hilfe: [Verwenden von Customer Data Platform-Daten in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5)