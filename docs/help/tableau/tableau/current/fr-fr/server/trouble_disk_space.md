---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 608c86a5eee1ef511ea15a1629d74e2fc471a41bc028cc086a39f680210efe99
title: Résoudre les problèmes liés à l’utilisation de l’espace disque sur les noeuds Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/trouble_disk_space.md
canonical_url: https://help.tableau.com/current/server/fr-fr/trouble_disk_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19b76bb345e256fc3fe68c5940d44dd9bd983d65e3ca2b3fab083da666447029
description: Troubleshoot and reduce disk space usage on Tableau Server nodes.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’utilisation de l’espace disque sur les noeuds Tableau Server

Si l’espace disque disponible sur un nœud Tableau Server est faible, les performances peuvent se dégrader. Si l’espace disque devient insuffisant, le fonctionnement de Tableau Server risque de devenir instable.

Pour surveiller l’espace disque disponible, configurez Tableau Server de manière à enregistrer les informations sur l’utilisation de l’espace disque (activé par défaut) et, si vous le souhaitez, activez les notifications par e-mail relatives à l’espace disque faible. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server/fr-fr/email.htm).

**Remarque :** La surveillance de l’espace disque mesure l’espace disque disponible sur chaque nœud de serveur. L’espace disponible peut être affecté par des programmes ou des processus qui ne font pas partie de Tableau Server.

Si vous constatez que votre installation Tableau Server fonctionne à la limite de l’espace disque disponible, vous devriez prendre des mesures pour libérer de l’espace. Cette rubrique suggère plusieurs moyens de procéder. Vous pouvez également trouver des informations utiles dans la Base de connaissances de Tableau : [Lorsque l’espace devient insuffisant sur le disque dur, certains processus ne peuvent pas démarrer](https://help.salesforce.com/s/articleView?id=001471670&type=1 "Article de la base de connaissances sur le manque d’espace disque empêchant les processus de démarrer").

## Visualisation de l’utilisation du disque sur les noeuds Tableau Server

Lorsque la surveillance de l’utilisation de l’espace disque est activée (paramètre par défaut), les administrateurs peuvent utiliser la vue administrative [Espace disque serveur](https://help.tableau.com/current/server/fr-fr/adminview_space_all_nodes.htm) pour voir l’utilisation actuelle de l’espace disque, et un mois de données d’utilisation sur vos nœuds Tableau Server. Utilisez cette vue pour vous aider à déterminer si l’un de vos nœuds de serveur connaît une forte hausse de son utilisation d’espace, ou si l’utilisation d’espace a diminué dans la durée.

## Nettoyage des fichiers liés à Tableau Server

Pour minimiser l’espace disque utilisé par Tableau Server, vous pouvez nettoyer les fichiers dont vous n’avez pas besoin.

Utilisez la commande [`tsm maintenance cleanup`](https://help.tableau.com/current/server/fr-fr/cli_maintenance_tsm.htm#cleanup) pour supprimer des fichiers journaux, des fichiers temporaires et des entrées superflues de la base de données PostgreSQL. Si vous souhaitez enregistrer les journaux avant de les nettoyer, vous pouvez créer une archive. Pour plus d’informations, consultez [Supprimer les fichiers superflus](https://help.tableau.com/current/server/fr-fr/maintenance_cleanup.htm).

Pour plus d’informations, consultez Supprimer les fichiers superflus. Une fois que vous avez nettoyé les fichiers journaux et les fichiers temporaires, vous pouvez souhaiter utiliser les vues administratives pour déterminer les classeurs et les sources de données qui occupent le plus de place sur votre serveur, et voir si certains d’entre eux sont inutilisés. Pour plus d’informations, consultez [Vues administratives](https://help.tableau.com/current/server/fr-fr/adminview.htm) .

## Réduire les journaux du service de coordination

Le service de coordination peut générer de grandes quantités de journaux de transactions durant un fonctionnement normal. Par défaut, le service de coordination collecte ces journaux, en créant un instantané tous les 100 000 journaux de transactions, et en supprimant les instantanés datant de plus de cinq jours. S’il y a moins de 100 000 journaux de transactions, aucun instantané n’est créé et les journaux sont laissés en place jusqu’à ce que le seuil de journaux de transactions soit atteint. De ce fait, l’espace disque peut commencer à manquer à mesure que les journaux s’accumulent. Par défaut, les journaux et les instantanés sont enregistrés dans le répertoire de données Tableau Server : `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\appzookeeper\<n>\version-2`.

Si l’espace disque devient insuffisant en raison des anciens journaux de transactions, il se peut que votre installation Tableau Server génère moins de 100 000 journaux par jour. Vous pouvez ajuster le nombre de journaux requis pour déclencher la création d’un instantané à l’aide de l’option `zookeeper.config.snapCount` :

`tsm configuration set -k zookeeper.config.snapCount -v <transaction_log_count>`

`tsm pending-changes apply`

Pour plus d’informations, consultez [zookeeper.config.snapCount](https://help.tableau.com/current/server/fr-fr/cli_configuration-set_tsm.htm#zookeeper_snapCount).

#### Impossible d’accéder à Tableau Server ou à l’interface utilisateur Web TSM en cas de saturation de l’espace disque

Pour éviter de manquer d’espace disque, envisagez de configurer des notifications d’espace disque faible qui vous informent dès que l’espace atteint une taille prédéterminée. Pour plus d’informations, consultez [Configurer la notification d’événement serveur](https://help.tableau.com/current/server/fr-fr/email.htm).

Si vous manquez d’espace disque, il se peut que vous ayez des problèmes à accéder à Tableau Server ou à TSM à l’aide de l’interface utilisateur Web. Pour corriger ce problème, supprimez les fichiers inutiles pour libérer de l’espace disque puis forcez une reconfiguration de serveur en définissant une clé non existante.

1. Sur le nœud initial, ouvrez une invite de commande en tant qu’administrateur.
2. Définir une clé de configuration non existante :
    
    `tsm configuration set -k foo -v bar --force-keys`
3. Appliquer les modifications pour forcer la reconfiguration :
    
    `tsm pending-changes apply`

Définir une clé qui n’existe pas n’a pas d’impact sur Tableau.