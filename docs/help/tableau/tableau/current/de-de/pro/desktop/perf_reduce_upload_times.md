---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 699b7ecda78da92ca72f8fe0ee8400d601df5298c17a01289fd00985a9dfcc86
title: Verkürzen der Upload-Zeiten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c07b331652f6850b0f49a1fd1430a4136d12a4e7c28e0fece115a33c6564b95
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verkürzen der Upload-Zeiten für Tableau Server

Sie haben eine Arbeitsmappe erstellt und ihre Leistungsaufzeichnung analysiert, um die optimale Leistung sicherzustellen. Jetzt können Sie die Arbeitsmappe in Tableau Server veröffentlichen. Es ist nicht immer möglich, die Upload-Zeiten für Tableau Server zu verkürzen. Hier sind jedoch einige Hinweise, die Sie berücksichtigen sollten.

### Vermeiden Sie das Veröffentlichen von Arbeitsmappenpaketen.

Es hat sich bewährt, Arbeitsmappen (.twb-Dateien) und Datenquellen separat und nicht zusammen als Arbeitsmappenpaket (.twbx-Dateien) zu veröffentlichen. Beim erstmaligen Hochladen von Arbeitsmappen und Datenquellen ergibt sich damit zwar nicht unbedingt eine Zeitersparnis gegenüber dem gemeinsamen Veröffentlichen, aber das erneute Veröffentlichen von Arbeitsmappen wird beschleunigt (wenn Sie nicht gleichzeitig auch Datenquellen erneut veröffentlichen müssen), und die Datenquellen stehen danach online für neue Arbeitsmappen zur Verfügung. Bei Datenquellen, die Extrakte sind, können Sie außerdem automatische Aktualisierungen planen.

### Verwenden Sie kleinere Extrakte.

Sie können das Hochladen von Tableau-Extrakten beschleunigen, indem Sie kleinere Extrakte verwenden. Beachten Sie die folgenden Empfehlungen für das Erstellen von Extrakten:

- Entfernen Sie nicht verwendete Felder aus den Extrakten.
- Verkleinern Sie die Extrakte durch Verwendung von Stichproben und Filtern.
- Aggregieren Sie die Daten für sichtbare Dimensionen.

### Siehe auch

[Extrahieren von Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm)

[Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm)