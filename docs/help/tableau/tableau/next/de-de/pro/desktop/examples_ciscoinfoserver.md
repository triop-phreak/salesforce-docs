---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb5c2cab58f99f27b390ba6cdc8ed1b450f2fba7ea17b060c087125d9f8fa9f3
title: TIBCO-Datenvirtualisierung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 308ba15bcec9facaa81ea18b9d9e02fb1229276872be26b322ad6757d0acbd46
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# TIBCO-Datenvirtualisierung

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer virtuellen TIBCO-Datenvirtualisierungsdatenbank (zuvor als Cisco-Informationsserver-Datenbank bezeichnet) und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Daten gehostet werden, zu denen Sie eine Verbindung herstellen möchten
- (Optional) Domänenname
- Datenquellenname
- Authentifizierungsmethode: Windows-Authentifizierung, Kerberos oder Benutzername und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option TIBCO-Datenvirtualisierung aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers für die Daten ein, zu denen Sie eine Verbindung herstellen möchten.
    2. (Optional) Geben Sie den Namen der Domäne ein.
    3. Geben Sie den Namen der Datenquelle ein, zu der Sie eine Verbindung herstellen möchten.
    4. Legen Sie fest, wie Sie sich beim Server anmelden möchten. Geben Sie an, ob die Windows-Authentifizierung, Kerberos oder eine Benutzername/Kennwort-Kombination verwendet werden soll.
        
        Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL erfordern.
    5. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/v0.0/pro/desktop/de-de/connect_basic_initialsql.htm).
    6. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie den Katalog aus der Dropdown-Liste Katalog aus, oder geben Sie den Katalognamen in das Textfeld ein.
    3. Wählen Sie das Schema aus der Dropdown-Liste Schema aus, oder geben Sie den Namen des Schemas in das Textfeld ein.
    4. Wählen Sie die Tabelle aus der Dropdown-Liste Tabelle aus, oder geben Sie den Namen der Tabelle in das Textfeld ein.
    5. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/v0.0/pro/desktop/de-de/customsql.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/v0.0/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/v0.0/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.