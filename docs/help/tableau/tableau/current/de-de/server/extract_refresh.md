---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9dfe374bef88660195bc1ca5eabc4f6e865bc164101b270beb02af2766bdcf40
title: Automatisieren von Aktualisierungsaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/de-de/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5257ce2dd329f1703e855bdf1fd494be1da97d5406646c17f3e77ac7575df4c
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Aktualisierungsaufgaben

Zur Automatisierung der Aktualisierung von Extrakten können Sie Extraktaktualisierungsaufgaben in Tableau Server Zeitplänen zuweisen. Sie können Extraktaktualisierungen auch mithilfe von "tabcmd" automatisieren. Hierbei handelt es sich um ein Befehlszeilenprogramm, das Sie für die Verwendung mit Tableau Server herunterladen können. Sie haben auch die Möglichkeit, den `refreshextracts`\-Befehl zusammen mit anderen Befehlen in Ihrem eigenen Skript zu verwenden. Beispiel:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Hinweis:** Wenn in Tableau 10.4 und früher erstellte Extrakte (d. h. .tde-Extrakte) aktualisiert werden, wird der Extrakt automatisch auf einen .hyper-Extrakt aktualisiert. Auch wenn das Aktualisieren auf einen .hyper-Extrakt viele Vorteile mit sich bringt, können Ihre Benutzer den Extrakt nicht mit früheren Versionen von Tableau Desktop öffnen. Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/current/server/de-de/extracting_upgrade.htm). 

## Hinweise

- Der Teilbereich wird automatisch in UTC konvertiert. Konfigurieren Sie in Umgebungen, in denen andere Zeitzonen als UTC verwendet werden, den Teilbereich basierend auf UTC.

Informationen über das Herunterladen des Dienstprogramms "tabcmd" finden Sie unter [tabcmd](https://help.tableau.com/current/server/de-de/tabcmd.htm).