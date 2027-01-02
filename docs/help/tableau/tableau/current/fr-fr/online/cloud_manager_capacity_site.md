---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5bd92843d3faf41839d8c7b9a8332a1761be86b8bee69ef9850a375fed3be03
title: Capacité définie sur le site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_capacity_site.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity_site.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a64acc3e010f2c64afd8b7a25ff6aeb8682ab1018b0600bac434232c27b16b47
description: Understand the fixed site-level capacity limits for storage, extracts, flows, and visualizations.
---
[Passer au contenu principal](#main-content)

# Capacité définie sur le site

Votre site Tableau est créé avec des limites de capacité afin d’optimiser le stockage, le rendu des visualisations et la réactivité du système.

Cette rubrique traite des capacités qui sont fixées au niveau du site. Les capacités couvertes ne sont pas exhaustives de toutes les limites de produit. Pour connaître les capacités au niveau du locataire qui peuvent être allouées entre les sites du locataire, consultez [Capacité gérée dans Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm).

## Capacité définie au niveau du site

Les types de capacités suivants sont fixés au niveau du site :

- [Stockage](#storage)
- [Extraits : travaux quotidiens, durée d’exécution et utilisation de la mémoire](#extracts)
- [Abonnements : durée d’exécution et taille des e-mails](#subscriptions)
- [Flux : demandes des utilisateurs, travaux quotidiens, durée d’exécution et utilisation de la mémoire](#flows)
- [Visualisations : délai d’expiration, taux de demande, utilisation de la mémoire](#visualizations)
- [Appels d’API et de ligne de commande supplémentaires](#apis)

### Stockage

Un site est livré avec des capacités de stockage de contenu au niveau du site et au niveau individuel.

- **Stockage de site :** chaque site est livré avec une capacité de stockage de 1 To. Les classeurs, les sources de données publiées et les flux sont comptabilisés dans cette capacité de stockage.
    
    **Remarques :**
    
    - Les sites dotés de l’édition Enterprise ou de l’édition Tableau+ ou les sites dotés du module complémentaire Advanced Management bénéficient de 5 To de stockage de site.
    - Les extraits générés par Tableau Bridge ont un impact sur la capacité de stockage du site. Pour plus d’informations sur les types de capacité impactés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_site_capacity.htm).
- **Classeur individuel, source de données publiée et taille du flux :** un classeur individuel, une source de données publiée (en direct ou extrait) ou un flux publié sur votre site peut avoir une taille maximale de 25 Go. Le contenu ne doit pas dépasser cette taille pour conserver des performances optimales et éviter d’autres contraintes, telles que les limites d’utilisation et d’exécution des requêtes.
    
    **Remarques :**
    
    - Si la taille de votre source de données d’extrait excède 10 Go, nous vous recommandons d’utiliser une connexion en direct à la base de données, d’agréger les données de l’extrait afin d’en réduire la taille ou d’utiliser des extraits incrémentiels. La republication ou l’actualisation fréquente d’extraits complets volumineux peut prendre beaucoup de temps et signale généralement qu’il faut envisager des stratégies plus efficaces d’actualisation des données.
    - Les extraits générés par Tableau Bridge sont soumis à la limite de taille. Pour plus d’informations sur les types de capacité impactés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_site_capacity.htm)

### Extraits : travaux quotidiens, durée d’exécution et utilisation de la mémoire

Un site est livré avec une capacité désignée pour les travaux quotidiens d’actualisation d’extraits, l’exécution et l’utilisation de la mémoire.

**Remarque :** les actualisations d’extraits intégrés et de connexions virtuelles dans Tableau Bridge ont un impact sur la capacité quotidienne d’extrait, de durée d’exécution et d’utilisation de la mémoire. Pour plus d’informations sur les types de capacité impactés par Tableau Bridge, consultez [Capacité du site Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_site_capacity.htm).

- **Travaux quotidiens :** la capacité quotidienne de travaux est le nombre d’heures partagées que chaque site peut consacrer chaque jour, par licence Creator, à l’exécution de tous les travaux sur le site. Un processus serveur, appelé backgrounder, initie et exécute ces travaux. Un site disposant d’un plus grand nombre de licences Creator bénéficie d’une capacité quotidienne totale supérieure (backgrounder) pour répondre aux besoins d’une plus grande population de site.
    
    Par exemple :
    
    | Si votre site a... | multiplié par le temps par défaut | Capacité quotidienne de travaux |
    | --- | --- | --- |
    | 10 licences Creator | 8 heures | Jusqu’à **80 heures/jour** |
    | 50 licences Creator | 8 heures | Jusqu’à **400 heures/jour** |
    
    La capacité quotidienne de travaux est réinitialisée chaque jour à 24:00:00 UTC (heure universelle coordonnée).
    
    #### À propos des actualisations d’extraits
    
    Les travaux d’actualisation pris en compte dans la capacité quotidienne de travaux comprennent les actualisations complètes et incrémentielles et la création d’extraits, qui peuvent être initiées par des actualisations programmées, des actualisations manuelles, et certains appels de ligne de commande ou d’API.
    
    **Remarques :**
    
    - Tant que votre site dispose encore de temps dans sa capacité d’actualisation quotidienne, une tâche d’actualisation démarrera.
    - Les administrateurs de site reçoivent des notifications par e-mail lorsqu’un site atteint 70 %, 90 % et 100 % de sa capacité quotidienne d’actualisation.
    - Si un site épuise sa capacité d’actualisations d’extraits quotidienne, toutes les actualisations futures sont annulées et des notifications par e-mail sont envoyées aux propriétaires de contenu pour les avertir de l’annulation des actualisations.
- **Durée d’exécution des travaux :** chaque travail dactualisation d’extrait une durée d’exécution maximale de deux heures (120 minutes ou 7 200 secondes). Si un travail d’actualisation atteint sa durée d’exécution maximale, une erreur de délai d’expiration s’affiche. Pour plus d’informations sur l’erreur et les façons de modifier les extraits pour que la capacité d’exécution puisse couvrir les travaux d’actualisation, consultez [Limite de délai d’expiration pour les actualisations d’extraits](https://help.tableau.com/current/online/fr-fr/schedule_add.htm#timeout).
- **Utilisation de la mémoire d’actualisation :** un site n’a pas la capacité d’utiliser plus de 20 Go de mémoire pour actualiser un extrait. La quantité de mémoire nécessaire pour actualiser les extraits peut varier en fonction de la taille de l’extrait et d’autres facteurs.

#### Conseils pour optimiser la capacité d’actualisation d’extrait

Si vous gérez un environnement ayant intensivement recours aux extraits, Tableau recommande d’appliquer les meilleures pratiques afin de tirer pleinement profit de la capacité d’actualisation d’extrait de votre site.

- **Cesser d’actualiser les extraits inutilisés**. Une des meilleures façons de récupérer de la capacité pour votre site est de cesser les actualisations automatiques, via les programmations sur Tableau Cloud ou via des scripts pour les extraits qui ne sont pas utilisés. Pour plus d’informations sur la suppression d’une programmation d’actualisation, consultez [Gérer les tâches](https://help.tableau.com/current/online/fr-fr/task.htm).
- **Réduire la fréquence des actualisations**. Une autre méthode de récupération de capacité pour votre site consiste à réduire la fréquence des actualisations d’extraits. Par exemple, au lieu d’actualiser un extrait toutes les heures, envisagez d’actualiser un extrait tous les jours ou seulement pendant les heures de bureau, lorsque les nouvelles données sont les plus utiles. Pour plus d’informations sur la modification d’une programmation d’actualisation, consultez [Gérer les tâches](https://help.tableau.com/current/online/fr-fr/task.htm).
- **Utiliser des actualisations incrémentielles au lieu d’actualisations complètes**. Pour réduire la durée d’actualisation d’un extrait, pensez à effectuer une actualisation incrémentielle de l’extrait plutôt qu’une actualisation complète. Pour plus d’informations, consultez [Programmer des actualisations sur Tableau Cloud](https://help.tableau.com/current/online/fr-fr/schedule_add.htm).
    
    **Remarque :** le passage d’une actualisation complète à une actualisation incrémentielle ne peut être effectué à partir de Tableau Cloud que si l’extrait a été configuré pour l’actualisation incrémentielle dans Tableau Desktop avant la publication de l’extrait. Pour plus d’informations sur les actualisations incrémentielles, consultez [Configurer une actualisation d’extrait incrémentielle](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_refresh.htm#incremental) dans l’aide de Tableau.
- **Utiliser des connexions en direct au lieu des connexions à des extraits**. Pour les vues, les tableaux de bord et les classeurs dont les données doivent être mises à jour fréquemment, envisagez de configurer la source de données de manière à utiliser une connexion en direct plutôt qu’une connexion à des extraits.
- **Optimiser les données de l’extrait**. L’amélioration des performances d’un extrait peut également contribuer à réduire la durée d’actualisation d’un extrait. Vous pouvez apporter un certain nombre de modifications aux données de l’extrait afin d’améliorer ses performances globales, par exemple en supprimant les champs inutilisés, en utilisant des filtres pour éliminer les lignes inutilisées, en modifiant les plages de dates, etc.

### Abonnements : durée d’exécution et taille des e-mails

Un site est livré avec une capacité désignée pour l’exécution des abonnements et la taille des e-mails.

- **Durée d’exécution des travaux :** chaque travail d’abonnement a une durée d’exécution maximale de 30 minutes (1 800 secondes).
- **Taille des e-mails :** un e-mail d’abonnement peut avoir une taille maximale de 2 Mo.

### Flux : demandes des utilisateurs, travaux quotidiens, durée d’exécution et utilisation de la mémoire

Un site est livré avec une capacité désignée pour les demandes des utilisateurs de flux, la durée d’exécution et l’utilisation de la mémoire.

- **Taux de demande des utilisateurs :** chaque utilisateur peut avoir un maximum de 4 sessions actives de modification de flux sur le Web en même temps. Si d’autres sessions sont ouvertes, la session la plus ancienne sera fermée.
- **Travaux quotidiens :** les utilisateurs peuvent exécuter des flux jusqu’à 24 heures par jour par bloc de ressources. Chaque bloc de ressources représente le nombre de travaux de flux simultanés pouvant s’exécuter en même temps sur le site. Il est possible d’acheter de la capacité supplémentaire pour des travaux de flux simultanés. Pour plus d’informations, consultez [Blocs de ressources](https://help.tableau.com/current/online/fr-fr/to_resource_blocks.htm). Pour plus d’informations sur la mesure de la capacité des flux, voir [Flux simultanés](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#flows).
- **Durée d’exécution du travail** : en plus de l’allocation de site quotidienne, le temps d’exécution pour un travail de flux individuel est limité à un maximum de 6 heures. Si une exécution de flux individuel dépasse ce seuil de 6 heures, le travail expire automatiquement et échoue.
- **Utilisation de la mémoire de flux :** un site a la capacité d’utiliser au maximum 19,5 Go de mémoire pour un travail de flux.

### Visualisations : délai d’expiration, taux de demande, utilisation de la mémoire

Un site est doté d’une capacité désignée pour interroger des visualisations individuelles, également appelées vues. Vous trouverez plus d’informations sur chaque type de capacité ci-dessous.

- **Délai d’inactivité :** s’il n’a pas modifié une vue ou interagi avec elle depuis 120 minutes consécutives, l’utilisateur doit recharger (par exemple, actualiser la page ou cliquer sur le bouton Reconnecter si une bannière s’affiche) la vue ou le brouillon enregistré pour pouvoir la modifier.
- **Taux de demande utilisateur :** chaque utilisateur d’un site a la capacité d’envoyer jusqu’à 600 demandes par heure pour charger et actualiser les vues. Lorsque cette capacité est atteinte, l’utilisateur ne peut pas interagir avec la vue, la modifier ou l’enregistrer. Au bout d’une heure, la vue peut être actualisée et de nouvelles vues peuvent être chargées.
    
    **Remarques :**
    
    - Si le nombre cumulé de demandes utilisateur dépasse le taux de demandes au niveau du site, les utilisateurs ne peuvent pas interagir avec les vues, ni les modifier ou les enregistrer.
    - Bien que le taux de demande par utilisateur s’applique à tous les types de licence, le modèle basé sur la capacité ajoute une capacité de taux de demande à l’échelle du locataire qui est configurable dans Tableau Cloud Manager (TCM). Pour plus d’informations, voir [Visualisations](https://help.tableau.com/current/online/fr-fr/cloud_manager_capacity.htm#visualizations).
- **Taille d’utilisation de la mémoire pour les requêtes :** un site a la capacité d’utiliser au maximum 40 Go de mémoire pour interroger une vue qui utilise une source de données d’extrait. La quantité de mémoire nécessaire à l’interrogation d’une vue peut varier en fonction de la complexité des manipulations de données que Tableau doit effectuer pour générer les repères dans la vue.

Les vues qui excèdent ces types de capacité peuvent être annulées afin de libérer suffisamment de ressources système pour le chargement d’autres vues du site.

#### Conseils pour optimiser la capacité de visualisation

Les vues qui excèdent la capacité de visualisation peuvent indiquer que les requêtes exécutées par Tableau pour générer la vue sont peut-être trop complexes. Dans de tels cas, vous pouvez suivre les conseils ci-après pour optimiser les requêtes et ainsi réduire le temps de chargement des vues sur Tableau Cloud. La plupart des conseils exigent que vous modifiiez la source de données ou le classeur et que vous le republiiez sur Tableau Cloud pour appliquer les modifications.

Pour plus d’informations, consultez la rubrique [Performances des classeurs](https://help.tableau.com/current/pro/desktop/fr-fr/performance_tips.htm) dans l’aide de Tableau Server.

- **Utiliser des filtres de source de données** : lorsque vous ajoutez un filtre à une source de données, vous réduisez la quantité de données à générer dans la vue. La réduction de la quantité de données peut contribuer à minimiser les temps de chargement des vues. Pour plus d’informations, consultez [Filtrer les données de sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/filtering_datasource.htm) dans l’aide de Tableau.
- **Utiliser des filtres contextuels** : comme les filtres de source de données, les filtres contextuels réduisent les données dans la source de données, mais au niveau des feuilles. Les filtres contextuels fonctionnent indépendamment des autres filtres et peuvent réduire considérablement la quantité de données à générer dans la vue. La réduction de la quantité de données peut contribuer à minimiser les temps de chargement des vues. Pour plus d’informations, consultez [Améliorer les performances de la vue avec les filtres contextuels](https://help.tableau.com/current/pro/desktop/fr-fr/filtering_context.htm) dans l’aide de Tableau.
- **Réduire les plages de dates** : en règle générale, les dates nécessitent une plus grande puissance de calcul que d’autres types de données tels que les nombres et les valeurs booléennes. Si la vue contient des filtres de date, vous pouvez réduire les plages de dates ou le nombre de dates qui doivent être générées afin de réduire le temps de chargement des vues.
- **Réduire les repères** : étant donné que Tableau doit calculer les repères pour générer la vue, le nombre de repères peut avoir un impact sur la vitesse de chargement de la vue. Vous pouvez réduire les repères de plusieurs façons, notamment en utilisant certains des filtres énumérés ci-dessus ou en utilisant des ensembles de filtres, des SQL personnalisés pour agréger les données, etc. Pour plus d’informations, consultez [Réduire le nombre de repères dans la vue](https://help.tableau.com/current/pro/desktop/fr-fr/perf_visualization.htm#reduce-the-number-of-marks-on-the-view).

### Appels d’API et de ligne de commande supplémentaires

Un site est livré avec une capacité désignée pour les appels d’API et de ligne de commande. Le site est équipé d’une capacité pour les éléments suivants :

- **[Travail de requête](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#query_job) et [Travail d’annulation](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#cancel_job) (API REST Tableau) et [Bibliothèque du client Tableau (Python)](https://tableau.github.io/server-client-python/docs/) :** un site permet 20 000 appels par période de 24 heures.
- [Obtenir des utilisateurs sur le site](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_users_and_groups.htm#get_users_on_site) **(API REST de Tableau) :** un site permet 5 000 appels par minute.
- [Supprimer l’utilisateur du site](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) **(API REST de Tableau) :** un site permet 1 600 appels par minute.

**Remarque :** si le nombre d’appels dépasse le nombre d’appels de d’API ou de ligne de commande indiqué ci-dessus, l’une des erreurs suivantes s’affiche : _Erreur inconnue 429_ ou _ApiCallError : 429000 : Trop de demandes – Trop de demandes pour <job type> ‘api.rest.refresh\_extracts’_. _Veuillez réessayer après 146 seconde(s)_.

## Capacité de surveillance

En tant qu’administrateur de site, vous pouvez utiliser quelques fonctionnalités pour surveiller la capacité de votre site.

### Outil d’administration

Il existe divers outils d’administration pour vous aider à surveiller différents types d’activité sur votre site. Vous trouverez plus d’informations sur la capacité d’utilisation pour les fonctionnalités énumérées ci-dessous.

- **Stockage :** vous pouvez surveiller la capacité de stockage de votre site et vérifier quels les classeurs, sources de données et flux occupent le plus d’espace sur votre site à l’aide du tableau de bord « Statistiques d’utilisation de l’espace » de la Console Administrateur. Sélectionnez Explorer > Console Administrateur > Starter Console Administrateur > Statistiques d’utilisation de l’espace.
    
    Pour plus d’informations sur la Console Administrateur, consultez [Utiliser la Console Administrateur pour créer des vues personnalisées](https://help.tableau.com/current/online/fr-fr/adminview_insights.htm).
- **Flux :** vous pouvez surveiller les performances d’exécution des flux. Sélectionnez État du site > Historique des performances du flux. En utilisant le tableau de bord, sous Historique des flux, cliquez sur un repère pour voir les détails du travail de flux.
    
    Pour plus d’informations sur cette vue administrative, consultez [Vues administratives pour les flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_admin_views.htm).
- **Métriques :** vous pouvez surveiller les travaux de métriques de votre site en utilisant la vue administrative « Tâches d’arrière-plan hors extraits ». Sélectionnez État du site >  Tâches d’arrière-plan hors extraits, puis, dans la liste déroulante du filtre Tâches, cochez la case Mettre à jour toutes les métriques d’une vue.
    
    Pour plus d’informations sur cette vue administrative, consultez [Tâches d’arrière-plan pour les non-extraits](https://help.tableau.com/current/online/fr-fr/adminview_backgrnd_nonextract.htm).

### Journaux d’activité

Pour les sites dotés du module Advanced Management, vous pouvez utiliser le journal d’activité pour capturer les données d’événements et suivre des actions spécifiques (par exemple les temps de chargement des vues) qui ont un impact sur votre visualisation et la capacité des travaux.

Pour plus d’informations, consultez [Journal d’activité](https://help.tableau.com/current/online/fr-fr/activity_log_overview.htm).