---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f43bf55e80dfa31be8233b21e72f3e77a80b3c03985ea0b8b16c264d26c1226
title: Automatiser les tâches de gestion de licence
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 489bd6d20ec933e1e21c589ba38b70b35d5cd82c617b5905a434cd2a2a7b102b
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches de gestion de licence

Vous pouvez utiliser `[tsm licenses](https://help.tableau.com/v0.0/server-linux/fr-ca/cli_licenses_tsm.htm)` pour effectuer les tâches de licence telles que l’activation ou la désactivation d’une clé produit Tableau Server en ligne ou hors ligne, et l’obtention de fichiers associés pour l’activation ou la désactivation hors ligne. Tableau Server doit toutefois être déjà déployé et configuré. Vous pouvez automatiser ces tâches de licence en utilisant l’[API Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/fr-ca/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`