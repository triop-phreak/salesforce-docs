---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8342ae6d428538d8750a03512b9cbfface6a3c9c80cef8829c11a8a94632616f
title: Help-uitvoer voor script tableau-server-obliterate
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6482a3e1a214a47b665bedab279be805b256e087a3b440f326825fad35e6bd07
description: Reference for the tableau-server-obliterate script help output.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Help-uitvoer voor script tableau-server-obliterate

De volgende Help-inhoud is de uitvoer wanneer u de volgende opdracht uitvoert:

`sudo ./tableau-server-obliterate -h`

Het script ./tableau-server-obliterate is geïnstalleerd op `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

## Uitvoer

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