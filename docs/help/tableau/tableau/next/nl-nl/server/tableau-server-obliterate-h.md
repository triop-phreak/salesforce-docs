---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef955c10dd240dd4f3e770ff74b9fe871c7213cc86e190906481f768d9493296
title: Help-uitvoer voor script tableau-server-obliterate
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd8403db0175406e515705f307820e8a94d961b64ab6aa9af7a4e5a4952dfc9f
description: Reference for the tableau-server-obliterate script help output.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Help-uitvoer voor script tableau-server-obliterate

De volgende Help-inhoud is de uitvoer wanneer u de volgende opdracht uitvoert:

`tableau-server-obliterate -h`

Het script ./tableau-server-obliterate is geïnstalleerd op Standaard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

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