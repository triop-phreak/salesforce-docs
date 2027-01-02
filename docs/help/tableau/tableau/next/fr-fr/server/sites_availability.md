---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda5a3a98a36905c114ad4d2714664813a2abc4e3a92d920e0a15d8c27f9edb7
title: Disponibilité du site
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aba201915dee20fed9afc504b37d0b472d805219e08e6b59baa7dcefc578c854
description: Activate or suspend a Tableau Server site.
---
[Passer au contenu principal](#main-content)

# Disponibilité du site

Un site peut être suspendu ou verrouillé en raison de l’échec de son importation ou parce qu’un administrateur de serveur choisit de le suspendre pendant un certain temps.

Lorsqu’un site est suspendu, seul l’administrateur du serveur peut activer le site pour le rendre de nouveau disponible.

**Remarque** : si un site est verrouillé et que vous ne pouvez pas accéder à la page Sites via l’interface Server, utilisez la commande [tsm sites unlock](https://help.tableau.com/v0.0/server/fr-fr/cli_sites_tsm.htm#TSMUnlock) pour modifier l’état sur actif.

## Pour activer ou suspendre un site

1. Dans le menu de site, cliquez sur Gérer tous les sites, puis cliquez sur Sites.
2. Sélectionnez le site, puis sélectionnez Actions > Activer ou Suspendre.
    
    ![Une liste de sites Tableau avec un menu déroulant ouvert, avec l’action « Activer... » sélectionnée.](/tableau/next/fr-fr/server/fr-fr/Img/sites_activate.png)