---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 085777e9eda8efaa54c4bc9e28fb0f2e867cd27215b3d869b7ed0b745617bb60
title: Pivotal Greenplum Database
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_greenplum.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_greenplum.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2df59b9f802f9983f036c4b5bb178ae60a5c8727d268e74876a4fff2cc35295
description: Connect Tableau to a Pivotal Greenplum Database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Pivotal Greenplum Database

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Pivotal Greenplum Database-Daten und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten
- Datenbankname
- Benutzername und Kennwort
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Pivotal Greenplum Database aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers für die Datenbank und den Namen der Datenbank ein, zu der Sie eine Verbindung herstellen möchten.
    2. Geben Sie den Benutzernamen und das Kennwort ein.
    3. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    4. Wählen Sie Anmelden aus.
    
    Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie eine Tabelle aus, ziehen Sie sie auf den Arbeitsbereich, und wählen Sie dann die Blattregisterkarte aus, um mit der Analyse zu beginnen.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

### Unterstützung für räumliche Spalten

Mit Tableau können Sie ab Version 2019.2 Verbindungen mit räumlichen Spalten herstellen. Weitere Informationen finden Sie unter [Herstellen einer Verbindung mit räumlichen Daten in einer Datenbank](https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_sql.htm).

Für Pivotal Greenplum Datenbanken mit räumlichen Spalten empfehlen wir, den PostgreSQL-Treiber zu verwenden, der unter Windows standardmäßig mit Tableau Desktop installiert ist. (Tableau verwendet bereits den PostgreSQL-Treiber auf MacOS.) Um den PostgreSQL-Treiber zu verwenden, müssen Sie den Pivotal Greenplum Datenbanktreiber auf Ihrem Windows-Computer deinstallieren, falls er installiert ist.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.