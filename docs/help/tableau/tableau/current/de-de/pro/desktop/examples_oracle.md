---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 786172fde90f713b958d8df003b2ad02e43ca6e2c3a2f9689c1360ada76c6323
title: Oracle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_oracle.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_oracle.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b2ec788a8fdabaf49b49002cd3315132913ec3f92ab30197c03eac6f0c74d05
description: Connect Tableau to an Oracle database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Oracle

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer Oracle-Datenbank und das Einrichten der Datenquelle beschrieben.

**Hinweis:** Wenn Sie ab Tableau 2020.2 eine Datenquelle oder Arbeitsmappe mit net\_service\_names in Tableau Server veröffentlichen möchten, lesen Sie die im Knowledge Base-Artikel unter [Festlegen einer Oracle-Verbindung für die Verwendung von TNSNames.ora oder LDAP.ora](https://kb.tableau.com/articles/howto/setting-an-oracle-connection-to-use-tnsnames-ora-or-ldap-ora?lang=de-de) beschriebenen Änderungen.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Name des Servers, auf dem die Datenbank gehostet wird, zu der Sie eine Verbindung herstellen möchten, und der Oracle-Dienstname und -Port oder der TNS-Name
- Authentifizierungsmethode: Integrierte Authentifizierung oder Benutzername und Kennwort
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?Sie müssen den Oracle-Client konfigurieren, bevor Sie SSL mit Tableau verwenden können.
    
    Lesen Sie bei Verwendung von Version 2020.2 oder höher ["SSL erfordern" für Oracle JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_oracle_ssl_config.htm).
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

### Vergleich von JDBC-Treiber und OCI-Treiber

Ab Version 2020.2 empfiehlt Tableau, den JDBC-Treiber (verfügbar auf der Seite [Treiber-Download](https://www.tableau.com/de-de/support/drivers)) mit diesem Connector zu verwenden. Der neuere JDBC-Treiber behebt einige Einschränkungen, die mit dem OCI-Treiber einhergehen, wie zum Beispiel keine räumliche Unterstützung oder Kerberos-Delegierung unter Linux.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option Oracle aus.Eine umfassende Liste der Datenverbindungen wird angezeigt, wenn Sie unter Mit einem Server die Option Mehr auswählen.Gehen Sie dann wie folgt vor:

1. Geben Sie den Servernamen oder TNS-Namen ein.
    
    - Wenn Sie den Servernamen eingeben, müssen Sie den Oracle-Dienstnamen und die Portnummer eingeben.
        
        **Hinweis:** Öffnen Sie zum Suchen des richtigen Dienstnamens die Datei "tnsnames.ora" (befindet sich standardmäßig im Verzeichnis "ORACLE\_HOME/network/admin"), und suchen Sie nach dem Abschnitt **net\_service\_name**.Verwenden Sie den für **service\_name** aufgelisteten Wert.
    - Geben Sie **nicht** den Oracle-Dienstnamen und die Portnummer ein, wenn Sie den TNS-Namen eingeben.
2. Legen Sie fest, wie Sie sich beim Server anmelden möchten.Geben Sie an, ob die integrierte Authentifizierung oder eine bestimmte Benutzername/Kennwort-Kombination verwendet werden soll.
    
    Aktivieren Sie beim Herstellen einer Verbindung mit einem SSL-Server das Kontrollkästchen SSL anfordern.
3. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
4. Wählen Sie Anmelden aus.
    
    Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.

3. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie aus der Dropdown-Liste Schema das Suchsymbol aus, oder geben Sie den Schemanamen in das Textfeld ein, und wählen Sie dann das Suchsymbol aus. Wählen Sie anschließend das Schema aus.Hinweis: Bei der Suche wird die Groß-/Kleinschreibung berücksichtigt.
    3. Wählen Sie unter Tabelle das Suchsymbol aus, oder geben Sie den Tabellennamen ein, wählen Sie dann das Suchsymbol aus, und wählen Sie dann die Tabelle aus.
        
        Hinweis: Bei der Suche wird die Groß-/Kleinschreibung berücksichtigt.
        
        Tableau Desktop unterstützt auch das Herstellen von Verbindungen zu Oracle-Tabellenfunktionen, die im linken Bereich der Datenquellenseite unter Gespeicherte Prozeduren angezeigt werden.
        
        Ab Tableau-Version 2020.2 können Sie Verbindungen mit räumlichen Spalten herstellen.Weitere Informationen finden Sie unter [Herstellen einer Verbindung mit räumlichen Daten in einer Datenbank](https://help.tableau.com/current/pro/desktop/de-de/maps_spatial_sql.htm).
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Verwenden von Net Services-Definitionen in Tableau

Um Ihre Net Services in Tableau verwenden zu können, müssen Sie entweder `TNS_ADMIN` oder `ORACLE_HOME` als Umgebungsvariable festlegen.Zum Festlegen von `TNS_ADMIN` als Umgebungsvariable verwenden Sie den vollständigen Pfad des Verzeichnisses, das die Datei `tnsnames.ora` enthält.Zum Festlegen von `ORACLE_HOME` als Umgebungsvariable verwenden Sie den Pfad zum Oracle-Hauptverzeichnis.

## Migrieren der Arbeitsmappe vom Oracle OCI-Connector zum Oracle JDBC-Connector

Wenn Sie eine Arbeitsmappe mit dem Oracle OCI-Connector mit SSL erstellen und später versuchen, sie mit dem JDBC-basierten Oracle-Connector zu öffnen, kann Tableau das entsprechende SSL-Zertifikat nicht finden.

#### So migrieren Sie eine Arbeitsmappe:

1. Konvertieren Sie das Zertifikat aus dem PKCS12-Format (verwendet von Oracle Wallet) in das JKS-Format.Verwenden Sie diesen Befehl:
    
    keytool -importkeystore -srckeystore PFX\_P12\_FILE\_NAME -srcstoretype pkcs12 -srcstorepass PFX\_P12\_FILE -srcalias SOURCE\_ALIAS -destkeystore KEYSTORE\_FILE -deststoretype jks -deststorepass PASSWORD -destalias ALIAS\_NAME
2. Ändern Sie "oracle.properties", um diese Verbindung wie folgt anzupassen:
    
    javax.net.ssl.trustStore = <neuer JKS-Dateipfad>  
    javax.net.ssl.trustStoreType = JKS  
    javax.net.ssl.trustStorePassword = <neues JKS-Dateikennwort>

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [Tableau und JDBC](https://help.tableau.com/current/pro/desktop/de-de/jdbc_tableau.htm) – Hier finden Sie Tipps zur Verwendung und Fehlerbehebung von JDBC-Treibern für Tableau.
- ["SSL erfordern" für Oracle JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_oracle_ssl_config.htm): Fügen Sie Ihrer Oracle JDBC-Verbindung vertrauenswürdige SSL-Zertifikate hinzu.
- [Beheben von Oracle-Verbindungsfehlern](https://kb.tableau.com/articles/Issue/troubleshooting-oracle-connection-errors?lang=de-de) – Lesen Sie den Tableau Knowledge Base-Artikel zur Fehlerbehebung.