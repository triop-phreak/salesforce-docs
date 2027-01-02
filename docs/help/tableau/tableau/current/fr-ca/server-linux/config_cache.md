---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bfaf72492d656af51b146eb1bc9db57c8fb1cdf16a512b8d2ee90389359277fd
title: Configurer la mise en cache des données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b96a12068049247922cc81594f0285085c030f5aef61eb4d3df93373f3776042
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Passer au contenu principal](#main-content)

# Configurer la mise en cache des données

Les vues publiées sur Tableau Server sont interactives et disposent parfois d’une connexion directe à une base de données. Lorsque les utilisateurs interagissent avec les vues dans un navigateur Web, les données qui sont demandées sont stockées dans un cache. Lors des visites suivantes, les données seront récupérées à partir de ce cache si elles sont disponibles. Par défaut, Tableau Server met en cache et réutilise les données aussi longtemps que possible. Vous pouvez modifier ce comportement en configurant l’option de mise en cache à l’aide de la commande `[tsm data-access caching set](https://help.tableau.com/current/server-linux/fr-ca/cli_data-access.htm#caching-set)`.

1. Exécutez cette commande :
    
    `tsm data-access caching set -r <value>`
    
    Où <value> est l’une de ces options :
    
    - **chaîne « low » ou vide (" )**. Il s’agit de la valeur par défaut. Elle indique que Tableau Server doit configurer le cache et toujours utiliser les données en cache lorsqu’elles sont disponibles.
    - <value>. « <value> » spécifie le nombre maximum de minutes pendant lequel les données devraient être mises en cache.
    - **always** ou **0** (zéro). Ces valeurs indiquent que Tableau Server doit toujours obtenir les données les plus récentes et que le cache doit être actualisé à chaque fois qu’une page est rechargée.
2. Appliquez les modifications à l’aide de la commande `tsm pending-changes apply`. Cette commande redémarrera Tableau Server.