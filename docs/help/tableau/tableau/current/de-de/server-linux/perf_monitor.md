---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8d1d54a407f4cadabe39a7d4b0305ebd59877e6fb0ff858f15aafab6dc88996
title: Übersicht über die Leistungsüberwachung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/perf_monitor.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6c42ea45d79b1b943f1d4befa5ab2b52e57605f7e808a31d0774f83d026c8b9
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

Weitere Informationen zu den integrierten Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview.htm) .

**Hinweis:** Um die Beispielarbeitsmappe zu verwenden und Ansichten in Tableau Server zu veröffentlichen, benötigen Sie Tableau Desktop.

## Andere Artikel in diesem Abschnitt