---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26d7a9f4ec47f32e3d63ff5d895123e8cb9d5302634d99c3d491ec368dac1437
title: Best Practices für das Aktualisieren Ihres Tableau Server-Computers
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a3a4bb131fec86b9ede166e541a6c324571776133c8cee4bf750f4847022ac0
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für das Aktualisieren Ihres Tableau Server-Computers

In diesem Thema werden die Schritte zum Durchführen kleinerer Versionsupgrades oder Patches auf einem Computer beschrieben, auf dem Tableau Server ausgeführt wird.

**Wichtig:** Alle wichtigen Upgrades von Hauptversionen des Betriebssystems oder Updates des Linux-Systemkernels (zum Beispiel: RHEL 7.x bis RHEL 8.x) müssen unter Einhaltung der Blau/Grün-Richtlinien erfolgen. **Führen Sie kein Hauptversionsupgrade direkt auf einem Computer durch, auf dem Tableau Server bereits läuft.** Selbst wenn Sie die folgenden Schritte ausführen, befände sich Tableau Server in einem instabilen Zustand, wenn es überhaupt startet.  
  
**Wenn Sie ein Upgrade der Hauptversion des Betriebssystems direkt auf einem Computer durchführen, auf dem Tableau Server ausgeführt wird, wird Ihre Tableau Server-Installation nicht mehr unterstützt.**  
  
Weitere Informationen finden Sie unter [Verwenden eines Blau/Grün-Ansatzes zum Aktualisieren von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/server-upgrade-blue-green.htm).

So führen Sie ein kleineres Versionsupdate oder einen Patch des Betriebssystems oder Linux-Kernels eines Computers durch, auf dem Tableau Server ausgeführt wird:

1. Verwenden Sie TSM, um den Tableau Server zu stoppen:
    
    Geben Sie in einer Eingabeaufforderung `tsm stop` ein und warten Sie, bis alle Dienste vollständig gestoppt sind.
2. Stoppen Sie die TSM-Verwaltungsdienste durch Ausführen des Skripts `stop-administrative-services`, standardmäßig:
    
    `/opt/tableau/tableau_server/packages/scripts.<version_code>/stop-administrative-services`
3. Patchen Sie das Betriebssystem gemäß den Anweisungen Ihres IT-Teams oder Betriebssystemanbieters für alle Knoten im Cluster.
4. Wenn für den Patch ein Neustart des Betriebssystems erforderlich ist, stellen Sie sicher, dass alle Hosts im Tableau Server-Cluster den Neustart abgeschlossen haben, bevor Sie Tableau Server neu starten.
5. Starten Sie Tableau Server mit TSM:
    
    Geben Sie in einer Eingabeaufforderung Folgendes ein: `tsm start` und warten Sie, bis alle Dienste vollständig gestartet sind.