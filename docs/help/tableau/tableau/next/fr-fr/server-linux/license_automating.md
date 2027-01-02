---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4fe2b8069668b390ff8150804d68fb585f91c21a027433ffd6df39bdf325216
title: Automatiser les tâches de gestion de licence
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 754c27bb0962f5fa07b789c4cfe2b9ba8e32bc4768e71a10f21e98a7bf54d80f
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches de gestion de licence

Vous pouvez utiliser `[tsm licenses](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_licenses_tsm.htm)` pour effectuer les tâches de licence telles que l’activation ou la désactivation d’une clé produit Tableau Server en ligne ou hors ligne, et l’obtention de fichiers associés pour l’activation ou la désactivation hors ligne.Tableau Server doit toutefois être déjà déployé et configuré.Vous pouvez automatiser ces tâches de licence en utilisant l’[API Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/fr-fr/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`