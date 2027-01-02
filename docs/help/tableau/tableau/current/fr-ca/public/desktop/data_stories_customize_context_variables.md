---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bbec31b0b1e6e05632a0a1f6409d41a34c363a08d29692fa65fd640d15f423b
title: "Personnaliser votre histoire basée sur des données Tableau : variables contextuelles"
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/data_stories_customize_context_variables.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize_context_variables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd61c28bee63ca22f3181f6604fc4fec65da88d4f1c6b649bce016cabb7f35f6
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Personnaliser votre histoire basée sur des données Tableau : variables contextuelles

**Changements importants pour Tableau Histoires de données**

Les histoires de données Tableau ont été retirées dans Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez l’article [Comment Tableau Pulse alimenté en énergie Tableau AI les expériences liées aux données.](https://www.tableau.com/fr-ca/blog/tableau-pulse-and-tableau-ai)

Les variables contextuelles sont des fonctions qui peuvent être référencées par d’autres fonctions. En d’autres termes, vous pouvez utiliser des variables contextuelles pour imbriquer des fonctions dans d’autres fonctions.

Lorsque vous avez défini votre variable de contexte, elle apparaît comme une fonction que vous pouvez utiliser lors de l’ajout de nouvelles fonctions à votre histoire basée sur des données Tableau.

**Remarque :** vous pouvez définir plusieurs contextuelles pour chaque phrase personnalisée, mais vous devez définir chaque variable de contexte séparément pour chaque élément de contenu personnalisé.

## Définir une variable contextuelle

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur Ajouter un élément personnalisé.
3. Cliquez sur le menu à droite de votre zone de contenu personnalisé et sélectionnez Définir le contexte .  
      
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Définir le contexte » est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_set.png)
4. Cliquez sur Ajouter un contexte.
5. Nommez la variable contextuelle et cliquez sur Définir la fonction.
6. Définissez votre fonction personnalisée et choisissez une dimension.  
      
    ![Champ ouvert pour nommer une variable contextuelle, bouton « Ajouter un contexte » et champs pour définir la fonction personnalisée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_add.png)
7. Cliquez sur Ajouter à la section.
8. Cliquez de nouveau dans la phrase où vous avez défini votre variable contextuelle.
9. Pour [Ajouter des fonctions](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize.htm#Add), procédez comme suit.  
      
    ![La boîte de dialogue de la fonction est ouverte et le champ de définition de la fonction personnalisée contient les options de contexte personnalisées répertoriées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_shows.png)

Désormais, votre variable contextuelle est répertoriée en tant qu’option dans la liste déroulante Valeur de dimension lors de l’ajout de votre fonction.  

## Quand utiliser une variable de contexte : faire référence à deux mesures ou plus  

Supposons que vous souhaitiez faire référence à deux ou plusieurs mesures dans une phrase analytique de votre histoire basée sur des données. Sans variable de contexte, nous pouvons écrire une phrase pour une seule mesure à la fois. Mais si nous utilisons une variable de contexte, nous pouvons référencer plus d’une mesure dans une phrase.  

Pour référencer deux ou plusieurs mesures avec une variable de contexte, votre histoire basée sur des données doit avoir :

> - 1 dimension
> - 2 mesures ou plus

1. Dans votre histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur Ajouter un élément personnalisé .
3. Cliquez sur le menu à droite de votre zone de contenu personnalisé et sélectionnez Définir le contexte .
4. Cliquez sur Ajouter un contexte.
5. Nommez la variable contextuelle et cliquez sur Définir la fonction.
6. Définissez votre fonction personnalisée et choisissez une dimension.
7. Cliquez sur Ajouter à la section.  
      
    ![Image montrant une variable de contexte avec une fonction définie d’étiquette de tri par ordre décroissant, de mesure de Somme(PIB), de classement 1 et de dimension de Pays/région](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_setfuction.png)
8. Cliquez de nouveau dans la phrase où vous avez défini votre variable contextuelle.
9. Ajoutez votre première fonction et remplissez les champs obligatoires. Dans cet exemple, nous avons sélectionné DimensionValueLabel, puis choisi Pays/région dans Dimension, puis le pays avec le PIB le plus élevé (notre variable de contexte) dans Valeur de dimension.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées à l’étape 9 sont sélectionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_context_func1.png)

1. Cliquez sur Ajouter à la section.
2. Ajoutez votre deuxième fonction et remplissez les champs obligatoires. Dans cet exemple, nous avons sélectionné Value, puis choisi Pays/région dans Dimension, puis la Somme(Taux d’emprunt) dans Mesure, et pays avec le PIB le plus élevé (notre variable de contexte) dans Valeur de dimension.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées à l’étape 10 sont sélectionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_custom_context_func2.png)

1. Cliquez sur Ajouter à la section.
2. Cliquez sur Enregistrer.

Votre histoire basée sur des données écrit une phrase qui nous donne un aperçu d’une mesure secondaire (Taux d’emprunt) pour le pays qui nous intéresse (le pays avec le PIB le plus élevé).  
  
![Image montrant une phrase rédigée dans l’histoire basée sur des données qui indique que les États-Unis présentent la moyenne (PIB) la plus élevée et un taux d’emprunt de 0,7 milliard de dollars dans cet ensemble de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_sentence.png)  

## Quand utiliser une variable contextuelle : analyse période sur période

Une variable contextuelle est utile lorsque vous souhaitez analyser les performances sur deux périodes différentes dans votre histoire basée sur des données. Vous pouvez créer une phrase personnalisée qui parle d’une mesure affichée dans votre section de descente dans la hiérarchie et qui compare la mesure à différentes périodes, comme une année sur l’autre ou un mois sur l’autre.  

Pour mettre en place une analyse période sur période, votre histoire basée sur des données doit avoir :

> - 2 dimensions : 1 dimension de période (principale) et 1 dimension sans période (secondaire)
> - 1 à 3 mesures

1. Créer votre histoire basée sur des données.
2. Dans la boîte de dialogue Champs, assurez-vous que votre dimension de période est triée en premier et cliquez sur Suivant.
3. Dans la boîte de dialogue Histoire, sélectionnez Continuer, puis cliquez sur OK.
4. Ouvrez la boîte de dialogue Modifier et sélectionnez Ajouter un élément personnalisé dans la première zone d’exploration.
5. Créez deux variables contextuelles qui représentent vos périodes. Par exemple, « Trimestre actuel » et « Trimestre précédent ».  
      
    ![Image montrant deux ensembles de variables de contexte définies, l’une pour un trimestre en cours et l’autre pour un trimestre précédent](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_quarters.png)
6. Créez une phrase _augmentée_ en ajoutant un langage et des fonctions personnalisés. Le contenu de cette phrase se traduit par « \[CurrentDimensionValueLabel\] a augmenté de \[X %\] au cours du trimestre ».
7. Tapez la fonction suivie du mot « augmenté » dans la zone de texte personnalisée.
8. Ajoutez la fonction qui renvoie la variation en pourcentage de votre mesure au cours de votre période.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées aux étapes 1 à 8 sont sélectionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_increased.png)
9. Cliquez sur Ajouter à la section.
10. [Dupliquer le contenu personnalisé](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize.htm#Duplicat) et créez une version _réduite_ en remplaçant le mot « augmenté » par « diminué ». Les fonctions restent les mêmes.  
      
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Dupliquer » est mise en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_duplicate.png)
11. [Ajouter des conditions](https://help.tableau.com/current/public/desktop/fr-ca/data_stories_customize.htm#Add2) pour chaque phrase afin qu’une seule soit écrite, en fonction des données.  
      
    ![La boîte de dialogue de condition est ouverte et un contenu personnalisé est entré pour l’augmentation par rapport au trimestre précédent.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_addcondition.png)
12. Pour la phrase _augmentée_, définissez des conditions conformes à l’exemple suivant :

> Argument de gauche = fonction de valeur
> 
> Dimension = Quarter(OrderDate). Sélectionnez votre dimension de période
> 
> Measure = SUM(Total Orders). Sélectionnez la mesure que vous avez utilisée pour le calcul
> 
> Valeur de dimension = Trimestre en cours. Une des variables contextuelle
> 
> Valeur de dimension de filtre = valeur de la région actuelle (dynamique). Il s’agit de la variable contextuelle prédéfinie
> 
> Argument du milieu = > (supérieur à)
> 
> Argument droit = fonction de valeur
> 
> Dimension= Quarter(OrderDate). Sélectionnez votre dimension de période
> 
> Mesure = Total (Total des commandes). Sélectionnez la mesure que vous avez utilisée pour le calcul
> 
> Valeur de dimension = Trimestre précédent. Une des variables contextuelle
> 
> Valeur de dimension de filtre = valeur de la région actuelle (dynamique). Il s’agit de la variable contextuelle prédéfinie  
>   
> ![La boîte de dialogue de condition est ouverte et le contenu personnalisé est entré comme décrit à l’étape 12.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_stories_context_period_analysis.png)  

1. Pour la phrase _diminuée_, définissez les mêmes conditions, mais remplacez le signe > (supérieur à) par le signe < (inférieur à). Les arguments de droite et de gauche restent les mêmes.
2. Cliquez sur Enregistrer et votre histoire basée sur des données rédige une phrase qui inclut les informations issues de l’analyse des deux périodes.