---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57a5b06642ba7972a4fcb522844da966b2b7404e62ab84d67eeefa0ec8ca5d4a
title: Konfigurieren von Tableau Server mit Independent Gateway
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/server_tsig_configure.md
canonical_url: https://help.tableau.com/current/server/de-de/server_tsig_configure.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 887a8eb89f10167b003d0a22e42f6b8a5d81754474ae98bbab44aaf88b14e84b
description: Configure Tableau Server with Independent Gateway for different connection scenarios.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Tableau Server mit Independent Gateway

In diesem Thema wird beschrieben, wie Sie Tableau Server mit Independent Gateway für verschiedene Verbindungsszenarien und für ein benutzerdefiniertes Authentifizierungsmodul konfigurieren.

Informationen zum Installationsverfahren finden Sie unter [Installieren von Tableau Server mit Independent Gateway](https://help.tableau.com/current/server/de-de/server_tsig_new_install.htm).

Ein End-to-End-Bereitstellungsbeispiel, das auf Tableau Server für Linux in AWS ausgeführt wird, finden Sie unter [Konfigurieren der Webschicht](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part5.htm) im Bereitstellungshandbuch für Unternehmen.

## Unterschied zwischen direkter Verbindung und Relay-Verbindung

Das Independent Gateway kann über mehrere Ports direkt mit den Back-End-Prozessen von Tableau Server kommunizieren. Diese Kommunikation bezeichnen wir als _direkte_ Verbindung.

Alternativ dazu können Sie Independent Gateway konfigurieren, um die Client-Kommunikation über einen einzelnen Port an den Gateway-Prozess in Tableau Server weiterzuleiten. Dies bezeichnen wir als _Relay_\-Verbindung.

Der TSM-Konfigurationsschlüssel, der den Verbindungstyp festlegt, lautet `gateway.tsig.proxy_tls_optional`.

In den folgenden Abschnitten wird beschrieben, wie sich diese Verbindungen unterscheiden und wie sie eingerichtet werden.

### Direkte Verbindung

In dieser Konfiguration kommuniziert das Independent Gateway über mehrere Ports direkt mit den Back-End-Prozessen in Tableau Server. Dazu müssen Sie die Ports zwischen der Firewall, die Independent Gateway von der Back-End-Bereitstellung von Tableau Server trennt, öffnen.

Die aktuelle Implementierung von Independent Gateway unterstützt keine TLS-Verbindungen für diese Prozesse.

Eine direkte Verbindung ermöglicht Independent Gateway die Kommunikation mit den Back-End-Prozessen in Tableau Server ohne Proxyweiterleitung durch den Gateway-Prozess. Die direkte Verbindung bietet eine bessere Leistung als die alternative Relay-Verbindung.

#### Konfiguration

Direkte Verbindung ist die Standardkonfiguration. Daher müssen Sie keinen Befehl ausführen, um diese festzulegen. Sollten Sie jedoch auf die standardmäßige Direktverbindung zurücksetzen müssen, führen Sie die folgenden Befehle aus:

tsm configuration set -k gateway.tsig.proxy\_tls\_optional -v all --force-keys   
tsm pending-changes apply

#### Verwalten des Porteingangs

Nach der Installation muss Independent Gateway in der Lage sein, über mehrere Ports mit Tableau Server zu kommunizieren. Diese Ports werden während der Einrichtung dynamisch zugewiesen und liegen im Bereich TCP 8.000 – 9.000. Die spezifischen Ports und entsprechenden Prozesse, die für die Kommunikation mit Tableau Server verwendet werden, werden in eine CSV-Datei unter `TSIG_DATA/config/httpd/proxy_targets.csv` auf den Computer geschrieben, auf dem Independent Gateway ausgeführt wird.

**Hinweis**: Independent Gateway ist eine Implementierung, die auf Apache httpd aufbaut. Alle TSM-Befehle, die sich auf Dateispeicherorte beziehen, verwenden Schrägstriche, sogar unter Windows. Dies ist eine Konvention in Apache httpd.

Verwenden Sie `proxy_targets.csv` zum Festlegen oder Automatisieren der Porteingangskonfiguration über Ihr Netzwerk zu Tableau Server. Wir empfehlen, die Porteingangskonfiguration zu automatisieren, da sich die Ports ändern können, wenn sich die Topologie der Tableau Server-Bereitstellung ändert. Wenn in der Tableau Server-Bereitstellung Knoten hinzugefügt oder Prozesse neu konfiguriert werden, bringt dies Änderungen beim Portzugriff mit sich, der von Independent Gateway benötigt wird.

### Relay-Verbindung

In einer Relay-Verbindungs-Konfiguration stellt das Independent Gateway seine Verbindung nicht direkt mit den Back-End-Prozessen her. Stattdessen vermittelt das Independent Gateway die Kommunikation über HTTP an den Gateway-Prozess in der Back-End-Tableau Server-Bereitstellung. Dieser Vermittlungsprozess bringt einen zusätzlichen Hop mit sich und verschlechtert daher die Leistung im Vergleich zu Konfigurationen mit einer direkten Verbindung.

Ein Vorteil der Konfiguration von Independent Gateway als Relay-Verbindung ist die Sicherung des Datenverkehrs mit TLS. Siehe [Konfigurieren von TLS auf dem Independent Gateway](https://help.tableau.com/current/server/de-de/server_tsig_configure_tls.htm).

#### Konfiguration

Führen Sie die folgenden Befehle aus, um Independent Gateway für Relay-Verbindung zu Tableau Server zu konfigurieren:

tsm configuration set -k gateway.tsig.proxy\_tls\_optional -v none --force-keys
tsm pending-changes apply

## Housekeeping-Protokoll

Sowohl Direkt- als auch Relay-Verbindungen erfordern die Kommunikation mit dem Tableau Server-HK-Protokoll ("Housekeeping"). Der HK-Prozess verwaltet den Konfigurationsstatus zwischen der Back-End-Tableau Server-Bereitstellung und dem Independent Gateway. Während der Installation muss der Tableau Server über Port 21.319 mit Independent Gateway kommunizieren können.

Details zur Kommunikation über das Housekeeping-Protokoll:

- Die HK-Anfragen überprüfen den Status des Independent Gateways und aktualisieren die Konfiguration nach Bedarf. Diese Anfragen enthalten keine Kundendaten. Die Konfigurationen enthalten keine Kennwörter oder andere Geheimnisse.
- Die Konfigurationsdateien enthalten Details zur Tableau Server-Clustertopologie, sodass Independent Gateway Reverse-Proxy-Funktionen ausführen kann. Die Konfiguration der Clustertopologie kann als sensibel angesehen werden, da die Konfiguration einem Angreifer Zielinformationen liefern könnte. Beachten Sie, dass solche Konfigurationsdaten nur für Angreifer nützlich wären, die dann auf den Tableau Server-Cluster zugreifen könnten.
- Die Konfigurationsaktualisierungsdateien enthalten eine Überprüfung der "gehashten" Inhalte. Dies bietet eine zusätzliche Sicherheitsstufe, um die Integrität der Konfigurationsdateien zu validieren, die zum Aktualisieren von Independent Gateway verwendet werden.

Standardmäßig verwendet der HK-Prozess TCP 21.319.

Ab Tableau Server 2022.1.2 wird TLS für HK-Verbindungen unterstützt. Siehe [Konfigurieren von TLS auf dem Independent Gateway](https://help.tableau.com/current/server/de-de/server_tsig_configure_tls.htm).

### Ändern des HK-Ports

Sie können den vom HK-Protokoll verwendeten Port im Rahmen der Initialisierung des Independent Gateways ändern. See [Installieren von Switches und Eigenschaften für Tableau Server Independent Gateway](https://help.tableau.com/current/server/de-de/server_tsig_install_switches.htm).

Wenn Sie den Port nach der Installation ändern möchten, können Sie das Nachinstallationsskript erneut ausführen, um einen anderen Wert für `TSIG_HK_PORT` anzugeben. In der Standardeinstellung befindet sich das Skript unter `C:\Program Files\Tableau\Tableau Server\independentgateway\scripts\initialize-tsig.bat`.

## Speicherorte der Protokolldatei

Die nützlichsten Protokolleinträge für Tableau Server befinden sich im Protokolldateiverzeichnis `tabadminagent` . Wenn Sie Tableau Server jedoch in einem Cluster ausführen, müssen Sie auf jeder Instanz nach den neuesten tabadminagent-Protokollen suchen.

Auf dem Independent Gateway werden die folgenden Protokolldateien in das Verzeichnis`TSIG_DATA/logs/` geschrieben.

- `access.log`: Independent Gateway schreibt Protokollmeldungen, die von der httpd.conf.stub-Konfiguration generiert werden, in `access.log`. Mit einem Zeitstempel versehene Protokolldateien (z. B. `access_date.log`) werden von der httpd.conf-Konfiguration generiert.
- `error.log`
- `startup.log`

Diese Protokolle werden auch eins zu eins an die Tableau Server-Bereitstellung weitergeleitet und in Unterverzeichnissen des Cluster-Controller-Protokollverzeichnisses gespeichert. Daher sind die Independent Gateway-Protokolle in der Ziplog-Datei enthalten, die vom Befehl `[tsm maintenance ziplogs](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm4ziplogs)` generiert wird.

## Problembehebung

Tipps zur Fehlerbehebung finden Sie unter [Fehlerbehebung bei Tableau Server Independent Gateway](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part7.htm#troubleshooting-tableau-server-independent-gateway) im Handbuch zu Tableau Server Enterprise-Bereitstellung (Enterprise Deployment Guide, EDG). Das EDG bietet eine beispielhafte Bereitstellung von Tableau Server unter Linux. Die Schritte zur Fehlerbehebung sind für Windows- oder Linux-Versionen von Tableau Server hilfreich.

## Andere Artikel in diesem Abschnitt