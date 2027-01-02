---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2c8d41e83564fcc0c37dc8cd2b5dcc3841f44c34c96b942722d0665ebeb69f0
title: ServiceNow
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_servicenow_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_servicenow_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 760ad0082415e139a2d0ad800e2063a9dee18deb1622d1670b876d1df86cc607
description: Connect Tableau to the ServiceNow JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# ServiceNow

In diesem Artikel wird beschrieben, wie Tableau mit dem ServiceNow JDBC-Connector verbunden und die Datenquelle eingerichtet wird.

**Hinweis:** Multi-Faktor-Authentifizierung (MFA) wird von diesem Connector nicht unterstützt.

## Voraussetzungen

Stellen Sie zunächst die folgenden Verbindungsinformationen zusammen:

- Die ServiceNow-Instanz, mit der Sie eine Verbindung herstellen möchten: Cloud-basiert oder lokal
- Benutzername und Kennwort mit entsprechenden Datenzugriffsrechten.

## Herstellen der Verbindung und Einrichten der Datenquelle

### Connector-Installation

Sie können den Connector aus der [Tableau-Erweiterungsgalerie](https://exchange.tableau.com/de-de/products/826) installieren oder indem Sie in Tableau Desktop auf Installieren klicken.

Dieser Connector erfordert ein Plug-in (taco-Datei) und einen Treiber, um mit der Instanz zu kommunizieren. Möglicherweise ist der erforderliche Treiber bereits auf Ihrem Computer installiert. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

1. Starten Sie Tableau und wählen Sie unter Verbinden den Eintrag ServiceNow aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen Ihrer ServiceNow-Instanz, Ihren Benutzernamen und Ihr Kennwort ein.
    2. Wählen Sie Anmelden aus.
    3. Wählen Sie Verbinden aus.  
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie, ob Ihre Anmeldeinformationen korrekt sind. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder ServiceNow-Administrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    
    A.) Wählen Sie unter Tabelle eine Tabelle aus und ziehen Sie sie ganz nach oben in den Arbeitsbereich.
    
    B.) Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.  
    Nachdem Sie die Blattregisterkarte ausgewählt haben, importiert Tableau die Daten durch Erstellen eines Extrakts.
    
    ## Aktualisieren Ihrer Daten
    
    Tableau unterstützt für ServiceNow nur Extraktverbindungen, keine Direktverbindungen. Sie können die Daten aktualisieren, indem Sie den Extrakt neu laden. Inkrementelle Aktualisierungen werden nicht unterstützt. Weitere Informationen finden Sie unter [Aktualisieren von Extrakten](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm). Informationen zu Aktualisierungszeitplänen finden Sie unter [Planen von Extraktaktualisierungen beim Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_schedules.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.