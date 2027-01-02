---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a65ba4c76707d7974fcbb3d71d2581de6f2cf66a85812c7aaa14b5c5effae069
title: Hilfeausgabe für das Skript "tableau-server-obliterate"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4248bb83c8506994afa7ca4a3b6649f72877e2e52a48a582d90ae32bf50aa9f
description: Reference for the tableau-server-obliterate script help output.
---
[Zum Hauptinhalt springen](#main-content)

# Hilfeausgabe für das Skript "tableau-server-obliterate"

Folgender Hilfe-Inhalt wird ausgegeben, wenn Sie diesen Befehl ausführen:

`sudo ./tableau-server-obliterate -h`

Das Skript "./tableau-server-obliterate" wird installiert unter `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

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

This script must be run as the root user.


-y          	Required. Yes, remove Tableau Server from this computer.
		Must be specified three times to confirm.
-l          	Optional. Delete licensing files and data. This command
		will attempt to deactivate licenses before deleting
		licensing data. Internet access is required for license
		deactivation. Offline deactivation is not supported.
		To deactivate license before removing Tableau Server,
		run 'tsm licenses deactivate' before running this script.
-k          	Optional. Do not copy backups to logs\_temp directory.
-g          	Optional. Do not copy logs to logs\_temp directory.
-a          	Optional. Do not copy anything to logs\_temp directory.