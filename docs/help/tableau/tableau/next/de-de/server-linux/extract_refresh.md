---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fd5173eef701259e96b5c8c280254369222819d95d071ba29343b1c68687ae1a
title: Automatisieren von Aktualisierungsaufgaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ea67b51aceda162de050df6ed8adfd460b84c40042e5f8d7653128b828a70c9
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Aktualisierungsaufgaben

Zur Automatisierung der Aktualisierung von Extrakten können Sie Extraktaktualisierungsaufgaben in Tableau Server Zeitplänen zuweisen. Sie können Extraktaktualisierungen auch mithilfe von "tabcmd" automatisieren. Hierbei handelt es sich um ein Befehlszeilenprogramm, das Sie für die Verwendung mit Tableau Server herunterladen können. Sie haben auch die Möglichkeit, den `refreshextracts`\-Befehl zusammen mit anderen Befehlen in Ihrem eigenen Skript zu verwenden. Beispiel:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Hinweis:** Wenn in Tableau 10.4 und früher erstellte Extrakte (d. h. .tde-Extrakte) aktualisiert werden, wird der Extrakt automatisch auf einen .hyper-Extrakt aktualisiert. Auch wenn das Aktualisieren auf einen .hyper-Extrakt viele Vorteile mit sich bringt, können Ihre Benutzer den Extrakt nicht mit früheren Versionen von Tableau Desktop öffnen. Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/v0.0/server-linux/de-de/extracting_upgrade.htm). 

## Hinweise

- Der Teilbereich wird automatisch in UTC konvertiert. Konfigurieren Sie in Umgebungen, in denen andere Zeitzonen als UTC verwendet werden, den Teilbereich basierend auf UTC.

Informationen über das Herunterladen des Dienstprogramms "tabcmd" finden Sie unter [tabcmd](https://help.tableau.com/v0.0/server-linux/de-de/tabcmd.htm).