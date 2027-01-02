---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6197115fa4154653af1fde7e50fd2fd7ed92ced28a63fd3ce734de423f57e7c8
title: Help Output for tableau-server-obliterate Script
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/en-gb/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5812eb10c2c6e85c11f02cb798d3ddaf22adefcd56a3b1759996d468b2ecab3
description: Reference for the tableau-server-obliterate script help output.
---
[Skip to main content](#main-content)

# Help Output for tableau-server-obliterate Script

The following help content is the output when you run the following command:

`tableau-server-obliterate -h`

The ./tableau-server-obliterate script is installed to By default:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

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