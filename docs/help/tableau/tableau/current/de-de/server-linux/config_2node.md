---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 682de36dbd0b94e0d92e4249776c1b147cecc805c71a9667832cbbcc130f1212
title: Installieren von Tableau Server auf einem Cluster mit zwei Knoten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: accee80a8f1e9504fb946a229c36947d1f8e187f6a569fab4b295c079db3185b
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server auf einem Cluster mit zwei Knoten

Beim Installieren von Tableau Server auf einem Cluster mit zwei Knoten können Sie Serverprozesse auf einem oder beiden Knoten installieren. Ein Cluster mit zwei Knoten kann die Leistung von Tableau Server verbessern, weil die Arbeit auf mehrere Maschinen verteilt wird.

Bei Clustern mit zwei Knoten gilt es Folgendes zu beachten:

- Ein Cluster mit zwei Knoten bietet kein Failover und unterstützt keine Hochverfügbarkeit.
- Sie können nicht mehrere Instanzen des Repositorys auf einem Cluster mit zwei Knoten installieren, und das Repository muss sich auf dem Ausgangsknoten befinden.

Wenn Sie Failover oder Hochverfügbarkeit oder eine zweite Instanz des Repositorys benötigen, müssen Sie Tableau Server auf einem Cluster installieren, der mindestens über drei Computer verfügt. In einem Cluster mit mindestens drei Knoten können Sie zwei Instanzen des Repositorys konfigurieren, was Ihnen die Möglichkeit zum Cluster-Failover gibt.