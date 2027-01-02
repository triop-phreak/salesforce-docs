---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db492e42505cb69c92b5d304a98c6e452215c89ea0b37f6d2d9934aabe88eb48
title: Amazon EMR Hadoop Hive
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_amazonemr.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_amazonemr.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80ba61e576357a6f55c93cafc40b1e832e3bcd8b2a7b10c88ce87ff598584784
description: Connect Tableau to an Amazon EMR Hadoop Hive database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Amazon EMR Hadoop Hive

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Amazon EMR (Elastic MapReduce) Hadoop Hive-Datenbank und das Einrichten der Datenquelle beschrieben.

> [!WARNING]
> 
> **Wichtig:** Ab Version 2026.1 ist dieser Connector nicht mehr in Tableau Cloud für Direktverbindungen oder die Webdokumenterstellung verfügbar. Wir empfehlen die Verwendung von Tableau Bridge, wenn Sie Amazon EMR Hadoop Hive-Daten in Tableau Cloud verwenden müssen.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten, und die Portnummer
- Authentifizierungsmethode:
    
    - Keine Authentifizierung
    - Kerberos
    - Benutzername
    - Benutzername und Kennwort
    - Microsoft Azure HDInsight-Dienst (ab Version 10.2.1)
- Die Transportoptionen sind abhängig von der ausgewählten Authentifizierungsmethode und können Folgendes umfassen:
    
    - Binär
    - SASL
    - HTTP
- Die Anmeldedaten sind abhängig von der ausgewählten Authentifizierungsmethode und können Folgendes umfassen:
    
    - Benutzername
    - Kennwort
    - Bereich
    - Host-FQDN
    - Dienstname
    - HTTP-Pfad
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

Hinweis: Stellen Sie sicher, dass Sie die neuesten verfügbaren Treiber verwenden. Informationen zum Abrufen der neuesten Treiber finden Sie unter [Amazon EMR Hadoop Hive](http://www.tableau.com/de-de/support/drivers#awshadoophive) auf der Seite "Tableau-Treiber herunterladen".

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Amazon EMR Hadoop Hive aus. Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen. Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Host-Servers der Datenbank und die zu verwendende Portnummer ein.
    2. Wählen Sie in der Dropdown-Liste Authentifizierung die gewünschte Authentifizierungsmethode aus. Welche Informationen Sie bereitstellen müssen, ist abhängig von der gewählten Authentifizierungsmethode.
    3. Sofern die Dropdown-Liste Transportverfügbar ist, wählen Sie den gewünschten Transporttyp aus.
    4. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    5. Wählen Sie Anmelden aus.
        
        Wählen Sie beim Herstellen einer Verbindung mit einem SSL-Server die Option SSL erfordern aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor: 
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie das Symbol für die Suche aus der Dropdown-Liste Schema aus, oder geben Sie den Namen des Schemas in das Textfeld ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann das Schema aus.
    3. Wählen Sie das Symbol für die Suche aus dem Textfeld Tabelle, oder geben Sie den Tabellennamen ein, wählen Sie das Symbol für die Suche, und wählen Sie dann die Tabelle aus.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
    
    Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Arbeiten mit Hadoop Hive-Daten

### Arbeiten mit Datum/Uhrzeit

Tableau bietet standardmäßige Unterstützung für die Typen "TIMESTAMP" und "DATE". Wenn Sie jedoch die Datums- und Uhrzeitdaten als Zeichenfolge in Hive speichern, muss das ISO-Format (JJJJ-MM-TT) verwendet werden. Sie können ein berechnetes Feld erstellen, das die Funktionen "DATEPARSE" oder "DATE" zum Konvertieren einer Zeichenfolge in ein Datums- oder Uhrzeitformat verwendet. Verwenden Sie die Funktion "DATEPARSE()" bei der Arbeit mit Extrakten und ansonsten die Funktion "DATE()". Weitere Informationen finden Sie unter [Datumsfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_date.htm).

Weitere Informationen zu Hive-Datentypen finden Sie auf der Apache Hive-Website im Bereich zu [Datumsangaben](https://cwiki.apache.org/confluence/display/Hive/Languagemanual+Types#LanguageManualTypes-date).

### NULL-Wert zurückgegeben

Ein NULL-Wert wird zurückgegeben, wenn Sie in Tableau 9.0.1 und höher und 8.3.5 und höheren 8.3.x-Versionen eine Arbeitsmappe öffnen, die in einer früheren Version erstellt wurde und als Zeichenfolgen gespeicherte Datums- und Uhrzeitdaten in einem von Hive nicht unterstützten Format enthält. Um dieses Problem zu beheben, ändern Sie den Feldtyp zurück in Zeichenfolge und erstellen ein berechnetes Feld mithilfe der Funktionen "DATEPARSE()" oder "DATE()" zum Umwandeln des Datums. Verwenden Sie die Funktion "DATEPARSE()" bei der Arbeit mit Extrakten und ansonsten die Funktion "DATE()".

### Einschränkungen bei hoher Latenz

Hive ist ein stapelverarbeitungsorientiertes System, das noch nicht in der Lage ist, einfache Anfragen innerhalb kürzester Zeit zu beantworten. Diese Einschränkung erschwert die Untersuchung eines neuen Datensatzes oder eines Experiments mit berechneten Feldern. Einige der neueren SQL-on-Hadoop-Technologien (z. B. Impala von Cloudera und das Stringer-Projekt von Hortonworks) wurden konzipiert, um dieser Einschränkung zu begegnen.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.