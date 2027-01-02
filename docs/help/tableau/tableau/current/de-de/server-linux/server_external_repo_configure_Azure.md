---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f22cd101013b8d0c64f9e9e897f8b70253d3fc7cd0757f2e597e97f3315cfd50
title: Erstellen einer Azure Database-PostgreSQL-Instanz in Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_external_repo_configure_Azure.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_external_repo_configure_Azure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb74bc08aae94af842953efdbceb1ffeaff8c33b09a5b0be3af75653d27301a2
description: Create an Azure Database for PostgreSQL instance for the Tableau Server external repository.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Azure Database-PostgreSQL-Instanz in Azure

Ab Version 2020.4 können Sie Ihr externes Repository auf der Azure Cloud-Plattform hosten. In diesem Thema wird beschrieben, wie Sie eine Azure Database for PostgreSQL-Instanz erstellen, die als externes Repository für Ihren Tableau Server verwendet wird.

**Wichtig:** Ab Version 2026.3 installiert Tableau Server Dienste, die die pgvector-Erweiterung in der PostgreSQL-Datenbank (Repository) erfordern.Diese ist ab Tableau Server Version 2026.2 bereits installiert, aber wenn Sie ein externes Repository verwenden, müssen Sie die pgvector-Erweiterung möglicherweise separat installieren und konfigurieren.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/current/server-linux/de-de/server_repository_pgvector.htm).

## Anforderungen und Empfehlungen

- Es wird empfohlen, 8 vCore-speicheroptimierte Server mit 50 GB Speicher für das externe Tableau Server-Repository zu verwenden, aber die genauen Anforderungen variieren je nach Anforderungen und Nutzung. Wenn Sie bereits über Tableau Server verfügen, überprüfen Sie die Verwendung Ihres vorhandenen Repositorys, um Ihre Speicheranforderungen zu ermitteln.
    
    Sie können Ihre Ressourcen auch skalieren, wenn Sie feststellen, dass Sie mehr benötigen. Weitere Informationen finden Sie unter [Skalieren Ihrer PostgreSQL Azure Database-Ressourcen](https://docs.microsoft.com/en-us/azure/postgresql/concepts-pricing-tiers#scale-resources).
- Eine sichere Kommunikation zwischen Tableau Server und der externen PostgreSQL-DB-Instanz unter Verwendung von SSL wird empfohlen, ist aber nicht zwingend erforderlich.
    
    Wenn Sie keine sicheren Verbindungen zwischen Tableau Server und dem externen Repository verwenden möchten, sollten Sie die Azure-Datenbank so konfigurieren, dass unverschlüsselte Verbindungen zulässig sind.
- Die PostgreSQL-DB-Instanz muss für alle Knoten im Tableau Server-Cluster erreichbar sein. Die Datenbankinstanz muss so eingerichtet sein, dass Verbindungen von allen Tableau Server-Knoten zulässig sind. Für diese Einrichtung gibt es zwei Möglichkeiten:
    
    - Diese ist am sichersten: Konfigurieren Sie die Azure Database for PostgreSQL-Instanz so, dass nur der private Zugriff über den Virtual Network-Dienstendpunkt zulässig ist. Weitere Informationen finden Sie unter [Verwenden von Virtual Network-Dienstendpunkten und -regeln für Azure Database for PostgreSQL](https://docs.microsoft.com/en-us/azure/postgresql/concepts-data-access-and-security-vnet) und [Erstellen und Verwalten von VNet-Dienstendpunkten](https://docs.microsoft.com/en-us/azure/postgresql/howto-manage-vnet-using-portal).
        
        Sie können auch das [Übersichtsthema](https://docs.microsoft.com/de-de/azure/virtual-network/virtual-networks-overview) in virtuellen Azure-Netzwerken lesen.
    - Alternativ kann Azure Database for PostgreSQL so konfiguriert werden, dass Verbindungen von einem Bereich mit öffentlichen IP-Adressen zulässig sind. Diese Methode macht den Azure Database-Endpunkt für den öffentlichen Zugriff im Internet verfügbar.
- Beim Einrichten der Azure Database-Instanz wird empfohlen, **postgres** als Administratorbenutzernamen zu verwenden. Wenn Sie einen anderen Benutzernamen verwenden möchten, stellen Sie sicher, dass der Benutzername nicht mit **pg** oder **azure** beginnt. Der Benutzername darf auch nicht **rails**, **tblwgadmin**, **tableau**, **readonly** oder **tbladminviews** lauten.
- Die Version von PostgreSQL sollte mit der Version übereinstimmen, die Tableau Server bei einer lokalen Installation verwendet. Eine vollständige Liste der PostgreSQL-Versionen, die mit Tableau Server kompatibel sind, finden Sie unter [Produktkompatibilität](https://help.tableau.com/current/server-linux/de-de/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
- Tableau generiert automatisch Kennwörter für die interne Verwendung durch interne Datenbankbenutzer. Diese Kennwörter sind 32 Zeichen lang und bestehen aus Kleinbuchstaben und Ziffern. Administratoren können auf diese Kennwörter weder zugreifen noch sie konfigurieren. Ihre externe PostgreSQL-Instanz erlaubt es Ihnen vielleicht, eine Kennwortrichtlinie festzulegen (dies hängt von der Plattform ab, die Sie verwenden). Wenn Sie eine Richtlinie angeben, die andere Zeichentypen als Ziffern und Kleinbuchstaben enthält, kann dies zu Fehlern beim Konfigurieren von Tableau Server für die Verwendung des externen Repositorys führen.

## Erstellen einer Database PostgreSQL-Instanz in Azure

### Schritt 1: Erstellen eines delegierten Subnetzes für die Azure Database for PostgreSQL-Instanz

Dieser Schritt ist eine Voraussetzung für das Einrichten des privaten Zugriffs für Ihre Netzwerkoption beim Erstellen der Instanz. Das Einrichten des privaten Zugriffs auf die Datenbank ist ein Muss für eine sichere Kommunikation. Dadurch können die virtuellen Maschinen, die an einer beliebigen Stelle in diesem virtuellen Netzwerk erstellt wurden, eine Verbindung mit der Datenbankinstanz herstellen, aber keine außerhalb des virtuellen Netzwerks ist dazu in der Lage.

Erstellen Sie in demselben virtuellen Netzwerk, in dem Sie derzeit Ihren Tableau Server hosten, ein neues delegiertes Subnetz für die Azure Database-Instanz. Weitere Informationen zum Einrichten des privaten Zugriffs finden Sie unter [Netzwerkoptionen für Azure Database for PostgreSQL - Flexible Server](https://docs.microsoft.com/en-us/azure/postgresql/flexible-server/concepts-networking#private-access-vnet-integration) auf der Azure-Website.

### Schritt 2: Erstellen einer Azure Database for PostgreSQL-Instanz

Befolgen Sie zum Erstellen einer neuen Instanz für Azure Database for PostgreSQL die Anweisungen auf der [Azure-Dokumentations-Site](https://docs.microsoft.com/en-us/azure/postgresql/flexible-server/quickstart-create-server-portal).

Nachfolgend finden Sie Konfigurationsoptionen und die erforderlichen Werte und unsere Empfehlungen für die neue PostgreSQL DB-Instanz:

- **Serverdetails**
    
    - Geben Sie "Keine" als Datenquelle an, um einen neuen Server zu erstellen.
    - Für den Admin-Benutzernamen empfehlen wir die Verwendung von **postgres** als Administratorbenutzernamen. Wenn Sie einen anderen Benutzernamen verwenden möchten, stellen Sie sicher, dass der Benutzername nicht mit **pg** oder **azure** beginnt. Der Benutzername darf auch nicht **rails**, **tblwgadmin**, **tableau**, **readonly** oder **tbladminviews** lauten.
    - Wählen Sie ein Kennwort aus, das den Anforderungen von Azure entspricht.
    - Verwenden Sie eine kompatible Version von PostgreSQL für die von Ihnen verwendende Version von Tableau Server. Eine vollständige Liste der PostgreSQL-Versionen, die mit Tableau Server kompatibel sind, finden Sie unter [Produktkompatibilität](https://help.tableau.com/current/server-linux/de-de/server_external_repo_upgrade_postgres.htm#postgres-ts-compat).
    - Weisen Sie mindestens 512GB Speicherplatz zu.
    - Die Erweiterungen „uuid-ossp“ und „unaccent“ müssen für die Verwendung durch „azure\_pg\_admin“-Benutzer in Azure Database for PostgreSQL zugelassen werden.
- **Berechnen und Speicher**
    
    - Verwenden Sie mindestens Flexible Server mit General Purpose-Computerebene und Standard\_D8s\_v3 (8 vCores, 32 GB RAM)-Rechengröße.
- **Netzwerkoptionen**
    
    - Wählen Sie "Privater Zugriff (Virtuelles Netzwerk)" aus. Dadurch wird eine private und sichere Kommunikation für die Datenbank sichergestellt.
- Hochverfügbarkeit
    
    - Aktivieren Sie die Hochverfügbarkeitsoption nach Ihren Anforderungen.
- **Backup**
    
    - Legen Sie den Aufbewahrungszeitraum gemäß Ihren Anforderungen fest. Dies gilt für die automatisierten Backups von Azure, nicht für die Backups von Tableau Server. Sie können die Einstellungen festlegen, die den Anforderungen entsprechen.

### Schritt 3: Konfigurieren einer Firewallregel auf Serverebene

Konfigurieren Sie nach der Erstellung der Datenbank eine Firewallregel auf Serverebene, um den Zugriff auf die Tableau Server-Knoten zu ermöglichen.

Stellen Sie sicher, dass die Database-Instanz mithilfe des in Schritt 1 beschriebenen dedizierten Subnetzes von allen Tableau Server-Knoten erreichbar ist.

### Schritt 4: Konfigurieren der Azure Database for PostgreSQL-Instanz

Aus der Perspektive von Tableau Server können die meisten Parameterwerte für die Instanz auf Standardwerte gesetzt werden. Sie können die Parameterwerte ändern, wenn Sie bestimmte Leistungs- oder Protokollierungsanforderungen haben. Wir empfehlen jedoch dringend, die folgenden Parameter auf den Standardwerten zu belassen und sie nicht zu ändern:

- `standard_conforming_strings`
- `escape_string_warning`

Wir empfehlen außerdem, den Wert für `work_mem` auf mindestens 16384 zu setzen, um Leistungsprobleme zu vermeiden.

Informationen zum Konfigurieren von Serverparametern finden Sie in dieser [Azure-Dokumentation](https://docs.microsoft.com/en-us/azure/postgresql/howto-configure-server-parameters-using-portal#viewing-and-editing-parameters).

### Schritt 5: Abrufen des PostgresSQL DB-Instanz-Endpunkts

Sobald die Instanz bereit ist, beschaffen Sie sich die Endpunktinformationen, mit denen Sie Tableau Server so konfigurieren, dass es diese Instanz für das Tableau Server Repository verwendet.

### Schritt 6: Herunterladen der SSL-Zertifikatsdatei

Das Absichern der Kommunikation zwischen Tableau Server und dem externen Repository mithilfe von SSL ist **nicht** erforderlich, wird jedoch empfohlen.

Wenn Sie sichere Verbindungen zwischen Tableau Server und dem externen Repository einrichten möchten, laden Sie die Zertifizierungsdatei herunter. Sie benötigen diese Zertifikatsdatei, wenn Sie Tableau Server für die Verwendung dieses externen Repositorys konfigurieren. Weitere Informationen finden Sie unter [Konfigurieren der TLS-Konnektivität für Azure Database for PostgreSQL](https://docs.microsoft.com/de-de/azure/postgresql/concepts-ssl-connection-security).

Wenn Sie keine sicheren Verbindungen zwischen Tableau Server und dem externen Repository benötigen, konfigurieren Sie die Azure Database-Instanz so, dass unverschlüsselte Verbindungen zulässig sind.

## Konfigurieren von Hochverfügbarkeit für Ihre PostgreSQL-Datenbank

Hochverfügbarkeit für das externe Repository wird von Tableau Server weder eingerichtet noch verwaltet. Azure bietet Hochverfügbarkeitsfunktionen, die für die Bereitstellung einer hohen Verfügbarkeit verwendet werden können. Weitere Informationen finden Sie unter [Azure Database-Hochverfügbarkeit](https://docs.microsoft.com/en-us/azure/postgresql/concepts-hyperscale-high-availability).

## Disaster Recovery für Ihre PostgreSQL-Datenbank

Im Notfall müssen Sie möglicherweise eine neue Instanz für Azure Database for PostgreSQL einrichten. Es gibt noch weitere Szenarien, in denen Sie nach einem Problem mit der Datenbankinstanz eine Wiederherstellung durchführen müssen. Führen Sie in solchen Szenarien die folgenden Schritte aus, um Tableau Server für die Verwendung der neuen Azure Database-Instanz zu konfigurieren:

1. **Stellen Sie die Sicherung auf einer neuen Azure Database-Instanz wieder her.** In Azure Database for PostgreSQL wird beim Ausführen einer Wiederherstellung anhand der Sicherungen des ursprünglichen Servers ein neuer Server erstellt. Weitere Informationen zur Sicherung und Wiederherstellung in Azure Database for PostgreSQL finden Sie unter [Sichern und Wiederherstellen in Azure Database for PostgreSQL](https://docs.microsoft.com/de-de/azure/postgresql/concepts-backup).
2. **Erstellen Sie eine neue JSON-Einstellungsdatei** mit Verbindungsinformationen für die neue Instanz von Azure Database for PostgreSQL. Weitere Informationen zum Erstellen einer JSON-Einstellungsdatei finden Sie unter **Schritt 1** in [Installieren von Tableau Server mit externem PostgreSQL-Repository](https://help.tableau.com/current/server-linux/de-de/server_external_repo_new_install.htm).
3. **Verwenden Sie den Befehl** `tsm topology external-services repository replace-host`, um Ihren Tableau Server auf die neue Azure Database for PostgreSQL-Instanz zu verweisen.
    
    Weitere Informationen zu dem Befehl `tsm topology external-services repository replace-host` finden Sie unter [tsm topology](https://help.tableau.com/current/server-linux/de-de/cli_topology_tsm.htm).

## Wer kann dies tun?

Nur Tableau Server-Administratoren können Tableau Server für die Verwendung des externen Repositorys konfigurieren. Sie benötigen auch ein Azure-Konto, um die Azure Database zu erstellen.

## Nächste Schritte

Für Neuinstallationen: [Installieren von Tableau Server mit externem PostgreSQL-Repository](https://help.tableau.com/current/server-linux/de-de/server_external_repo_new_install.htm)

Wenn Sie Ihren vorhandenen Tableau Server für die Verwendung eines externen Repositorys konfigurieren möchten, lesen Sie [Tableau Server-Repository neu konfigurieren](https://help.tableau.com/current/server-linux/de-de/server_external_repo_reconfigure.htm).