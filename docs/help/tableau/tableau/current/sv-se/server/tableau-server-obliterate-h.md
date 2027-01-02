---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e396e1bf3500d740bd43c8803df1acb6e8d56a45b994dbdf1b2cc19ad2783697
title: Hjälputdata för skriptet tableau-server-obliterate
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/sv-se/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82c9a9876633819e52758da5fe6519aea1137e902c8b7285625f82ae362ce5ba
description: Reference for the tableau-server-obliterate script help output.
---
[Hoppa till huvudinnehåll](#main-content)

# Hjälputdata för skriptet tableau-server-obliterate

Följande hjälpinnehåll blir resulterande utdata när du kör följande kommando:

`tableau-server-obliterate -h`

Skriptet./tableau-server-obliterate är installerat på Som standard:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

## Utdata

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