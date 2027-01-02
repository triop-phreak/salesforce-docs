---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: accb261a12f7eab0baf685c492776194b0cd5fcb74e95564aab28b780e25ea6d
title: Resultado da ajuda para script tableau-server-obliterate
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91e1e3f18c6780a066f065e57bef4a4b80366ae0c8d0c7110d5172e0c5be1ab2
description: Reference for the tableau-server-obliterate script help output.
---
[Pular para o conteúdo principal](#main-content)

# Resultado da ajuda para script tableau-server-obliterate

O conteúdo de ajuda a seguir é a saída da execução do comando a seguir:

`sudo ./tableau-server-obliterate -h`

O script ./tableau-server-obliterate está instalado no `/opt/tableau/tableau_server/packages/scripts.<version_code>/`.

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