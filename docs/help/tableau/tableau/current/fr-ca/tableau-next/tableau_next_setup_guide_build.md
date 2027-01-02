---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fea06ab393dbdaa9bb94837592a2e473b49034f1523cb8ce6d2040fef2fe5b59
title: "Étape 7 : Création de Tableau Next"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af6613dc3744b291a1745e1bd7f009f1397adbfe6c155e27e207e20e97f182b7
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Étape 7 : Création de Tableau Next

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

**Qui effectue cette étape?** Les utilisateurs disposant de l’ensemble d’autorisations Admin Tableau Next, Platform Analyst Tableau Next ou Self-Service Analyst Tableau Next.

**À propos de cette étape :** Une fois la configuration terminée et les fonctionnalités activées, vous et votre équipe pouvez analyser vos données et agir sur ces données dans Tableau Next.

## Créer des espaces de travail

**Pourquoi?** Tout le contenu de Tableau Next est créé dans un espace de travail. Un espace de travail est un environnement flexible permettant aux analystes de créer et de réutiliser des ressources analytiques pour répondre à des questions concernant leurs données.

Comment s’y prendre

1. Sur la page d’accueil de Tableau Next, cliquez sur Nouvel espace de travail.
2. Nommez l’espace de travail.
3. Ajoutez une description pour l’espace de travail.

En savoir plus : [Analyser des données dans les espaces de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Connecter les données aux espaces de travail

**Pourquoi?** Tableau Next s’appuie sur les données provenant de Data Cloud. Il peut s’agir d’accéder à des ressources existantes dans Data Cloud ou de téléverser des données (telles qu’un fichier CSV ou Excel) depuis Tableau Next dans Data Cloud.

Comment s’y prendre

1. Ajouter une ressource de données existante.
    
    1. Dans l’onglet Espace de travail, cliquez sur Ajouter, puis sélectionnez Actif existant.
    2. Dans la fenêtre Sélectionner un objet à ajouter, sélectionnez les ressources à téléverser.
    3. Pour affiner votre recherche, filtrez les ressources par type ou entrez un nom dans la zone de recherche.
    4. Cliquez sur Sélectionner.
2. Téléversez un fichier.
    
    1. Dans un nouvel espace de travail : cliquez sur Se connecter aux nouvelles données, puis sur Téléverser des fichiers.
    2. Dans un espace de travail existant : cliquez sur Ajouter, sélectionnez Nouvelles données, puis cliquez sur Téléverser des fichiers.

En savoir plus : [Ajouter des données à un espace de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Créer des modèles sémantiques

**Pourquoi?** Les modèles sémantiques permettent de consolider vos données en une source unique de vérité, accessible dans Salesforce. Les modèles sémantiques permettent une interprétation cohérente des données dans Salesforce en les associant à un vocabulaire et une logique métier normalisés.

Comment s’y prendre

1. Dans votre espace de travail, cliquez sur Ajouter et sélectionnez Nouveau modèle sémantique.
2. Sélectionnez l’objet de modèle de données sur lequel vous souhaitez créer des relations, puis cliquez sur Sélectionner.
3. Pour ajouter un autre objet de données, sous Objets de données, cliquez sur l’icône plus.
4. Si vous souhaitez connecter les objets de données via un champ commun, vous pouvez créer une relation. Vous pouvez procéder manuellement ou laisser Einstein vous [suggérer des relations](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm).
5. Cliquez sur Afficher les suggestions, puis examinez les suggestions et appliquez-les si nécessaire. Vous pouvez toujours activer ou désactiver les suggestions à l’aide du bouton Relations suggérées.
6. Continuez à créer votre modèle en ajoutant d’autres objets de données, champs calculés, paramètres et vues logiques. Pour plus d’informations, consultez [Structurer les données dans un modèle sémantique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm).

**Remarque :** Si vous souhaitez utiliser Concierge pour explorer les détails des métriques et des tableaux de bord en langage naturel, vous devez Activer la préparation de l’agent analytique sur le modèle sémantique à partir duquel cette métrique ou ce tableau de bord est créé.

En savoir plus : [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Définir et ajouter des métriques

**Pourquoi?** Une métrique est un KPI métier que vous pouvez suivre dans le temps pour évaluer les performances ou les processus métier. Une métrique est issue d’une ou de plusieurs mesures. Vous pouvez appliquer un sentiment à une métrique (par exemple, Plus est bon ou mauvais), à une agrégation (par exemple, somme, non cumulatif, moyenne, minimum, maximum) et à d’autres contextes métier.

Comment s’y prendre

1. Dans votre espace de travail, ouvrez le modèle que vous souhaitez utiliser pour définir une métrique.
2. Pour créer une nouvelle métrique, dans la liste déroulante Nouveau, sélectionnez Métriques.
3. Définissez la métrique. Pour plus d’informations, consultez [Créer une métrique pour un modèle sémantique dans Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm).

En savoir plus : [À propos des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Créer des visualisations et des tableaux de bord

**Pourquoi?** Tableau Next est une plateforme d’analytique visuelle. Les visualisations et les tableaux de bord sont essentiels pour l’analyse des données dans Tableau Next.

Comment s’y prendre

La création de visualisations et de tableaux de bord présente une complexité qui ne saurait se limiter à une simple section détaillée dans ce guide. Lisez ces documents d’aide pour comprendre comment créer des visualisations et des tableaux de bord riches en fonctionnalités dans Tableau Next.

- [Créer des visualisations pertinentes dans Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Les visualisations sont des représentations visuelles de vos données sous la forme d’un graphique ou d’un diagramme. Une visualisation est un moyen puissant d’explorer et d’analyser des données. Dans Tableau Next, vous pouvez créer des visualisations avec des fonctionnalités riches, des filtres, des calculs et des actions.

- [Créer des tableaux de bord efficaces avec Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Le tableau de bord Tableau Einstein est conçu pour simplifier votre flux de travail grâce à une présentation claire et intuitive de toutes les informations essentielles dont vous avez besoin. Que ce soit pour le suivi des métriques de performances, la gestion des tâches ou la surveillance des données clés, les tableaux de bord réunissent le tout en un même endroit.

## Partager et intégrer des ressources

**Pourquoi?** Partagez vos espaces de travail et vos ressources avec d’autres utilisateurs. Intégrez des métriques et des tableaux de bord Tableau Next dans les pages Lightning.

Comment s’y prendre

1. Partager une ressource Tableau Next avec un utilisateur
    
    1. Dans un espace de travail, un tableau de bord, une visualisation ou un modèle sémantique, cliquez sur Partager.
    2. Dans l’onglet Gérer l’accès, entrez le nom de l’utilisateur avec lequel vous souhaitez effectuer le partage, puis sélectionnez l’utilisateur.
    3. Pour les espaces de travail, sélectionnez le rôle Viewer ou Éditeur pour l’utilisateur. Seul le rôle Viewer est disponible pour les autres types de ressources.
    4. Cliquez sur Ajouter.
    5. Cliquez sur Terminé pour fermer les options de partage.
2. Ajouter un tableau de bord Tableau Next à une page Lightning
    
    1. Sur la page Lightning où vous souhaitez intégrer un tableau de bord, cliquez sur l’icône Configuration et sélectionnez Modifier la page.
    2. Dans la palette de composants du Générateur d’application Lightning, sélectionnez Tableau de bord Tableau Next et faites glisser le composant sur la page.
    3. Dans le volet des propriétés du composant, utilisez la liste déroulante des tableaux de bord pour sélectionner le tableau de bord à intégrer et configurer les autres propriétés.
    4. Après avoir intégré votre composant, enregistrez et activez votre page Lightning.
3. Ajouter un tableau de bord Tableau Next à une page Lightning
    
    1. Sur la page Lightning où vous souhaitez intégrer une métrique, cliquez sur l’icône Configuration et sélectionnez Modifier la page.
    2. Dans la palette de composants du Générateur d’application Lightning, sélectionnez Métrique Tableau Next et faites glisser le composant sur la page.
    3. Dans le volet des propriétés du composant, configurez les propriétés.
    4. Après avoir intégré votre composant, enregistrez et activez votre page Lightning.

En savoir plus : [Partager et intégrer](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## Vous avez terminé!

Félicitations! Vous avez créé du contenu analytique dans Tableau Next.

## Ressources

- [Analyser les données dans les espaces de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Ajouter des données à un espace de travail Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Créer une relation avec les relations suggérées](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Activer la préparation de l’agent analytique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Structurer les données dans un modèle sémantique](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [À propos des modèles sémantiques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Créer une métrique pour un modèle sémantique dans Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [À propos des métriques](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Créer des visualisations pertinentes dans Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Créer des tableaux de bord efficaces avec Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Partager et intégrer](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)