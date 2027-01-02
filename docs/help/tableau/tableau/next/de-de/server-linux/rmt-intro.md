---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e708bbfb858e7280309e3a7d45685ac01f54c730f838eaa93afae2bf11f35ac8
title: Über Resource Monitoring Tool
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d111f92851b4a7d71bf8367c99bf4eaf3014219cb6881a59d858a31443c358f
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Resource Monitoring Tool

Dieses Dokument gibt Ihnen einen Überblick über die Tableau Resource Monitoring Tool.

## Was ist Resource Monitoring Tool?

Das Resource Monitoring Tool ist ein Tool, mit dem Sie den Zustand und die Leistung Ihrer Tableau Server-Instanz überwachen können. Es sammelt Daten aus Ihrer Tableau Server-Instanz, um einen umfassenden Überblick über den Zustand von Tableau Server zu bieten. Mit diesem Tool können Sie feststellen, was zu langsamen Ladezeiten, dem Fehlschlagen von Extrakten und anderen kritischen Problemen führt. Damit Sie Resource Monitoring Tool verwenden können, muss Advanced Management auf Ihrem Server aktiviert sein. Weitere Informationen zu Advanced Management finden Sie unter [Über Tableau Advanced Management in Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/itm_intro.htm)

Resource Monitoring Tool besteht aus zwei Hauptkomponenten: Resource Monitoring Tool\-Server (RMT-Server) und Agent.

- Auf dem RMT-Server werden die Daten von Tableau Server gesammelt und über eine Webschnittstelle bereitgestellt. Hier können Sie auch den Zustand und die Leistung von Tableau Server konfigurieren, überwachen und analysieren.
- Auf jedem der Knotenpunkte in Ihrem Tableau-Cluster wird ein Agent ausgeführt, um deren Leistung und Aktivität zu überwachen. Das folgende Diagramm veranschaulicht die Interaktion zwischen einem Tableau Server-Knotenpunkt und dem RMT-Server.

![Ein Diagramm, das die Übertragung von Hardwaremetriken, Nutzungs- und Leistungsmetriken und ihren entsprechenden benutzerfreundlichen Namen und Datenstrukturen von einem Masterserver zu einem Knoten veranschaulicht.](/tableau/next/de-de/server-linux/de-de/Img/rmt-data-flows-linux.png)

## Andere Artikel in diesem Abschnitt