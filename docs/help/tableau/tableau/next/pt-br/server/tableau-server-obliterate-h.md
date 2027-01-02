---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 647ab562434c2f8c723ca089c2e346e341b3a1d23bf0c6abfac65db2a6cd74ad
title: Resultado da ajuda para script tableau-server-obliterate
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e82545b7b6200df16f27335915a11a7f53335c8073ddb2b8a2f1493633e53bc
description: Reference for the tableau-server-obliterate script help output.
---
[Pular para o conteúdo principal](#main-content)

# Resultado da ajuda para script tableau-server-obliterate

O conteúdo de ajuda a seguir é a saída da execução do comando a seguir:

`tableau-server-obliterate -h`

O script ./tableau-server-obliterate está instalado no Como padrão:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

## Saída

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