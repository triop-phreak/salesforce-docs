---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ef41334d9d07e3e6b8785c6b840f2e59b361e997d4884e58d548003c4fb8b7c
title: Configurer la mise en cache des données
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1a07bddc2f1a5753485f2efa3a538259b72f75cefd4fa7b01f6e3b85d32d835
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[Passer au contenu principal](#main-content)

# Configurer la mise en cache des données

Les vues publiées sur Tableau Server sont interactives et disposent parfois d’une connexion directe à une base de données. Lorsque les utilisateurs interagissent avec les vues dans un navigateur Web, les données qui sont demandées sont stockées dans une mémoire cache. Lors des visites suivantes, les données seront récupérées à partir de cette mémoire cache si elles sont disponibles. Par défaut, Tableau Server met en cache et réutilise les données aussi longtemps que possible. Vous pouvez modifier ce comportement en configurant l’option de mise en cache à l’aide de la commande `[tsm data-access caching set](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_data-access.htm#caching-set)`.

1. Exécutez cette commande :
    
    `tsm data-access caching set -r <value>`
    
    Où <value> est l’une de ces options :
    
    - **chaîne incluant « low » ou vide (" )**. Il s’agit de la valeur par défaut. Elle indique que Tableau Server doit configurer le cache et toujours utiliser les données en cache lorsqu’elles sont disponibles.
    - <value>. « <value> » spécifie le nombre maximum de minutes pendant lequel les données devraient être mises en cache.
    - **always** ou **0** (zéro). Ces valeurs indiquent que Tableau Server doit toujours obtenir les données les plus récentes et que le cache doit être actualisé à chaque fois qu’une page est rechargée.
2. Appliquez les modifications à l’aide de la commande `tsm pending-changes apply`. Cette commande redémarrera Tableau Server.