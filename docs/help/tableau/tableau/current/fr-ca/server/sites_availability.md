---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9a866040475c308ec24caf13f7a8c2a86c97732b69d11236803b881bfa22b22
title: Disponibilité du site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/fr-ca/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e1e506555f8fb9e141f9144018ed5ec4183a5f119414a88e69f3e1fac226350
description: Activate or suspend a Tableau Server site.
---
[Passer au contenu principal](#main-content)

# Disponibilité du site

Un site peut être suspendu ou verrouillé en raison de l’échec de son importation ou parce qu’un administrateur de serveur choisit de le suspendre pendant un certain temps.

Lorsqu’un site est suspendu, seul l’administrateur du serveur peut activer le site pour le rendre de nouveau disponible.

**Remarque :** si un site est verrouillé et que vous ne pouvez pas accéder à la page Sites via l’interface Server, utilisez la commande [tsm sites unlock](https://help.tableau.com/current/server/fr-ca/cli_sites_tsm.htm#TSMUnlock) pour modifier l’état sur actif.

## Pour activer ou suspendre un site

1. Dans le menu de site, cliquez sur Gérer tous les sites, puis cliquez sur Sites.
2. Sélectionnez le site, puis sélectionnez Actions > Activer ou Suspendre.
    
    ![Une liste de sites Tableau avec un menu déroulant ouvert, dans lequel l’action « Activer... » est sélectionnée.](/tableau/current/fr-ca/server/fr-ca/Img/sites_activate.png)