---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1eba5a5b5e76fc4524e03e5792b1ceb3f9479d2b5b156201d153337213667e9
title: Über Resource Monitoring Tool
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00162e81833723c63767193451463323c0485d0cb58f4634f424f877bc71d652
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Resource Monitoring Tool

Dieses Dokument gibt Ihnen einen Überblick über die Tableau Resource Monitoring Tool.

## Was ist Resource Monitoring Tool?

Das Resource Monitoring Tool ist ein Tool, mit dem Sie den Zustand und die Leistung Ihrer Tableau Server-Instanz überwachen können. Es sammelt Daten aus Ihrer Tableau Server-Instanz, um einen umfassenden Überblick über den Zustand von Tableau Server zu bieten. Mit diesem Tool können Sie feststellen, was zu langsamen Ladezeiten, dem Fehlschlagen von Extrakten und anderen kritischen Problemen führt. Damit Sie Resource Monitoring Tool verwenden können, muss Advanced Management auf Ihrem Server aktiviert sein. Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/de-de/itm_intro.htm)

Resource Monitoring Tool besteht aus zwei Hauptkomponenten: Resource Monitoring Tool\-Server (RMT-Server) und Agent.

- Auf dem RMT-Server werden die Daten von Tableau Server gesammelt und über eine Webschnittstelle bereitgestellt. Hier können Sie auch den Zustand und die Leistung von Tableau Server konfigurieren, überwachen und analysieren.
- Auf jedem der Knotenpunkte in Ihrem Tableau-Cluster wird ein Agent ausgeführt, um deren Leistung und Aktivität zu überwachen. Das folgende Diagramm veranschaulicht die Interaktion zwischen einem Tableau Server-Knotenpunkt und dem RMT-Server.

![Ein Diagramm, das die Übertragung von Hardwaremetriken, Nutzungs- und Leistungsmetriken und ihren entsprechenden benutzerfreundlichen Namen und Datenstrukturen von einem Masterserver zu einem Knoten veranschaulicht.](/tableau/current/de-de/server-linux/de-de/Img/rmt-data-flows-linux.png)

## Andere Artikel in diesem Abschnitt