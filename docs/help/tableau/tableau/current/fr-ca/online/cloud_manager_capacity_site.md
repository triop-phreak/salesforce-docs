---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f77f3fe0140c2331166fcadb40fa39e5ddecb5bcb5baa04b77b0f41002580722
title: Capacité définie sur le site
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 980c87731a5221bf7ee736274dfe7353f1fd9b133a1148be4a7e09114de59682
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Passer au contenu principal](#main-content)

# Capacité définie sur le site

Votre site Tableau est créé avec des limites de capacité qui permettent d’optimiser le stockage, le rendu des visualisations et la réactivité du système.

Cette rubrique traite des capacités définies au niveau du site. Les capacités dont il est question ne tiennent pas compte de toutes les limites du produit. Pour connaître les capacités au niveau du locataire qui peuvent être allouées sur les différents sites du locataire, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm).

## Capacité définie au niveau du site

Les types de capacités suivants sont définies au niveau du site :

- [Stockage](#storage)
- [Extraits : capacité quotidienne, durée d’exécution et utilisation de la mémoire](#extracts)
- [Abonnements : durée d’exécution et taille des courriels](#subscriptions)
- [Flux : demandes des utilisateurs, quotidienne, durée d’exécution et utilisation de la mémoire](#flows)
- [Visualisations - expiration du délai, taux de demandes, utilisation de la mémoire](#visualizations)
- [Appels d’API et de ligne de commande supplémentaires](#apis)

### Stockage

Un site est livré avec des capacités de stockage de contenu individuelles et par site.

- **Stockage sur le site :** chaque site est livré avec une capacité de stockage de 1 To. Les classeurs, les sources de données publiées et les flux sont comptabilisés dans cette capacité de stockage.
    
    **Remarques :**
    
    - Les sites utilisant la version Enterprise ou Tableau+, ou les sites existants avec le module complémentaire Advanced Management bénéficient de 5 To de stockage sur site.
    - Les extraits générés par Tableau Bridge ont un impact sur le stockage du site. Pour plus d’informations sur les types de capacité affectés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm).
- **Classeur individuel, source de données publiée et taille du flux :** la taille d’un classeur individuel, d’une source de données publiée (en direct ou extrait) ou d’un flux publié sur votre site ne doit pas dépasser 25 Go. Le contenu ne doit pas dépasser cette taille afin de garantir des performances optimales et pour éviter d’autres contraintes, comme des limites d’utilisation des requêtes et de durée d’exécution.
    
    **Remarques :**
    
    - Si la taille de la source de données de votre extrait excède 10 Go, nous vous recommandons d’utiliser une connexion en direct à la base de données, d’agréger les données de l’extrait afin d’en réduire la taille, ou d’utiliser des extraits incrémentiels. La republication ou l’actualisation fréquente d’extraits complets volumineux peut prendre beaucoup de temps et indique généralement qu’il faut envisager des stratégies plus efficaces d’actualisation des données.
    - Les extraits générés par Tableau Bridge doivent respecter la limite de taille applicable. Pour plus d’informations sur les types de capacité affectés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm)

### Extraits : capacité quotidienne, durée d’exécution et utilisation de la mémoire

Un site est livré avec une capacité désignée pour les tâches quotidiennes d’actualisation d’extraits, les durées d’exécution et l’utilisation de la mémoire.

**Remarque :** Les actualisations d’extraits et de connexions virtuelles intégrés dans Tableau Bridge ont un impact sur la capacité quotidienne des extraits d’un site, sa capacité d’exécution et sa capacité d’utilisation de la mémoire. Pour plus d’informations sur les types de capacité affectés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_site_capacity.htm).

- **Tâches quotidiennes** la capacité quotidienne d’exécution de tâches est le nombre d’heures partagées que chaque site peut consacrer chaque jour, par licence Creator, à l’exécution de toutes les tâches sur le site. Un processus serveur, appelé gestionnaire de processus en arrière-plan, initie et exécute ces tâches. Un site disposant d’un plus grand nombre de licences Creator bénéficie d’une capacité quotidienne totale supérieure (gestionnaire de processus en arrière-plan) pour répondre aux besoins d’une plus grande population de site.
    
    Par exemple :
    
    | Si votre site a... | multiplié par le temps par défaut | Capacité quotidienne d’exécution de tâches |
    | --- | --- | --- |
    | 10 licences Creator | 8 heures | Jusqu’à **80 heures/jour** |
    | 50 licences Creator | 8 heures | Jusqu’à **400 heures/jour** |
    
    La capacité quotidienne d’exécution de tâches est réinitialisée chaque jour à 24 : 00 : 00 UTC (heure universelle coordonnée).
    
    #### À propos des actualisations d’extraits
    
    Les tâches d’actualisation prises en compte dans la capacité quotidienne d’exécution de tâches comprennent les actualisations complètes et incrémentielles et la création d’extraits, qui peuvent être initiées par des actualisations programmées, des actualisations manuelles, et certains appels de ligne de commande ou d’API.
    
    **Remarques :**
    
    - Tant qu’il reste du temps à votre site sur sa capacité d’actualisation quotidienne, une tâche d’actualisation s’exécutera.
    - Les administrateurs de site reçoivent des notifications par courriel lorsqu’un site atteint 70 %, 90 % et 100 % de sa capacité quotidienne d’actualisation.
    - Si un site épuise sa capacité quotidienne d’actualisation d’extraits, toutes les actualisations à venir sont annulées et des notifications sont envoyées par courriel aux propriétaires de contenu pour les avertir de l’annulation des actualisations.
- **Durée d’exécution des tâches :** chaque type de tâche d’actualisation d’extraits a une durée d’exécution maximale de deux heures (120 minutes ou 7 200 secondes). Si une tâche d’actualisation atteint sa durée d’exécution maximale, une erreur d’expiration du délai s’affiche. Pour plus d’informations sur l’erreur et les façons de modifier les extraits pour que la capacité d’exécution puisse couvrir les tâches d’actualisation, consultez [Limite de délai d’expiration pour les actualisations d’extraits](https://help.tableau.com/current/online/fr-ca/schedule_add.htm#timeout).
- **Utilisation de la mémoire d’actualisation :** Un site n’a pas la capacité d’utiliser plus de 20 Go de mémoire pour actualiser un extrait. La quantité de mémoire nécessaire pour actualiser les extraits peut varier en fonction de la taille de l’extrait et de divers facteurs.

#### Conseils pour optimiser la capacité d’actualisation d’extraits

Si vous gérez un environnement ayant intensivement recours aux extraits, Tableau recommande d’appliquer les meilleures pratiques afin de tirer pleinement profit de la capacité d’actualisation d’extraits.

- **Cesser d’actualiser les extraits inutilisés**. Une des meilleures façons de récupérer de la capacité pour votre site est de cesser les actualisations automatiques, à travers les programmations sur Tableau Cloud ou des scripts, pour les extraits qui ne sont pas utilisés. Pour plus d’informations sur la suppression d’une programmation d’actualisation, consultez [Gérer les tâches](https://help.tableau.com/current/online/fr-ca/task.htm).
- **Réduisez la fréquence des actualisations**. Une autre méthode de récupération de capacité pour votre site consiste à réduire la fréquence des actualisations d’extraits. Par exemple, au lieu d’actualiser un extrait toutes les heures, envisagez d’actualiser un extrait par jour ou seulement pendant les heures de bureau, lorsque les nouvelles données sont le plus utiles. Pour plus d’informations sur la modification d’une programmation d’actualisation, consultez [Gérer les tâches](https://help.tableau.com/current/online/fr-ca/task.htm).
- **Utiliser des actualisations incrémentielles au lieu d’actualisations complètes**. Pour réduire la durée d’actualisation d’un extrait, pensez à effectuer une actualisation incrémentielle de l’extrait plutôt qu’une actualisation complète. Pour plus d’informations, consultez [Programmer des actualisations sur Tableau Cloud](https://help.tableau.com/current/online/fr-ca/schedule_add.htm).
    
    **Remarque:** le passage d’une actualisation complète à une actualisation incrémentielle ne peut être effectué à partir de Tableau Cloud que si l’extrait a été configuré pour l’actualisation incrémentielle dans Tableau Desktop avant la publication de l’extrait. Pour plus d’informations sur les actualisations incrémentielles, consultez [Configurer une actualisation d’extrait incrémentielle](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm#incremental) dans l’aide de Tableau.
- **Utiliser des connexions en direct au lieu des connexions à des extraits**. Pour les vues, les tableaux de bord et les classeurs dont les données doivent être mises à jour fréquemment, envisagez de configurer la source de données de manière à utiliser une connexion en direct plutôt qu’une connexion à des extraits.
- **Optimiser les données de l’extrait**. L’amélioration des performances d’un extrait peut également contribuer à réduire la durée d’actualisation d’un extrait. Vous pouvez apporter un certain nombre de modifications aux données de l’extrait afin d’améliorer ses performances globales, telles que la suppression des champs inutilisés, l’utilisation de filtres pour supprimer les lignes inutilisées ou la modification des plages de dates.

### Abonnements : durée d’exécution et taille des courriels

Un site est livré avec une capacité désignée pour l’exécution de l’abonnement et la taille des courriels.

- **Durée d’exécution de l’abonnement :** chaque tâche d’abonnement a une durée d’exécution maximale de 30 minutes (1 800 secondes).
- **Taille des courriels :** un courriel d’abonnement peut avoir une taille maximale de 2 Mo.

### Flux : demandes des utilisateurs, quotidienne, durée d’exécution et utilisation de la mémoire

Un site est livré avec une capacité désignée pour les demandes des utilisateurs de flux, la durée d’exécution et l’utilisation de la mémoire.

- **Taux de demande des utilisateurs :** chaque utilisateur dispose d’un maximum de 4 sessions actives simultanées d’édition Web de flux. Si des sessions supplémentaires sont ouvertes, la session la plus ancienne sera fermée.
- **Tâches quotidiennes :** Les utilisateurs peuvent exécuter des flux jusqu’à 24 heures par jour par bloc de ressources. Chaque bloc de ressources représente le nombre de tâches de flux simultanées pouvant s’exécuter en même temps sur le site. Il est possible d’acheter de la capacité supplémentaire pour des tâches de flux simultanées. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-ca/to_resource_blocks.htm). Pour découvrir davantage comment la capacité des flux est mesurée, consultez [Simultanéité des flux](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#flows).
- **Durée d’exécution des tâches** : En plus de l’allocation quotidienne du site, la durée d’exécution de chaque tâche de flux individuelle est limitée à un maximum de 6 heures. Si l’exécution d’un flux individuel dépasse ce seuil de 6 heures, la tâche va expirer automatiquement et échouer.
- **Utilisation de la mémoire de flux :** un site a la capacité d’utiliser un maximum de 19,5 Go de mémoire pour une tâche de flux.

### Visualisations - expiration du délai, taux de demandes, utilisation de la mémoire

Un site est livré avec une capacité désignée pour interroger des visualisations individuelles, que l’on appelle également des « vues ». Vous trouverez plus d’informations sur chaque type de capacité ci-dessous.

- **Délai d’inactivité :** si l’utilisateur n’a pas interagi avec une vue ou s’il ne l’a pas modifiée pendant une période de 120 minutes consécutives, il doit recharger la vue ou le brouillon enregistré (par exemple, actualiser la page ou cliquer sur le bouton Reconnecter si une bannière s’affiche) pour interagir à nouveau avec cette vue.
- **Taux de demande des utilisateurs :** chaque utilisateur d’un site a la capacité de faire jusqu’à 600 requêtes par heure pour charger et actualiser les vues. Lorsque cette capacité est atteinte, l’utilisateur ne peut pas interagir avec, modifier et enregistrer la vue. Après une heure, la vue peut être actualisée et de nouvelles vues peuvent être chargées.
    
    **Remarques :**
    
    - Si le nombre cumulé de demandes utilisateur dépasse le taux de demande au niveau du site, les utilisateurs ne peuvent pas interagir avec les vues, ni les modifier, ni les enregistrer.
    - Alors que le taux de demande par utilisateur s’applique à tous les types de licences, le modèle basé sur la capacité ajoute une capacité de taux de demande à l’échelle du locataire, configurable dans Tableau Cloud Manager (TCM). Pour plus d’informations, consultez [Visualisations](https://help.tableau.com/current/online/fr-ca/cloud_manager_capacity.htm#visualizations).
- **Taille d’utilisation de la mémoire de requête :** un site n’a pas la capacité d’utiliser plus de 40 Go de mémoire pour interroger une vue qui utilise une source de données d’extrait. La quantité de mémoire nécessaire à l’interrogation d’une vue peut varier en fonction de la complexité des manipulations de données que Tableau doit effectuer pour générer les repères dans la vue.

Les vues qui excèdent ces types de capacité peuvent être annulées afin de libérer suffisamment de ressources système pour le chargement d’autres vues du site.

#### Conseils pour optimiser la capacité de visualisation

Les vues qui excèdent la capacité de visualisation peuvent indiquer que les requêtes exécutées par Tableau pour générer la vue sont peut-être trop complexes. Dans ce cas, vous pouvez suivre les conseils ci-après pour optimiser les requêtes et ainsi réduire le temps de chargement des vues sur Tableau Cloud. La plupart des conseils exigent que vous modifiiez la source de données ou le classeur et que vous le republiiez sur Tableau Cloud pour appliquer les modifications.

Pour plus d’informations, consultez la rubrique [Performances des classeurs](https://help.tableau.com/current/pro/desktop/fr-ca/performance_tips.htm) dans l’aide de Tableau Server.

- **Utiliser des filtres de source de données :** lorsque vous ajoutez un filtre à une source de données, vous réduisez la quantité de données à générer dans la vue. La réduction de la quantité de données peut contribuer à minimiser les temps de chargement des vues. Pour plus d’informations, consultez [Filtrer les données de sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/filtering_datasource.htm) dans l’aide de Tableau.
- **Utiliser des filtres contextuels :** comme les filtres de source de données, les filtres contextuels réduisent les données dans la source de données, mais au niveau des feuilles. Les filtres contextuels fonctionnent indépendamment des autres filtres et peuvent réduire considérablement la quantité de données à générer dans la vue. La réduction de la quantité de données peut contribuer à minimiser les temps de chargement des vues. Pour plus d’informations, consultez [Améliorer les performances de la vue avec les filtres contextuels](https://help.tableau.com/current/pro/desktop/fr-ca/filtering_context.htm) dans l’aide de Tableau.
- **Réduire les plages de dates** : en règle générale, les dates nécessitent plus de puissance de calcul que d’autres types de données comme les nombres ou les valeurs booléennes. Si la vue contient des filtres de date, vous pouvez réduire les plages de dates ou le nombre de dates qui doivent être générées afin de réduire le temps de chargement des vues.
- **Réduire les repères :** étant donné que Tableau doit calculer les repères pour générer la vue, le nombre de repères peut avoir un impact sur la vitesse de chargement de la vue. Vous pouvez réduire les repères de plusieurs façons, notamment en utilisant certains des filtres énumérés ci-dessus ou en utilisant des ensembles de filtres, des requêtes SQL personnalisées pour agréger les données, etc. Pour plus d’informations, consultez [Réduire le nombre de repères dans la vue](https://help.tableau.com/current/pro/desktop/fr-ca/perf_visualization.htm#reduce-the-number-of-marks-on-the-view).

### Appels d’API et de ligne de commande supplémentaires

Un site est livré avec des capacités désignées pour les appels d’API et de ligne de commande. Le site est doté de capacités spécifiques pour les méthodes suivantes :

- **[Tâche d’interrogation](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#query_job) et [Tâche d’annulation](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref.htm#cancel_job) (API REST Tableau) et [bibliothèque du client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) :** un site permet 20 000 appels par période de 24 heures.
- [Obtenir des utilisateurs sur le site](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(API REST de Tableau) :** un site permet 5 000 appels par minute.
- [Supprimer l’utilisateur du site](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(API REST de Tableau) :** un site permet 1 600 appels par minute.

**Remarque :** Si le nombre d’appels dépasse la capacité d’appels d’API ou de ligne de commande décrite ci-dessus, l’une des erreurs suivantes s’affiche : _Erreur inconnue 429_ ou _ApiCallError : 429000 : trop de demandes – Trop de demandes pour <type de tâche> ‘api.rest.refresh\_extracts’_. _Veuillez réessayer après 146 seconde(s)_.

## Capacité de surveillance

En tant qu’administrateur de site, vous disposez de certaines fonctionnalités pour vous aider à surveiller la capacité de votre site.

### Outil d’administration

Divers outils d’administration peuvent vous aident à surveiller différents types d’activités sur votre site. Vous trouverez plus d’informations sur la capacité d’utilisation selon les fonctionnalités énumérées ci-dessous.

- **Espace de stockage :** vous pouvez surveiller la capacité de stockage de votre site et vérifier quels classeurs, sources de données et flux occupent le plus d’espace sur votre site à l’aide du tableau de bord Admin Insights « Statistiques d’utilisation de l’espace ». Sélectionnez Explorer > Admin Insights > Starter Admin Insights > Statistiques d’utilisation de l’espace.
    
    Pour plus d’informations sur Admin Insights, consultez [Utiliser Admin Insights pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-ca/adminview_insights.htm).
- **Flux :** vous pouvez surveiller les performances d’exécution des flux. Sélectionnez État du site > Historique des performances du flux. Dans le tableau de bord, sous Historique des flux, cliquez sur un repère pour voir les détails des tâches du flux.
    
    Pour plus d’informations sur cette vue administrative, consultez [Vues administratives pour les flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_admin_views.htm).
- **Métriques :** Vous pouvez surveiller les tâches de métriques de votre site en utilisant la vue administrative « Tâches en arrière-plan hors extraits ». Sélectionnez État du site >  Tâches en arrière-plan hors extraits, puis, dans la liste déroulante du filtre Tâches, cochez la case Mettre à jour toutes les métriques d’une vue.
    
    Pour plus d’informations sur cette vue administrative, consultez [Tâches en arrière-plan hors extraits](https://help.tableau.com/current/online/fr-ca/adminview_backgrnd_nonextract.htm).

### Journaux d’activité

Sur les sites utilisant le module Advanced Management, vous pouvez utiliser le journal d’activité pour capturer les données d’événements et suivre des actions spécifiques comme le temps de chargement des vues, puisque celui-ci a un impact sur la capacité de votre visualisation et de vos tâches.

Pour plus d’informations, consultez [Journal d’activité](https://help.tableau.com/current/online/fr-ca/activity_log_overview.htm).