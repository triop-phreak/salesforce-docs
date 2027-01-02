---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cfc48ab1205801682924517dab522ae367ec6a30e35e6ba78501ff2b3027b035
title: Microsoft SQL Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f058d5783a740849ad2858ffeabe6e615c339c4cfca993c9347e2e79c7a0d653
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Microsoft SQL Server

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Microsoft SQL Server-Datenbank und das Einrichten der Datenquelle beschrieben.

Hinweis: Verwenden Sie den Microsoft SQL Server-Connector zum Herstellen einer Verbindung zum Microsoft SQL Server Parallel Data Warehouse (PDW), Microsoft Azure Synapse Analytics (zuvor Azure SQL Data Warehouse) oder zur Microsoft Azure SQL-Datenbank.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, zu dem Sie eine Verbindung herstellen möchten
- (Optional) Portnummer, wenn Sie eine Verbindung zu einem nicht standardmäßigen Port herstellen möchten
- (Optional) Datenbankname, wenn eine Verbindung zu einer enthaltenen Datenbank erstellt werden soll
- Authentifizierungsmethode: Windows-Authentifizierung oder Benutzername und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- Soll das Isolationsniveau der Datenbank in Bezug auf "Daten, für die kein Commit ausgeführt wurde, lesen" festgelegt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Microsoft SQL Server aus.Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen.Gehen Sie dann wie folgt vor:
    
    1. Geben Sie den Namen des Servers ein, zu dem Sie eine Verbindung herstellen möchten.
        
        Verwenden Sie zum Herstellen einer Verbindung zu einem nicht standardmäßigen Port beim Eingeben des Servernamens das Format `<server name>, <port number>`.Beispiel: `ExampleServer, 8055`.
    2. (Optional) Geben Sie den Namen einer Datenbank ein, wenn eine Verbindung zu einer enthaltenen Datenbank erstellt werden soll.
    3. Legen Sie fest, wie Sie sich beim Server anmelden möchten.Geben Sie an, ob die Windows-Authentifizierung oder eine bestimmte Benutzername/Kennwort-Kombination verwendet werden soll.Falls der Server kennwortgeschützt ist und Sie sich in keiner Kerberos-Umgebung befinden, müssen Sie Ihren Benutzernamen und das Kennwort eingeben.
        
        Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL erfordern.
    4. Geben Sie an, ob Folgendes durchgeführt werden soll: Daten, für die kein Commit ausgeführt wurde, lesen.Mit dieser Option kann Tableau auf der Isolationsebene ohne Lesezugriff ausgeführt werden.Lange Abfragen aus anderen Transaktionen, einschließlich Extraktaktualisierungen, können die Datenbank blockieren und Tableau-Transaktionen verzögern.Wählen Sie diese Option, damit Abfragen Zeilen lesen dürfen, die von anderen Transaktionen verändert wurden, selbst wenn dafür noch kein Commit ausgeführt wurde. Wird diese Option gelöscht, dann verwendet Tableau das Standard-Isolationsniveau, das von der Datenbank vorgegeben wird.
    5. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    6. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
        
        **Hinweis für Ubuntu-Benutzer**: Wenn beim Herstellen von SSL-Verbindungen auf einer Ubuntu-Distribution Probleme auftreten, müssen Sie möglicherweise die Zertifizierungspfade der Zertifizierungstelle konfigurieren.Weitere Informationen finden Sie unter [Konfigurieren von SSL für JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_ssl_config.htm).
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie in der Dropdown-Liste Datenbank eine Datenbank aus, oder suchen Sie über das Textfeld anhand des Namens nach einer Datenbank.
    3. Wählen Sie unter Tabelle eine Tabelle aus, oder suchen Sie über das Textfeld eine Tabelle nach Namen.
        
        Sie können auch eine gespeicherte Prozedur in der Datenbank angeben.Weiteren Informationen zu gespeicherten Prozeduren und einer Liste mit spezifischen Beschränkungen für SQL-Server-Datenbanken finden Sie unter [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_stored_procedures.htm).
    4. Ziehen Sie die Tabelle oder die gespeicherte Prozedur in den Arbeitsbereich, und wählen Sie dann die Blattregisterkarte aus, um mit der Analyse zu beginnen.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).Sie können mit benutzerdefiniertem SQL auch erweiterte räumliche Analysen in räumlichen Spalten von Microsoft SQL Server durchführen.Weitere Informationen dazu finden Sie unter [Verwenden von benutzerdefiniertem SQL-Code und RAWSQL zum Ausführen der erweiterten räumlichen Analyse](https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_sql.htm#Use).

**Hinweis:** Tableau Desktop unterstützt den TIME-Datentyp von Microsoft SQL Server nicht.Felder dieses Datentyps werden nicht importiert und in Tableau Desktop nicht angezeigt.Felder des TIME-Datentyps werden in Tableau Desktop nicht angezeigt, wenn sie in gespeicherten Prozeduren enthalten sind.Weitere Informationen finden Sie unter [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_stored_procedures.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Herstellen einer Verbindung zu Hochverfügbarkeitsclustern

Wenn Sie eine Verbindung zu einem SQL-Server herstellen, der Teil eines Hochverfügbarkeitsclusters ist, kann es sinnvoll sein, Ihre Verbindung so anzupassen, dass sie den Parameter `MultiSubnetFailover` verwendet.Dieser Parameter kann bei einem Verbindungsverlust helfen, die Verbindung schneller wiederherzustellen. Zu diesem Zweck wird parallel versucht, eine Verbindung zu allen angegebenen IP-Adressen des Servers aufzubauen, bis eine Verbindung zustande kommt.

Erstellen Sie dazu eine TDC-Datei (oder aktualisieren Sie Ihre vorhandene TDC-Datei), um die Verbindungszeichenfolge anzupassen und die verwendeten ODBC-extras-Anpassungen zu verwenden.Sie müssen die folgenden Anpassungen vornehmen:

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

Weitere Informationen zum Konfigurieren dieser Option für Ihre SQL Server-Verbindung finden Sie unter [Anpassen der Verbindungszeichenfolge für native Connectoren](https://help.tableau.com/current/pro/desktop/de-de/connect_string_custom.htm) und [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm).

Weitere Informationen zur Optimierung Ihrer Verbindung zu Hochverfügbarkeitsclustern finden Sie unter [SQL Server Support for High Availability, Disaster Recovery](https://learn.microsoft.com/de-de/sql/relational-databases/native-client/features/sql-server-native-client-support-for-high-availability-disaster-recovery?view=sql-server-ver15) (SQL-Server-Unterstützung für hohe Verfügbarkeit, Notfallwiederherstellung).

**Hinweis**: Bei der Verwendung von ODBC-extras-Anpassungen auf Tableau Server müssen die Parameter (in diesem Fall `MultiSubnetFailover`) zur ODBC-extras-Zulassungsliste hinzugefügt werden.Eine Anleitung dazu finden Sie unter [Anpassen der Verbindungszeichenfolge für native Connectoren](https://help.tableau.com/current/pro/desktop/de-de/connect_string_custom.htm).Tableau Cloud unterstützt diese Treibereigenschaft bereits, wenn eine Arbeitsmappe veröffentlicht wird, die einen TDC von Tableau Desktop enthält.

## Auflösen von "Arbeitsblatt nicht verfügbar"-Fehlermeldung

Wenn Sie eine Arbeitsmappe öffnen, wird möglicherweise die Fehlermeldung "Arbeitsblatt nicht verfügbar" angezeigt, und Sie werden nach dem Auswählen der Option Verbindung bearbeiten aufgefordert, Ihre Anmeldeinformationen einzugeben.Dieser Fehler wird in der Regel in den beiden folgenden Situationen angezeigt:

- Sie haben keinen Zugriff auf eine Datenverbindung, die in der Arbeitsmappe verwendet wird.
- Ihre Anmeldeinformationen sind ungültig, beispielsweise kann Ihr Kennwort abgelaufen sein.

Um das Problem zu lösen, kontrollieren Sie, ob Ihre Anmeldeinformationen korrekt sind.Sind sie korrekt, wenden Sie sich an den Tableau-Administrator, um Zugriff auf die Datenverbindung zu erhalten.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

[Herstellen einer Verbindung mit räumlichen Daten in einer Datenbank](https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_sql.htm)