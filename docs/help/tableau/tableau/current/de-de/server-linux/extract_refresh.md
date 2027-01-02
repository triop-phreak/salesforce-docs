---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f497eeaf809e6419c1a38db59ae58d370ead5e3607c9627cd381c076c4fcf40
title: Automatisieren von Aktualisierungsaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/extract_refresh.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52587c02d4953ccaf58d48a0c46f4c78b37838431e092ef259567b13a9759c08
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Automatisieren von Aktualisierungsaufgaben

Zur Automatisierung der Aktualisierung von Extrakten können Sie Extraktaktualisierungsaufgaben in Tableau Server Zeitplänen zuweisen. Sie können Extraktaktualisierungen auch mithilfe von "tabcmd" automatisieren. Hierbei handelt es sich um ein Befehlszeilenprogramm, das Sie für die Verwendung mit Tableau Server herunterladen können. Sie haben auch die Möglichkeit, den `refreshextracts`\-Befehl zusammen mit anderen Befehlen in Ihrem eigenen Skript zu verwenden. Beispiel:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**Hinweis:** Wenn in Tableau 10.4 und früher erstellte Extrakte (d. h. .tde-Extrakte) aktualisiert werden, wird der Extrakt automatisch auf einen .hyper-Extrakt aktualisiert. Auch wenn das Aktualisieren auf einen .hyper-Extrakt viele Vorteile mit sich bringt, können Ihre Benutzer den Extrakt nicht mit früheren Versionen von Tableau Desktop öffnen. Weitere Informationen finden Sie unter [Extrahieren des Upgrades in das .hyper-Format](https://help.tableau.com/current/server-linux/de-de/extracting_upgrade.htm). 

## Hinweise

- Der Teilbereich wird automatisch in UTC konvertiert. Konfigurieren Sie in Umgebungen, in denen andere Zeitzonen als UTC verwendet werden, den Teilbereich basierend auf UTC.

Informationen über das Herunterladen des Dienstprogramms "tabcmd" finden Sie unter [tabcmd](https://help.tableau.com/current/server-linux/de-de/tabcmd.htm).