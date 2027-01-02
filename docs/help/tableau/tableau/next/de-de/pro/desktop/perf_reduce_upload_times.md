---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86af3b2582ffdfc67bde02928f374693603a382956845f48291eca365962797c
title: Verkürzen der Upload-Zeiten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 12cb7d61ff7b2d694c852fe207ae2fac14d9af3b618c9562e1fc70a50975e7ec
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

[Extrahieren von Daten](https://help.tableau.com/v0.0/pro/desktop/de-de/extracting_data.htm)

[Veröffentlichen einer Datenquelle](https://help.tableau.com/v0.0/pro/desktop/de-de/publish_datasources.htm)