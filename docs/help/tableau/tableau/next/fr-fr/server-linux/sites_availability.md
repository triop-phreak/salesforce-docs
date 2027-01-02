---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a89a79cedea4022b76edea1ba6e1cdd612a2fdd0ddfc8b96019a8db0802bc896
title: Disponibilité du site
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d31284d2cb6188ab9c935d6e853f660622ff18287a9dc1f8a95fba679c44f92
description: Activate or suspend a Tableau Server site.
---
[Passer au contenu principal](#main-content)

# Disponibilité du site

Un site peut être suspendu ou verrouillé en raison de l’échec de son importation ou parce qu’un administrateur de serveur choisit de le suspendre pendant un certain temps.

Lorsqu’un site est suspendu, seul l’administrateur du serveur peut activer le site pour le rendre de nouveau disponible.

**Remarque** : si un site est verrouillé et que vous ne pouvez pas accéder à la page Sites via l’interface Server, utilisez la commande [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_sites_tsm.htm#TSMUnlock) pour modifier l’état sur actif.

## Pour activer ou suspendre un site

1. Dans le menu de site, cliquez sur Gérer tous les sites, puis cliquez sur Sites.
2. Sélectionnez le site, puis sélectionnez Actions > Activer ou Suspendre.
    
    ![Une liste de sites Tableau avec un menu déroulant ouvert, avec l’action « Activer... » sélectionnée.](/tableau/next/fr-fr/server-linux/fr-fr/Img/sites_activate.png)