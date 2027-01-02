---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82cc8d7215b0555f33f1736b0abd367fe4159a19d4824504a54192724362091d
title: Créer des relations de mesures personnalisées dans votre histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dbbe507ed0f22a4feea4efbb786a4844020f9a44de2402b83eb8074e316db5c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des relations de mesures personnalisées dans votre histoire basée sur des données Tableau

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Vous pouvez créer une histoire de relation dans votre histoire basée sur des données Tableau pour comparer des données à un autre ensemble de données. Pour créer une histoire de relation, vous devez avoir au moins deux mesures et une dimension. Les données que vous souhaitez comparer sont souvent regroupées dans une colonne de données nommée par exemple « Année » ou « Mois », avec des valeurs telles que « 2022 » ou « Mars ».

Vous pouvez [créer un champ calculé simple](https://help.tableau.com/current/pro/desktop//fr-fr/calculations_calculatedfields_formulas.htm) pour distinguer « 2022 » de « 2021 » (ou Mars de Février), afin de pouvoir comparer les deux périodes dans une histoire de relation.  
  

1. Commencez dans la feuille que vous souhaitez utiliser dans votre Histoire basée sur des données.
2. Cliquez sur Analyse, puis sélectionnez Créer un champ calculé.
3. Créez un champ calculé tel que « Période actuelle ».  
      
    ![Exemple de champ calculé : If DATETRUNC ('year', \[Année\])= {MAX(DATETRUNC('year', \[Année\]))} THEN \[Nombre d’enregistrements\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **Conseil :** suivez la structure du champ calculé affiché ici, mais remplacez vos propres noms de dimension ou de mesure (texte orange).  

1. Créez un champ calculé tel que « Période précédente ».  
      
    ![Exemple de champ calculé : If DATETRUNC ('year', \[Année\])= DATEADD('year', -1, {MAX(DATETRUNC('year', \[Année\]))}) THEN \[Nombre d’enregistrements\] END](Img/data_stories_calcfield_previous.png)

1. Faites glisser les nouvelles mesures sur le repère Détails.
2. Depuis votre tableau de bord, cliquez sur l’histoire et ajoutez les deux nouvelles mesures à votre Histoire basée sur des données.  
      
    ![La boîte de dialogue Histoire basée sur des données s’ouvre sur l’onglet Champ avec les dimensions et les mesures disponibles.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_calcfield_addnew.png)

1. Depuis votre tableau de bord, cliquez sur l’icône Paramètres dans le coin supérieur gauche de votre objet Histoire basée sur des données.
2. Dans la boîte de dialogue Histoire basée sur des données, cliquez sur l’onglet Relations.
3. Configurez une histoire de relation avec les deux mesures personnalisées.  
      
    ![La boîte de dialogue Paramètres de l’histoire basée sur des données s’ouvre sur l’onglet Relations. La case Période actuelle/la plus récente par rapport à la période précédente est cochée. Les mesures associées sont SUM(Période précédente) et SUM(Période actuelle).](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_set_relationship.png)

1. Cliquez sur Enregistrer.

Votre histoire écrit maintenant des phrases qui comparent les mesures personnalisées.