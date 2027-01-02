---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3f14ef72eec6403014ce4a617d689b7436bd0e9ca885570a30a95c5abca44b2
title: Hilfeausgabe für das Skript "tableau-server-obliterate"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/de-de/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19524e0cbab78a0a6449f9c44dd5dfc687d7134628b8b6ddbd576f370f37ac41
description: Reference for the tableau-server-obliterate script help output.
---
[Zum Hauptinhalt springen](#main-content)

# Hilfeausgabe für das Skript "tableau-server-obliterate"

Folgender Hilfe-Inhalt wird ausgegeben, wenn Sie diesen Befehl ausführen:

`tableau-server-obliterate -h`

Das Skript "./tableau-server-obliterate" wird installiert unter Dies ist standardmäßig:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

## Ausgabe

Remove Tableau Server from this computer.

This script will stop and remove all Tableau Services from this
computer. It also removes data and configuration files. It leaves
licensing in place. It also preserves logs and backup files, which
are moved to a temp directory under the Tableau data folder. You can
force removal of these files, and licensing, using optional parameters.

This script is destructive and not reversible. It should only
be used to clean Tableau Server from a computer. For multi-node
installations, you must run the script separately on each node.

This script must be run as the Administrator.


-y          	Required. Yes, remove Tableau Server from this computer.
		Must be specified three times to confirm.
-q		Optional. Quiet mode. Windows only. Do not display
		progress UI when removing Tableau Server.
-l          	Optional. Delete licensing files and data. This command
		will attempt to deactivate licenses before deleting
		licensing data. Internet access is required for license
		deactivation. Offline deactivation is not supported.
		To deactivate license before removing Tableau Server,
		run 'tsm licenses deactivate' before running this script.
-k          	Optional. Do not copy backups to logs\_temp directory.
-g          	Optional. Do not copy logs to logs\_temp directory.
-a          	Optional. Do not copy anything to logs\_temp directory.