---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 597a854479f5e1f1da0ffee1910bc61751faed17b940e7e4fbe70b9a3747ef03
title: Ajouter une histoire basée sur des données Tableau à un tableau de bord
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_create.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e206dedc0ba06ed09a3c718451ead5f95a417231bbbe727871f9615c22a746b3
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajouter une histoire basée sur des données Tableau à un tableau de bord

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Une fois que vous avez [créé un tableau de bord](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_create.htm), vous pouvez ajouter l’objet Histoire basée sur des données à votre tableau de bord de manière à afficher des enseignements sur votre visualisation écrits dans un langage naturel. Aujourd’hui, les histoires basées sur des données Tableau sont rédigées uniquement en anglais et sont disponibles dans Tableau Cloud, Tableau Server (version 2023.1 et ultérieure), et Tableau Desktop. Aucune limite ne s’applique quant à la taille des données lors de la création d’histoires de données. Cependant, la création d’histoires expire au bout de 45 secondes en cas de tentative d’analyse d’une grande quantité de données. Nous vous conseillons d’utiliser des histoires de données avec des visualisations contenant 1 000 points de données ou moins.

**Remarque :** les histoires basées sur des données Tableau s’ouvrent dans une fenêtre contextuelle, assurez-vous donc d’autoriser les fenêtres contextuelles. Si vous utilisez le mode plein écran, les histoires basées sur des données peuvent s’ouvrir dans un nouvel onglet.

1. Faites glisser l’objet Histoire basée sur des données dans votre tableau de bord Tableau. Si vous ne l’avez pas encore fait, ajoutez une feuille à votre tableau de bord de manière à utiliser les histoires basées sur des données Tableau.  
    ![Objet Histoire basée sur des données avec une icône de livre ouvert dans le volet de modification du tableau de bord](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_story_object.png)
2. Dans la boîte de dialogue Histoire basée sur des données, configurez votre histoire en choisissant d’abord la feuille de calcul de l’histoire. Quand vous cliquez **Suivant**, Tableau envoie toutes les données du classeur associé à l’instance Tableau Cloud ou Tableau Server à laquelle vous êtes connecté.  
    ![Volet Configuration avec des options permettant de choisir la feuille de votre histoire](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_story_configure_view.png)
3. Choisissez les dimensions et les mesures à inclure dans votre histoire.  
    ![Volet Configuration avec des options permettant de glisser et déposer les dimensions et les mesures que vous souhaitez inclure dans votre histoire](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_story_configure_field.png)
4. Choisissez le type d’histoire qui décrit le mieux vos données :  
    ![Volet Configuration avec des options permettant de choisir le type d’histoire recommandé pour vos données : discret, continu, pourcentage de l’ensemble ou nuage de points](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_story_configure_story.png)  
    Discret est recommandé pour les valeurs qualitatives telles que les noms ou les dates, comme dans les graphiques à barres ou à colonnes.  
    Continu est recommandé pour les valeurs quantitatives au fil du temps, comme un tracé dans un graphique en courbes.  
    Pourcentage de l’ensemble est recommandé pour les proportions d’un tout, comme dans un graphique à secteurs.  
    Nuage de points est recommandé pour les relations entre les valeurs numériques, comme dans un graphique à nuage de points.
5. Cliquez sur Terminé.

Pour filtrer votre histoire basée sur des données en cliquant sur différentes sections de votre visualisation, ouvrez le menu de votre visualisation et cliquez sur Utiliser comme filtre.

Une fois votre histoire générée, cliquez sur Paramètres en haut de votre objet Histoire basée sur des données pour des découvertes vous permettant de personnaliser et de mettre votre histoire en contexte. Pour plus d’informations, consultez la section [Configurer les paramètres d’une histoire basées sur des données Tableau](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_configure_edit.htm).  

**Remarque :** en cas d’incohérence dans votre histoire basée sur des données Tableau (par exemple, si les chiffres de votre histoire sont différents de ceux de votre visualisation), ce problème peut être dû à la configuration de votre visualisation. Essayez de créer une nouvelle visualisation sur une feuille différente. Ajoutez ensuite une nouvelle histoire basée sur des données en [Utiliser une feuille masquée](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_more_data.htm#Use) pour découvrir le problème sous-jacent.