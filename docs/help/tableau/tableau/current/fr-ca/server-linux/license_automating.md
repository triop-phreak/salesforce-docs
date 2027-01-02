---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a2ea252c5d04134dcd4082ddafb28ffce5cd2d74289e60191845191705b9d7e
title: Automatiser les tâches de gestion de licence
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c5651fff11fb4595f95d876949fe1979e5a74231f4ba6115a5fad23ba4a7014
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches de gestion de licence

Vous pouvez utiliser `[tsm licenses](https://help.tableau.com/current/server-linux/fr-ca/cli_licenses_tsm.htm)` pour effectuer les tâches de licence telles que l’activation ou la désactivation d’une clé produit Tableau Server en ligne ou hors ligne, et l’obtention de fichiers associés pour l’activation ou la désactivation hors ligne. Tableau Server doit toutefois être déjà déployé et configuré. Vous pouvez automatiser ces tâches de licence en utilisant l’[API Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/fr-ca/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`