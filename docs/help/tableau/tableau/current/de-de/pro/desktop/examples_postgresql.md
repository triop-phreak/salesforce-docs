---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4232b1cc21b37d1dfa0a734f71d2fe83d951ce30b1e07e47705067238f274845
title: PostgreSQL-Connector – Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2f0df99c10b7d144180c6714a348a5025d32d340d6c9ad874c5236ec99403c4e
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# PostgreSQL

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer PostgreSQL-Datenbank und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Den Namen des Servers, auf dem die Datenbank gehostet wird, zu der die Verbindung hergestellt werden soll
- Datenbankname
- Authentifizierungsmethode: Integrierte Authentifizierung oder Benutzername und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option PostgreSQL aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers für die Datenbank ein, zu der Sie eine Verbindung herstellen möchten.
    2. Geben Sie den Namen der Datenbank ein.
    3. Legen Sie fest, wie Sie sich beim Server anmelden möchten. Geben Sie an, ob die Integrierte Authentifizierung oder eine bestimmte Kombination aus Benutzername und Kennwort verwendet werden soll. Wenn der Server kennwortgeschützt ist und Sie sich nicht in einer Kerberos-Umgebung befinden, müssen Sie den Benutzernamen und das Kennwort eingeben.
        
        **Hinweis:** Wenn Sie einen Mac-Computer verwenden, der nicht korrekt an die Domäne angehängt ist, weiß der Mac-Computer nicht, dass in der Domäne Kerberos verwendet wird, und die Dropdown-Liste Authentifizierung ist nicht verfügbar.
        
        Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL erforderlich.
    4. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    5. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
        
        Mit Tableau können Sie ab Version 2019.2 Verbindungen mit räumlichen Spalten herstellen. Weitere Informationen finden Sie unter [Herstellen einer Verbindung mit räumlichen Daten in einer Datenbank](https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_sql.htm).
    3. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

**Hinweis:** Die Verwendung von [pgBouncer](https://www.pgbouncer.org/config.html) wird nicht empfohlen, da Tableau auf zustandsabhängige Verbindungen angewiesen ist. Wenn Sie pgBouncer mit Tableau verwenden müssen, müssen Sie die folgende Konfiguration vornehmen.

server\_reset\_query=DISCARD ALL (the default)

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.