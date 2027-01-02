---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b2ab51d4b9241fcf22ffd4755eebcdafbd0657a6da85aef9e9bb59a43f8aaca
title: Guida di output per lo script tableau-server-obliterate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/it-it/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c941d847902304a7980acad001782e389c7162753e3d17d787eda39eee625b0e
description: Reference for the tableau-server-obliterate script help output.
---
[Passa al contenuto principale](#main-content)

# Guida di output per lo script tableau-server-obliterate

Il contenuto della guida seguente è l’output quando esegui il comando seguente:

`tableau-server-obliterate -h`

Lo script ./tableau-server-obliterate viene installato in Per impostazione predefinita:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

## Output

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