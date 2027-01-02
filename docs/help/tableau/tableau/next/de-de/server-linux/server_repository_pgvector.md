---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 649868a13ac29b094e7f1fdd998304613365ee8d24239cdee52684245ddb6da0
title: Über Tableau Server und die pgvector-Erweiterung in PostgreSQL
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec030ea1b3635a89b93a472f2f5e725e37efd527b96e078985e3bb4d0d418f60
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Über Tableau Server und die pgvector-Erweiterung in PostgreSQL

Ab Version 2026.3.0 installiert Tableau Server Dienste, die eine Open-Source-PostgreSQL-Erweiterung namens „pgvector“ erfordern.Diese Erweiterung muss auf der Betriebssystemebene des Computers installiert werden, auf dem PostgreSQL ausgeführt wird. Wenn vorhanden, wird sie während der Installation oder Aktualisierung von dem Tableau Administration Service in PostgreSQL aktiviert.In diesem Thema wird beschrieben, welche Schritte Sie gegebenenfalls ausführen müssen, wenn Sie Tableau Server installieren oder aktualisieren.

## Allgemeine Richtlinien für das Installieren oder Aktualisieren von Tableau Server

In den meisten Installations- oder Aktualisierungsszenarien sind keine zusätzlichen Schritte oder Aktionen erforderlich.Spezielle Maßnahmen müssen Sie nur in den folgenden Fällen ergreifen:

- Neuinstallationen oder Aktualisierungen mit externen Repositorys, die Azure oder eine eigenständige PostgreSQL-Installation für das externe Repository verwenden:
    
    - Verwendung von Azure für das externe Repository
        
        Wenn Sie Azure verwenden, müssen Sie vor der Installation von Tableau Server sicherstellen, dass die pgvector-Erweiterung auf der Betriebssystemebene verfügbar und für die Zulassungsliste des PostgreSQL-Servers zugänglich ist.Weitere Informationen finden Sie in der Dokumentation im [Open-Source-GitHub-Repository von pgvector](https://github.com/pgvector/pgvector) sowie weitere Details in der Azure-Dokumentation.
        
        oder
    - Verwendung einer eigenständigen PostgreSQL-Instanz für das externe Repository
        
        Wenn Sie ein eigenständiges externes Repository verwenden, hängen die Schritte davon ab, welchen Typ und welche Version von PostgreSQL Sie haben.Lesen Sie die Dokumentation für Ihre jeweilige PostgreSQL-Variante und die Dokumentation im [pgvector-Open-Source-GitHub-Repository](https://github.com/pgvector/pgvector).

Für alle anderen Installations- und Aktualisierungsszenarien sind keine zusätzlichen Schritte erforderlich.Führen Sie die normalen Schritte für Ihr Unternehmen aus:

- [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/install_config_top.htm),
- [Installieren von Tableau Server mit externem PostgreSQL-Repository](https://help.tableau.com/v0.0/server-linux/de-de/server_external_repo_new_install.htm)
- [Tableau Server-Upgrade-Übersicht](https://help.tableau.com/v0.0/server-linux/de-de/upgrade.htm)
- [Aktualisieren von Tableau Server mit externem Repository für eine neue Hauptversion von PostgreSQL](https://help.tableau.com/v0.0/server-linux/de-de/server_external_repo_upgrade_postgres.htm)

## Produktkompatibilität

In der folgenden Tabelle ist die Version von PostgreSQL aufgeführt, die mit Tableau Server unterstützt wird.Verwenden Sie diese Tabelle, um die Version von PostgreSQL zu bestimmen, die für Ihr externes Repository installiert werden soll.

**Hinweis:** Die maximale Kompatibilitätsversion für eine beliebige Tableau Server-Version ist die minimale Hauptversion oder ein beliebiges kleineres Update dafür.Wenn beispielsweise die mindestens kompatible PostgreSQL-Version 17.7 ist, wäre die maximal kompatible Version 17.x, wobei <x> gleich oder höher als 7 ist.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server-Versionen</th><th>Mindestens kompatible PostgreSQL-Versionen</th></tr><tr><td><p>2022.3.0 – 2022.3.7</p><p>2023.1.0 – 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17&nbsp;– 2022.1.19<p>2022.3.8&nbsp;– 2022.3.19</p><p>2023.1.5&nbsp;– 2023.1.15</p><p>2023.3.0&nbsp;– 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20&nbsp;– 2022.3.x<p>2023.1.16&nbsp;– 2023.1.x</p><p>2023.3.9&nbsp;– 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 – 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 – 2024.2.13<p>2025.1.0 – 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x&nbsp;– 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## Wer kann dies tun?

Tableau Server-Administratoren können Tableau Server aktualisieren und konfigurieren.