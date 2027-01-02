---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09aebecc88194f22c9e8a06219ae9ab160998550e4afb74e735f8fd728f07b8d
title: Personnaliser votre histoire basée sur des données Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_customize.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f44297758335ba2058d3d5945a4762b652b27b0ad22e4bbe4dd17e4f4dd7ac95
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Personnaliser votre histoire basée sur des données Tableau

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Vous pouvez utiliser un langage personnalisé, adapté à votre public, pour compléter vos histoires basées sur des données Tableau avec des informations spécifiques à votre entreprise. Identifiez les analyses et les données de l’histoire basée sur des données qui comptent le plus pour votre public et utilisez vos propres expression pour créer l’histoire la plus percutante. Comme pour l’ensemble des histoires basées sur des données Tableau, les données et les variables utilisées dans le contenu personnalisé sont dynamiques et s’ajustent avec le tableau de bord.  

## Ajouter vos propres informations

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Trouvez la section sur laquelle vous souhaitez écrire et cliquez sur Ajouter un élément personnalisé.  
      
    ![Boîte de dialogue Modifier l’histoire qui permet aux utilisateurs de choisir les phrases qui apparaissent dans une histoire](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_add.png)
3. Saisissez votre texte personnalisé dans le champ qui s’affiche.
4. Cliquez sur Enregistrer.

## Ajouter des en-têtes et des pieds de page

Vous pouvez insérer du texte personnalisé en haut et en bas de votre histoire basée sur des données. Avec les en-têtes et les pieds de page, vous pouvez ajouter votre propre analyse qualitative aux histoires, inclure des explications supplémentaires sur les tendances des données ou ajouter des avis de non-responsabilité légale et de confidentialité.  
  

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur le bouton Afficher la note.
3. Entrez votre note personnalisée.  
      
    ![Boîte de dialogue Modifier l’histoire avec le commutateur Afficher la note en position Activé. La note personnalisée indique « Ceci est ma note personnalisée ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_note.png)
4. Cliquez sur Enregistrer.

Votre note s’affiche désormais en haut ou en bas de votre histoire basée sur des données.  

## Ajouter des fonctions

L’utilisation d’une fonction dans votre histoire basée sur des données est un excellent moyen de personnaliser votre histoire et de trouver les informations les plus importantes pour vous et votre entreprise.

Par exemple, si vous souhaitez connaître la somme moyenne des revenus du tourisme sur une période, sélectionnez Moyenne comme fonction, puis désignez la mesure SUM(Tourisme entrant). Cela renvoie la somme moyenne du tourisme entrant.  
  

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur le menu à droite de la zone et sélectionnez Ajouter une fonction.  
      
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Ajouter une fonction » est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_add_function.png)
3. Sélectionnez une fonction d’histoire basée sur des données et remplissez les champs requis.  
      
    ![Champ ouvert pour saisir la fonction et menus déroulants pour définir une fonction personnalisée, une dimension, une mesure et une valeur de dimension de filtre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_add_function_complete.png)
4. Cliquez sur Ajouter à la section.
5. Cliquez sur Enregistrer.  
      
    ![Un exemple d’histoire qui a une note personnalisée dans le pied de page. La note personnalisée est mise en surbrillance et le reste de l’histoire est ombré. La note indique « Somme moyenne par an 434,09 milliards. »](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_function_story.png)

Le contenu personnalisé s’affiche désormais dans votre histoire basée sur des données.  
  

## Ajouter des conditions

Pour chaque phrase personnalisée que vous écrivez, vous pouvez ajouter une condition qui détermine si la phrase s’affiche dans votre histoire basée sur des données. Si la condition est remplie, la phrase personnalisée figure dans votre histoire. Si la condition n’est pas remplie, la phrase personnalisée n’y figure pas.  

Vous pouvez appliquer plusieurs conditions à chaque phrase personnalisée, et les conditions peuvent être combinées à l’aide des boutons Tout ou Tous dans la boîte de dialogue Ajouter une condition.

Les instructions conditionnelles sont le plus souvent utilisées avec des comparaisons numériques, mais la fonction prend également en charge la correspondance de chaînes à l’aide des symboles égal (=) ou différent (!=).  
  

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Entrez votre phrase personnalisée.
3. Cliquez sur le menu à droite de la zone et sélectionnez Ajouter une condition.
4. Définissez la fonction personnalisée à utiliser pour informer la logique conditionnelle. Dans cet exemple, la phrase « Nous avons atteint notre quota » indique si la somme du tourisme entrant est supérieure à 5 000 milliards.  
    ![Champ de texte dans lequel vous pouvez saisir une condition. Il y a un bouton pour « Ajouter une condition » et deux champs de formule pour définir quand la condition est remplie.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_add_condition.png)
5. Cliquez sur Ajouter à la section.
6. Cliquez sur Enregistrer.

La phrase personnalisée figure désormais dans votre histoire basée sur des données uniquement si les conditions sont remplies.  

## Dupliquer le contenu personnalisé

Vous pouvez facilement dupliquer le contenu personnalisé ajouté à votre histoire basée sur des données, ce qui facilite la création de différentes variantes d’une phrase. Nous vous recommandons de copier une phrase personnalisée entièrement construite lors de l’application de seuils, de la construction de variations linguistiques et de la création de différentes variations logiques.  
  

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Créez une phrase personnalisée, avec des fonctions et des conditions, si vous le souhaitez.
3. Dans la zone de phrase complétée, cliquez sur le menu à droite de la zone et sélectionnez Dupliquer.  
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Dupliquer » est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_duplicate.png)
4. Cliquez sur votre phrase dupliquée, mettez-la à jour comme vous le souhaitez, puis cliquez sur Ajouter à la section.
5. Cliquez sur Enregistrer.

Lorsque vous copiez une phrase, toutes les fonctions et instructions conditionnelles sont également copiées. La puce copiée figure directement sous la puce d’origine dans la même section.

**Remarque** : les puces copiées ne peuvent être ajoutées qu’à la section dans laquelle se trouve la puce d’origine.  

## Ajouter du contenu personnalisé dans les sections détaillées

Pour les histoires à deux dimensions, chaque section située après la première section est appelée section détaillée. Les sections détaillées se concentrent sur une entité de dimension principale individuelle (c’est-à-dire les Amériques dans l’exemple suivant).  

Étant donné que les sections détaillées ont la même structure de contenu, le contenu personnalisé ajouté dans la première section (c’est-à-dire l’Europe) est appliqué à chaque section supplémentaire (c’est-à-dire les Amériques). Vous ne pouvez créer ou modifier du contenu que dans la première section détaillée.  
  

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Dans la première section détaillée, cliquez sur Ajouter un élément personnalisé à chaque entité.
3. Saisissez votre contenu personnalisé.
4. Cliquez sur Enregistrer.  
      
    ![Boîte de dialogue Modifier l’histoire comportant un bouton « Ajouter un élément personnalisé à chaque entité »](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_drilldown_after.png)

Le contenu personnalisé dans les sections détaillées a déjà une variable contextuelle appelée Valeur de catégorie actuelle (dynamique). Cela crée une option de valeur de dimension appelée Valeur de catégorie actuelle (dynamique) qui représente toujours la section sur laquelle porte la section détaillée.

> [!TIP]
> 
> **Conseil :** pour créer du contenu qui ne figure que dans une seule section détaillée, vous pouvez utiliser une logique conditionnelle pour vous assurer qu’il n’écrit que là où c’est approprié.

## Autres articles de cette section