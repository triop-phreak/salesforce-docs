---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bf228af750f36e4f2a65d5f0e2add3eaed50d669aa93debe448f8d56a63e30c
title: MarkLogic
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36f1c7b3573da04a9fcba9a8aaf5a4e5cda8ff2381ffb8ca3f17ab640250502f
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# MarkLogic

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer MarkLogic-Datenbank und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten
- Portnummer für den ODBC-Serverprozess
- Benutzername und Kennwort
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

Dieser Connector ist für Tableau Desktop auf einem Windows-Computer vorgesehen.

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option MarkLogic aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers für die Datenbank ein, zu der Sie eine Verbindung herstellen möchten.
    2. Geben Sie die Portnummer für den ODBC-Server-Prozess der Datenbank ein, zu der Sie eine Verbindung herstellen möchten.
    3. Geben Sie Ihren Benutzernamen und das Kennwort ein.
    4. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    5. Wählen Sie Anmelden aus.
        
        Falls die Verbindung nicht hergestellt werden kann, sollten Sie überprüfen, ob der Benutzername und das Kennwort richtig sind und die Portnummer die vom Datenbankadministrator konfigurierte MarkLogic-Datenbank korrekt identifiziert. Treten beim Herstellen der Verbindung weiterhin Fehler auf, hat der Computer Probleme beim Finden des Servers. Wenden Sie sich an Ihren Netzwerkadministrator oder Datenbankadministrator.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Schema ein Schema aus, oder suchen Sie über das Textfeld ein Schema nach Namen.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

[Tableau und MarkLogic: Visualisieren unstrukturierter Daten](https://www.tableau.com/de-de/about/blog/tableau-and-marklogic) – Lesen Sie den Tableau-Blog-Beitrag.