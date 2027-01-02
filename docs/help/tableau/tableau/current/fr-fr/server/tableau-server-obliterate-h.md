---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd90395c704cfcd3f7597b2e668528748924416da7e26300567eb80b54b361e7
title: Résultats de l’aide pour le script tableau-server-obliterate
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/tableau-server-obliterate-h.md
canonical_url: https://help.tableau.com/current/server/fr-fr/tableau-server-obliterate-h.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe2b1be31941cbb24937a24559dbdf1030dc9d5893d51ac96c6b02092469230c
description: Reference for the tableau-server-obliterate script help output.
---
[Passer au contenu principal](#main-content)

# Résultats de l’aide pour le script tableau-server-obliterate

Le contenu de l’aide suivant est le résultat que vous obtenez en exécutant la commande suivante :

`tableau-server-obliterate -h`

Le script ./tableau-server-obliterate est installé sur Par défaut :`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`.

## Résultat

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