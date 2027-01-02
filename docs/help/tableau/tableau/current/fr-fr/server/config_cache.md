---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7d054a37098b914a75583c7dc9dcdbf590d07b3785481abecaefcf15ac0cc97
title: Configurer la mise en cache des données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/config_cache.md
canonical_url: https://help.tableau.com/current/server/fr-fr/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac921d36b4c30bdf776412072a42e51fcaec0c49dc8cea6610c07e0efbea2518
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Passer au contenu principal](#main-content)

# Configurer la mise en cache des données

Les vues publiées sur Tableau Server sont interactives et disposent parfois d’une connexion directe à une base de données. Lorsque les utilisateurs interagissent avec les vues dans un navigateur Web, les données qui sont demandées sont stockées dans une mémoire cache. Lors des visites suivantes, les données seront récupérées à partir de cette mémoire cache si elles sont disponibles. Par défaut, Tableau Server met en cache et réutilise les données aussi longtemps que possible. Vous pouvez modifier ce comportement en configurant l’option de mise en cache à l’aide de la commande `[tsm data-access caching set](https://help.tableau.com/current/server/fr-fr/cli_data-access.htm#caching-set)`.

1. Exécutez cette commande :
    
    `tsm data-access caching set -r <value>`
    
    Où <value> est l’une de ces options :
    
    - **chaîne incluant « low » ou vide (" )**. Il s’agit de la valeur par défaut. Elle indique que Tableau Server doit configurer le cache et toujours utiliser les données en cache lorsqu’elles sont disponibles.
    - <value>. « <value> » spécifie le nombre maximum de minutes pendant lequel les données devraient être mises en cache.
    - **always** ou **0** (zéro). Ces valeurs indiquent que Tableau Server doit toujours obtenir les données les plus récentes et que le cache doit être actualisé à chaque fois qu’une page est rechargée.
2. Appliquez les modifications à l’aide de la commande `tsm pending-changes apply`. Cette commande redémarrera Tableau Server.