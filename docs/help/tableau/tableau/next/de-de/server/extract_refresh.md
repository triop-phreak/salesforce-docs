---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c29b21029e17b0b7730319ac0bf9d11f1255c7395fdb157438b94002a6909089
title: Automatisieren von Aktualisierungsaufgaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/extract_refresh.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c07b4551eb202954fa27fe34344edf5f385a1523ec7064eca3dfcc4ee5762d35
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Aktualisierungsaufgaben

Zur Automatisierung der Aktualisierung von Extrakten können Sie Extraktaktualisierungsaufgaben in Tableau Server Zeitplänen zuweisen. Sie können Extraktaktualisierungen auch mithilfe von "tabcmd" automatisieren. Hierbei handelt es sich um ein Befehlszeilenprogramm, das Sie für die Verwendung mit Tableau Server herunterladen können. Sie haben auch die Möglichkeit, den `refreshextracts`\-Befehl zusammen mit anderen Befehlen in Ihrem eigenen Skript zu verwenden. Beispiel:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Hinweis:** Wenn in Tableau 10.4 und früher erstellte Extrakte (d. h. .tde-Extrakte) aktualisiert werden, wird der Extrakt automatisch auf einen .hyper-Extrakt aktualisiert. Auch wenn das Aktualisieren auf einen .hyper-Extrakt viele Vorteile mit sich bringt, können Ihre Benutzer den Extrakt nicht mit früheren Versionen von Tableau Desktop öffnen. Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/v0.0/server/de-de/extracting_upgrade.htm). 

## Hinweise

- Der Teilbereich wird automatisch in UTC konvertiert. Konfigurieren Sie in Umgebungen, in denen andere Zeitzonen als UTC verwendet werden, den Teilbereich basierend auf UTC.

Informationen über das Herunterladen des Dienstprogramms "tabcmd" finden Sie unter [tabcmd](https://help.tableau.com/v0.0/server/de-de/tabcmd.htm).