---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fd9913ffa55d13660123199b5024382ffcfe479dd14b10b5e5369edb1cdc6c1
title: Best Practices für das Aktualisieren Ihres Tableau Server-Computers
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/current/server/de-de/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17ccae6f7c0ff58091f0d51954c18fc34c59a325b4f9fcd6cd86de35ac2fac0b
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Best Practices für das Aktualisieren Ihres Tableau Server-Computers

In diesem Thema werden die Schritte zum Durchführen kleinerer Versionsupgrades oder Patches auf einem Computer beschrieben, auf dem Tableau Server ausgeführt wird.

**Wichtig:** Alle wichtigen Upgrades von Hauptversionen des Betriebssystems oder Updates des Linux-Systemkernels (zum Beispiel: Windows 2019 auf Windows 2022) müssen unter Einhaltung der Blau/Grün-Richtlinien erfolgen. **Führen Sie kein Hauptversionsupgrade direkt auf einem Computer durch, auf dem Tableau Server bereits läuft.** Selbst wenn Sie die folgenden Schritte ausführen, befände sich Tableau Server in einem instabilen Zustand, wenn es überhaupt startet.  
  
**Wenn Sie ein Upgrade der Hauptversion des Betriebssystems direkt auf einem Computer durchführen, auf dem Tableau Server ausgeführt wird, wird Ihre Tableau Server-Installation nicht mehr unterstützt.**  
  
Weitere Informationen finden Sie unter [Verwenden eines Blau/Grün-Ansatzes zum Aktualisieren von Tableau Server](https://help.tableau.com/current/server/de-de/server-upgrade-blue-green.htm).

So führen Sie ein kleineres Versionsupdate oder einen Patch des Betriebssystems oder Linux-Kernels eines Computers durch, auf dem Tableau Server ausgeführt wird:

1. Verwenden Sie TSM, um den Tableau Server zu stoppen:
    
    Geben Sie in einer Eingabeaufforderung `tsm stop` ein und warten Sie, bis alle Dienste vollständig gestoppt sind.
2. Stoppen Sie die TSM-Verwaltungsdienste durch Ausführen des Skripts `stop-administrative-services`, standardmäßig:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Patchen Sie das Betriebssystem gemäß den Anweisungen Ihres IT-Teams oder Betriebssystemanbieters für alle Knoten im Cluster.
4. Wenn für den Patch ein Neustart des Betriebssystems erforderlich ist, stellen Sie sicher, dass alle Hosts im Tableau Server-Cluster den Neustart abgeschlossen haben, bevor Sie Tableau Server neu starten.
5. Starten Sie Tableau Server mit TSM:
    
    Geben Sie in einer Eingabeaufforderung Folgendes ein: `tsm start` und warten Sie, bis alle Dienste vollständig gestartet sind.