---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59f5b6e6d72cb08f19d874cb769a486813a965d190343a1bff60622176d0b7a4
title: Über Data Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/data_connect_about_overview.md
canonical_url: https://help.tableau.com/current/online/de-de/data_connect_about_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d2cf04a23fae12237cceba8fd03e7f955c31bdde760b4d915b8eab45db87417
description: Overview of Data Connect for accessing private network data, now closed to new deployments.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Über Data Connect

Ab September 2025 ist Tableau Data Connect nicht mehr für neue Bereitstellungen verfügbar. Wir empfehlen Bestandskunden, ihre Data Connect-Bereitstellung zu [Private Connect](https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm) oder [Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) zu migrieren. Data Connect wird in Zukunft eingestellt.

Data Connect ermöglicht Tableau Cloud-Benutzern den Zugriff auf Datenquellen in Ihrem privaten Netzwerk oder Cloud-Dienst. Data Connect funktioniert nach dem Modell der geteilten Verantwortung. Bei diesem Modell stellen Kunden die physischen oder virtuellen Rechenressourcen bereit und Tableau hostet und verwaltet den Data Connect Kubernetes-Cluster auf diesen Ressourcen.

In Ihrer Umgebung überwacht der Data Connect Kubernetes-Cluster eine Reihe von Docker-Containern. Die Container unterstützen die Laufzeitumgebung, die aus einem oder mehreren Bridge-Clients besteht. Der Bridge-Client ist das Programm, das Aufgaben ausführt und eine sichere Kommunikation über die Firewall hinweg zwischen Ihren Organisationen ermöglicht.

Zu den Data Connect-Diensten gehören:

- Clusterüberwachung und Fehlerbehebung: Tableau überwacht die Integrität und die Nutzung des Bridge-Clients. Telemetriedaten werden erfasst, um sicherzustellen, dass die Ressourcen möglichst effektiv und effizient genutzt werden.
- Clusterwartung: Upgrades werden automatisch bereitgestellt und der Betrieb sowie die Wartung des Clusters werden vollständig von Tableau durchgeführt. Data Connect optimiert die Bereitstellung für Ihre Arbeitslast automatisch, basierend auf den Anforderungen und dem verfügbaren Computerpool.
- Alarmüberwachung: Ein kontinuierliches Vorfallmanagement sorgt dafür, dass Probleme schnell gelöst werden und die Auswirkungen auf das Geschäft begrenzt bleiben.

## Connector-Unterstützung

Data Connect unterstützt dieselben Connectoren wie Tableau Bridge für Linux. Eine vollständige Übersicht über Konnektivitätsoptionen finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

## Umgebungsunterstützung

Data Connect unterstützt derzeit lokale und VCP-Umgebungen: Amazon Web Services (AWS), Microsoft Azure und Google Cloud Platform (GCP). Data Connect-Knoten sind mit einer einzelnen Tableau Cloud-Site kompatibel. Knoten müssen im selben Netzwerk wie die Daten installiert sein. Daher sollten Kunden mindestens drei Knoten pro privatem Netzwerk einplanen, um die Verfügbarkeit des Dienstes aufrecht zu erhalten. Data Connect-Knoten müssen für Data Connect dediziert sein. Sie können keine anderen Container in dem Tableau-eigenen Cluster bereitstellen. Und Sie können keinen vorhandenen Cluster für Data Connect verwenden.

## Architektur

Die Data Connect-Architektur besteht aus drei Hauptkomponenten und Verantwortungsgrenzen. Auch wenn es einige Überschneidungen gibt, ist Tableau primär für die Anwendungs- und Orchestrierungsebenen verantwortlich, während die Kunden für die Infrastruktur (Rechner, Betriebssystem, Netzwerk und Speicher) und deren Standort verantwortlich sind.

![](/tableau/current/de-de/online/de-de/Img/data_connect_setup_579x566.png)

1. Tableau Cloud kommuniziert mit dem Kubernetes-Orchestrierungsdienst, um die Kubernetes-Orchestrierung bereitzustellen, zu überwachen und zu verwalten.
2. Wenn Sie Data Connect initialisieren, wird eine sichere Verbindung mit dem Orchestrierungsanbieterdienst über Port 443 hergestellt.
3. Nachdem der Dienst konfiguriert ist, stellt ein Kubernetes-Cluster einen oder mehrere Container mit Bridge-Clients bereit. Diese Bridge-Clients sind für die Ausführung von Tableau-Workloads verantwortlich.
4. Tableau Cloud-Benutzer melden sich bei Tableau Cloud an, um mit dem Data Connect-Dienst zu interagieren.
5. Beim Einrichten initialisieren Bridge-Clients eine Verbindung mit Tableau Cloud über HTTPS. Nach erfolgreichem Verbindungsaufbau initiieren Bridge Clients über eine WebSocket-Verbindung (wss://) eine sichere, bidirektionale Kommunikation mit Ihrer Tableau Cloud-Umgebung.
6. Von Tableau Cloud initiierte Abfragen werden in Ihrer Datenbank ausgeführt und ermöglichen so eine Analyse durch die Endbenutzer.

## Sicherheit

Informationen dazu finden Sie unter [Data Connect-Sicherheit](https://help.tableau.com/current/online/de-de/data_connect_security.htm).

## Data Connect-Komponenten

![](/tableau/current/de-de/online/de-de/Img/data_connect_object_relationship.png)

Die primäre Komponente der Data Connect-Lösung ist ein Cluster. Der Cluster ist ein Kubernetes-Cluster, der aus einem oder mehreren Knoten besteht. Jeder Kubernetes-Knoten hostet mindestens einen Container, welcher wiederum den Bridge-Client hostet. Der Bridge-Client führt Live- und Extraktabfragen durch.

Ein Pool ist eine logische Gruppierung von Netzwerkregeln, die angeben, welche Cluster bestimmte Abfragen ausführen sollen. Im Kontext der Bereitstellungsplanung hostet ein Pool eine Sammlung von Endpunkten (Domänen oder IP-Adressen) zwecks Lastenausgleich. Zu Domänen gehören Private-Cloud-Daten, relationale Daten, Dateidaten usw.

Um einem Cluster den Zugriff auf Datenquellen und deren Aktualisierung zu ermöglichen, wird jeder Pool einem Cluster zugewiesen. Um die Last zu verteilen, können Sie einem Cluster mehrere Pools hinzufügen.

## Bereitstellung – Übersicht

![](/tableau/current/de-de/online/de-de/Img/data_connect_admin-tasks.png)

Führen Sie als Erstes auf jedem Ihrer Linux-Server ein Skript aus. Dieses Skript konfiguriert einen von Tableau verwalteten Kubernetes-Cluster in Ihrer Umgebung. Der Kubernetes-Cluster wird von Tableau verwaltet.

Nachdem Kubernetes konfiguriert ist, stellen Sie einen Docker-Container in dem Cluster bereit. Tableau wird dann den Bridge-Client in dem Container bereitstellen und remote verwalten. Nachdem diese Konfiguration mit Tableau eingerichtet ist, ordnen Sie Verbindungen zu Ihren privaten Netzwerkdatenquellen zu.

Für weitere Informationen über das Bereitstellen von Data Connect laden Sie bitte das folgende Whitepaper herunter: [Accessing Your Private Network Data with Tableau Cloud - Best Practices for Data Connect and Tableau Bridge](https://www.tableau.com/de-de/learn/whitepapers/tableau-bridge-data-connect-best-practices-guide) (Zugreifen auf Ihre privaten Netzwerkdaten mit Tableau Cloud – Best Practices für Data Connect und Tableau Bridge).

## Datenbankkonnektivität

Abfragen werden von dem Bridge-Client in dem Cluster verwaltet. Ihre Daten werden direkt von dem Bridge-Client an Tableau Cloud übertragen. Data Connect erfordert keinen externen Netzwerkzugriff, keine Firewall-Lücken und keinen Remote-Computerzugriff.

![](/tableau/current/de-de/online/de-de/Img/data_connect_query_data_flow.png)

1. Der Bridge-Client stellt über sichere WebSockets (wss://) eine dauerhafte Verbindung zu dem Tableau Cloud\-Data Connect-Dienst her. Dann wartet der Client auf eine Anfrage von Tableau Cloud.
2. - Bei Datenquellen mit Direkt- oder virtuellen Verbindungen initiiert Tableau Cloud eine Abfrage an den Bridge-Client.
    - Bei Datenquellen mit einer Extraktverbindung, die Aktualisierungszeitpläne verwenden, erhält der Client die Aktualisierungszeitplan-Anfrage und kontaktiert Tableau Cloud über eine sichere Verbindung (https://) für die Datenquelldateien (.tds).
3. Der Bridge-Client stellt eine Verbindung zu den privaten Netzwerkdaten her, wobei er die Anmeldeinformationen verwendet, die in der Auftragsanforderung enthalten sind.
4. Die Datenbank gibt die Ergebnisse der Abfrage zurück.
5. Der Bridge-Client empfängt die Nutzlast und gibt sie an den Data Connect-Dienst zurück.