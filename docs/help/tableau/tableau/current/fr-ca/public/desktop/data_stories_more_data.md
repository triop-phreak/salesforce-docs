---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61d7e282c7438cb65bab4a26393957757ca79b87582cb35e08c4369c9dba6222
title: Ajouter un plus grand nombre de données à votre histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_more_data.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_more_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b452a3c6f4ace3cf1874e980339363a9b98d792d33506810a89bf9b231bc9bad
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Ajouter un plus grand nombre de données à votre histoire basée sur des données Tableau

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Les histoires de données prennent actuellement en charge les histoires avec deux dimensions et une mesure, ou les histories avec une dimension et jusqu’à 10 mesures. Si vous souhaitez enregistrer des données que vous ne voulez pas voir affichées sur votre tableau de bord, utilisez une feuille masquée pour simplifier votre tableau de bord. Si vous souhaitez ajouter plus de deux dimensions à votre histoire, concaténez les dimensions ou créez plusieurs histoires de données et empilez-les.  
  

## Utiliser une feuille masquée

Si vous avez des données que vous souhaitez inclure dans une histoire basée sur des données Tableau et que vous n’avez pas besoin d’afficher toutes les données qui ont généré l’aperçu, vous pouvez utiliser une feuille masquée pour ajouter des mesures et des dimensions supplémentaires à votre histoire sans encombrer le tableau de bord.  
  

1. Faites glisser l’objet Histoire basée sur des données vers votre tableau de bord pour afficher les feuilles de calcul sur lesquelles vous pouvez écrire dans la boîte de dialogue Histoire basée sur des données. Cet exemple contient deux feuilles de calcul sur lesquelles vous pouvez écrire.  
      
    ![Boîte de dialogue Histoire basée sur des données affichant deux feuilles disponibles : Tourisme par pays/région et Tourisme dans la durée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_story_configure_view.png)

1. Introduisez une autre source de données, telle que « Population », en naviguant dans le menu de gauche, en sélectionnant Flottant et en faisant glisser cette feuille sur votre tableau de bord.  
      
    ![Boîte de dialogue Histoire basée sur des données affichant trois feuilles disponibles : Population, Tourisme par pays/région et Tourisme dans la durée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_hidden_3.png)

La boîte de dialogue Histoire basée sur des données est mise à jour avec la nouvelle source de données disponible.  

1. Cliquez sur Mise en page et réglez la taille sur 1 x 1 pour masquer la feuille mais conserver les données sous-jacentes dans votre histoire.  
      
    ![Volet Tableau de bord sur lequel Flottant est sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_hidden_1.1.png)

Vous pouvez maintenant configurer vos histoires à l’aide de cette feuille masquée.  

**Remarque :** vous devrez peut-être désélectionner d’autres éléments de légende pour que la feuille reste masquée.  

## Concaténer des dimensions

Si vos données contiennent trois dimensions et une mesure et qu’il s’agit d’une histoire discrète, vous pouvez concaténer (relier entre elles) deux de ces dimensions en créant un champ calculé.  
  

1. Dans la feuille de calcul que vous souhaitez utiliser dans votre histoire, cliquez sur Analyse et sélectionnez Créer un champ calculé.
2. Nommez le champ calculé et utilisez la formule suivante pour créer votre calcul, en utilisant le signe + pour joindre les dimensions.  
    \[Dimension 1\] + \[Dimension 2\]  
      
    ![Un champ de calcul qui indique « \[Population 0-14\]+\[Population 15-64\] »](Img/data_stories_concatenate.png)

> [!TIP]
> 
> **Conseil :** Faites glisser vos dimensions dans la zone Champ calculé et placez-les dans la formule.  

1. Cliquez sur OK.
2. Faites glisser votre nouveau champ calculé dans le volet Détails pour le rendre accessible dans votre histoire basée sur des données.

## Empiler plusieurs histoires de données

Enregistrez un plus grand nombre de mesures et de dimensions en créant plusieurs Histoires de données et en les empilant verticalement ou horizontalement sur votre tableau de bord.  

Par exemple, si vous souhaitez créer une histoire sur les recettes réelles par rapport aux recettes de référence, vous pouvez créer deux histoires différentes - l’une avec les recettes réelles et la première référence, et l’autre avec les recettes réelles et la deuxième référence - et les comparer.