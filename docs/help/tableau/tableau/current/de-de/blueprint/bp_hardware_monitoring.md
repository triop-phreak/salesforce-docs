---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f703f16df96b23854d1caa0d6cf8147b4f0a5332ee67a21051f5c512cf5f4350
title: Hardwareüberwachung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_hardware_monitoring.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_hardware_monitoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3a7c16ae7d05d66fe0872e0f27642111742f4b5e25127c48dac8473762df7c5
description: Blueprint guidance on routinely monitoring the hardware underlying Tableau Server for capacity and reliability.
---
[Zum Hauptinhalt springen](#main-content)

# Hardwareüberwachung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Eine Anwendung kann nur so zuverlässig und leistungsfähig sein wie die Hardware, auf der sie ausgeführt wird. Deshalb muss die Ihrer Tableau Server-Bereitstellung zugrunde liegende Infrastruktur regelmäßig auf mögliche Kapazitätsengpässe überwacht werden. Dies beugt der Überbelastung des Systems vor, unabhängig davon, ob es sich um physische Server oder virtuelle Maschinen, um lokale oder Cloudbereitstellungen handelt. Systemadministratoren sollten dabei die CPU- und Arbeitsspeicherauslastung, Speicher-E/A-Vorgänge, den Speicherplatz und die Nutzung der Netzwerkbandbreite überwachen.

## Tableau Server

Ab Version 2019.3 bietet das als Bestandteil von [Tableau Advanced Management](https://help.tableau.com/current/server/de-de/itm_intro.htm) lizenzierte [Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-intro.htm) in einer Webbenutzeroberfläche für alle Features einen umfassenden Überblick über den Status von Tableau Server. Der [Agent für das Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#agent-service) wird auf jedem Knoten in Ihrem Tableau-Cluster für die Überwachung der Nutzung, Leistung und Aktivität der Hardware ausgeführt. Die Daten dafür erfasst der [Masterserver des Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-concepts.htm#master-service). Die Leistung von Prozessor, Arbeitsspeicher, Datenträgerwarteschlange und Netzwerk wird dabei mithilfe von WMI mehrmals pro Sekunde zur Berechnung von Durchschnittswerten ermittelt. Ein als kritisch protokolliertes Ausfallereignis der Umgebung wird standardmäßig alle 15 Sekunden abgefragt. Dies folgt einer Drei-Versuche-Regel. Wenn der Server offline ist oder bei drei aufeinanderfolgenden Abfrageintervallen nicht innerhalb von 30 Sekunden antwortet, wird ein kritischer Vorfall erstellt. Weitere Informationen finden Sie unter [Leistung](https://help.tableau.com/current/server/de-de/rmt-charts.htm#performance) und [Umgebung nicht ausgeführt](https://help.tableau.com/current/server/de-de/rmt-incidents-environment-down.htm).

![Tableau Resource Monitoring Tool – Umgebungsübersicht.](/tableau/current/de-de/blueprint/de-de/Img/rmt-charts-environment-overview-performance.png)

BEST-PRACTICE-EMPFEHLUNG:

Für die Gewährleistung von ausreichend Spielraum und die Minimierung von Ressourcenengpässen berechnen Sie die im Folgenden aufgeführten Werte auf der Grundlage Ihrer Hardwarespezifikation und legen die [Schwellenwerte für Hardwarevorfälle](https://help.tableau.com/current/server/de-de/rmt-incidents-hardware.htm) des Resource Monitoring Tool folgendermaßen fest:

- CPU über 80 % für 5 Minuten
- Arbeitsspeicher weniger als 25 % verfügbar
- Festplattenspeicher unter 20 % verfügbar

Je nach im Unternehmen geltenden Überwachungskonzept kann die Hardwareüberwachung mit einem Agent-basierten Unternehmensdienst zur Überwachung oder mit [PerfMon](https://help.tableau.com/current/server/de-de/perf_collect_perfmon.htm) unter Windows ([Beispielarbeitsmappe](https://help.tableau.com/current/server/de-de/perf_analyze_sample_workbook.htm)) durchgeführt werden. Linux-Administratoren verwenden die sysstat-Tools oder vmstat zur Erfassung der Daten, die dann wie bei der Windows-Version in einer Arbeitsmappe analysiert werden können. Bei der Bereitstellung auf virtuellen Plattformen wie VMware, HyperV oder Citrix oder in einer öffentlichen Cloud wie [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring_ec2.html) (CloudWatch), [Microsoft Azure](https://docs.microsoft.com/de-de/azure/virtual-machines/windows/monitor) (Azure Portal), oder [Google Cloud Platform](https://cloud.google.com/products/management/) (Google Stackdriver) können Sie Dienstprogramme dieser Plattformen zur Überwachung des Zustands der jeweiligen virtuellen Maschinen nutzen. Diese Tools unterstützen in der Regel die automatische Überwachung Ihrer Infrastruktur und geben Warnungen aus, wenn die von Ihnen eingestellten Schwellenwerte von 75 % bis 85 % Nutzung überschritten werden.

Alternativ steht mit [TabMon](https://github.com/tableau/TabMon) ein kostenloses Open-Source-Cluster-Überwachungstool für Tableau Server zur Verfügung. TabMon bietet eine strukturierte Ausgabe, die mit Tableau Desktop analysiert werden kann. Weitere Informationen erhalten Sie in der [Tour zur TabMon-Beispielarbeitsmappe](https://www.youtube.com/watch?v=62fZ3py0ZDA). Darin wird gezeigt, wie die CPU- und Arbeitsspeicherauslastung, Speicher-E/A-Vorgänge, der Speicherplatz sowie die Netzwerkbandbreite auf der Tableau Server-Prozessebene überwacht werden können. Diese Informationen sind hilfreich für die Skalierung von Tableau Server. In der Datei TabMon.config sollte für eine handhabbare Größe der Erfassungsdatenbank eine Überwachung für alle 300 Sekunden und die Aufbewahrung von Daten für 30 Tage festgelegt werden.

## Tableau Cloud

Einer der Vorteile von Tableau Cloud ist, dass es als SaaS-Analytics-Plattform von Tableau verwaltet und optimiert wird. Wenn Sie eine Verbindung zu lokalen Daten herstellen, sollte die Verfügbarkeit und Aktivität von Tableau Bridge überwacht werden. Als Site-Administrator haben Sie verschiedene Möglichkeiten, um den Tableau Bridge-Client zu überwachen:

- [Überwachen des Verkehrs zu Datenquellen](https://help.tableau.com/current/online/de-de/adminview_bridge_datasources.htm) mit Direktverbindungen mithilfe der integrierten Verwaltungsansichten
- [Überwachen des Clientstatus auf der Seite der Site-Einstellungen](https://help.tableau.com/current/online/de-de/to_enable_bridge_live_connections.htm#understand-client-status)
- [Überwachen der Bridge-Extraktleistung](https://help.tableau.com/current/online/de-de/adminview_bridge_extract.htm) mithilfe der integrierten Verwaltungsansichten
- Einrichten von Datenquelleninhabern für Benachrichtigungen zur Extraktaktualisierung

Beachten Sie, dass die Datenquelleninhaber diejenigen Benutzer sind, die E-Mails erhalten, wenn die Datenquellen fehlschlagen. Dies ist speziell in einem zentral verwalteten Modell bedeutsam, da die Inhaber der Bridge-Clients die Site-Administratoren sind und diese in der Regel konsultiert werden müssen, wenn Fehler auftreten und behoben werden müssen. Da diese nicht automatisch benachrichtigt werden, richten Datenquelleninhaber, die nicht Inhaber des Bridge-Clients sind, im Allgemeinen eine automatische E-Mail-Weiterleitung an Site-Administratoren ein, um diese über die Probleme auf dem Laufenden zu halten.

Als Datenquellenveröffentlicher haben Sie verschiedene Möglichkeiten zur Fehlerbehebung, wenn Sie das Gefühl haben, dass ein Extrakt ungewöhnlich viel Zeit in Anspruch nimmt. Eine Extraktaktualisierung über Bridge besteht aus zwei Vorgängen: Die Extrakte werden lokal über Bridge abgerufen und dann an Online gesendet, um sie verfügbar zu machen. Zur Isolierung der Problemursache kann es sinnvoll sein, den gleichen Extrakt in Tableau Desktop auszuführen und die Dauer des Extraktvorgangs mit der Dauer der Ausführung in Bridge zu vergleichen. Alle dabei auftretenden Unregelmäßigkeiten sollten Ihrer Tableau-Kontaktperson zur Prüfung und Behebung gemeldet werden.