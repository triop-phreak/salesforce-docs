---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a94c3c172ae88225819843dbd74cd5ebbf892164262226220f6a560fa68f282f
title: Über Resource Monitoring Tool
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c00aa3777a07529563c9b91a40c9c6b1d2df3f663e98b6941ca16b9caad9064b
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Resource Monitoring Tool

Dieses Dokument gibt Ihnen einen Überblick über die Tableau Resource Monitoring Tool.

## Was ist Resource Monitoring Tool?

Das Resource Monitoring Tool ist ein Tool, mit dem Sie den Zustand und die Leistung Ihrer Tableau Server-Instanz überwachen können. Es sammelt Daten aus Ihrer Tableau Server-Instanz, um einen umfassenden Überblick über den Zustand von Tableau Server zu bieten. Mit diesem Tool können Sie feststellen, was zu langsamen Ladezeiten, dem Fehlschlagen von Extrakten und anderen kritischen Problemen führt. Damit Sie Resource Monitoring Tool verwenden können, muss Advanced Management auf Ihrem Server aktiviert sein. Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/v0.0/server/de-de/itm_intro.htm)

Resource Monitoring Tool besteht aus zwei Hauptkomponenten: Resource Monitoring Tool\-Server (RMT-Server) und Agent.

- Auf dem RMT-Server werden die Daten von Tableau Server gesammelt und über eine Webschnittstelle bereitgestellt. Hier können Sie auch den Zustand und die Leistung von Tableau Server konfigurieren, überwachen und analysieren.
- Auf jedem der Knotenpunkte in Ihrem Tableau-Cluster wird ein Agent ausgeführt, um deren Leistung und Aktivität zu überwachen. Das folgende Diagramm veranschaulicht die Interaktion zwischen einem Tableau Server-Knotenpunkt und dem RMT-Server.

![Ein Diagramm, das den Datenfluss von einem Masterserver zu einem Knoten veranschaulicht.](/tableau/next/de-de/server/de-de/Img/rmt-data-flow.png)

## Andere Artikel in diesem Abschnitt