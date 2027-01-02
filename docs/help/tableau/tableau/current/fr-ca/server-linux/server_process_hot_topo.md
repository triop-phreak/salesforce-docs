---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe7150d912daf50fe824b32795b7e5f800841aa56497846425c5472abde22fda
title: Modifications de topologie dynamique Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/server_process_hot_topo.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/server_process_hot_topo.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3064c01ba165d1ad88fb56be22ebea8bcda32c64ab73e1eedc1c2be4e0c36e5f
description: Understand Tableau Server dynamic topology changes without restarting.
---
[Passer au contenu principal](#main-content)

# Modifications de topologie dynamique Tableau Server

Avec l’introduction de TSM, Tableau Server a également introduit la possibilité d’effectuer certaines modifications ou mises à jour de topologie sans redémarrer le serveur. Elles sont appelées modifications de topologie dynamique et sont possibles avec les processus Gestionnaire de processus en arrière-plan et VizQL Server.

Vous pouvez augmenter ou diminuer le nombre d’instances du gestionnaire de processus en arrière-plan ou de VizQL Server sur un nœud sans nécessiter de redémarrage de Tableau Server si le nœud a déjà au moins une instance du processus en cours d’exécution. Il vous suffit de modifier le nombre d’instances de gestionnaire de processus en arrière-plan ou de VizQL Server. Si vous ajoutez ou supprimez également un autre processus, ou si vous ajoutez la première instance du gestionnaire de processus en arrière-plan ou VizQL Server à un nœud ou supprimez la dernière instance de l’un ou l’autre du nœud, Tableau Server nécessitera un redémarrage.

### Modifications de configuration dynamiques

À partir de la version 2020.2.0 de Tableau Server, certaines modifications de configuration peuvent également être apportées dynamiquement à l’aide de clés de configuration. Vous pouvez effectuer des modifications de topologie dynamique en même temps que vous modifiez la configuration dynamique, sans avoir besoin de redémarrer le Tableau Server. Pour plus d’informations sur les modifications de configuration dynamique, consultez [Notes de version de Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/whatsnew_server.htm#dynamic-config-20-2) dans Nouveautés et modifications de la version 2020.2 dans Tableau Server.

## Exemples de scénarios

Pour mieux comprendre l’utilité de cette fonction, considérez les exemples suivants :

- Gestionnaire de processus en arrière-plan : à la fin d’un trimestre de ventes, votre équipe commerciale utilise Tableau Server pour effectuer un suivi des chiffres de ventes. Les tableaux de bord basés sur des extraits indiquent aux commerciaux quelles sont leurs performances. Tout retard dans les actualisations d’extraits signifie que votre équipe ne voit pas les chiffres les plus récents. Vous pouvez ajouter des gestionnaires de processus en arrière-plan supplémentaires à n’importe quel nœud disposant déjà d’au moins un gestionnaire de processus en arrière-plan ou VizQL Server, et augmenter le débit des actualisations d’extraits afin que les chiffres soient à jour au moment où les membres de votre équipe bouclent leur trimestre. Ensuite, après l’effort trimestriel, vous pouvez réduire à nouveau les instances de gestionnaire de processus en arrière-plan pour ramener Tableau Server à sa configuration d’origine.
- VizQL Server — De même, si Tableau Server n’est pas en mesure de gérer les actualisations des vues, vous pouvez ajouter rapidement des instances VizQL Server supplémentaires à un nœud sur lequel au moins une instance de VizQL Server ou de gestionnaire de processus en arrière-plan est déjà configurée. Dans l’exemple de gestionnaire de processus en arrière-plan ci-dessus, vous souhaiterez peut-être supprimer temporairement les instances VizQL Server pour accueillir des gestionnaires de processus en arrière-plan supplémentaires, puis les rajouter avant que vos utilisateurs n’arrivent le matin.

### Modifications de topologie dynamique

Vous pouvez apporter des modifications de topologie dynamique à l’aide de l’interface Web TSM ou de la ligne de commande. Pour utiliser l’interface utilisateur Web, connectez-vous à TSM à l’aide d’un navigateur et sous l’onglet Configuration, mettez à jour le nombre d’instances de gestionnaire de processus en arrière-plan ou VizQL pour le nœud que vous mettez à jour. Pour plus d’informations, consultez [Configurer les nœuds](https://help.tableau.com/current/server-linux/fr-ca/config_nodes.htm). Pour effectuer vos modifications à l’aide de l’interface en ligne de commande TSM, à l’invite de commande, exécutez la commande tsm topology set-process. Pour plus d’informations, consultez [Modification du nombre de processus sur un nœud](https://help.tableau.com/current/server-linux/fr-ca/config_nodes.htm#ChangeProcessCount).

### Impact des modifications de topologie dynamique

Lors des modifications de topologie dynamique qui suppriment des instances existantes de VizQL Server ou de gestionnaire de processus en arrière-plan, les instances sont immédiatement supprimées. Tenez compte des impacts potentiels suivants pour les utilisateurs et les tâches en cours d’exécution :

- Gestionnaire de processus en arrière-plan : Toutes les tâches en cours d’exécution sont arrêtés. La logique de relance normale de Tableau Server redémarre ces tâches, à l’aide d’une autre instance de gestionnaire de processus en arrière-plan.
- VizQL Server : toutes les sessions actuellement actives sont arrêtées. Les utilisateurs peuvent voir un message d’erreur. L’actualisation du navigateur devrait effacer l’erreur.

### Meilleures pratiques

Tableau vous recommande de tester les modifications de topologie dynamique envisagées avant de les mettre en œuvre dans votre environnement de production. Vous pourrez ainsi appréhender en profondeur les impacts potentiels sur les utilisateurs, les actualisations et les abonnements programmés, et tirer le meilleur parti de la flexibilité offerte par la topologie dynamique.

### Automatisation des modifications de topologie dynamique

Vous pouvez automatiser les modifications de topologie dynamique. Imaginons par exemple que la plupart de vos actualisations d’extraits programmées ont lieu pendant la nuit et que votre serveur dispose de capacités supplémentaires étant donné que les utilisateurs ne sont pas connectés. Vous pouvez alors utiliser un script ou un autre outil de déploiement automatisé pour ajouter des instances de gestionnaire de processus en arrière-plan au moment où elles peuvent être utilisées le plus efficacement, puis les supprimer avant le début de la journée de travail.

Pour obtenir automatiquement le statut des processus, utilisez la commande `[tsm status](https://help.tableau.com/current/server-linux/fr-ca/cli_status_tsm.htm) -v` et analysez la sortie dans votre script. Vous pouvez sinon utiliser la commande API REST TSM get server status. L’API est actuellement en phase alpha. Pour plus de détails, consultez [Obtenir l’état du serveur](https://help.tableau.com/v0.0/api/tsm_api/fr-ca/docs/tsm-reference.htm#status).

Un exemple de script permettant de définir quatre instances de gestionnaire de processus en arrière-plan sur node2 peut se présenter comme suit :

echo Adding/Removing Processes
tsm topology set-process -pr backgrounder -n node2 -c 4
tsm pending-changes apply
echo Done!

## Informations supplémentaires

[Processus Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/processes.htm)