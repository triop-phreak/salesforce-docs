---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c15f7fdce2ba963d25055c40d0d01076f334f2e8e03d7e27da0b984fe4cf59a
title: Datenbanktreiber
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/dbdriver.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1665e5617696e7051eb3baf1b8d1ca526677812ff66e6cf9a4c87fca838e1af3
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Zum Hauptinhalt springen](#main-content)

# Datenbanktreiber

Damit Tableau Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Bevor Sie in Tableau Server eine Verbindung zu Datenquellen herstellen können, müssen Sie Treiber für die Datenquellen installieren, die Sie nutzen möchten. Links zu Treibern und Installationsanleitungen für alle unterstützten Connectoren finden Sie auf der [Seite "Treiber-Download"](https://www.tableau.com/de-de/support/drivers).

**Wichtig:** Ab Version 2023.1.0 müssen Sie den PostgreSQL-Treiber installieren, wenn Sie die integrierten [Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview.htm) verwenden möchten. Den Treiber finden Sie auf der [Treiber-Download-Seite](https://www.tableau.com/de-de/support/drivers).

## Installieren von Treibern auf einem Server mit mehreren Knoten

Sie müssen alle Treiber für Ihre Datenquellen auf dem ursprünglichen Knoten in einem Tableau Server-Cluster installieren. Wenn Sie Tableau Server auf mehreren Knoten installieren, müssen Sie Treiber auch auf jedem Knoten installieren, auf dem einer der folgenden Prozesse ausgeführt wird:

- Anwendungsserver (Vizportal)
- Hintergrundprozesskomponente
- Datenserver
- VizQL Server

## Beenden des Servers vor dem Aktualisieren von Treibern

Beim Aktualisieren von Treibern empfehlen wir Ihnen, Tableau Server zu stoppen, bevor Sie die neue Treiberversion installieren und die alte deinstallieren. Dies ist möglicherweise nicht für alle Treiber erforderlich, aber das Stoppen des Servers stellt sicher, dass alle Verbindungen den aktualisierten Treiber ohne Konflikte verwenden.