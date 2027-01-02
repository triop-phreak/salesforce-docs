---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba426355b3d27c7900418461f5f4433056c3b8772908fc6a7326a7b54457f494
title: Help Output for tableau-server-obliterate Script
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/v0.0/server-linux/en-us/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97ae7875f511355083eb046d7370882adbbeca8f9cff2c3e350f5b1992d00694
description: Reference for the tableau-server-obliterate script help output.
---
[Skip to main content](#main-content)

# Help Output for tableau-server-obliterate Script

The following help content is the output when you run the following command:

`sudo ./tableau-server-obliterate -h`

The ./tableau-server-obliterate script is installed to `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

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