---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84018c1fb510f83feb51a64b78835f6a1942b87525b74861d613fd8ad95ad0cf
title: Erste Schritte mit Resource Monitoring Tool
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54c7714d524dc1935abb2f3cb88ea96560aefd25e054eed3c83c7458ea44cede
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau Resource Monitoring Tool

Dieser Artikel soll Ihnen den Einstieg in Tableau Resource Monitoring Tool erleichtern. Er enthält Links zu anderen Artikeln mit Informationen, die Sie benötigen, um die Installation von Resource Monitoring Tool vorzubereiten, sowie Links zu Upgrade- und anderen nützlichen Ressourcen.

In dem Bestreben, uns an unserem Unternehmenswert der Gleichstellung auszurichten, haben wir nicht-inklusive Terminologie wo immer möglich geändert. Da die Änderung von Begriffen an bestimmten Stellen zu einer grundlegenden Änderung führen kann, behalten wir die vorhandene Terminologie bei. Daher werden Sie die Begriffe möglicherweise weiterhin in Befehlen und Optionen der Kommandozeile (CLI), Installationsordnern, Konfigurationsdateien und anderen Instanzen finden. Weitere Informationen finden Sie unter [Über Tableau-Hilfe](https://help.tableau.com/current/tableau/de-de/about-tableau-help.htm).

## Vorinstallation

### Produktkompatibilität mit Tableau Server

Resource Monitoring Tool kann installiert werden, um unterstützte Tableau Server-Versionen zu überwachen.

In der folgenden Tabelle ist die Versionskompatibilität zwischen Resource Monitoring Tool (RMT) und Tableau Server aufgeführt:

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT-Version</th><th>BS-Support</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>-Version</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows, Linux</td><td>2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x, 2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows, Linux</td><td>2024.1.x, 2024.2.x, 2024.3.x, 2025.1.x, 2025.2.x, 2025.3.x, 2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x, 2025.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows, Linux</td><td><p>2022.3.x, 2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows, Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Resource Monitoring Tool Kompatibilität von Server (RMT-Server) und Agent

Im Allgemeinen empfehlen wir, die gleiche Version von RMT-Server und Agent zu installieren, um sicherzustellen, dass sie kompatibel sind. Bei Agents, die Versionen verwenden, die nicht mit der Version des RMT-Servers kompatibel sind, wird ein kritischer Vorfall protokolliert. Weitere Informationen finden Sie unter [Agent-Vorfälle](https://help.tableau.com/current/server/de-de/rmt-incidents-agents-unlicensed.htm).

### Konzepte und Begriffe

Machen Sie sich mit den Konzepten und Begriffen vertraut, die in den Themen zu Resource Monitoring Tool verwendet werden. Weitere Informationen finden Sie unter [Concepts](https://help.tableau.com/current/server/de-de/rmt-concepts.htm).

### Setup-Architektur

Resource Monitoring Tool besteht aus zwei Hauptkomponenten: Resource Monitoring Tool\-Server (RMT-Server) und Agent. Der RMT-Server sollte auf einem eigenen Computer installiert werden und der Agent wird auf jedem Knotenpunkt Ihres Tableau Server-Clusters installiert. Weitere Informationen zur Setup-Architektur finden Sie unter [Installieren des Tableau Resource Monitoring Tools](https://help.tableau.com/current/server/de-de/rmt-admin-installation.htm).

Eine Ansicht auf hoher Ebene des Resource Monitoring ToolSetups. Dieses Diagramm zeigt einen Tableau Server-Cluster mit drei Knoten.

![Diagramm zu den Beziehungen zwischen einem Masterserver und Tableau-Serverclustern sowohl für die Produktion als auch für Entwicklung/Tests.](/tableau/current/de-de/server/de-de/Img/rmt-setup-architecture.png)

### Mindestanforderungen an die Hardware und Empfehlungen für Resource Monitoring Tool

Resource Monitoring Tool übernimmt die gesamte Verarbeitungs-, Aggregations-, Speicher- und Webschnittstelle zu den Überwachungsdaten, die von Ihrer Tableau Server-Installation gesammelt wurden. Für den Produktionseinsatz sollte die Maschine, auf der Sie Resource Monitoring Tool installieren, die Hardware-Mindestempfehlungen erfüllen oder übertreffen. Für weitere Informationen, siehe [Mindestanforderungen an die Hardware und Empfehlungen für Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-min-hardware-req.htm).

### Checkliste für die Vorinstallation für Resource Monitoring Tool

Bevor Sie die Installation Resource Monitoring Tooldurchführen, überprüfen Sie diese Aktionspunkte und führen Sie alle notwendigen Schritte durch: [Checkliste für die Vorinstallation – Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-install-checklist.htm)

## Aktualisierung Resource Monitoring Tool

Anweisungen zum Aktualisieren von Resource Monitoring Toolfinden Sie unter [Aktualisieren von Resource Monitoring Tool](https://help.tableau.com/current/server/de-de/rmt-admin-upgrade.htm).

## Problembehebung

Achten Sie darauf, dass Sie das Thema zur [Fehlerbehebung Tableau Resource Monitoring Tool Probleme](https://help.tableau.com/current/server/de-de/rmt-faq.htm) nach Antworten auf häufig gestellte Fragen durchsuchen, bevor Sie den Support kontaktieren.

## Andere Artikel in diesem Abschnitt