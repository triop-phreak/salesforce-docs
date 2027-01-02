---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b95885aad05c834f3b643c2494515a7e2121dc0678e472fe287400b209bebb1d
title: Tableau-Plattformarchitektur
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 719bae81b5caef96be3fb74273afceebee8d83dc143e6da4c5ca9849e00f34ce
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Plattformarchitektur

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Tableau Server bietet Ihren Benutzer eine komplette moderne Analytics-Plattform. Die Tableau-Architektur ist flexibel und bietet die Möglichkeit, die Plattform de facto überall auszuführen. Sie können Tableau Server lokal, in Ihrer privaten Cloud oder im Rechenzentrum, auf Amazon EC2, Google Cloud Platform, MS Azure oder auf Alibaba Cloud installieren. Tableau Server kann auch auf Virtualisierungsplattformen ausgeführt werden.

Um die Dienste auf verschiedenen Ebenen bereitzustellen, arbeiten mehrere Server-Prozesse zusammen. Informationen dazu erhalten Sie unter [Tableau Server-Prozesse](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes) in Tableau Public. Da Tableau Server in eine Vielzahl von Komponenten in Ihrer IT-Infrastruktur eingebunden ist, müssen Sie wissen, wie diese Einbindung erfolgt. Weitere Informationen zu Prozessen finden Sie unter „Tableau Server-Prozesse“ ([Windows](https://help.tableau.com/current/server/de-de/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/processes.htm)). Wenn Sie mehr über die Tableau Server-Prozesse erfahren möchten, wie sie in der Referenzarchitektur für die minimale unternehmenstaugliche Tableau Server-Bereitstellung eingesetzt werden, lesen Sie Teil 2 des Bereitstellungshandbuchs zu Tableau Server Enterprise: [Teil 2 – Einführung in die Referenzarchitektur für die Bereitstellung von Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_part2.htm).

## Tableau Cloud

Tableau Cloud ist eine skalierbare SaaS-Software (Software as a Service) zur Bereitstellung Tausender Sites mit Tausenden von geografisch verteilten Benutzern in einer mandantenfähigen Umgebung (freigegebenes Computing). Tableau Cloud nutzt die Hochverfügbarkeits-Features des Produkts und die Best Practices der Cloud-Architektur für eine zuverlässige Bereitstellung. Tableau Cloud unterstützt eine hybride Datenarchitektur mit einer Kombination von Netzwerken – lokal sowie in einer privaten und öffentlichen Cloud. Das folgende Diagramm zeigt die Tableau-interne Bereitstellung von Tableau Cloud auf einer allgemeinen Ebene:

![Ein Diagramm veranschaulicht den Pfad der Datenanforderungen von Clients über verschiedene Datenbanken und Cloud-Plattformen zu einem Tableau Cloud-Server.](/tableau/current/de-de/blueprint/de-de/Img/bp_tol_architecture.png)

Tableau verwaltet eine Vielzahl unterschiedlicher Datenquellen, darunter SQL Server, PostgreSQL, MySQL, Redshift, Snowflake, Google Big Query und unstrukturierte Dateien für verschiedene Netzwerke. Verbindungen zu Daten einer öffentlichen Cloud werden in der Regel direkt hergestellt. Bei privaten Verbindungen ermöglicht ein Pool von Tableau Bridge-Diensten die Anwendung von direkten lokalen oder VPC-Datenbankabfragefunktionen sowie von geplanten Extraktaktualisierungen.

Weitere Informationen finden Sie unter:

- [Whitepaper zur Skalierbarkeit von Tableau Cloud](https://www.tableau.com/de-de/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [Direktverbindungen zu Cloud-Daten](https://help.tableau.com/current/online/de-de/to_connect_live_sql.htm)
- [Erste Schritte in Tableau Bridge](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm)
- [Planen der Bridge-Bereitstellung](https://help.tableau.com/current/online/de-de/to_bridge_scale.htm)