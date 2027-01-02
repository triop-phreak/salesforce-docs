---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bbcb105c91ac56cd1ce683cefe3e937c540544bdf81b9d1de37bb575ff4783ae
title: Guida di output per lo script tableau-server-obliterate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3c1b2a7af9729b46e4e531c6df2ea97873f0caa8d18cb209e5baaddeb896233
description: Reference for the tableau-server-obliterate script help output.
---
[Passa al contenuto principale](#main-content)

# Guida di output per lo script tableau-server-obliterate

Il contenuto della guida seguente è l’output quando esegui il comando seguente:

`sudo ./tableau-server-obliterate -h`

Lo script ./tableau-server-obliterate viene installato in `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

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