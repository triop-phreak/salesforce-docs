---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93ed0f5918cb5bcbc89f05e531f448f3ee20fe730e8e6c0e0323c25ba36b7628
title: Hardwareänderungen am RMT-Server – Optimieren der PostgreSQL-Datenbank
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de8ba16484e63c4e94fb0197f0a3b320c5516ade44187eafcc24a2636e5dc0da
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Hardwareänderungen am RMT-Server – Optimieren der PostgreSQL-Datenbank

Manchmal müssen Sie möglicherweise die Hardware auf dem Computer, auf dem der RMT-Server installiert ist, aufrüsten oder ändern. Wenn Sie Hardwareänderungen vornehmen, insbesondere an Arbeitsspeicher und CPU, empfiehlt es sich, die mit dem RMT-Server installierte zugrunde liegende PostgreSQL-Datenbank zu optimieren.

Wenn Sie den RMT-Server installieren, konfiguriert das Setup-Programm die PostgreSQL-Datenbank, um die Verwendung der verfügbaren Hardware auf dem Computer zu optimieren. Zu den Optimierungen zählen beispielsweise die Verwaltung der Puffer- und Cache-Größe. Wenn Sie die Hardware auf Ihrem Computer ändern, kann dies die Leistung beeinträchtigen.

Führen Sie die folgenden Schritte aus, um sicherzustellen, dass die Konfiguration so aktualisiert wird, dass die geänderte Hardware berücksichtigt wird:

1. Stellen Sie eine Verbindung mit dem RMT-Server als Benutzer mit vollständigem sudo-Zugriff her.
2. Navigieren Sie zum Masterverzeichnis und führen Sie den folgenden Befehl aus:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Es sollte eine Meldung angezeigt werden, die angibt, dass die Konfigurationsdatei aktualisiert wurde. Außerdem wird darin angegeben, dass ein Neustart des PostgreSQL-Diensts erforderlich ist, damit die Änderungen wirksam werden. Um die Konfigurationsdatei zu aktualisieren, muss der Server nicht abgeschaltet werden.
3. Starten Sie die PostgreSQL-Datenbank neu. Sie können dies außerhalb der Arbeitszeit tun, wenn das Resource Monitoring Tool nicht verwendet wird.