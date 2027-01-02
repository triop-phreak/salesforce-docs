---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2c3d5374b9bf65afbbd3bcdd3fd155045b9197892268c720c1350b2e03593115
title: "Étape 7 : Mettre en place Tableau Next"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31a1d3753fa86ce514f50e56bb8edcfb9f1d0b45061a3c70b6306f9755037d04
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 7 : Mettre en place Tableau Next

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape ?** Tout utilisateur disposant de l’ensemble d’autorisations Administrateur Tableau Next, Analyste de plate-forme Tableau Next ou Analyste en libre-service Tableau Next.

**À propos de cette étape :** une fois la configuration terminée et les fonctionnalités activées, vous-même et votre équipe êtes prêts à analyser et exploiter vos données dans Tableau Next.

## Créer des espaces de travail

**Pourquoi :** tout ce qui se trouve dans Tableau Next est créé au sein d’un espace de travail. Un espace de travail est un espace flexible où les analystes peuvent créer et réutiliser des ressources analytiques pour répondre à des questions relatives à leurs données.

Comment procéder

1. Dans la page d’accueil de Tableau Next, cliquez sur Nouvel espace de travail.
2. Nommez l’espace de travail.
3. Ajoutez une description pour l’espace de travail.

En savoir plus : [Analyse des données dans les espaces de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)

## Connecter les données aux espaces de travail

**Pourquoi :** Tableau Next s’appuie sur les données de Data Cloud. Il peut soit accéder à des ressources existantes dans Data Cloud soit charger des données (telles qu’un fichier CSV ou Excel) depuis Tableau Next dans Data Cloud.

Comment procéder

1. Ajoutez une ressource de données existante.
    
    1. Dans l’onglet Espace de travail, cliquez sur Ajouter, puis sélectionnez Actif existant.
    2. Dans la fenêtre Sélectionner un objet à ajouter, sélectionnez les ressources à charger.
    3. Pour affiner votre recherche, filtrez les ressources par type ou entrez un nom dans la zone de recherche.
    4. Cliquez sur Sélectionner.
2. Chargez un fichier.
    
    1. Depuis un nouvel espace de travail : cliquez sur Connecter de nouvelles données, puis sur Charger des fichiers.
    2. Depuis un espace de travail existant : cliquez sur Ajouter, sélectionnez Nouvelles données, puis cliquez sur Charger des fichiers.

En savoir plus : [Ajout de données à un espace de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)

## Créer des modèles sémantiques

**Pourquoi :** avec les modèles sémantiques, vos données sont unifiées en une source unique de vérité, accessible dans tout Salesforce. Les modèles sémantiques permettent d’interpréter vos données de manière cohérente dans Salesforce en les associant à des termes et une logique métier standardisés.

Comment procéder

1. Dans votre espace de travail, cliquez sur Ajouter et sélectionnez Nouveau modèle sémantique.
2. Sélectionnez l’objet modèle de données sur lequel vous souhaitez créer des relations, puis cliquez sur Sélectionner.
3. Pour ajouter un autre objet de données, sous Objets de données, cliquez sur l’icône Plus.
4. Si vous souhaitez connecter les objets de données sur la base d’un champ commun, vous pouvez créer une relation. Vous pouvez procéder manuellement ou demander à Einstein de vous [suggérer des relations](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm&type=5).
5. Cliquez sur Afficher les suggestions, puis examinez les suggestions et appliquez-les si nécessaire. Vous pouvez toujours activer ou désactiver les suggestions à l’aide du bouton Relations suggérées.
6. Continuez à créer votre modèle en ajoutant d’autres objets de données, champs calculés, paramètres et vues logiques. Pour plus d’informations, consultez [Structure des données dans un modèle sémantique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm&type=5).

**Remarque :** si vous souhaitez utiliser Concierge pour explorer les détails des métriques et les tableaux de bord dans le langage naturel, vous devez activer la préparation de l’agent analytique sur le modèle sémantique ayant servi à créer la métrique ou le tableau de bord.

En savoir plus : [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm&type=5)

## Définir et ajouter des métriques

**Pourquoi :** une métrique est un KPI métier que vous pouvez suivre au fil du temps et utiliser pour évaluer les performances ou les processus métier. Une métrique est dérivée d’une ou de plusieurs mesures. Vous pouvez appliquer un sentiment à une métrique (par exemple, une tendance à la hausse est une bonne chose ou une mauvaise chose), à une agrégation (par exemple, somme, non cumulé, moyen, minimum, maximum) et à d’autres contextes métier.

Comment procéder

1. Depuis votre espace de travail, ouvrez le modèle que vous souhaitez utiliser pour définir une métrique.
2. Pour créer une nouvelle métrique, dans la liste déroulante Nouveau, sélectionnez Métriques.
3. Définissez la métrique. Pour plus d’informations, consultez [Création d’une métrique pour un modèle sémantique dans Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5).

En savoir plus : [À propos des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Créer des visualisations et des tableaux de bord

**Pourquoi :** Tableau Next est une plate-forme d’analytique visuelle. Les visualisations et les tableaux de bord sont essentiels pour analyser les données dans Tableau Next.

Comment procéder

La création de visualisations et de tableaux de bord est trop complexe pour faire l’objet d’une seule section détaillée dans ce guide. Lisez ces documents d’aide pour comprendre comment créer des visualisations et des tableaux de bord riches en fonctionnalités dans Tableau Next.

- [Élaboration de visualisations pertinentes dans Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)
    
    Les visualisations sont des représentations visuelles de vos données sous la forme de graphique ou de diagramme. Une visualisation est un moyen puissant d’explorer et d’analyser des données. Dans Tableau Next, vous pouvez créer des visualisations contenant des fonctionnalités riches, des filtres, des calculs et des actions.

- [Création de tableaux de bord efficaces avec Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)
    
    Les tableaux de bord Tableau Einstein sont conçus pour rationaliser votre workflow en fournissant une vue d’ensemble claire et intuitive de toutes les informations essentielles dont vous avez besoin. Qu’il s’agisse de suivre des indicateurs de performances, de gérer des tâches ou de surveiller des données clés, les tableaux de bord rassemblent toutes les informations en un seul endroit.

## Partager et intégrer des ressources

**Pourquoi :** partagez vos espaces de travail et vos ressources avec d’autres utilisateurs. Intégrez des métriques et des tableaux de bord Tableau Next dans les pages Lightning.

Comment procéder

1. Partager une ressource Tableau Next avec un utilisateur
    
    1. Dans un espace de travail, un tableau de bord, une visualisation ou un modèle sémantique, cliquez sur Partager.
    2. Dans l’onglet Gérer l’accès, entrez le nom de l’utilisateur avec lequel vous souhaitez partager la ressource, puis sélectionnez l’utilisateur.
    3. Pour les espaces de travail, sélectionnez le rôle Viewer ou Éditeur pour l’utilisateur. Seul le rôle Viewer est disponible pour les autres types de ressources.
    4. Cliquez sur Ajouter.
    5. Cliquez sur Terminé pour fermer la boîte de dialogue.
2. Ajouter un tableau de bord Tableau Next à une page Lightning
    
    1. Sur la page Lightning dans laquelle vous souhaitez intégrer un tableau de bord, cliquez sur l’icône de configuration et sélectionnez Modifier la page.
    2. Dans la palette du composant Générateur d’application Lightning, sélectionnez Tableau de bord Tableau Tableau Next et faites glisser le composant sur la page.
    3. Dans le volet des propriétés du composant, utilisez la liste déroulante du tableau de bord pour sélectionner le tableau de bord à intégrer et configurer le reste des propriétés.
    4. Après avoir intégré votre composant, enregistrez votre page Lightning puis activez-la.
3. Ajouter un tableau de bord Tableau Next à une page Lightning
    
    1. Sur la page Lightning dans laquelle vous souhaitez intégrer une métrique, cliquez sur l’icône de configuration et sélectionnez Modifier la page.
    2. Dans la palette du composant Générateur d’applications Lightning, sélectionnez Métrique Tableau Next et faites glisser le composant sur la page.
    3. Dans le volet des propriétés du composant, configurez les propriétés.
    4. Après avoir intégré votre composant, enregistrez votre page Lightning puis activez-la.

En savoir plus : [Partager et incorporer](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## Mission accomplie !

Félicitations ! Vous avez créé un contenu analytique dans Tableau Next.

## Ressources

- [Analyse des données dans les espaces de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Ajout de données à un espace de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Création d’une relation avec Suggérer des relations](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm&type=5)
- [Activer la préparation des agents Analytics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Structure des données dans un modèle sémantique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm&type=5)
- [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm&type=5)
- [Création d’une métrique pour un modèle sémantique dans Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5)
- [À propos des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Élaboration de visualisations pertinentes dans Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)
- [Création de tableaux de bord efficaces avec Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)
- [Partager et incorporer](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)