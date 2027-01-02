---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 686dc7e3dcfb122023ff7340fa03de46b8088b3712a388328273f7df7227a069
title: Tableau Server-Upgrade-Übersicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/upgrade.md
canonical_url: https://help.tableau.com/current/server/de-de/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fac8f582c98530aa07621827dd572d626b9c16474433edcd34bbe11c4b12c95c
description: Overview of upgrading Tableau Server on Windows.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Upgrade-Übersicht

Die Themen in diesem Abschnitt helfen Ihnen, eine bestehende Installation von Tableau Server unter Windows zu aktualisieren. Hier werden die empfohlenen Planungs- und Testschritte _vor_ der eigentlichen Aktualisierung beschrieben. Nach Abschluss der Vorbereitungen erhalten Sie Informationen zu bewährten Vorgehensweisen wie auch schrittweise Anweisungen zum Upgrade einer Installation mit einem oder mehreren Knoten. Wo immer möglich, machen wir Sie auf mögliche Fallstricke aufmerksam und helfen Ihnen, diese zu vermeiden.

**Hinweis:** Verwenden Sie den [Tableau Versionsnavigator](https://public.tableau.com/shared/86SRSXKQZ?:display_count=n&:origin=viz_share_link), um nach Features in Tableau Desktop, Server und Prep zu suchen oder um eine vollständige Liste der Features anzuzeigen, wenn Sie Ihre aktuelle Version von Tableau mit einer neueren Version vergleichen möchten.

Suchen Sie nach Tableau Server für Linux? Informationen finden Sie unter [Durchführen einer Aktualisierung von Tableau Server auf Linux](https://help.tableau.com/current/server-linux/de-de/upgrade.htm "Das Thema wird auf einer neuen Browserregisterkarte geöffnet.").

### Aktualisieren von Computerbetriebssystemen

**Wichtig:** Alle wichtigen Upgrades von Hauptversionen des Betriebssystems oder Updates des Linux-Systemkernels (zum Beispiel: Windows 2019 auf Windows 2022) müssen unter Einhaltung der Blau/Grün-Richtlinien erfolgen. **Führen Sie kein Hauptversionsupgrade direkt auf einem Computer durch, auf dem Tableau Server bereits läuft.** Selbst wenn Sie die folgenden Schritte ausführen, befände sich Tableau Server in einem instabilen Zustand, wenn es überhaupt startet.  
  
**Wenn Sie ein Upgrade der Hauptversion des Betriebssystems direkt auf einem Computer durchführen, auf dem Tableau Server ausgeführt wird, wird Ihre Tableau Server-Installation nicht mehr unterstützt.**  
  
Weitere Informationen finden Sie unter [Verwenden eines Blau/Grün-Ansatzes zum Aktualisieren von Tableau Server](https://help.tableau.com/current/server/de-de/server-upgrade-blue-green.htm).

Wenn Sie das Betriebssystem des Tableau Server-Computers oder von Knoten in einem Cluster aktualisieren, achten Sie darauf, die Best Practices für Aktualisierungen zu überprüfen und zu befolgen. **Wichtige Upgrades (zum Beispiel:** **Windows 2019 auf Windows 2022****) müssen unter Einhaltung der Blau/Grün-Richtlinien erfolgen.** Einzelheiten finden Sie unter [Best Practices für das Aktualisieren Ihres Tableau Server-Computers](https://help.tableau.com/current/server/de-de/upgrade_best_practices_server.htm) Und [Verwenden eines Blau/Grün-Ansatzes zum Aktualisieren von Tableau Server](https://help.tableau.com/current/server/de-de/server-upgrade-blue-green.htm).

**Wichtig:** Ab Version 2026.3 installiert Tableau Server Dienste, die die pgvector-Erweiterung in der PostgreSQL-Datenbank (Repository) erfordern.Diese ist ab Tableau Server Version 2026.2 bereits installiert, aber wenn Sie ein externes Repository verwenden, müssen Sie die pgvector-Erweiterung möglicherweise separat installieren und konfigurieren.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/current/server/de-de/server_repository_pgvector.htm).

## Wählen Sie Ihren Upgrade-Pfad

### Blaue/Grüne Upgrades

Blaue/Grüne Upgrades sind eine besondere Art von Upgrades, die nur minimale Ausfallzeiten mit sich bringen, für deren Durchführung jedoch ein erfahrenes IT-Team und entsprechende Ressourcen erforderlich sind. Diese sind nicht für jede Organisation geeignet, können aber für diejenigen mit den entsprechenden technischen Kenntnissen und dem entsprechenden Personal die richtige Upgrade-Lösung sein. Weitere Informationen finden Sie unter [Verwenden eines Blau/Grün-Ansatzes zum Aktualisieren von Tableau Server](https://help.tableau.com/current/server/de-de/server-upgrade-blue-green.htm).

### Upgrade am selben Speicherort

Weitere Informationen zum Upgrade von Tableau Server unter Windows finden Sie unter [Durchführen eines Upgrades von Tableau Server (Windows)](https://help.tableau.com/current/server/de-de/sug_plan.htm).

## Andere Artikel in diesem Abschnitt