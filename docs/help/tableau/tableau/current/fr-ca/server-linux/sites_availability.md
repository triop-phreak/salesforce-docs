---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6061272edc3f90d0a35cb6bc3e8a63d8932af9abd3e627f7b4518ed3ac83585d
title: Disponibilité du site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42774b4137d86191fd5b8b7d1c28b12dd14ceb4cf00f430a9b0d488d504456bb
description: Activate or suspend a Tableau Server site.
---
[Passer au contenu principal](#main-content)

# Disponibilité du site

Un site peut être suspendu ou verrouillé en raison de l’échec de son importation ou parce qu’un administrateur de serveur choisit de le suspendre pendant un certain temps.

Lorsqu’un site est suspendu, seul l’administrateur du serveur peut activer le site pour le rendre de nouveau disponible.

**Remarque :** si un site est verrouillé et que vous ne pouvez pas accéder à la page Sites via l’interface Server, utilisez la commande [tsm sites unlock](https://help.tableau.com/current/server-linux/fr-ca/cli_sites_tsm.htm#TSMUnlock) pour modifier l’état sur actif.

## Pour activer ou suspendre un site

1. Dans le menu de site, cliquez sur Gérer tous les sites, puis cliquez sur Sites.
2. Sélectionnez le site, puis sélectionnez Actions > Activer ou Suspendre.
    
    ![Une liste de sites Tableau avec un menu déroulant ouvert, dans lequel l’action « Activer... » est sélectionnée.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_activate.png)