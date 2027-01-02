---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6488a352abbbba2574dca30173d7dd33a1a88b94c89c902679de40a489de148f
title: Teradata OLAP-Verbindung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06e668d626e8d1a1fdc5911cddf837f4537fab6ac3e1c849dbf1010facc614b1
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Teradata OLAP-Connector

In diesem Artikel wird das Herstellen einer Teradata OLAP-Verbindung beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Verbindungsname
- Benutzername und Kennwort

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

Wenn Sie eine Verbindung zu Teradata OLAP-Daten herstellen, wählen Sie eine Option aus einer Liste mit Verbindungen aus. Jede repräsentiert einen System-Datenquellennamen (DSN). Wenn ein entsprechender DSN vorhanden ist, wird in der Dropdown-Liste eine Verbindung angezeigt. Sie können mit dem Windows-ODBC-Datenquellen-Administratordienstprogramm einen System-DSN erstellen, oder wenden Sie sich an Ihren Datenbankadministrator.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Teradata-OLAP-Connector aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Wählen Sie in der Dropdown-Liste eine Verbindung aus.
    2. Geben Sie Ihren Benutzernamen und das Kennwort für die Anmeldung beim Server ein.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
    3. Wählen Sie Anmelden aus.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Suchen Sie oder wählen Sie einen Katalog aus.
    3. Suchen Sie oder wählen Sie einen Cube aus dem Katalog aus.
    4. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

## Arbeiten mit Teradata OLAP-Daten

Benannte Sätze einer Teradata OLAP-Datenquelle werden im Bereich Sätze des Datenbereichs in Tableau angezeigt. Sie können mit diesen benannten Sätzen genauso wie mit anderen benutzerdefinierten Sätzen in Tableau interagieren. Weitere Informationen finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_sets_create.htm). Sie können zugrunde liegende Daten für Teradata OLAP-Datenquellen anzeigen, vorausgesetzt der Datenbankadministrator hat diese Funktionalität aktiviert. Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.