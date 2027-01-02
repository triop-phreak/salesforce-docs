---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d694e4881e78f63830de7b3fd7d10e20c46789701d8ebf2580334157b9ee53a9
title: Übersicht über die Leistungsüberwachung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5699662ac04a13e2ea5793f2d1af69bcc67171e30dea49f64a7dde903af267f
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Zum Hauptinhalt springen](#main-content)

# Übersicht über die Leistungsüberwachung

Beim Überwachen eines Servers erfassen und analysieren Sie Daten, die anzeigen, ob der Server fehlerhaft ausgeführt wird oder Probleme auftreten. Wenn Sie beispielsweise feststellen, dass die CPU-Auslastung Ihres Servers längere Zeit bei 100 % liegt, wissen Sie, dass ein Problem vorliegt.

Die Daten, die Sie zur Erfassung und Analyse benötigen, können in die folgenden allgemeinen Kategorien aufgeschlüsselt werden:

- Daten zur Ressourcenverwendung – wie Tableau Server Hardware-Ressourcen, wie Festplattenspeicherplatz, Speicher und Prozessoren, nutzt
- Sitzungs- und Ladezeitdaten – wie Benutzer mit Tableau Server interagieren, wie lange das Laden der Ansichten dauert und wie viele gleichzeitige Benutzer vorhanden sind.
- Daten zu Hintergrundaufgaben – wie Tableau Server Aufgaben ausführt, die nicht direkt mit einer Benutzeraktion verbunden sind. Beispiele für Hintergrundaufgaben sind Extraktaktualisierungsaufgaben, Abonnementaufgaben usw.

Auf einige dieser Daten, wie beispielsweise Ladezeitdaten und Extrakt-Aktualisierungsdaten, kann bereits über die Verwaltungsansichten zugegriffen werden, die in Tableau Server integriert sind. Um jedoch Ressourcenverwendungsdaten zu erfassen, müssen Sie externe Leistungsüberwachungstools verwenden. Um zusätzliche Daten zu Ladezeiten und Hintergrundaufgaben zu erfassen, können Sie eine Verbindung zum Tableau Server-Repository herstellen.

Weitere Informationen zu den integrierten Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/v0.0/server-linux/de-de/adminview.htm) .

**Hinweis:** Um die Beispielarbeitsmappe zu verwenden und Ansichten in Tableau Server zu veröffentlichen, benötigen Sie Tableau Desktop.

## Andere Artikel in diesem Abschnitt