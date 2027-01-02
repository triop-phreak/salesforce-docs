---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 827d9fa83e51917a15a86d013f3500d441fc7e2b0814e9ef1d51ab314d072e29
title: Datenbanktreiber
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de6c64f5a760fef3c2e6a17ad8f7feb3d96c7f8faaa2cdd722ee040d5b16048e
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Zum Hauptinhalt springen](#main-content)

# Datenbanktreiber

Damit Tableau Connector mit der Datenbank kommunizieren kann, wird ein Treiber benötigt. Bevor Sie in Tableau Server eine Verbindung zu Datenquellen herstellen können, müssen Sie Treiber für die Datenquellen installieren, die Sie nutzen möchten. Sie können Informationen zu unterstützten Datenquellen für Tableau Server für Linux auf der [Seite "Technische Spezifikationen zu Tableau Server"](https://www.tableau.com/de-de/products/techspecs#server) finden. Links zu Treibern und Installationsanleitungen für alle unterstützten Connectoren finden Sie auf der [Seite "Treiber-Download"](https://www.tableau.com/de-de/support/drivers).

**Wichtig:** Sie müssen den PostgreSQL-Treiber installieren, wenn Sie die integrierten [Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview.htm) verwenden möchten. Den Treiber finden Sie auf der [Treiber-Download-Seite](https://www.tableau.com/de-de/support/drivers).

## Installieren von Treibern auf einem Server mit mehreren Knoten

Sie müssen alle Treiber für Ihre Datenquellen auf dem ursprünglichen Knoten in einem Tableau Server-Cluster installieren. Wenn Sie Tableau Server auf mehreren Knoten installieren, müssen Sie Treiber auch auf jedem Knoten installieren, auf dem einer der folgenden Prozesse ausgeführt wird:

- Anwendungsserver (Vizportal)
- Hintergrundprozesskomponente
- Datenserver
- VizQL Server

## Beenden des Servers vor dem Aktualisieren von Treibern

Beim Aktualisieren von Treibern empfehlen wir Ihnen, Tableau Server zu stoppen, bevor Sie die neue Treiberversion installieren und die alte deinstallieren. Dies ist möglicherweise nicht für alle Treiber erforderlich, aber das Stoppen des Servers stellt sicher, dass alle Verbindungen den aktualisierten Treiber ohne Konflikte verwenden.