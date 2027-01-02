---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 951e160e4713f719b3e0d50e662cc0a38a880f59c3363696fd97bb91591f1003
title: Tableau Server in der Alibaba Cloud in einer verteilten Umgebung selbst bereitstellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e09fd86b3eb314f3ada6eb5907943baea83e6a3b3fbd57bd177621a58c715496
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server in der Alibaba Cloud in einer verteilten Umgebung selbst bereitstellen

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Sie können Tableau Server auf zwei virtuellen Maschinen (VMs) in einer verteilten Umgebung, auch als Cluster bezeichnet, ausführen. Wenn Sie Tableau Server jedoch in einer hochverfügbaren (HA - high available) verteilten Umgebung ausführen möchten, müssen Sie drei oder mehr Alibaba Cloud Elastic Compute Service Instanzen (ECS) desselben Typs und derselben Kapazität starten und diese als zusätzliche Knoten konfigurieren. Im folgenden Szenario wird von drei ECS-Instanzen ausgegangen, auf denen jeweils ein Tableau Server installiert ist. Eine der Instanzen ist als Ausgangsknoten, die anderen beiden sind als weitere Knoten konfiguriert.

Die folgenden Schritte zeigen, wie Sie einen Tableau Server auf einem Cluster aus drei ECS-Instanzen in einer hoch verfügbaren und skalierbaren Konfiguration installieren und bereitstellen.

## Schritt 1: Erstellen einer Alibaba Virtual Private Cloud (VPC)

Sie benötigen eine bestehende Alibaba Virtual Private Cloud (VPC) mit einem privaten und einem öffentlichen Subnetz in drei verschiedenen Zonen. Für Informationen zur Planung und Erstellung eines benutzerdefinierten VPC-Netzwerks mit Subnetz, siehe [Planung und Design eines VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) auf der Alibaba-Website.

![Mehrzonenarchitektur mit öffentlichen und privaten Subnetzen in jeder Zone.](/tableau/current/de-de/server-linux/de-de/Img/ts_alibaba_three_zone.png)

## Schritt 2: Bereitstellen von drei ECS-Instanzen

Stellen Sie drei ECS-Instanzen desselben Typs und derselben Kapazität im privaten Subnetz bereit und verteilen Sie die Knoten auf die verfügbaren Zonen. Wählen Sie Instanzen, die den [Systemanforderungen](https://help.tableau.com/current/server-linux/de-de/ts_alibaba_virtual_machine_selection.htm) für Tableau Server entsprechen. Sie installieren Tableau Server auf jede der ECS-Instanzen und verwenden einen Knoten als den initialen Server und die zwei anderen Knoten als zusätzliche Server.

Weitere Informationen zum Installieren von Tableau Server in einer verteilten Linux-Umgebung finden Sie unter [Verteilte Tableau Server-Installationen mit Hochverfügbarkeit](https://help.tableau.com/current/server-linux/de-de/distrib_ha.htm) und [Installieren und Konfigurieren von weiteren Knoten](https://help.tableau.com/current/server-linux/de-de/install_additional_nodes.htm).

![Ein Netzwerkdiagramm, das die Bereitstellungsarchitektur für einen Tableau Server in der Alibaba Cloud veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/ts_alibaba_three_zone_primary_worker.png)

## Schritt 3: Erstellen eines Alibaba Server-Load Balencer für den Tableau Server-Cluster

Lesen Sie auf der Alibaba-Website [Hochverfügbarkeit mit dem Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.html) und befolgen Sie die Schritte, um den Load Balancer in Ihrer Alibaba Virtual Private Cloud (VPC) zu starten.

1. Erstellen und starten Sie einen öffentlichen Load Balancer für das Internet. Befolgen Sie die Schritte zur [Implementierung von Hochverfügbarkeit mithilfe von Server Load Balancer](https://www.alibabacloud.com/help/doc-detail/59331.htm) auf der Alibaba-Website.
2. Stellen Sie sicher, dass Ihre ECS-Sicherheitsgruppe so konfiguriert ist, dass sie ausschließlich Zugang zu den Ports 80 oder 443 ermöglicht, wobei die Quelle auf Hosts oder Hostbereiche beschränkt ist, die auf Tableau Server zugreifen. Für weitere Informationen zu ECS-Sicherheitsgruppen, siehe [Fälle für die Konfiguration von ECS-Sicherheitsgruppen](https://www.alibabacloud.com/help/doc-detail/65408.html) auf der Alibaba-Website.
3. Geben Sie den Ping-Pfad als / an.
4. Wählen Sie die Tableau Server\-Instanzen und befolgen Sie die Anweisungen in [Regionenübergreifenden Lastenausgleich durch den Global Traffic Manager erreichen](https://www.alibabacloud.com/help/doc-detail/85980.html) auf der Alibaba-Website, sodass der Load Balancer den Traffic innerhalb der Instanzen in mehreren Zonen ausgleicht.
5. Aktualisieren Sie Tableau Server, damit das Lastenausgleichsmodul verwendet wird. Weitere Informationen finden Sie unter [Hinzufügen eines Lastenausgleichs](https://help.tableau.com/current/server-linux/de-de/distrib_lb.htm) in der Tableau Server-Hilfe.