---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d32a72e269895bf931bdda99ece4c092867610a13b4968a199f544b67689010f
title: Datenbankwartung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc5649a06cd089d38f4df4e36bebfedc4f5422918748546b622af42566d2214e
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Zum Hauptinhalt springen](#main-content)

# Datenbankwartung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Hinweis: Dieses Thema gilt nur für Tableau Server.

Bei der Datenbankwartung wird freier Speicherplatz für die Tableau Server-Bereitstellung durch Löschen alter Dateien wie Protokolldateien und temporäre Dateien sowie von Zeilen aus der Tabelle „http\_requests“ geschaffen. Wenn Sie Tableau Server für eine verteilte Bereitstellung nutzen, verwenden Sie dafür den Befehl [tsm maintenance cleanup](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) auf dem Knoten, auf dem der TSM-Verwaltungs-Controller-Prozess ausgeführt wird. Standardmäßig befindet sich der Controller auf dem Primärknoten im Cluster ([Windows](https://help.tableau.com/current/server/de-de/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/cli_maintenance_tsm.htm)).

Hinweis: Wenn Sie historische Daten aus „http\_requests“ für eine Prüfungsanalyse benötigen, führen Sie ETL-Vorgänge für die Daten der Tabelle „http\_requests“ zu anderen Datenbanken durch, bevor Sie die Bereinigungsbefehle ausführen. Wenn in Ihrem Sicherungsskript Bereinigungsbefehle enthalten sind, werden die Daten in der Tabelle „http\_requests“ abgeschnitten.