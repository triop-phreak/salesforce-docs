---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7aa434aae3d258c3d770d6e6804f56b473049074a16a36bbd63bc11ab49ee8a
title: Splunk JDBC
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ffa91a96093bd2dd9d371fd570600850f357df11fdab7928bccd5f40d8a34262
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Splunk JDBC

**Hinweis:** Anstelle dieses Connectors empfehlen wir Ihnen, den [Splunk-JDBC-Connector in Tableau Exchange](https://exchange.tableau.com/de-de/products/931 "Link zu Informationen über den Splunk-JDBC-Connector in Tableau Exchange") zu verwenden.Folgen Sie den Anweisungen auf der Exchange-Seite, um eine Verbindung mit dem Denodo-JDBC-Connector herzustellen.

In diesem Artikel wird beschrieben, wie eine Verbindung zwischen Tableau und Splunk-Daten hergestellt und eine Datenquelle mithilfe des Splunk JDBC-Connectors eingerichtet wird.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Server-URL (auch Name der Datenbank, wenn mehrere Datenbanken vorliegen)
- Benutzername und Kennwort
- Zugangstoken
- HTTPEventCollectorToken

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Splunk JDBC aus.Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen.Gehen Sie dann wie folgt vor:
    
    1. Geben Sie die Server-URL ein.Sie sollten HTTPS verwenden, um sich mit Splunk-Daten zu verbinden.
    2. Geben Sie Ihren Benutzernamen und Ihr Kennwort ein.
    3. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Geben Sie unter Gespeicherte Suche einen gespeicherten Suchnamen in das Textfeld ein, oder wählen Sie eine gespeicherte Suche aus der Liste aus, und ziehen Sie sie oben auf der Datenquellenseite in das Feld.
    3. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.