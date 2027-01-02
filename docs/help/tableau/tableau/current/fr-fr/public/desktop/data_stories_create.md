---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99944aee2f94577f6fba6f279453f9ffab863046440416abf6036fd423d117bd
title: Ajouter une histoire basée sur des données Tableau à un tableau de bord
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e5862d5a4a5ea8d29a1b0946e578f93cbf72e90743f0684036b1359e15b8898
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajouter une histoire basée sur des données Tableau à un tableau de bord

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Une fois la [création d’un tableau de bord](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_create.htm) terminée, vous pouvez ajouter l’objet Histoire basée sur des données à votre tableau de bord pour afficher des informations sur votre visualisation qui sont écrites en langage naturel. Aujourd’hui, les Récits analytiques Tableau Data sont rédigés uniquement en anglais et sont disponibles dans Tableau Cloud, Tableau Server (version 2023.1 et ultérieure) et Tableau Desktop. Il n’y a pas de limite de taille de données lors de la création d’une Histoire basée sur des données. Par contre, la génération d’histoire expire après 45 secondes si elle tente d’analyser un volume important de données. Nous vous recommandons d’utiliser la fonctionnalité Récits analytiques avec des visualisations contenant 1000 points de données au maximum.

**Remarque :** La fonctionnalité Récits analytiques de Tableau s’ouvre dans une fenêtre contextuelle. Assurez-vous donc d’autoriser les fenêtres contextuelles. Si vous utilisez le mode plein écran, la fonctionnalité Récits analytiques peut s’ouvrir dans un nouvel onglet.

1. Faites glisser l’objet Histoire basée sur des données dans votre tableau de bord Tableau. Si vous ne l’avez pas déjà fait, ajoutez une feuille à votre tableau de bord de manière à utiliser la fonctionnalité Récits analytiques de Tableau.  
    ![Objet Histoire basée sur des données avec icône représentant un livre ouvert dans le volet de modification du tableau de bord](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_story_object.png)
2. Dans la boîte de dialogue Histoire basée sur des données configurez votre histoire en choisissant d’abord la feuille de calcul au sujet de laquelle vous souhaitez écrire. Quand vous cliquez sur **Suivant**, Tableau envoie toutes les données du classeur associé à l’instance Tableau Cloud ou Tableau Server à laquelle vous êtes connecté.  
    ![Volet Configurer avec des options pour choisir la feuille au sujet de laquelle vous souhaitez écrire](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_story_configure_view.png)
3. Choisissez les dimensions et les mesures à inclure dans votre histoire.  
    ![Volet Configurer avec la possibilité de faire glisser et déposer les dimensions et les mesures que vous souhaitez inclure dans votre histoire](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_story_configure_field.png)
4. Choisissez le type d’histoire qui décrit le mieux vos données :  
    ![Volet Configurer avec des options pour choisir le type d’histoire correspondant le mieux à vos données : discret, continu, pourcentage de l’ensemble ou nuage de points](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_story_configure_story.png)  
    L’option Discret convient aux valeurs qualitatives telles que les noms ou les dates, par exemple dans les graphiques à barres ou à colonnes.  
    L’option Continu convient aux valeurs quantitatives au fil du temps, comme un tracé dans un graphique en courbes.  
    L’option Pourcentage de l’ensemble convient particulièrement aux proportions d’un ensemble, tel qu’un graphique à secteurs.  
    L’option Nuage de points convient particulièrement aux relations entre les valeurs numériques, comme un graphique de nuage de points.
5. Cliquez sur Terminé.

Pour filtrer votre histoire basée sur des données en cliquant sur différentes sections de votre visualisation, ouvrez le menu de votre visualisation et cliquez sur Utiliser comme filtre.

Une fois votre histoire générée, cliquez sur Paramètres en haut de votre objet Histoire basée sur les données pour une expérience guidée qui vous aide à personnaliser et à contextualiser votre histoire. Pour plus d’informations, consultez [Configurer les paramètres des Récits analytiques](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_configure_edit.htm).  

**Remarque :** une différence dans votre histoire basée sur des données Tableau (par exemple, si les chiffres de votre histoire sont différents de ceux de votre visualisation) peut être due à la configuration de votre visualisation. Essayez de créer une nouvelle visualisation sur une feuille différente, puis ajoutez une nouvelle histoire basée sur des données avec la technique [Utiliser une feuille masquée](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_more_data.htm#Use) afin de mettre au jour le problème sous-jacent.