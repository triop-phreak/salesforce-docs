---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c11735a1179ded54457f46ad7d8f5ac553b527da36d91797faae8b0bfd7ce3fe
title: Leistung von Schemaausführungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5c56bf8febd8f2b66a26a3f46345ac09257fc259b0281900035b222dba36de6
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[Zum Hauptinhalt springen](#main-content)

# Leistung von Schemaausführungen

Verwenden Sie diese Ansicht, um den Leistungsverlauf für alle Schemata auf einer Site anzuzeigen. Sie können nach Schema-Name, Ausgabeschritt-Name, Schema-Eigentümer, Ausführungs-Typ (geplant oder ad hoc) und den Startzeitpunkt der Schema-Ausführung filtern. Weitere Informationen zu anderen für Schemata verfügbaren administrativen Ansichten finden Sie unter [Überwachen des Schemazustands und der Schemaleistung](https://help.tableau.com/v0.0/server-linux/de-de/prep_conductor_monitor_flow.htm).

![Eine Verwaltungsansicht, die die Schemaleistung im Zeitverlauf zeigt. Jeder Punkt im Diagramm entspricht einem bestimmten Schema-Ausführungsvorgang und zeigt den Schemanamen, den Ausgabeschritt, den Schema-Eigentümer, den Ausführungstyp sowie die Start- und Endzeiten an.](/tableau/next/de-de/server-linux/de-de/Img/prep_conductor_admin_views_flow_performance.png)

Hier einige Fragen, die Sie mit dieser Ansicht beantworten können:

- **Welche Schemaaufgaben sind derzeit geplant?** – Verwenden Sie dazu den Filter "Startzeit" und wählen Sie den Zeitrahmen aus, den Sie untersuchen möchten. Um beispielsweise Aufgaben anzuzeigen, die in den nächsten 3 Stunden geplant sind, wählen Sie **Stunden** -> **Weiter** -> aus, und geben Sie **3** ein.
- **Wie lange dauern Schemaaufgaben?** - Um dies zu beantworten, klicken Sie auf eine Markierung in der Ansicht, und Sie sollten Details einschließlich der Aufgabendauer sehen.

**Wie viele Schemata wurden ad-hoc ausgeführt und wie viele waren geplante Ausführungen?** – Verwenden Sie für die Beantwortung dieser Fragen den Filter **Ausführungstyp** und wählen Sie **Ad-hoc** oder **Geplant** aus.

**Hinweis**: Dieser ist in dieser Version nicht funktionsfähig und filtert die Daten nicht.

Zusätzlich zu den oben beschriebenen Fragen gibt es einige Beispiele für Einblicke, die Sie möglicherweise sammeln können:

- Die Schemata, die am häufigsten ausgeführt werden, weisen die meisten Markierungen auf.
- Um zu sehen, wie viele Schemata derzeit gleichzeitig ausgeführt werden, fahren Sie über eine Markierung, die „**Wird durchgeführt"** oder **"Ausstehend"** anzeigt, und wählen Sie **"Nur beibehalten“** aus, um alle derzeit ausgeführten Ausführungen zu filtern.
- Um zu sehen, wie viele Schemata gleichzeitig während eines bestimmten Zeitraums ausgeführt werden, wählen Sie einen Bereich für den Filter **Startzeit** aus. Sie können beispielsweise "**Nächste drei Stunden**" auswählen, um zu sehen, welche Schemata in den nächsten drei Stunden ausgeführt werden.