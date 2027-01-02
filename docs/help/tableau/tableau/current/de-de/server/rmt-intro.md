---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d81e58ea137236e16cd65267205e270393a0c3d6b390d3d2fedf0133a2453fca
title: Über Resource Monitoring Tool
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1bb3fee1b02ea45b777721a18a7f59ea9108265fb2666074f7f996b06399f3c
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Resource Monitoring Tool

Dieses Dokument gibt Ihnen einen Überblick über die Tableau Resource Monitoring Tool.

## Was ist Resource Monitoring Tool?

Das Resource Monitoring Tool ist ein Tool, mit dem Sie den Zustand und die Leistung Ihrer Tableau Server-Instanz überwachen können. Es sammelt Daten aus Ihrer Tableau Server-Instanz, um einen umfassenden Überblick über den Zustand von Tableau Server zu bieten. Mit diesem Tool können Sie feststellen, was zu langsamen Ladezeiten, dem Fehlschlagen von Extrakten und anderen kritischen Problemen führt. Damit Sie Resource Monitoring Tool verwenden können, muss Advanced Management auf Ihrem Server aktiviert sein. Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server/de-de/itm_intro.htm)

Resource Monitoring Tool besteht aus zwei Hauptkomponenten: Resource Monitoring Tool\-Server (RMT-Server) und Agent.

- Auf dem RMT-Server werden die Daten von Tableau Server gesammelt und über eine Webschnittstelle bereitgestellt. Hier können Sie auch den Zustand und die Leistung von Tableau Server konfigurieren, überwachen und analysieren.
- Auf jedem der Knotenpunkte in Ihrem Tableau-Cluster wird ein Agent ausgeführt, um deren Leistung und Aktivität zu überwachen. Das folgende Diagramm veranschaulicht die Interaktion zwischen einem Tableau Server-Knotenpunkt und dem RMT-Server.

![Ein Diagramm, das den Datenfluss von einem Masterserver zu einem Knoten veranschaulicht.](/tableau/current/de-de/server/de-de/Img/rmt-data-flow.png)

## Andere Artikel in diesem Abschnitt