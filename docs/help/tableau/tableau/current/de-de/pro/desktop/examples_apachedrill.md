---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07444c0356605f5f4194a1dfaf0e044b1d64f52fa2b87105a9a0ecff72f2da4a
title: Apache Drill
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89b65f4a7224e7169f9da635df8d70112acbb38552afb9ca3e7e82b93886e593
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Apache Drill

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und Apache Drill-Daten und das Einrichten der Datenquelle beschrieben.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Typ der Verbindung:
    
    - Direkt: Servername
    - Zookeeper: Quorum und Cluster-ID
- Authentifizierung:
    
    - Keine Authentifizierung
    - Benutzername und Kennwort

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Apache Drill aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Wählen Sie die Verbindungsmethode aus:
        
        - Direkt – Geben Sie den Server\-Namen ein.
        - Zookeeper – Geben Sie das Quorum und die Cluster-ID ein.
    2. Wählen Sie die Methode zur Authentifizierung aus:
        
        - Keine Authentifizierung
        - Benutzername und Kennwort – Geben Sie den Benutzernamen und das Kennwort ein.
    3. Wählen Sie Anmelden aus.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie unter Schema ein Schema aus der Dropdown-Liste.
    3. Wählen Sie unter Tabelle eine Tabelle aus und ziehen Sie sie in den Arbeitsbereich.
        
        Weitere Informationen zum Herstellen einer Verbindung zu mehr als einer Tabelle finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm).
    4. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.