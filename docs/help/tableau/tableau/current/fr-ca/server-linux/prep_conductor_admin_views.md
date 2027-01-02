---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46ca02e267246e918a6f65d30757667016d50278744b84d6c9c0d84214d474c2
title: Vues administratives pour les flux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29cf872e616f0ad44af06ebfa2f3a32d77c660edec8e94e07f2aeb2c076e01b6
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Passer au contenu principal](#main-content)

# Vues administratives pour les flux

Les vues administratives peuvent être utilisées pour surveiller les activités liées aux flux, à l’historique des performances et à l’espace disque utilisé. La page **État** contient un classeur Tableau intégré avec diverses vues administratives qui peuvent être utilisées pour surveiller différents types d’activité de serveur ou de site.

Pour les installations **Tableau Server,** vous devez installer les pilotes PostgreSQL pour pouvoir consulter les vues administratives. Pour plus d’informations, consultez [Pilotes de base de données](https://help.tableau.com/current/server-linux/fr-ca/dbdriver.htm) (Linux), [Pilotes de base de données](https://help.tableau.com/current/server/fr-ca/dbdriver.htm) (Windows). Les administrateurs de serveur peuvent utiliser ces vues pour voir l’activité au niveau du serveur (agrégée pour tous les sites) ou au niveau d’un site spécifique. Seuls les administrateurs de serveur peuvent filtrer par site.

## Qui peut le faire?

Les administrateurs de serveur Tableau et les administrateurs de site Tableau peuvent à la fois afficher et utiliser les vues administratives. Seuls les administrateurs de serveur peuvent filtrer par site.

## Actions par tous les utilisateurs

Utilisez cette vue pour obtenir des renseignements sur la façon dont les flux sont utilisés. Elle inclut des actions telles que la publication, le téléchargement et les exécutions de flux. Vous pouvez filtrer la vue par action, par site et par période. Le nombre total d’utilisateurs montre le nombre d’utilisateurs qui ont effectué une action. Cette valeur ne varie pas selon le filtrage. Le nombre d’utilisateurs actifs indique le nombre d’utilisateurs qui ont été actifs au cours de la période sélectionnée et qui ont effectué l’une des actions sélectionnées.

![Une vue administrative montrant un graphique en courbes sur les flux et la manière dont ils sont utilisés.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_action_allusers.png)

## Actions par un utilisateur spécifique

Utilisez cette vue pour obtenir des renseignements sur la façon dont un utilisateur individuel travaille avec les flux. Vous pouvez filtrer la vue par nom d’utilisateur, type d’action, période et site.

![Une vue administrative montrant comment un utilisateur individuel travaille avec les flux.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_action_specificuser.png)

## Actions effectuées par des utilisateurs récents

Cette vue vous montre quels utilisateurs ont été actifs sur Tableau Server au cours des dernières 24 heures.

Ceci peut être utile si vous avez besoin d’effectuer des activités de maintenance sur le serveur et de savoir combien d’utilisateurs, et lesquels, seront concernés et ce qu’ils font.

La vue affiche les utilisateurs **actifs**, **récemment actifs** et **inactifs** qui sont actuellement connectés à Tableau Server.

Pour cette vue, un utilisateur actif est un utilisateur qui a effectué une action au cours des 5 dernières minutes, un utilisateur récemment actif est un utilisateur qui a effectué une action au cours des 30 dernières minutes, et un utilisateur inactif est un utilisateur qui a effectué une action il y a plus de 30 minutes.

Sélectionnez un utilisateur pour ne voir que les actions que cet utilisateur a effectuées récemment. Pointez le curseur sur une action pour en voir les détails.

![Une vue administrative qui montre quels utilisateurs ont été actifs sur Tableau Server ou Tableau Cloud au cours des dernières 24 heures.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_action_recentusers.png)

## Retard des tâches en arrière-plan

Cette vue affiche le retard pour les tâches d’actualisation d’extraits, d’abonnement et de flux, à savoir la durée entre l’heure de programmation de l’exécution et l’heure d’exécution effective. Vous pouvez utiliser la vue pour vous aider à identifier les domaines où améliorer les performances du serveur en distribuant vos programmations de tâches et en optimisant les tâches.

![Une vue administrative affichant les temps d’attente pour l’extrait, l’abonnement et le flux.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_backgrounder_delays.png)

Voici des raisons possibles des retards et des moyens de réduire les retards :

- Plusieurs tâches sont programmées à la même heure.
    
    Dans l’exemple de vue, les tâches qui présentent des retards longs sont regroupées à la même heure chaque jour, ce qui crée des pics de temps d’attente. Vous pouvez définir le filtre Chronologie sur un seul jour afin d’afficher les retards des tâches par heure et identifier les heures du jour auxquelles de nombreuses tâches ont été programmées simultanément. Une solution consiste à répartir les tâches hors des heures de pointe afin de réduire la charge pesant sur le serveur.
- D’autres processus du serveur s’exécutent simultanément et utilisent des ressources du serveur, ce qui ralentit les performances.
    
    Surveillez l’utilisation de l’unité centrale de traitement et de la mémoire des processus du serveur afin d’identifier les processus qui consomment le plus de ressources, puis ajustez la configuration des processus sur votre serveur.
    
    Pour plus d’informations sur la surveillance des processus, consultez [Collecter des données à l’aide de l’analyseur de performances Windows](https://help.tableau.com/current/server/fr-ca/perf_collect_perfmon.htm).

## Tâches en arrière-plan hors extraits

Les tâches en arrière-plan sont créées pour exécuter des flux (programmés et ad hoc). Vous pouvez utiliser cette vue pour voir combien de tâches de flux ont réussi ou échoué sur ce site. Pour en savoir plus sur une tâche, pointez la souris sur son icône.

![Une vue administrative montrant combien de tâches de flux ont réussi ou échoué sur ce site.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## Performances d’exécution des flux

Utilisez cette vue pour afficher l’historique des performances de tous les flux d’un site. Vous pouvez filtrer par Nom du flux, Nom de l’étape de sortie, Propriétaire du flux, Type d’exécution (Programmée ou ad hoc) et Heure de début d’exécution du flux.

![Une vue administrative montrant les performances du flux au fil du temps. Chaque point du graphique correspond à une exécution de flux spécifique, affichant le nom du flux, l’étape de sortie, le propriétaire du flux, le type d’exécution et les heures de début et de fin.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_flow_performance.png)

Voici les questions auxquelles vous pouvez répondre à l’aide de cette vue :

- **Quelles tâches de flux sont actuellement programmées?** – Pour cela, utilisez le filtre Heure de début et sélectionnez la période que vous souhaitez consulter. Par exemple, pour afficher les tâches de flux programmées dans les 3 prochaines heures, sélectionnez **Heures** -> **Suivant** -> et entrez **3**.
- **Quelle est la durée des tâches de flux?** - Pour répondre à cette question, cliquez sur un repère dans la vue pour afficher des détails, y compris la durée de la tâche.
- **Combien de flux ont été exécutés ad hoc et combien étaient des exécutions programmées?** - Pour y répondre, utilisez le filtre **Type d’exécution** et sélectionnez **Ad hoc** ou **Programmé**.

Cette vue peut également afficher l’information suivante :

- Les flux avec la fréquence d’exécution la plus élevée sont ceux qui comportent le plus de repères.
- Pour voir le nombre de flux en cours d’exécution simultanément, survolez un repère indiquant « **En cours** » ou « **En attenteet sélectionnez** « **Conserver uniquement** » pour filtrer toutes les exécutions de flux en cours d’exécution.
- Pour voir les flux qui s’exécutent simultanément au cours d’une période spécifique, sélectionnez une plage pour le filtre **Heure de début**. Par exemple, vous pouvez choisir « **Trois prochaines heures** » pour voir quels flux seront exécutés dans les trois heures à venir.

## Statistiques d’utilisation de l’espace

Utilisez cette vue pour identifier les sorties de flux qui occupent le plus d’espace disque sur le serveur. L’utilisation de l’espace disque est affichée par utilisateur, projet et taille de la sortie de flux, et est arrondie au nombre le plus proche.

![Une vue administrative montrant les sorties de flux qui occupent le plus d’espace disque sur le serveur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/prep_conductor_admin_views_spaceusage.png)

Utilisez le filtre Taille minimum pour contrôler quelles sorties de flux sont affichées, selon la quantité d’espace qu’elles occupent. Utilisez le filtre Type d’objet pour les flux.

- **Quels utilisateurs utilisent le plus d’espace :** cette section montre les utilisateurs qui possèdent les flux (si le filtre est appliqué aux flux) qui occupent le plus d’espace. Cliquez sur un nom d’utilisateur pour filtrer les deux graphiques suivants pour cet utilisateur.
- **Quels projets utilisent le plus d’espace :** cette section montre les projets comportant les flux (si le filtre est appliqué aux flux) qui occupent le plus d’espace.
- **Quels classeurs, sources de données et flux utilisent le plus d’espace :** cette section affiche les flux (lorsqu’ils sont filtrés pour les flux) qui occupent le plus d’espace.

## Qui peut le faire?

- **Administrateurs de Tableau Server :**
    - Configurer des notifications par courriel au niveau du serveur
    - Configurer des notifications par courriel pour un site
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes
    - afficher l’état du processus
- **Administrateurs de site Tableau :**
    - Configurer des notifications par courriel au niveau du site
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes
- **Propriétaires de flux, responsables de projet et tout utilisateur autorisé à visualiser le flux :**
    - Afficher les erreurs
    - Reprendre les tâches suspendues
    - Afficher les alertes (propriétaires de flux)