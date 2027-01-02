---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88ab2b977bf632fef9b40dba007aa862b1df7f62e4394231bddf649c36612f08
title: Hardwareänderungen am RMT-Server – Optimieren der PostgreSQL-Datenbank
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/de-de/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7c457b9d852d59dff5666a915764106b7a1be3294750b3a56b7f7c38da2060e
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hardwareänderungen am RMT-Server – Optimieren der PostgreSQL-Datenbank

Manchmal müssen Sie möglicherweise die Hardware auf dem Computer, auf dem der RMT-Server installiert ist, aufrüsten oder ändern. Wenn Sie Hardwareänderungen vornehmen, insbesondere an Arbeitsspeicher und CPU, empfiehlt es sich, die mit dem RMT-Server installierte zugrunde liegende PostgreSQL-Datenbank zu optimieren.

Wenn Sie den RMT-Server installieren, konfiguriert das Setup-Programm die PostgreSQL-Datenbank, um die Verwendung der verfügbaren Hardware auf dem Computer zu optimieren. Zu den Optimierungen zählen beispielsweise die Verwaltung der Puffer- und Cache-Größe. Wenn Sie die Hardware auf Ihrem Computer ändern, kann dies die Leistung beeinträchtigen.

Führen Sie die folgenden Schritte aus, um sicherzustellen, dass die Konfiguration so aktualisiert wird, dass die geänderte Hardware berücksichtigt wird:

1. Öffnen Sie die PowerShell-Eingabeaufforderung. Führen Sie die Anwendung als Administrator aus.
2. Navigieren Sie unter "Tableau Resource Monitoring Tool" zum Verzeichnis mit den Voraussetzungen. Standardmäßig befindet es sich unter _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Führen Sie den folgenden Befehl aus:
    
    `.\tunePostgres.psl`
    
    Es sollte eine Meldung angezeigt werden, die angibt, dass die Konfigurationsdatei aktualisiert wurde. Außerdem wird darin angegeben, dass ein Neustart des PostgreSQL-Diensts erforderlich ist, damit die Änderungen wirksam werden. Um die Konfigurationsdatei zu aktualisieren, muss der Server nicht abgeschaltet werden.
4. Starten Sie die PostgreSQL-Datenbank neu. Sie können dies außerhalb der Arbeitszeit tun, wenn das Resource Monitoring Tool nicht verwendet wird.