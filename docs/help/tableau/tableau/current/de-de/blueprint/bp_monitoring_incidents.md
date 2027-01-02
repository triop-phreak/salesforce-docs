---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41cc42710ed881903ea75f1f1323728faa16818463949ef4979f8251cf3b96a0
title: Vorfälle für das Resource Monitoring Tool
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 08b82d50715186f7dc9ee5c440de32e1ba3286942e11f2e27d1f6bbeca8e77a6
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Zum Hauptinhalt springen](#main-content)

# Vorfälle für das Resource Monitoring Tool

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Ab Version 2019.3 bietet das als Bestandteil von [Tableau Advanced Management](https://help.tableau.com/current/server/de-de/itm_intro.htm) lizenzierte [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) in einer Webbenutzeroberfläche für alle Features einen umfassenden Überblick über den Status von Tableau Server. Der [Agent für das Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#agent-service) wird auf jedem Knoten in Ihrem Tableau-Cluster für die Überwachung der Leistung und Aktivität ausgeführt. Die Daten dafür erfasst der [Master-Server des Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#master-service).

Es sollten bestimmte Vorfälle vordefiniert werden, die ungewöhnliche Situationen anzeigen. Dazu gehört eine Vielzahl von Ereignissen sowohl für Tableau Server als auch für den Server, auf dem das Programm ausgeführt wird. Es können dabei globale Vorfälle konfiguriert und dann für eine Umgebung überschrieben werden. Es gibt drei Ebenen von Vorfällen: Info, Warnung und Kritisch Weitere Informationen finden Sie unter [Vorfälle für das Resource Monitoring Tool](https://help.tableau.com/v2019.3/server/de-de/rmt-incidents-index-incidents.htm).

Über die Protokollierung der unter [Hardwareüberwachung](https://help.tableau.com/current/blueprint/de-de/bp_hardware_monitoring.htm) dargestellten Hardware- und Umgebungsausfälle hinaus werden Vorfälle aus folgenden Gründen protokolliert:

- [Extraktfehler](https://help.tableau.com/current/server/de-de/rmt-incidents-extract-failure.htm) – wird als Warnung protokolliert, wenn ein Extraktfehler in Tableau auftritt.
- [Langsame Abfrage](https://help.tableau.com/current/server/de-de/rmt-incidents-slow-query.htm) – wird protokolliert, wenn eine Abfrage einen Schwellenwert überschreitet. Standardmäßig löst ein Slow Query-Ereignis eine Warnung aus, wenn eine Datenabfrage mindestens 30 Sekunden dauert.
- [Langsame Ansicht](https://help.tableau.com/current/server/de-de/rmt-incidents-slow-view.htm) – wird protokolliert, wenn eine Ansichtsanforderung einen Schwellenwert überschreitet. Standardmäßig wird für den Vorfall einer langsamen Ansicht eine Warnung ausgelöst, wenn eine Ansichtsanforderung mindestens 1 Minute für das Laden benötigt.
- [Nicht lizenzierte Agents](https://help.tableau.com/current/server/de-de/rmt-incidents-agents-unlicensed.htm) – wird als kritisch protokolliert, wenn Tableau Server nicht korrekt für die Verwendung des Resource Monitoring Tool lizenziert ist.