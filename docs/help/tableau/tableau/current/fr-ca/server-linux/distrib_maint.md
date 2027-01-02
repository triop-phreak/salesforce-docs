---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48edac2c47a16a00e603c017aceb0c8676910837e5bcbf5ca5e843798887b1d1
title: Maintenance d’un environnement distribué
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8304464dbecbe1250fceac39404cf0ecc0cf2423557943d96c31a3609a7f747b
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Passer au contenu principal](#main-content)

# Maintenance d’un environnement distribué

Après avoir configuré un nœud initial et un ou plusieurs nœuds supplémentaires pour une installation distribuée, vous pouvez effectuer toutes les configurations et mises à jour suivantes à partir du nœud initial, en utilisant l’interface en ligne de commande TSM ou depuis un ordinateur utilisant un navigateur et l’interface Web TSM.

Lorsque vous installez des nœuds supplémentaires, ils sont ajoutés par nom d’ordinateur. Si le nom d’ordinateur d’un nœud change, vous devrez supprimer et réinstaller le nœud. Pour plus d’informations sur la suppression d’un nœud, consultez [Supprimer un nœud](https://help.tableau.com/current/server-linux/fr-ca/distrib_worker_remove.htm).

Vous pouvez surveiller l’état du groupement Tableau Server dans la page État de TSM. Voir [Afficher le statut des processus du serveur](https://help.tableau.com/current/server-linux/fr-ca/service_viewstatus.htm) pour plus de détails.

Les actions supplémentaires dont vous pouvez avoir besoin pour gérer votre environnement distribué incluent :

## Autres articles de cette section