---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fadaffdc1fe0ee7a8bdf3343b72b7cade4f175efd36e54514d4db1fbe79f2919
title: Ayuda para el Script tableau-server-obliterate
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10461fcd8b384bd3a34ab6db9f40b5653170fbc01c38a80f667ceeb574e62b32
description: Reference for the tableau-server-obliterate script help output.
---
[Saltar al contenido principal](#main-content)

# Ayuda para el Script tableau-server-obliterate

El contenido de ayuda siguiente es el resultado de ejecutar este comando:

`sudo ./tableau-server-obliterate -h`

El script ./tableau-server-obliterate se instala en `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

## Resultado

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