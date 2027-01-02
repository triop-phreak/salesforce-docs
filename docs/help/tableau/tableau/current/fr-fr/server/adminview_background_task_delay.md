---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f2fb8caea842fb7a55ba6f597b7e6a8a2d9cf1025bc728be912013adf048d5a
title: Retard des tâches d’arrière-plan
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server/fr-fr/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10dd3ca62969067d968808d46f7f59d55f60263ffb9e0a320d32a18bd4d1216f
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Passer au contenu principal](#main-content)

# Retard des tâches d’arrière-plan

**Remarque :** cette vue est uniquement disponible pour les administrateurs de serveur. Pour accéder aux vues du serveur dans un déploiement multisite, cliquez sur le menu du site, puis sélectionnez **Gérer tous les sites**. Pour plus d’informations sur la navigation des vues administratives, consultez [Vues administratives](https://help.tableau.com/current/server/fr-fr/adminview.htm) .

La vue Retard des tâches d’arrière-plan affiche le retard pour les tâches de flux, les tâches d’actualisation d’extrait et les tâches d’abonnement, à savoir la durée entre leur date/heure d’exécution programmée et leur date/heure d’exécution effective. Vous pouvez utiliser la vue pour vous aider à identifier les domaines où améliorer les performances du serveur en distribuant vos programmations de tâches et en optimisant les tâches.

![Un nuage de points représente visuellement le temps d’attente pour les extraits et les abonnements sur cinq jours.](/tableau/current/fr-fr/server/fr-fr/Img/adminview_background_task_delay.png)

Voici quelques raisons possibles des retards, ainsi que des solutions pour réduire les retards :

- Plusieurs tâches sont programmées à la même heure. Dans l’exemple de vue, les tâches affichant de longs retards sont regroupées à la même heure chaque jour, ce qui crée des pics de temps d’attente. Notez que vous pouvez définir le filtre Chronologie sur un seul jour afin d’afficher les retards des tâches par heure et identifier les heures du jour auxquelles de nombreuses tâches ont été programmées simultanément. Une solution à ce problème peut consister à répartir les tâches hors des heures de pointe afin de réduire la charge pesant sur le serveur.
- L’exécution de tâches spécifiques peut demander plus de temps et empêcher l’exécution d’autres tâches. Par exemple, il peut y avoir une tâche d’actualisation d’extrait qui se connecte à une source de données lente ou qui traite une grande quantité de données. Utilisez la vue administrative Tâches d’arrière-plan pour les extraits pour identifier les tâches d’actualisation d’extrait qui s’exécutent lentement. Vous pouvez ensuite optimiser la tâche d’actualisation d’extrait en filtrant les données, en agrégeant les données ou en créant plusieurs sources de données pour les tables individuelles dans une source de données.
- D’autres processus serveur s’exécutent en même temps et utilisent des ressources serveur, ce qui ralentit les performances. Surveillez la manière dont les processus serveur utilisent les processeurs et de la mémoire pour déterminer les processus consommant le plus de ressources puis réglez la configuration des processus sur votre serveur. Pour plus d’informations sur la surveillance des processus, consultez [Collecter des données avec l’Analyseur de performances Windows](https://help.tableau.com/current/server/fr-fr/perf_collect_perfmon.htm). Pour plus d’informations sur le réglage des processus serveur, consultez [Réglage des performances](https://help.tableau.com/current/server/fr-fr/perf_tuning.htm).