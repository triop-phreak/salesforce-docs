---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0362baafc24d30d25a7644bc9546a43e5d0a1dea0a05b0e2d3e13f113a24e1dd
title: Automatiser les tâches de gestion de licence
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4ac47476bafe97d407bf611b81d9332498b680a6b38eaea454a62879ea5df1f
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Passer au contenu principal](#main-content)

# Automatiser les tâches de gestion de licence

Vous pouvez utiliser `[tsm licenses](https://help.tableau.com/current/server-linux/fr-fr/cli_licenses_tsm.htm)` pour effectuer les tâches de licence telles que l’activation ou la désactivation d’une clé produit Tableau Server en ligne ou hors ligne, et l’obtention de fichiers associés pour l’activation ou la désactivation hors ligne.Tableau Server doit toutefois être déjà déployé et configuré.Vous pouvez automatiser ces tâches de licence en utilisant l’[API Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/fr-fr/index.htm).

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`