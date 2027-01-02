---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62699a0912ff3fe01b2648b4f162652c452add5a4252aedf8b65da5e77b16d3
title: Funktionsweise von Tableau Server-Upgrades
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e91c9b867c8c31865ddebc37ddd5c453fa56489775ff4ee4788b1d3fd5c8c76
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Zum Hauptinhalt springen](#main-content)

# Funktionsweise von Tableau Server-Upgrades

Bei einem Upgrade von Tableau Server 2018.2 oder höher wird die vorherige Version nicht deinstalliert. Der Upgrade-Prozess ist so konzipiert, dass eine neue Version parallel zu der vorhandenen Version installiert wird und dass dann ein Wechsel von der früheren zu der neueren Version erfolgt.

Beim Ausführen eines TSM-zu-TSM-Upgrades (Version 2018.2.x auf eine höhere Version) müssen Sie die vorhandene Version beibehalten und weiter ausführen, bis Sie das Upgrade mithilfe des Upgrade-Skripts durchführen. Wenn Sie Ihre vorhandene Version vor dem Upgrade deinstallieren, können Sie das Upgrade nicht durchführen. Für Ihre Endbenutzer reduziert sich dadurch die Ausfallzeit, da Sie die neue Version installieren, während die vorhandene Version ausgeführt wird. Der Server ist lediglich während des tatsächlichen Upgrades auf die neue Version mithilfe des Upgrade-Skripts nicht in Betrieb.

Nach der Installation der neuen Version und dem Upgrade können Sie bei Bedarf die vorherige Version deinstallieren. Sie können die Installation der älteren Version unbegrenzt beibehalten. Ein Grund für eine Deinstallation ist jedoch das Freigeben von Festplattenspeicherplatz, der von speziellen Dateien der älteren Version belegt wird. Um den Unterschied zwischen dem Deinstallieren von Tableau Server und dem vollständigen Entfernen aller Aspekte von Tableau Server nachvollziehen zu können, lesen Sie die Informationen unter [Deinstallieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/uninstall_server.htm).

Für ein Upgrade von Tableau Server ist ein Stopp und Start des Servers als Teil der Aktualisierung erforderlich. Während dieses Stopps/Neustarts ist Tableau Server nicht verfügbar.