---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6150cc0dfa7cceba558b9f59926babcb97c33a0a4f5e989ae319203d68c8d423
title: Visite guidée de votre site Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/navigating.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/navigating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58abc05ea42d3db006dbe408eb94addd774634fbc45df4bc8056bb7fc34ecb01
description: Tour your Tableau site to find projects, workbooks, views, and data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Visite guidée de votre site Tableau

Lorsque vous vous connectez à Tableau Server ou Tableau Cloud, la première page que vous voyez ressemble à l’exemple suivant :

![Page d’accueil](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/home_overview_262.4.png)

- **A** -[Sélecteur de site](#Identify)(si vous avez accès à plus d’un site)
- **B** \- Accueil
- **C** - Menu Navigation
- **D** \- Notifications
- **E** -[Vos paramètres de contenu et de compte](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm)

Il se peut que des fonctionnalités supplémentaires s’affichent si votre site est concédé sous licence pour Gestion des données, qui inclut Tableau Catalog, Tableau Prep Conductor et d’autres fonctions de gestion des données. Lorsque Tableau Catalog est activé, vous pouvez voir une page Ressources externes, afficher l’information sur le lignage des données, et plus. Vous pouvez également voir les connexions virtuelles répertoriées comme un autre type de contenu Tableau. Pour en savoir plus, consultez Utiliser le module complémentaire de gestion des données dans l’aide de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_overview.htm) ou de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_overview.htm).

Vous pouvez également téléverser des classeurs directement sur votre site Tableau à partir des pages d’accueil ou d’exploration. Depuis Tableau Cloud version 2026.2.4, vous pouvez également téléverser des flux. Pour plus d’informations, consultez [Téléverser des classeurs sur un site Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/upload.htm) ou [Gérer un flux](https://help.tableau.com/current/online/fr-ca/prep_conductor_manage_flow.htm).

## Parcourir et trouver du contenu

Pour voir tout le contenu auquel vous avez accès sur votre site Tableau, dans le menu de navigation, cliquez sur Explorer. Votre rôle sur le site et vos autorisations déterminent le contenu que vous pouvez afficher et les options disponibles.

![Explorer la page](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/navigate_site.png)

- **A** - Menu Type de contenu
- **B** - [Recherche rapide](https://help.tableau.com/current/pro/desktop/fr-ca/search.htm#Quick)
- **C** - Filtrer les résultats

Par défaut, le menu Explorer affiche les Projets de niveau supérieur. Pour voir d’autres types de contenu, sélectionnez-les dans le menu déroulant du type de contenu.

![Explorer le contenu du menu de contenu](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/explore_content_type.png)

### Projets

Les projets fournissent un moyen d’organiser le contenu sur votre site. Les projets de niveau supérieur peuvent contenir d’autres projets (imbriqués), formant une hiérarchie dans laquelle vous naviguez comme dans le système de fichiers sur votre ordinateur.

Lorsque vous ouvrez un projet, vous voyez tout le contenu du projet sur une seule page, y compris les projets imbriqués.

![Page du projet](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_project.png)

Pour voir uniquement des types de contenu spécifiques dans un projet, cliquez sur le menu déroulant Type de contenu et désélectionnez les types de contenu que vous souhaitez voir. Vous pouvez sélectionner l’option Afficher les classeurs sous forme de vues pour voir toutes les vues individuelles et les vues personnalisées d’un classeur affichées sur la page du projet.

![Menu du type de contenu du projet](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/content_type.png)

### Classeurs

Une page de classeur affiche les vues incluses dans le classeur, les sources de données utilisées par le classeur, les métriques créées à partir des vues du classeur, les vues personnalisées, les abonnements des utilisateurs au classeur ou à des vues individuelles, les données de lignage (si Tableau Catalog est activé) et les statistiques d’utilisation.

![Page Classeur](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_wkbks.png)

Pour plus d’information sur la création de classeurs, consultez [Creators : prise en main de la création Web](https://help.tableau.com/current/pro/desktop/fr-ca/getstarted_web_authoring.htm).

### Vues

Une page de vue affiche les options d’interaction avec la vue, y compris le partage, l’abonnement et la modification. Les options disponibles dans la barre d’outils varient selon la configuration du site et vos autorisations.

![Page Vue](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_view.png)

Lorsqu’un classeur est publié depuis Tableau Desktop avec l’option Afficher les feuilles sous forme d’onglets sélectionnée, vous pouvez voir chaque feuille en cliquant sur les onglets sous la barre d’outils d’affichage.

![Barre d’outils Tableau Cloud affichant les options de navigation pour Présentation, Produit, Clients, Expédition, Performances, Modèle de commission, Détails de la commande, Prévisions et Prévisions hypothétiques. La barre de menu comprend des boutons pour modifier les données et afficher les données d’origine.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/nav_tab_view1.png)

Pour plus d’information sur l’utilisation des vues, consultez [Que puis-je faire avec une vue Web Tableau?](https://help.tableau.com/current/pro/desktop/fr-ca/viewer_tut.htm).

### Métriques

Une page de métrique montre la valeur actuelle de la métrique, la date et l’heure de sa dernière actualisation, ainsi que des détails sur la métrique, comme le propriétaire, la description et la définition. Si la métrique contient une dimension de date dans sa définition, elle affichera une chronologie avec des valeurs historiques pour la métrique.

![Page Métrique](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_metric.png)

Pour plus d’information sur les métriques, consultez [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/pro/desktop/fr-ca/metrics_create.htm).

**Retrait de l’ancienne fonctionnalité Métriques**

L’ancienne fonctionnalité Métriques de Tableau a été retirée dans Tableau Cloud février 2024 et dans Tableau Server version 2024.2. En octobre 2023, Tableau a retiré la possibilité d’intégrer des anciennes métriques dans Tableau Cloud et dans Tableau Server version 2023.3. Avec Tableau Pulse, nous avons conçu une expérience améliorée vous permettant de suivre les métriques et d’interroger vos données. Pour plus d’informations, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm) pour découvrir la nouvelle expérience et [Créer et résoudre les problèmes liés aux métriques (retiré)](https://help.tableau.com/current/online/fr-ca/metrics_create.htm) pour en savoir plus sur la fonctionnalité retirée.

### Sources de données

Une page Source de données affiche les connexions aux bases de données, aux données basées sur des fichiers, ainsi qu’aux classeurs connectés à la source de données. Si la source de données est un extrait, la page affiche également les actualisations d’extraits programmées.

Vous pouvez utiliser Parlez aux données pour examiner vos données directement depuis la page Source de données. Entrez une question et obtenez instantanément une réponse sous forme de visualisation. Pour plus d’information, consultez [Créer automatiquement des vues avec la fonctionnalité « Parlez aux données »](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data.htm).

![Page Source de données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_dspage.png)

Lors de l’affichage d’une liste de sources de données, pour voir les détails de connexion et d’authentification, dans le menu Afficher en tant que, sélectionnez Connexions.

![Options du menu de la source de données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/contentanal_ds_show.png)

### Loupes Parlez aux données

Une loupe Parlez aux données un sous-ensemble sélectionné de données à partir d’une source de données, ce qui vous permet de trouver plus facilement des réponses pertinentes à vos questions. Pour plus d’information, consultez [Créer des loupes qui adaptent Parlez aux données à des publics spécifiques](https://help.tableau.com/current/pro/desktop/fr-ca/ask_data_lenses.htm#ask_data_lenses.htm).

![Page Loupe Parlez aux données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ask_data_lens_page.png)

### Rôle des données

Une page Rôle des données affiche les rôle des données personnalisés publiés sur votre site ou votre serveur. Vous pouvez créer des rôle des données personnalisés dans Tableau Prep Builder en utilisant les valeurs des champs de votre ensemble de données et les publier sur Tableau Server ou Tableau Cloud de manière à les partager avec d’autres utilisateurs. Vous pouvez utiliser les rôle des données pour valider les valeurs de champ lors du nettoyage de vos données.

![Un tableau affichant les valeurs des rôles de données, avec une barre de recherche et une liste partielle de noms.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_data_role.png)

Pour plus d’information sur la création et l’utilisation des rôle des données pour nettoyer les données, consultez [Utiliser les rôle des données pour valider vos données](https://help.tableau.com/current/prep/fr-ca/prep_validate_data.htm) dans l’aide en ligne de Tableau Prep.

### Flux

La page de flux vous permet d’afficher, de modifier, de surveiller et de gérer votre flux et de l’exécuter à la demande. Si vous avez activé la licence Gestion des données avec Tableau Prep Conductor, vous pouvez planifier l’exécution de votre flux ou configurer des tâches liées pour exécuter plusieurs flux l’un après l’autre.

![Page Flux](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mycontent_flow.png)

Pour plus d’information sur l’utilisation des flux, consultez [Garder à jour les flux de données](https://help.tableau.com/current/prep/fr-ca/prep_conductor_overview.htm) dans l’aide de Tableau Prep.

### Connexions virtuelles

Les connexions virtuelles fournissent un point d’accès central aux données. Vous pouvez utiliser une connexion virtuelle pour créer une source de données, un classeur ou un flux. Vous pouvez être sûr que les données sont récentes car la planification d’actualisation de l’extrait a déjà été définie. Et vous pouvez partager du contenu librement, sachant que vous ne mettrez pas la sécurité en danger, car les stratégies de données qui appliquent la sécurité au niveau des lignes sont toujours appliquées. Pour plus d’information, consultez « Utiliser une connexion virtuelle » dans l’aide de [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_vconn_use.htm) ou de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_vconn_use.htm).

![Sélection d’une connexion virtuelle lors de la connexion aux données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dm_vconn_content_type_tour.png)

## Accéder rapidement au contenu important

Outre la navigation du contenu des projets, profitez des zones suivantes de votre site pour suivre les éléments qui sont importants pour vous :

- Espace personnel : un emplacement privé où les utilisateurs de type Explorer ou Creator peuvent enregistrer ou modifier leur travail. Pour plus d’information, consultez [Créer et modifier un contenu privé dans l’espace personnel](https://help.tableau.com/current/pro/desktop/fr-ca/personal_space.htm).
- Favoris : ajoutez n’importe quel type de contenu à vos favoris.
- Récents : affichez les vues, les métriques et les flux auxquels vous avez accédé le plus récemment.
- Partagé avec moi : trouvez des éléments que d’autres utilisateurs vous ont envoyés.
- Collections : créez votre propre collection d’éléments associés ou accédez aux collections créées par d’autres utilisateurs. Pour plus d’information, consultez [Organiser les éléments d’une collection](https://help.tableau.com/current/pro/desktop/fr-ca/collections.htm).

## Afficher le contenu sous forme de liste ou de grille

Vous pouvez afficher le contenu sous forme de liste ou de grille d’images miniatures en cliquant sur les icônes Afficher en tant que.

Voici comment se présente une vue Liste :

![Vue Liste](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/navigate_list.png)

Dans une vue Liste :

- ![Icône de projet](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/project_icon.png) indique un projet
- ![Icône de classeur](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/wkbk_icon.png) indique un classeur
- ![Icône de vue](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/view_icon.png) indique une vue
- ![Icône de métrique](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/metrics_icon.png) indique une métrique
- ![Icône de loupe Parlez aux données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/lens_icon.png) indique une loupe Parlez aux données
- ![Icône de source de données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/datasource_icon_published.png) indique une source de données
- ![Icône de rôle des données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/data_role_icon.png) indique un rôle des données
- ![Icône de flux](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/flow_icon.png) indique un flux
- ![Icône de connexion virtuelle](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/vconn_icon.png) indique une connexion virtuelle

Et voici comment se présente une grille :

![Vue miniature](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/navigate_thumbnail.png)

Dans la grille, vous pouvez survoler les images miniatures pour consulter des détails sur le contenu.

![Infobulle de vue](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/content_tooltip.png)

## Trier un contenu

Pour trier des éléments, cliquez sur le menu déroulant Trier par. Vous pouvez effectuer un tric par caractéristiques, par exemple le nom, le propriétaire, le nombre de vues et la date de création.

Cet exemple affiche les options de tri pour le nombre de consultations de pages.

![Sélection de l’option de tri](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/nav_sort.png)

Vous pouvez également trier une liste en cliquant sur un en-tête de colonne. La flèche indique l’ordre : croissant (flèche vers le haut) ou décroissant (flèche vers le bas).

![Cliquer sur l’en-tête pour trier](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/navigate_list_sort.png)

## Identifier et explorer les sites

Chaque site sur Tableau Server et Tableau Cloud un nom et un ID.

Sur Tableau Server, s’il n’existe qu’un seul site, ce site est appelé site par défaut. Lorsque vous êtes connecté au site Par défaut, l’URL du navigateur se présente comme suit :

https://server-name/#/home

Si vous avez accès à plusieurs sites, sélectionnez-en un lorsque vous vous connectez.

Sur Tableau Cloud ou sur une instance de Tableau Server qui exécute plusieurs sites, l’URL du navigateur comprend #/site/ suivi de l’ID du site. Si l’URL n’inclut pas /site, vous êtes connecté au site Par défaut.

L’URL suivante présente un site Tableau Server local dont l’ID de site est finance :

**https://localhost/#/site/finance/home**

Une fois connecté, vous pouvez accéder à un autre site en le sélectionnant depuis le sélecteur de site. Si vous n’avez accès qu’à un seul site, vous ne verrez pas le sélecteur de site.

![Menu du site](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/ms_sitemenu2.png)

## Tableau Pulse

Disponible pour Tableau Cloud, Tableau Pulse vous aide à rester informé des plus récents développements concernant vos données en vous présentant des découvertes sur les métriques. Vous pouvez suivre les métriques pour recevoir une synthèse des modifications apportées à vos données par courriel ou par Slack, et vous pouvez visiter la page de détails d’une métrique sur Tableau Cloud pour interroger les données et en savoir davantage.

![Présentation des métriques dans Pulse](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pulse_metric_details.png)

Dans Tableau Pulse, les métriques sont basées sur des sources de données publiées sur votre site Tableau, mais les métriques Tableau Pulse sont distinctes des autres contenus de votre site et n’apparaissent pas dans les projets sous le rôle Explorer. Pour accéder à Tableau Pulse, dans le menu de navigation, sélectionnez Pulse. Pour plus d’information, consultez [Créer des métriques avec Tableau Pulse](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm).

![Point d’accès à Pulse dans la navigation du site](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/pulse_nav_entry.png)