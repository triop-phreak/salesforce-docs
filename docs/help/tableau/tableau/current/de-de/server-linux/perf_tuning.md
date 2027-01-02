---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2cf7a2002606b3b958ff0f83d5a3205977f0569a140f5ee0f261c21c8baed7d
title: Leistungsanpassung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ef7e01239629343d92c8d203784606dd579c88e66d670d48ccb914bf8610100
description: Use collected performance data to identify ways to tune Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Leistungsanpassung

In diesem Abschnitt wird beschrieben, wie Sie mithilfe von Leistungsdaten, die Sie gesammelt haben, Möglichkeiten zur Leistungsverbesserung von Tableau Server ermitteln können. Da sich keine zwei Serverumgebungen gleichen, können wir keine verbindlichen Regeln für das Optimieren der Serverleistung angeben. Sie können jedoch die Muster in den von Ihnen gesammelten Daten nutzen, um die Leistung zu beurteilen.

Zum Beispiel: Gibt es wiederkehrende Steigungen? Entsprechen die Muster, die Sie in den Verwaltungsansichten erkennen, ähnlichen Mustern in einem Überwachungstool? Wenn Sie Muster wie diese erkennen, kann Ihnen dies eine Hilfestellung beim Testen und dem schrittweisen Anpassen sein.

Die meisten Ansätze zur Leistungsoptimierung für Tableau Server können unter den folgenden beiden Bereichen zusammengefasst werden:

- **[Optimieren für den Benutzer-Datenverkehr](https://help.tableau.com/current/server-linux/de-de/perf_optimize_user_traffic.htm):** Hierfür wird der Server so eingestellt, dass er auf Benutzeranforderungen reagiert und Anzeigen schnell darstellt.
- **[Optimieren für Extrakte](https://help.tableau.com/current/server-linux/de-de/perf_optimize_extracts.htm):** Hierfür wird der Server so eingestellt, dass er Extrakte für veröffentlichte Datenquellen aktualisiert. Für Sie ist es möglicherweise wichtig, die Aktualisierung von Extrakten zu optimieren, wenn in Ihrer Organisation der Datenbestand groß und der Bedarf an aktuellen Daten besonders hoch ist.
- **[Optimieren für extraktabfragelastige Umgebungen](https://help.tableau.com/current/server-linux/de-de/perf_tuning_long_queries_for_extracts.htm):** Dies ist eine spezialisierte Serverkonfiguration zur Optimierung für die Abfrageleistung bei Arbeitsmappen, die Extrakte als Datenquelle verwenden.

Durch das Darstellen von Ansichten und Aktualisieren von Extrakten wird die meiste Auslastung auf dem Server generiert. Daher sollten Sie die Optimierung für die Aufgabe vornehmen, an der Ihre Organisation am meisten interessiert ist.

Als Best Practice wird empfohlen, die Leistung Ihrer Arbeitsmappen zu optimieren. Weitere Informationen und Ressourcen zum Optimieren Ihrer Arbeitsmappen finden Sie unter [Optimieren der Arbeitsmappenleistung](https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm).

## Andere Artikel in diesem Abschnitt