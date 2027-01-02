---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed97a34cda3355ea0e27387853ea4c8d81c67040d45d062f72a4ed8787af1ace
title: Disponibilité du site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cd40e5705d4a55615a7b0cfe73b2ddffc7b06184cb8afb322cb73c3d9722c50
description: Activate or suspend a Tableau Server site.
---
[Passer au contenu principal](#main-content)

# Disponibilité du site

Un site peut être suspendu ou verrouillé en raison de l’échec de son importation ou parce qu’un administrateur de serveur choisit de le suspendre pendant un certain temps.

Lorsqu’un site est suspendu, seul l’administrateur du serveur peut activer le site pour le rendre de nouveau disponible.

**Remarque** : si un site est verrouillé et que vous ne pouvez pas accéder à la page Sites via l’interface Server, utilisez la commande [tsm sites unlock](https://help.tableau.com/current/server-linux/fr-fr/cli_sites_tsm.htm#TSMUnlock) pour modifier l’état sur actif.

## Pour activer ou suspendre un site

1. Dans le menu de site, cliquez sur Gérer tous les sites, puis cliquez sur Sites.
2. Sélectionnez le site, puis sélectionnez Actions > Activer ou Suspendre.
    
    ![Une liste de sites Tableau avec un menu déroulant ouvert, avec l’action « Activer... » sélectionnée.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_activate.png)