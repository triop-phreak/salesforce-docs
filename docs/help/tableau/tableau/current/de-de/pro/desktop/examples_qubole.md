---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9a20cf9c5945ec97ba214dcbde22395e9199ab725df15e1dafaeb1501efd6a9
title: Qubole Presto (veraltet)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60a4634ec01f70e885508786da713bc2ee2715d25976835013b4c0adf7354de0
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Qubole Presto (veraltet)

In diesem Artikel wird beschrieben, wie Tableau mit Qubole Presto verbunden und die Datenquelle eingerichtet wird.

**Wichtig:** Ab 2026.2 ist der Qubole Presto-Connector veraltet und wird in einer zukünftigen Version eingestellt.Sie können den Connector verwenden, bis er eingestellt wird.Nach der Außerbetriebnahme wird der Connector aus der Tableau-Benutzeroberfläche entfernt, und alle Datenquellen, die den Connector verwenden, funktionieren dann nicht mehr wie erwartet.In der Regel wird ein veralteter Connector 1 bis 2 Versionen, nachdem er veraltet ist, eingestellt.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Endpunkt-Endpunkt-URL basierend auf der Region, in der Sie das Qubole-Konto unterhalten
- Katalogname (Die Voreinstellung ist „hive“)
- Cluster-Beschriftung
- Kennwort (API-Token)
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Qubole Presto aus.Für eine vollständige Liste der Datenverbindungen wählen Sie Mehr unter Mit einem Server.Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Endpunkt ein.
        
        **Hinweis:** Fortgeschrittene Benutzer können zusätzliche Eigenschaften im Feld **Endpunkt** verwenden, z. B.: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Weitere Informationen finden Sie im Abschnitt "Zusätzliche Eigenschaften (Optional)" im Abschnitt [Festlegen der JDBC-Verbindungszeichenfolge](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) auf der Qubole-Website.
    2. Geben Sie den Katalognamen ein.
    3. Geben Sie die Cluster-Beschriftung ein.
    4. Geben Sie das Kennwort ein, das ein API-Token ist.
    5. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    6. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Schema ein Schema aus oder suchen Sie über das Textfeld ein Schema nach Namen.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.