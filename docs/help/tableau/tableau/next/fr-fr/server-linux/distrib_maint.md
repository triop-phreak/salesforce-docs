---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6da5f2339081a52bb9b49cc9d4463eaf2d2f1238296db970b1f36297f8be6e43
title: Maintenance d’un environnement distribué
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5d903d433165360e63d0ba80da503de21ba46077b0eab5ca2697d10dad1756d
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Passer au contenu principal](#main-content)

# Maintenance d’un environnement distribué

Après avoir configuré un nœud initial et un ou plusieurs nœuds supplémentaires pour une installation distribuée, vous pouvez effectuer toutes les configurations et mises à jour suivantes à partir du nœud initial, en utilisant l’interface en ligne de commande TSM ou depuis un ordinateur utilisant un navigateur et l’interface Web TSM.

Lorsque vous installez des nœuds supplémentaires, ils sont ajoutés par nom d’ordinateur. Si le nom d’ordinateur d’un nœud change, vous devrez supprimer et réinstaller le nœud. Pour plus d’informations sur la suppression d’un nœud, consultez [Supprimer un nœud](https://help.tableau.com/v0.0/server-linux/fr-fr/distrib_worker_remove.htm).

Vous pouvez surveiller l’état du cluster Tableau Server dans la page État de TSM. Voir [Afficher le statut des processus du serveur](https://help.tableau.com/v0.0/server-linux/fr-fr/service_viewstatus.htm) pour plus de détails.

Les actions supplémentaires dont vous pouvez avoir besoin pour gérer votre environnement distribué incluent :

## Autres articles de cette section