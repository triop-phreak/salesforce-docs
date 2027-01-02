---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c1f0985161de59b5bc488730759acd896036f192e855433ba60bd562809badd
title: Konnektivität mit Bridge
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/de-de/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c597c828930aecf828bcdadc854f1b39ff9eed6383d5ab2dd9cbc0e984be0f28
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Konnektivität mit Bridge

Wenn Datenquellen oder virtuelle Verbindungen eine Verbindung zu privaten Netzwerkdaten herstellen, die Tableau Cloud nicht direkt erreichen kann, wird Tableau Bridge verwendet, um die Konnektivität zu ermöglichen.

## Verbindungstypen

Tableau Bridge unterstützt am Standort vorgehaltene Daten oder Daten in einer virtuellen Cloud, die sich hinter der Firewall befinden. Die Daten können aus CSV-Dateien in Ihrem privaten Netzwerk bis hin zu in einem Data Warehouse gespeicherten Daten reichen.

Für Cloud-Daten, auf die Tableau Cloud direkt zugreifen kann, ist die direkte Einrichtung von Aktualisierungszeitplänen in Tableau Cloud fast immer die bessere Wahl. So könnten Sie eine Verbindung zu einer MySQL-Datenbank herstellen, die auf einer Cloud-Plattform gehostet wird. In einem solchen Szenario können Sie einen Aktualisierungszeitplan für Extrakte einrichten, die direkt mit Tableau Cloud eine Verbindung zu diesem Datentyp herstellen.

**Extraktaktualisierungen**

Wenn Datenquellen oder virtuelle Verbindungen Extrakte verwenden, um eine Verbindung mit privaten Netzwerkdaten herzustellen, kann Bridge eingesetzt werden, um geplante Aktualisierungen dieser Extrakte durchzuführen. Aktualisierungen können in den meisten Fällen vom Inhaltsbesitzer als Teil des Veröffentlichungsprozesses geplant werden. Informationen zu den Anforderungen für Extraktaktualisierungen finden Sie unter [Zusätzliche Anforderungen für Extraktverbindungen](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#conn_extract).

**Direktverbindungen**

Bridge unterstützt Datenquellen oder virtuelle Verbindungen mit Direktverbindungen zu privaten Netzwerkdaten mithilfe einer Funktion, die als "Live-Abfragen" bezeichnet wird. Wenn der Inhaltsbesitzer eine Datenquelle oder virtuelle Verbindung veröffentlicht, die eine Direktverbindung zu Daten nutzt, und Tableau Cloud erkennt, dass diese nicht direkt erreicht werden können, setzt es automatisch Live-Abfragen ein. Informationen zu Anforderungen für Live-Abfragen finden Sie unter [Zusätzliche Anforderungen für Direktverbindungen](https://help.tableau.com/current/online/de-de/to_bridge_client.htm#conn_live).

- Für manche Cloud-Datenquellen unterstützt Bridge keine Direktverbindungen. Dazu gehören Google Cloud SQL, OData und Progress OpenEdge. Verwenden Sie Extraktverbindungen, um die Daten aktuell zu halten.
- Für einige Private Cloud-basierte Datenquellen unterstützt Bridge keine Direktverbindungen. Dazu gehören Google Drive, Box, OneDrive, Dropbox und Azure Data Lake Storage Gen2. Verwenden Sie Extraktverbindungen, um die Daten aktuell zu halten.
- Direktverbindungen zu dateibasierten Daten wie jene in CSV-, Text-, Excel- und statistischen Dateien (.sas7bdat) werden nicht unterstützt.

**Virtuelle Verbindungen**

Bridge unterstützt virtuelle Verbindungen, die einen gemeinsam nutzbaren zentralen Zugangspunkt zu Daten bieten.

- Snowflake wird bei Verwendung mit virtuellen Verbindungen nicht unterstützt.
- OAuth für virtuelle Verbindungen wird nicht unterstützt, wenn es mit Tableau Bridge verwendet wird.

**Dateidaten**

Die neueste Version des Windows-Clients sowie von Bridge for Linux for Containers unterstützt das Extrahieren von dateibasierten Daten aus Formaten wie CSV-, Excel-, Text-, Statistik- (.sas7bdat), PDF-Dateien sowie Geodateien.

- Extraktaktualisierungen für veröffentlichte Datenquelldateien werden unterstützt. Wir empfehlen die Verwendung des UNC-Formats für die Verbindung mit dateibasierten Datenquellen. Wenn Sie eine Verbindung zu einem lokalen Dateipfad herstellen, müssen Sie den Standardpool verwenden.
- Extraktaktualisierungen für eingebettete Datenquelldateien werden unterstützt. Sie müssen einen konfigurierten Pool für eingebettete Datenquellen verwenden und der Dateipfad muss das UNC-Format verwenden.
- Extraktaktualisierungen und Liveabfragen von Hyperdateien auf einer Dateifreigabe werden nicht unterstützt.
- Extraktaktualisierungen sind für Datenquellen, die eine Verbindung zu Flatfiles herstellen, nicht möglich, wenn die Arbeitsmappe direkt über einen Browser hochgeladen wird.
- Direktverbindungen zu dateibasierten Daten werden nicht unterstützt.
- Das Aktualisieren von Flatfile-Daten mithilfe von Bridge wird für Prep Conductor-Schemata nicht unterstützt. Um erfolgreiche Prep Conductor-Schemaaktualisierungen zu ermöglichen, verschieben Sie das Flatfile an einen Speicherort, auf den Tableau Cloud direkt zugreifen kann (Google Drive, Box, Dropbox usw.).

**Verbindungen zu Cube-basierten Daten**

Cube-basierte Daten werden nicht unterstützt.

**Eingebettete Datenquellen**

Tableau Bridge unterstützt in Arbeitsmappen eingebettete Datenquellen.

- Direktverbindungen und Extraktaktualisierungen für Dateidaten wie jene in CSV-, Text-, Excel- und statistischen Dateien (.sas7bdat) werden nicht unterstützt.
- Der Standardpool unterstützt keine eingebetteten Datenquellen. Sie müssen einen konfigurierten Pool verwenden. Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).

**Veröffentlichte Datenquellen**

Geplante Extrakte veröffentlichter Datenquellen unterstützen nicht mehrere Pools.

**Tableau Prep Builder**

Seit Version 2025.1 werden private Netzwerkverbindungen für Tableau Prep über Tableau Bridge unterstützt. Der Tableau Bridge-Client muss für die Verwendung eines Bridge-Client-Pools (nicht des Standardpools) konfiguriert werden. Weitere Informationen finden Sie im Thema über das [Konfigurieren des Bridge-Clientpools](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm).

Sie können einen Tableau Bridge-Client verwenden, um eine Verbindung zu Ihren Daten in Tableau Cloud herzustellen und diese zu aktualisieren. Weitere Informationen finden Sie unter „Datenbanken“ im Abschnitt „Tableau Cloud“ in [Veröffentlichen eines Schemas von Tableau Prep Builder](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Ab Version 2026.2 können Sie beim Erstellen von Tableau Prep-Schemas in Tableau Cloud über Tableau Bridge eine Verbindung zu lokalen SAP HANA-Datenquellen herstellen, die Variablen und Parameter enthalten. Weitere Informationen finden Sie unter „Verbinden mit SAP HANA-Daten“ in [Herstellen einer Verbindung zu Daten](https://help.tableau.com/current/prep/de-de/prep_connect.htm#herstellen-einer-verbindung-%C3%BCber-integrierte-connectoren-f%C3%BCr-bekannte-datentypen).

Die folgenden Punkte werden von Bridge nicht unterstützt:

- Das Ausführen von Tableau Prep Conductor, um Tableau Prep-Schemas zu aktualisieren, die Verbindungen zu Flatfiles herstellen.
    
    Um erfolgreiche Prep Conductor-Schemaaktualisierungen zu ermöglichen, verschieben Sie das Flatfile an einen Speicherort, auf den Tableau Cloud direkt zugreifen kann (Google Drive, Box, Dropbox usw.).
- Das [Schreiben von Ausgabedaten in externe Datenbanken](https://help.tableau.com/current/prep/de-de/prep_save_share.htm#write_to_DB) mithilfe von Bridge für Prep Conductor-Schemas.

**Benutzerattributfunktionen**

[Benutzerattributfunktionen](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_user_attributes.html) werden in Tableau Bridge-Workflows nicht unterstützt.

## Connectoren und Datentypen

Bridge unterstützt eine Kombination von Connectoren, die von [Tableau Desktop](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) und [Tableau Cloud](https://help.tableau.com/current/online/de-de/to_connect_live_sql.htm#connectors) unterstützt werden. Nicht unterstützte Connectoren und Einschränkungen für Connectoren und Datentypen sind unten aufgeführt.

**Externe Dateien einschließen**

„Externe Dateien einbeziehen“ wird nicht unterstützt. Informationen dazu finden Sie unter [Herstellen einer Verbindung zu flachen Dateien und dateibasierten Extrakten](#remote-share) weiter unten.

**Private Cloud-Daten**

In den meisten Fällen erkennt Tableau Cloud den Bridge-Client automatisch. In manchen Fällen ist es jedoch erforderlich, dass Sie die Verbindung manuell konfigurieren, um sicherzustellen, dass Bridge verwendet wird. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu Private Cloud-Daten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm).

**Unterstützte Connectoren**

- Von Drittanbietern hergestellte Connectoren, die nicht auf Tableau Exchange verfügbar sind, werden nicht unterstützt.
- Einige Exchange-Connectoren werden nicht unterstützt. Siehe Abschnitt unten.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Exchange-Connectoren**

Tableau Bridge kann zum Abfragen von Daten mithilfe der ausgewählten Connectoren verwendet werden, die auf der [Tableau Exchange-Connector-Seite](https://exchange.tableau.com/connectors) verfügbar sind. Folgende Exchange-Connectoren werden unterstützt:

- Actian JDBC
- Actian ODBC
- Altinity Connector for ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Guidanz BI Connector
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- REST API Connector
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- SharePoint-Listen (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow und SingleStoreDB JDBC.

Um Exchange-Connectoren mit Tableau Bridge zu verwenden, befolgen Sie diese Schritte für jeden Exchange-Connector und jeden Bridge-Client im Pool, der auf die Zieldatenquelle zugreift.

1. Laden Sie die .taco-Datei von der [Tableau Exchange-Connector-Seite](https://exchange.tableau.com/connectors) herunter.
2. Fügen Sie die .taco-Datei zum Tableau-Verzeichnis für Repository Connectoren hinzu:
    
    - Unter Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - unter Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Führen Sie für Data Connect den folgenden Befehl aus, um das Connector-Verzeichnis in Ihrem Basis-Image zu erstellen: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Befolgen Sie die Anweisungen auf Tableau Exchange für Ihren Connector, um den erforderlichen Treiber herunterzuladen.
4. Installieren Sie den Treiber auf dem Bridge-Client.
5. Starten Sie den Bridge-Client neu.

**Connectoren, die keine Direktverbindungen unterstützen**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Flache Dateien

**SAP HANA**

Die Standardkonfiguration wird unterstützt.

**Snowflake**

Snowflake wird bei Verwendung mit virtuellen Verbindungen nicht unterstützt.

**Daten, die in einer Datenquelle mit mehreren Verbindungen verwendet werden**

Tableau Bridge kann zum Aktualisieren datenbankübergreifender verknüpfter Datenquellen verwendet werden. Die in der Arbeitsmappe oder Datenquelle festgelegten Datenbankverbindungen bestimmen, wie Sie Ihre Daten in Tableau Cloud veröffentlichen und auf dem neuesten Stand halten können. Solange die einzelnen Typen von Datenverbindungen von Tableau Bridge aktualisiert werden können, kann auch die datenbankübergreifende verknüpfte Datenquelle aktualisiert werden.

**Andere Datenbanken**

- Tableau bietet beschränkten Kundensupport für Verbindungen, die JDBC verwenden. Siehe [Tableau-Unterstützung für Verbindungen zu weiteren Datenbanken (JDBC)](https://help.tableau.com/current/pro/desktop/de-de/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections).
- Tableau bietet beschränkten Kundensupport für Verbindungen, die ODBC verwenden. Siehe [Tableau-Unterstützung für Verbindungen zu weiteren Datenbanken (ODBC)](https://help.tableau.com/current/pro/desktop/de-de/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections).

**Webdaten-Connectoren**

- Bridge kann keine Verbindung zu Daten über Web Data Connector 3.0 herstellen. Weitere Informationen finden Sie unter [Connectoren, die mit dem Web Data Connector 3.0-SDK erstellt wurden](https://help.tableau.com/current/pro/desktop/de-de/examples_wdc_connector_sdk.htm).
- Web Data 2.0 ist seit der Version 2023.1 eingestellt. Siehe [Web Data Connector 2.0](https://help.tableau.com/current/pro/desktop/de-de/examples_web_data_connector.htm).
- Tableau bietet keine Unterstützung für Connectoren oder andere Programme, die für die Interaktion mit der WDC-API geschrieben werden.

## Webdokumenterstellung mit Tableau Bridge

Wenn Sie Datenansichten erstellen oder direkt im Web in Tableau Cloud arbeiten, bietet Tableau Bridge vollständige Abfrageunterstützung für eine Vielzahl von Datenbanken und Cloud-Datenumgebungen:

- **Native Connectoren**: Sie können direkt während Webdokumenterstellungs-Sitzungen neue Datenverbindungen für alle unterstützten nativen Connectoren herstellen, die im Verbindungsbereich von Tableau Cloud angezeigt werden.
- **Nicht native/generische Connectoren**: Die Webdokumenterstellung ist vollständig kompatibel mit bestimmten nicht nativen Datenbank-Connectoren, wenn Inhalte geändert werden, die bereits auf eine funktionale, vorhandene Bridge-gestützte Architektur verweisen. Dazu gehören:
    
    - Die Option „Datenquelle bearbeiten“ ist möglicherweise nicht für alle nicht benannten Connectoren verfügbar.
    - Bearbeiten einer eingebetteten Datenquelle in einer vorhandenen, funktionierenden Cloud-Arbeitsmappe.

Tableau unterstützt nicht in allen Fällen die Bearbeitung veröffentlichter Datenquellen über die Webdokumenterstellung. Es gibt die folgenden Einschränkungen:

- Die Option **Datenquelle bearbeiten** ist möglicherweise nicht für veröffentlichte Datenquellen verfügbar, die nicht benannte (generische) Connectoren verwenden. Die Schaltfläche ist ausgegraut.
- Das Bearbeiten einer veröffentlichten Live-Datenquelle, die mehrere Verbindungen zu Bridge-Datenquellen enthält, wird derzeit nicht unterstützt und erzeugt einen Fehler.

### Anforderungen für den Bridge-Agent

Ein aktiver Bridge-Client muss verbunden und einem Pool zugewiesen sein, damit Webdokumenterstellungssitzungen funktionieren. Wenn ein Agent nicht verfügbar ist, versucht Tableau Cloud möglicherweise, eine direkte Verbindung zu der Datenbank herzustellen.

Dieses Fallback-Verhalten kann:

- generische Verbindungsfehler auslösen, durch die die eigentliche Ursache (ein fehlender oder offline Bridge-Agent) verschleiert wird.
- zu unerwarteten Fehlern bei Organisationen führen, die zur Sicherheit privater Netzwerke den gesamten Datenverkehr über Bridge leiten müssen.

Um unerwartete Fehler zu vermeiden, stellen Sie vor dem Starten einer Webdokumenterstellungssitzung sicher, dass mindestens ein Bridge-Client online und einem Pool zugewiesen ist.

### Betriebliche Voraussetzungen

Um eine nahtlose Webbearbeitungs-Funktionalität zu gewährleisten, müssen Site-Administratoren die folgenden grundlegenden Voraussetzungen überprüfen:

- Abgleich von Routing-Regeln: In allen Szenarien muss die Ziel-Datenbankdomäne oder Hostadresse aktiv in einem explizit definierten und benannten Tableau-Bridge-Pool registriert sein.
- Treiberverfügbarkeit: Für die Bearbeitung von Datenbankverbindungen müssen die für Ihre Zielinfrastruktur erforderlichen Datenbanktreiber manuell direkt auf dem physischen Hostcomputer installiert werden, auf dem der aktive Bridge-Client ausgeführt wird.
- Proxy- und Netzwerkregeln: In speziellen oder eingeschränkten Konfigurationen mit einer privaten Cloud müssen Sie die Datenquellen möglicherweise veröffentlichen. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu Private Cloud-Daten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm).
- Zeitüberschreitungslimits für Sitzungen: Alle Webdokumenterstellungs-Interaktionen, Datenabfragesitzungen und umfangreichen analytischen Änderungen im Internet unterliegen weiterhin den standardmäßigen Tableau Cloud-Betriebsrichtlinien, einschließlich einer 2-stündigen Zeitüberschreitung bei der Verarbeitung.

### Fehler bei der Webdokumenterstellung mit Bridge

Fehlermeldungen, die bei Fehlern bei der Webdokumenterstellung angezeigt werden, weisen möglicherweise nicht eindeutig auf ein Bridge-Problem hin. Typische Szenarien sind:

- Ein Netzwerk- oder Anmelde-Timeout-Fehler (z. B. „Im Netzwerk oder in der Instanz ist ein Fehler aufgetreten“ oder „Zeitüberschreitung bei der Anmeldung“) kann darauf hinweisen, dass Tableau Cloud versucht hat, statt über Bridge eine direkte Verbindung herzustellen. Stellen Sie sicher, dass Ihr Bridge-Client verbunden ist und dem richtigen Pool zugewiesen ist.
- Ein Fehler vom Typ **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** zeigt an, dass dem für Ihre Site konfigurierten benannten Pool keine Bridge-Agenten zugewiesen sind. Weisen Sie einen aktiven Bridge-Client zu, um dieses Problem zu beheben.
- Wenn die Schaltfläche **Datenquelle bearbeiten** ausgegraut ist, verwendet die Datenquelle einen nicht nativen Connector, für den die Bearbeitung über die Webdokumenterstellung derzeit nicht unterstützt wird.

## Bridge für Linux

Tableau Bridge unterstützt ein Linux-basiertes Betriebssystem, das für Container-Arbeitslasten entwickelt wurde. Zu den Einschränkungen und Unterschieden gehören:

- Bridge für Linux unterstützt keine Legacy-Zeitpläne.
- Bridge für Linux wird im Hintergrund ausgeführt, vergleichbar mit dem Servicemodus in Tableau Bridge unter Windows.
- Um Protokolldateien zu speichern, kopieren Sie die Dateien oder Ordner zwischen Ihrem Docker-Container und Ihrem lokalen Dateisystem.
- Derzeit wird Bridge für Linux installiert, indem Befehle mithilfe ausführbarer Docker-Dateien in einem aktiven Container ausgeführt werden.
- Bridge für Linux unterstützt keine integrierte Windows-Authentifizierung.
- Bridge für Linux unterstützt nur Exchange-Connectoren mit einem Linux-Treiber.

### Herstellen einer Verbindung zu flachen Dateien und dateibasierten Extrakten

Seit der Version vom Februar 2025 können Sie Bridge für Linux so konfigurieren, dass eine Verbindung zu Remote-Freigaben hergestellt wird.

Im Gegensatz zu Arbeitsmappen, die „Externe Dateien einbeziehen“ manchmal als statischen Upload verwenden, benötigen veröffentlichte Datenquellen, die mit Flatfiles verbunden sind, Tableau Bridge für alle Aktualisierungsaktivitäten:

- Tableau Cloud unterstützt nicht das Einbetten physischer Flatfiles in einer eigenständigen veröffentlichten Datenquelle.
- Stellen Sie beim Veröffentlichen sicher, dass die Datenquelle auf einen vollständigen UNC-Pfad verweist (z. B. \\\\InternalServer\\Data\\file.xlsx). Wenn „Externe Dateien einbeziehen“ während der Veröffentlichung einer eigenständigen Quelle ausgewählt ist, kann dies dazu führen, dass Bridge die Datei in einem temporären Cloud-Verzeichnis sucht, das nicht vorhanden ist, was zu Aktualisierungsfehlern führt.

Lassen Sie die Option „Externe Dateien einbeziehen“ immer deaktiviert, wenn Sie eigenständige Datenquellen veröffentlichen, die für Bridge-Aktualisierungen vorgesehen sind.

![](/tableau/current/de-de/online/de-de/Img/to_bridge_liinux_map_drive_557x470.png "zu")

#### Konfigurieren einer Remotefreigabe

1. Erstellen und legen Sie Zugriffsberechtigungen für die Remotefreigabe fest. Beispiel: `SharedWB_1`. Der resultierende UNC-Pfad für diesen Computer, host1, wäre `//host1/SharedWB_1`.
2. Mounten Sie auf dem Hostcomputer, auf dem Sie den Bridge-Client ausführen, die Remote-Freigabe im lokalen Dateisystem. Beispiel: `/mnt/remotes/H1_WB`.
3. Erstellen Sie in einer Textdatei eine UNC-Zuordnung im Format: `//<remote UNC>:/<local mount>`. Beispiel: `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Konfigurieren Sie die Remote-Freigabe für den Docker-Container, indem Sie den folgenden Inhalt in die Docker-Datei aufnehmen. Die folgende Beispielkonfiguration für eine Remotefreigabe entspricht dem obigen Diagramm.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    Der Bridge-Client liest regelmäßig die UNC-Zuordnungsdatei, um nach Änderungen zu suchen. Um einen Neustart von Bridge nach Änderungen zu vermeiden, behalten Sie Ihre gemounteten Verzeichnisse und den Speicherort der UNC-Map-Datei im selben Verzeichnis bei.
5. Verwenden Sie die folgenden Befehle, um die-Konfiguration abzuschließen:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Authentifizierung

Die Option "Verbundener Client" muss für die Site aktiviert sein, damit Bridge-Clients unbeaufsichtigt ausgeführt werden können und, falls aktiviert, MFA mit Tableau-Authentifizierung unterstützt wird. Wenn verbundene Clients für die Site deaktiviert sind, kann Bridge nur die Tableau-Benutzernamen- und Kennwortauthentifizierung unterstützen.

**OAuth**

- Tableau Bridge für Windows und Bridge für Linux unterstützen nicht OAuth für Azure SQL, Azure Synapse und Dremio.
- OAuth mit eingebetteten und veröffentlichten Datenquellen für Google Drive und OneDrive wird unterstützt.
- Wenn Sie Ihren eigenen Identitätsanbieter (IdP) mit dem Amazon Athena-Connector verwenden, müssen Sie die OAuth-Client-Konfigurationsdatei einrichten. Siehe [Nutzen des eigenen Identitätsanbieters mit Amazon Athena](https://help.tableau.com/current/pro/desktop/de-de/amazon_athena_idp.htm).

**Windows-Authentifizierung**

Das Windows-Benutzerkonto muss Mitglied der Gruppe der lokalen Administratoren sein, um den Client im Dienstmodus auszuführen. Wenn der Benutzer kein lokaler Administrator ist, kann er den Client im Anwendungsmodus ausführen, muss aber auf dem Windows-Computer weiterhin angemeldet bleiben.

**Kerberos**

Bridge unter Windows unterstützt die integrierte Windows-Authentifizierung über das „Ausführen als“-Konto sowohl für Dateien als auch für einige Datenbanken.

**Hinweis:**Tableau Bridge unterstützt keinen SQL-Identitätswechsel unter Verwendung initialer SQL-Befehle.

## Andere Artikel in diesem Abschnitt