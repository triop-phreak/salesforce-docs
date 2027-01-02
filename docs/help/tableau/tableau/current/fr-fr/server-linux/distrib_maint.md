---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 794b9c5d3b3b2bb7a53b9da0d65dee7c4d4e6d30bdf570f40f228251a362c817
title: Maintenance d’un environnement distribué
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e99c3a6dc966a6c788454cd0b25931ddf897a3b763b1e057f80343db0b16ca04
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Passer au contenu principal](#main-content)

# Maintenance d’un environnement distribué

Après avoir configuré un nœud initial et un ou plusieurs nœuds supplémentaires pour une installation distribuée, vous pouvez effectuer toutes les configurations et mises à jour suivantes à partir du nœud initial, en utilisant l’interface en ligne de commande TSM ou depuis un ordinateur utilisant un navigateur et l’interface Web TSM.

Lorsque vous installez des nœuds supplémentaires, ils sont ajoutés par nom d’ordinateur. Si le nom d’ordinateur d’un nœud change, vous devrez supprimer et réinstaller le nœud. Pour plus d’informations sur la suppression d’un nœud, consultez [Supprimer un nœud](https://help.tableau.com/current/server-linux/fr-fr/distrib_worker_remove.htm).

Vous pouvez surveiller l’état du cluster Tableau Server dans la page État de TSM. Voir [Afficher le statut des processus du serveur](https://help.tableau.com/current/server-linux/fr-fr/service_viewstatus.htm) pour plus de détails.

Les actions supplémentaires dont vous pouvez avoir besoin pour gérer votre environnement distribué incluent :

## Autres articles de cette section