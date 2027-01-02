---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 122bad872f6697243e6dea2edb053c93a4d9b199cb042ad023c157307fb65c6d
title: Déplacer le processus stockage de fichiers
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/distrib_de_move.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/distrib_de_move.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 864396ac4170481bb943302ae4f77cbe333f58921a8d4c7070cddecf9b7bbba8
description: Add, decommission, or move the File Store process across Tableau Server nodes.
---
[Passer au contenu principal](#main-content)

# Déplacer le processus stockage de fichiers

Cette rubrique décrit le processus stockage de fichiers lorsqu’il est configuré pour s’exécuter localement sur Tableau Server. Le stockage de fichiers peut toutefois être exécuté aussi bien localement qu’en externe à Tableau Server. Pour plus d’informations sur le stockage de fichiers externe Tableau Server, consultez [Stockage de fichiers externe Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/server_external_filestore_storage.htm).

Vous ne pouvez pas supprimer une instance du stockage de fichiers s’il s’agit de la seule instance sur le serveur. Vous ne pouvez pas exécuter Tableau Server sans au moins une instance du stockage de fichiers. Cela signifie que si vous devez déplacer le stockage de fichiers, ou si vous supprimez un nœud de serveur qui héberge l’unique instance du stockage de fichiers, vous devez d’abord le déplacer vers un autre nœud.

Le déplacement du stockage de fichiers est un processus en deux parties :

- Ajout d’une seconde instance de stockage de fichiers (s’il n’existe pas de seconde instance).
- Désactivation et suppression de l’instance d’origine du stockage de fichiers.

Cet article suppose que vous avez installé Tableau Server sur un nœud initial et sur au moins un nœud supplémentaire. Pour plus d’informations sur l’ajout de nœuds à Tableau Server, Consultez [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-ca/install_additional_nodes.htm).

### Ajout d’une seconde instance du stockage de fichiers

Cette procédure suppose que vous avez ajouté un nœud supplémentaire. Pour plus d’informations sur l’ajout de nœuds à Tableau Server, Consultez [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-ca/install_additional_nodes.htm).

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
    
    Pour plus d’informations, consultez [Se connecter à l’interface utilisateur Web Tableau Services Manager](https://help.tableau.com/current/server-linux/fr-ca/sign_in_tsm.htm).
2. Cliquez sur l’onglet Configuration.
3. Pour le nœud auquel vous souhaitez ajouter une instance du stockage de fichiers, sélectionnez stockage de fichiers.
    
    L’ajout d’un stockage de fichiers à un nœud ajoute également une instance du moteur de données si le nœud n’en comporte pas déjà un.
4. Cliquez sur Modifications en attente en haut de la page :
    
    ![Barre d’outils de Tableau Server Manager indiquant que des modifications sont en attente.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-ui-pending-changes-btn.png)
    
    La liste des modifications en attente apparaît.
    
    Un avertissement de l’ensemble de service de coordination s’affiche parce que vous configurez un groupement à trois nœuds. Vous pouvez continuer. Vous déploierez un ensemble de service de coordination à une étape ultérieure.
5. Cliquez sur Appliquer les modifications et redémarrer et sur Confirmer pour confirmer le redémarrage de Tableau Server.

### Désactivation et suppression d’une instance du stockage de fichiers

1. Dans TSM, dans l’onglet État, vérifiez que tous les processus sont actifs.
2. Cliquez sur l’onglet Configuration.
3. Pour le nœud d’où vous supprimez le stockage de fichiers, désélectionnez la case stockage de fichiers.
    
    L’opération génère un avertissement relatif à la désactivation du stockage de fichiers avant sa suppression. Vous ne pouvez pas supprimer une instance du stockage de fichiers si elle n’a pas été désactivée. Cliquez sur OK pour désactiver et supprimer le stockage de fichiers. Le moteur de données sera également supprimé à moins qu’une instance de l’un de ces processus ne soit installée sur le nœud : VizQL Server, serveur d’applications (Vizportal), serveur de données ou gestionnaire de processus en arrière-plan.
4. Si vous supprimez le stockage de fichiers d’un nœud (généralement le nœud initial) sur lequel le contrôleur administratif TSM est également installé, un avertissement vous avertira de l’impact sur les performances de sauvegarde du serveur.
    
    Cliquez sur Continuer pour désactiver le stockage de fichiers.
5. Cliquez sur l’onglet État pour voir l’état de la désactivation. Lorsque l’instance du stockage de fichiers est marquée comme « Prêt pour la suppression », vous pouvez continuer.
    
    ![Message indiquant que le magasin de fichiers est prêt à être supprimé.](/tableau/current/fr-ca/server-linux/fr-ca/Img/tsm-file-store-ready-for-removal.png)
6. Cliquez sur Modifications en attente en haut de la page.
    
    Remarque : si vous êtes en train de configurer un groupement à trois ou cinq nœuds, un avertissement de l’ensemble de service de coordination s’affiche. Vous pouvez continuer à appliquer les modifications en attente et déployer un ensemble de service de coordination lors d’une étape séparée. Pour plus d’informations sur le déploiement d’un ensemble de service de coordination, consultez [Déployer un ensemble de service de coordination](https://help.tableau.com/current/server-linux/fr-ca/distrib_ha_zk.htm).
7. Cliquez sur Appliquer les modifications et redémarrer et sur Confirmer pour confirmer le redémarrage de Tableau Server.

### Ajout d’une seconde instance du stockage de fichiers

1. Créez une sauvegarde complète de Tableau Server. Pour plus d’informations, consultez [Sauvegarder les données Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/db_backup.htm).
2. Ajoutez le stockage de fichiers à un second nœud.
    
    `tsm topology set-process -n <nodeID> -pr filestore -c 1`
    
    Le stockage de fichiers est automatiquement ajouté. Le moteur de données est également ajouté s’il n’est pas déjà sur le nœud.
    
    Appliquez les changements de configuration :
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).
3. Vérifiez l’état de la nouvelle instance de stockage de fichiers.
    
    `tsm status -v`
    
    Attendez que le nouveau stockage de fichiers se synchronise avec le stockage de fichiers sur le premier nœud. Une fois la synchronisation terminée, le nouveau stockage de fichiers affiche l’état « en cours d’exécution » au lieu de « en cours de synchronisation ».

### Désactivation et suppression d’une instance du stockage de fichiers

Une fois qu’une seconde instance du stockage de fichiers est installée et synchronisée, vous pouvez désactiver et supprimer l’instance d’origine. Vous devez désactiver l’instance d’origine avant de la supprimer. Ceci garantit que les fichiers uniques du nœud de stockage de fichiers sont dupliqués sur un autre nœud du stockage de fichiers.

1. Désactivez le stockage de fichiers d’origine :
    
    `[tsm topology filestore decommission](https://help.tableau.com/current/server-linux/fr-ca/cli_topology_tsm.htm#TSMDecommission) -n <nodeID> --override`
2. Une fois que la commande de désactivation est terminée, supprimez le stockage de fichiers du nœud en appliquant les modifications de configuration en attente. Le stockage de fichiers est automatiquement supprimé. Le moteur de données est également supprimé à moins qu’une instance de l’un de ces processus ne soit installée sur le nœud : VizQL Server, serveur d’applications (Vizportal), serveur de données ou gestionnaire de processus en arrière-plan.
    
    `tsm pending-changes apply`
    
    Si les modifications en attente nécessitent un redémarrage du serveur, la commande `pending-changes apply` affichera une invite pour vous informer qu’un redémarrage va avoir lieu. Cette invite s’affiche même si le serveur est arrêté, mais dans ce cas, il n’y a pas de redémarrage. Vous pouvez supprimer l’invite à l’aide de l’option `--ignore-prompt`, mais cela ne modifiera pas le comportement de redémarrage. Si les modifications ne nécessitent pas de redémarrage, les modifications sont appliquées sans invite. Pour plus d’informations, consultez [tsm pending-changes apply](https://help.tableau.com/current/server-linux/fr-ca/cli_pending-changes.htm#pending-changes-apply).