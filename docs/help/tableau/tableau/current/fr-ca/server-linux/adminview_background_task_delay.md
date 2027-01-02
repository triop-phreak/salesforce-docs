---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 250ff31c2257610575836efaecef62ce5c3e7e8d9448c8afbe9af4ac1e1ec324
title: Retard des tâches en arrière-plan
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8268b9b682da13289b06e57ad0ca53211f9b7392bfcf3c7ae36b50120aa54793
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Passer au contenu principal](#main-content)

# Retard des tâches en arrière-plan

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues de serveur sur les déploiements multi-sites, cliquez sur le menu du site et sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server-linux/fr-ca/adminview.htm) .

La vue Retard des tâches en arrière-plan affiche le retard pour les tâches de flux, les tâches d’actualisation d’extrait et les tâches d’abonnement, à savoir la durée entre leur date/heure d’exécution programmée et leur date/heure d’exécution effective. Vous pouvez utiliser la vue pour identifier les points où vous pouvez améliorer les performances du serveur en répartissant vos programmations de tâches et en optimisant les tâches.

![Un nuage de points représente visuellement le temps d’attente pour les extraits et les abonnements sur cinq jours.](/tableau/current/fr-ca/server-linux/fr-ca/Img/adminview_background_task_delay.png)

Voici quelques raisons possibles des retards, ainsi que des solutions pour réduire les retards :

- Plusieurs tâches sont programmées à la même heure. Dans l’exemple de vue, les tâches qui présentent des retards longs sont regroupées à la même heure chaque jour, ce qui crée des pics de temps d’attente. Notez que vous pouvez définir le filtre Chronologie sur un seul jour pour afficher les retards par heure et identifier les heures de la journée où de nombreuses tâches planifiées s’exécutent en même temps. Une solution à ce problème consiste par exemple à répartir les tâches sur les heures creuses afin de réduire la charge pesant sur le serveur.
- L’exécution de tâches spécifiques peut demander plus de temps et empêcher l’exécution d’autres tâches. Par exemple, il peut y avoir une tâche d’actualisation d’extrait qui se connecte à une source de données lente ou qui traite une grande quantité de données. Utilisez la vue administrative Tâches en arrière-plan pour les extraits pour identifier les tâches d’actualisation d’extrait qui s’exécutent lentement. Vous pouvez ensuite optimiser la tâche d’actualisation d’extrait en filtrant les données, en agrégeant les données ou en créant plusieurs sources de données pour les tables individuelles dans une source de données.
- D’autres processus serveur s’exécutent en même temps et utilisent des ressources serveur, ce qui ralentit les performances. Surveillez l’utilisation du processeur et de la mémoire des processus du serveur pour identifier les processus qui consomment le plus de ressources, puis ajustez la configuration des processus sur votre serveur.