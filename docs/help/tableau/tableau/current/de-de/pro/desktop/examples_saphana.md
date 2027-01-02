---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 910f5a7a960e427e0d6dbf22d4ef198026fcb2d54f476edf66d35fd76d2a8c45
title: SAP HANA
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cca4aff6540ffa70711101a6b0960995426e40727113b240a16e5687905c893
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# SAP HANA

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer SAP HANA-Datenbank und das Einrichten der Datenquelle beschrieben.

**Hinweis:** Dieser Connector nutzt JDBC-Treiber für Mac, Linux und Windows.Verwenden Sie den JDBC-Treiber der Version 2.7.15 (oder höher), um Verbindungsprobleme zu vermeiden.

## Voraussetzungen

Stellen Sie zunächst diese Verbindungsinformationen zusammen:

- Möchten Sie eine Verbindung mit einem oder mehreren Knoten herstellen?
    - Ein Knoten: Name und Portnummer des Datenbankservers.
    - Mehrere Knoten: Name des Datenbankservers, Hostname und Portnummern.

- Authentifizierung:
    - Windows-Authentifizierung (nur Windows)
    - Kerberos (nur Mac)
    - Benutzername und Kennwort
    - OAuth 2.0/OIDC.Weitere Informationen zur Konfiguration finden Sie unter [Konfigurieren von externem OAuth für SAP HANA](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_hana.htm).
- Soll eine Verbindung zu einem SSL-Server hergestellt werden?
- (Optional) Initiale SQL-Anweisung, die jedes Mal ausgeführt wird, wenn Tableau eine Verbindung herstellt

### Treiber erforderlich

Damit dieser Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Wenn der Treiber nicht auf Ihrem Computer installiert ist, wird in Tableau eine Meldung im Verbindungsdialogfeld angezeigt, die einen Link zu der Seite [Treiber herunterladen](https://www.tableau.com/de-de/support/drivers) enthält. Dort finden Sie Treiber-Links und Installationsanweisungen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option SAP HANA aus.
    
    1. Wählen Sie den Verbindungstyp aus:
        
        - Ein Knoten: Geben Sie den Namen des Servers ein, auf dem sich die Datenbank befindet, zu der Sie eine Verbindung herstellen möchten, und bei Verwendung eines nicht standardmäßigen Ports die Portnummer.
        - Mehrere Knoten: Geben Sie den Hostnamen und die Portnummer von jedem Server ein, getrennt durch ein Komma.Beispiel:
            
            `host1:30015,host2:30015,host3:30015`.
    2. Wählen Sie aus, wie Sie sich beim Server anmelden möchten:
        
        **Windows**:
        
        - Wählen Sie die Option Windows-Authentifizierung verwenden aus, wenn Ihre Umgebung Single Sign-on (SSO, Einmaliges Anmelden) unterstützt.
        - Wählen Sie Spezifischen Benutzernamen und spezifisches Kennwort verwenden aus, wenn der Server kennwortgeschützt ist. Wenn Sie sich nicht in einer Kerberos-Umgebung befinden, müssen Sie den Benutzernamen und das Kennwort eingeben.
        - Wählen Sie Mit OAuth anmelden aus, um mithilfe von OAuth 2.0/OIDC die Identität von einem externen IdP für HANA zusammenzufassen, und wählen Sie den von Ihnen konfigurierten OAuth-Anbieter aus.Weitere Informationen zur Konfiguration finden Sie unter [Konfigurieren von externem OAuth für SAP HANA](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_hana.htm).
        
        **Mac:**
        
        - Wählen Kerberos aus.
        - Wählen Sie die Option Spezifischen Benutzernamen und spezifisches Kennwort verwenden aus.
        - Wählen Sie Mit OAuth anmelden aus, um mithilfe von OAuth 2.0/OIDC die Identität von einem externen IdP für HANA zusammenzufassen, und wählen Sie den von Ihnen konfigurierten OAuth-Anbieter aus.Weitere Informationen zur Konfiguration finden Sie unter [Konfigurieren von externem OAuth für SAP HANA](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_hana.htm).
    3. Wählen Sie beim Herstellen einer Verbindung mit einem SSL-Server die Option SSL anfordern aus.
    4. (Optional) Wählen Sie SQL-Anfangsdaten aus, um einen SQL-Befehl festzulegen, der zu Beginn jeder Verbindung ausgeführt wird, z. B. wenn Sie eine Arbeitsmappe öffnen, einen Extrakt aktualisieren, sich bei Tableau Server anmelden oder Inhalte in Tableau Server veröffentlichen. Weitere Informationen finden Sie unter [Ausführen von initialen SQL-Befehlen](https://help.tableau.com/current/pro/desktop/de-de/connect_basic_initialsql.htm).
    5. Wählen Sie Anmelden aus.
        
        Wenn Tableau keine Verbindung herstellen kann, überprüfen Sie die Richtigkeit Ihrer Anmeldeinformationen. Falls Sie weiterhin keine Verbindung herstellen können, kann der Computer den Server nicht finden. Wenden Sie sich an Ihren Netzwerk- oder Datenbank-Administrator, um weitere Unterstützung zu erhalten.
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie das Symbol für die Suche aus der Dropdown-Liste Schema aus, oder geben Sie den Namen des Schemas in das Textfeld ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann das Schema aus.
    3. Wählen Sie das Symbol für die Suche aus dem Textfeld Tabelle aus, oder geben Sie den Tabellennamen ein, wählen Sie das Symbol für die Suche aus, und wählen Sie dann die Tabelle aus.
        
        Tableau Desktop unterstützt auch das Herstellen von Verbindungen zu SAP HANA-Tabellenfunktionen, die im linken Bereich der Datenquellenseite unter Gespeicherte Prozeduren angezeigt werden.
    4. Ziehen Sie die Tabelle in den Arbeitsbereich, und klicken Sie dann auf die Blattregisterkarte, um Ihre Analyse zu starten.
        
        Die Standardanzeige sind Spaltenbeschriftungen.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/pro/desktop/de-de/customsql.htm).
        
        Hinweis: Wenn Sie eine Selbstverknüpfung mit einer analytischen Ansicht erstellen und eine der Tabellen Variablen enthält, stellen Sie sicher, dass sich die Tabelle mit den Variablen auf der linken Seite befindet.Andernfalls kann es sein, dass durch die Verknüpfung nicht die gewünschten Ergebnisse zurückgegeben werden.

## Anmelden bei einem Mac

Bei Verwendung von Tableau Desktop auf einem Mac: Verwenden Sie beim Eingeben des Servernamens für die Verbindung einen vollständig qualifizierten Domänennamen (z. B. „mydb.test.ourdomain.lan“) anstelle eines relativen Domänennamens (z. B. „mydb“ oder „mydb.test“).

Alternativ können Sie die Domäne der Liste der Suchdomänen für den Mac-Computer hinzufügen, sodass Sie zur Herstellung einer Verbindung nur den Servernamen angeben müssen. Zum Aktualisieren der Liste der Suchdomänen gehen Sie zu System-Voreinstellungen > Netzwerk > Erweitert, und öffnen Sie dann die Registerkarte DNS.

## Konvertieren einer SAP HANA-Ebenen-Hierarchie in eine Benutzerhierarchie

Wenn Sie eine SAP HANA-Datenquelle oder -Arbeitsmappe erstellen, können Sie Ihre eigene Hierarchie für die Verwendung in Tableau erstellen.Tableau unterstützt in SAP HANA erstellte Ebenenhierarchien ab Version 2019.4.Wenn Sie Tableau mit einer SAP HANA-Berechnungsansicht mit einer Ebenenhierarchie verbinden, wird die Struktur der SAP HANA-Ebenenhierarchie im Datenbereich angezeigt.Wenn Sie die SAP HANA-Hierarchie in Tableau ändern möchten, müssen Sie die SAP HANA-Ebenenhierarchie in eine Benutzerhierarchie konvertieren.

> [!WARNING]
> 
> **Warnung:** Wenn Sie eine SAP HANA-Ebenenhierarchie in eine Benutzerhierarchie konvertiert haben, können Sie sie nicht mehr umkehren.Wenn Sie die SAP HANA-Ebenenhierarchie anstelle der Benutzerhierarchie verwenden möchten, müssen Sie von vorne beginnen.

Führen Sie die folgenden Schritte durch, um in eine Benutzerhierarchie zu konvertieren:

1. Wählen Sie im Datenbereich die Hierarchie aus.
2. Wählen Sie im Dropdown-Menü die Option In Benutzerhierarchie konvertieren aus.

![Gruppe von Dimensionsfeldern mit einer Option zum Konvertieren in eine Benutzerhierarchie.](/tableau/current/de-de/pro/desktop/de-de/Img/sap_hana_hierarchy.png)

## Anpassen von JDBC-Verbindungen

Auf Mac und Linux verwendet SAP HANA eine JDBC-Verbindung.Sie können die JDBC-Verbindung mithilfe einer .properties-Datei anpassen.Weitere Informationen finden Sie unter [Anpassen von JDBC-Verbindungen mithilfe einer PROPERTIES-Datei](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) in der Tableau-Community.

## Installieren von vertrauenswürdigen SSL-Zertifikaten auf einem Mac

Wenn Sie SSL/TLS zur Verschlüsselung der Kommunikation zwischen Tableau Desktop und Ihrer Datenbank verwenden wollen, müssen Sie Zertifikate zum Java-Zertifikatsvertrauensspeicher hinzufügen.Dies ist erforderlich, wenn Ihre Datenbank selbst signierte Zertifikate verwendet.Führen Sie die folgenden Schritte aus, um Tableau Desktop über SSL/TLS mit Ihrer Datenbank zu verbinden:

1. Starten Sie die Anwendung Terminal und navigieren Sie zu Ihrem Java Home-Verzeichnis.Dieses befindet sich unter /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home, sofern Sie nicht das JDK installiert oder die Umgebungsvariable JAVA\_HOME gesetzt haben.
2. Führen Sie den folgenden Befehl aus:
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**Hinweis:** Ab Tableau Version 2020.2 können Sie ein benutzerdefiniertes Zertifikat in den "System"-Keychain importieren.Weitere Informationen finden Sie unter [Einseitiges SSL für JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_ssl_config.htm).

## Auswählen von Variablen und Eingabeparametern

Wenn die verwendete Tabelle erforderliche oder optionale Variablen oder Parameter enthält, wird das Dialogfeld für Variablen und Eingabeparameter geöffnet.In Tableau Prep müssen Sie diese Daten im Eingabeschritt im Abschnitt Variablen und Parameter auf der Registerkarte Einstellungen eingeben, um diese Werte festzulegen.Weitere Informationen finden Sie unter „Verbinden mit SAP HANA-Daten“ in [Herstellen einer Verbindung zu Daten](https://help.tableau.com/current/prep/de-de/prep_connect.htm#herstellen-einer-verbindung-%C3%BCber-integrierte-connectoren-f%C3%BCr-bekannte-datentypen).

![Fenster zum Eingeben von Variablen- und Parameterwerten bzw. zum Hinzufügen einer neuen Variable.](/tableau/current/de-de/pro/desktop/de-de/Img/example_variables_input_parameters.png)

- Die erforderlichen Variablen und Parameter werden mit ihrem aktuellen Wert oder mit **\*Erforderlich** angezeigt.
- Die optionalen Variablen und Parameter werden mit ihrem aktuellen Wert oder leer angezeigt.
- Soll beim Öffnen der Arbeitsmappe eine Eingabeaufforderung für die Variable angezeigt werden, aktivieren Sie das Kontrollkästchen Eingabeaufforderung.

Wählen Sie eine Variable oder einen Parameter und danach einen zugehörigen Wert aus bzw. geben diesen ein.Wiederholen Sie den Vorgang für alle erforderlichen Werte sowie für sämtliche optionalen Werte, und wählen Sie dann **OK** aus.

Hinweis: Sie können SQL-Abfrage-basierte SAP HANA-Eingabeaufforderungen verwenden.

## Unterstützung für SAP HANA Single Sign-On (SSO)

Sie können auf Daten zugreifen, Datenquellen veröffentlichen und Arbeitsmappen auf Tableau Server veröffentlichen, ohne Ihren Benutzernamen und Ihr Kennwort erneut eingeben zu müssen, indem Sie SAP HANA für die Unterstützung von Single Sign-On (SSO) konfigurieren.Um SSO verwenden zu können, müssen Sie Datenquellen und Arbeitsmappen in Tableau Server mit Authentifizierung mit den Anmeldeinformationen des Viewers veröffentlichen.Um die Authentifizierung mit den Anmeldeinformationen des Viewers zu aktivieren, müssen Sie eine Verbindung mit SAP HANA über die Windows-Authentifizierung auf einem Windows-Computer oder Kerberos auf einem Mac herstellen.Weitere Informationen finden Sie unter [Veröffentlichen auf dem Server](#hana_publish_sso).

- Tableau Desktop erfordert SAP HANA-Treiberversion 1.00.85 oder höher.
- Sie müssen Tableau Server so einrichten, dass SSO für SAP HANA unterstützt wird.Weitere Informationen finden Sie in der Tableau Server-Hilfe unter [Konfigurieren von SAP HANA für Single Sign-On](https://help.tableau.com/current/server/de-de/help.htm#config_sap_hana_sso.htm "SAP HANA-SSO").

### Anmelden beim Server

Sie können sich beim SAP HANA-Server anmelden, indem Sie den Servernamen eingeben.Oder Sie können Windows-Authentifizierung verwenden auf einem Windows-Computer oder Kerberos auf einem Mac auswählen.Wählen Sie zum Abschluss Anmelden aus.

### Veröffentlichen auf dem Server

Sie müssen keine Anmeldeinformationen eingeben, um auf eine Datenquelle oder eine Arbeitsmappe zuzugreifen, wenn Sie diese mit aktiviertem SSO auf Tableau Server veröffentlichen.Führen Sie die folgenden Schritte aus, um SSO zu aktivieren, wenn Sie eine Datenquelle oder Arbeitsmappe auf Tableau Server veröffentlichen:

1. Wählen Sie Server > Datenquelle veröffentlichen oder Server > Arbeitsmappe veröffentlichen aus.
2. Wählen Sie unter **Datenquellen**Bearbeiten aus.
3. Gehen Sie im Dialogfeld "Datenquellen verwalten" wie folgt vor:
    
    - Wählen Sie den Veröffentlichungstyp: In Arbeitsmappe eingebettet oder Unabhängig veröffentlicht.
    - Wählen Sie für die Authentifizierung die Option Viewer-Anmeldeinformationen (Betrachter-Anmeldeinformationen).
4. Wählen Sie Veröffentlichen aus.

## Aktualisieren von HANA-Extrakten bei Verwendung von SSO

Sie können die Extraktaktualisierung mit dem Dienstprogramm "Tableau-Datenextraktion" automatisieren.Der folgende Befehl aktualisiert zum Beispiel einen veröffentlichten SAP HANA-Extrakt mit dem Namen "mydatasource".Dieser Befehl enthält folgende Informationen:

- Den Namen von Tableau Server
- Den Namen der zu aktualisierenden Datenquelle

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

Weitere Informationen zum Dienstprogramm finden Sie unter [Befehlszeilenprogramm für die Tableau-Datenextraktion](https://help.tableau.com/current/pro/desktop/de-de/extracting_TDE.htm).

## Leistungstipps

### Verwenden der Spaltenmetadatensammlung

Tableau unterstützt die Sammlung von Spaltenmetadaten, was die Ladezeit für einige Ansichten verbessern kann.

Wenn Tableau die Spaltenmetadaten für eine Tabelle oder Ansicht liest, wird standardmäßig eine vorbereitete Abfrage für die Tabelle verwendet.

**Hinweis:** Die Sammlung von Spaltenmetadaten ist in der Regel die genaueste Option, aber die Verarbeitung kann länger dauern.

Sie können vorbereitete Abfragemetadaten mithilfe einer TDC-Datei deaktivieren.Wenn Sie die Sammlung von Spaltenmetadaten verwenden, nutzt Tableau die ODBC-API "SQLColumns".Obwohl diese Methode schneller ist, ist sie möglicherweise nicht so genau.Verwenden Sie diese Option mit Bedacht und nur dann, wenn sie ein guter Ansatz für Ihre Daten zu sein scheint.Verwenden Sie die folgenden Funktionen, um Spaltenmetadaten über "SQLColumns" zu aktivieren:

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**Hinweis:** Um diese Funktionen auf temporäre Tabellen anzuwenden, müssen Sie Tableau Server 2019.3.6 oder höher installieren.

### TDC-Beispiel für SAP HANA

Ihre TDC-Datei sollte wie im folgenden Beispiel aussehen.

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

Weitere Informationen zur Verwendung von TDC-Dateien finden Sie unter "Erstellen einer TDC-Datei" unter dem Thema [Anpassen und Optimieren von ODBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/odbc_customize.htm).

> [!IMPORTANT]
> 
> **Wichtig:** Stellen Sie sicher, dass "include enabled='true'" in der Zeile "connection-customization" vorhanden ist.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

- [Konfigurieren von externem OAuth für SAP HANA](https://help.tableau.com/current/pro/desktop/de-de/config_oauth_hana.htm) - Konfigurieren Sie Ihre Verbindung für die Verwendung eines externen IdP.
- [Konfigurieren von SSL für JDBC-Verbindungen](https://help.tableau.com/current/pro/desktop/de-de/jdbc_ssl_config.htm): Allgemeine Informationen zur Installation vertrauenswürdiger SSL-Zertifikate für JDBC-Verbindungen.
- [Customize SAP HANA Connections to Enable SAML Encryption](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption) (Anpassen von SAP HANA-Verbindungen zum Aktivieren der SAML-Verschlüsselung): Artikel zum Aktivieren der Verschlüsselung durch Erstellen einer TDC-Datei.
- [Tableau und JDBC](https://help.tableau.com/current/pro/desktop/de-de/jdbc_tableau.htm): Tipps zur Verwendung und Fehlerbehebung von JDBC-Treibern für Tableau.
- [Anpassen und Optimieren einer Verbindung](https://help.tableau.com/current/pro/desktop/de-de/connect_customize.htm): Dieses Thema beschreibt, wie Verbindungen mithilfe von TDC- und PROPERTIES-Dateien angepasst werden können.
- [Verwenden einer TDC-Datei mit Tableau Server](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=de-de): Tableau Knowledge Base-Artikel über die Verwendung einer TDC-Datei mit Tableau Server.

## Andere Artikel in diesem Abschnitt