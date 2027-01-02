---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7de93a1c51871d50eaea30b288e756a19a3220e331ad378604c5114fc9e7d434
title: Fonctionnement de la mise à niveau Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a828e232183713d0e7ecad0a32b8a88cd754245c12b2414ec79e9952ee7ed3e
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Passer au contenu principal](#main-content)

# Fonctionnement de la mise à niveau Tableau Server

Lors de la mise à niveau depuis Tableau Server 2018.2 ou ultérieur, vous n’avez pas besoin de désinstaller la version précédente. Le processus de mise à niveau est conçu pour installer une nouvelle version aux côtés de votre version existante, puis basculer de la version antérieure à la version plus récente.

Lorsque vous effectuez une mise à niveau de TSM-à-TSM (version 2018.2.x vers version ultérieure), vous devez laisser votre version existante en place et opérationnelle jusqu’à la mise à niveau à l’aide du script de mise à niveau. Si vous désinstallez votre version existante avant la mise à niveau, vous ne pourrez pas effectuer la mise à niveau. Pour vos utilisateurs finaux, cette procédure a pour effet de réduire les temps d’immobilisation car vous installez votre nouvelle version alors que la version existante est en cours d’utilisation. Le serveur ne cesse de s’exécuter qu’à un seul moment : lorsque le script de mise à niveau est en cours de mise à niveau à la nouvelle version.

Après avoir installé la nouvelle version et effectué la mise à niveau, vous pouvez désinstaller la version précédente à votre convenance. Vous pouvez laisser l’ancienne version en place indéfiniment, bien que l’une des raisons possibles de la désinstallation soit de libérer de l’espace disque utilisé par les fichiers spécifiques à l’ancienne version. Pour comprendre les différences entre la désinstallation de Tableau Server et la suppression complète de tous les aspects de Tableau Server, consultez [Désinstallation de Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/uninstall_server.htm).

La mise à niveau de Tableau Server nécessite d’arrêter et de démarrer le serveur dans le cadre du processus de mise à niveau. Durant cette opération d’arrêt/redémarrage, Tableau Server n’est pas disponible.