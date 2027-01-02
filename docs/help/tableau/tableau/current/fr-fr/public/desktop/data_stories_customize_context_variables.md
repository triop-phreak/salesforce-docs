---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb6d16d50b5acf0e1115241103e155cdfafb3d4bf720061d74e1e0413ac496c6
title: "Personnaliser votre histoire basée sur des données Tableau : Variables de contexte"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/data_stories_customize_context_variables.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/data_stories_customize_context_variables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5a1babed96d9dbfb08b92a6834f326e081ffb6f5a2f9fc55fc64d0c2485b1b5
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Personnaliser votre histoire basée sur des données Tableau : Variables de contexte

**Changements importants pour les Récits analytiques Tableau**

La fonction Récits analytiques de Tableau sera supprimée de Tableau Desktop, Tableau Cloud et Tableau Server en janvier 2025 (version 2025.1). Grâce aux progrès des technologies du langage naturel, nous développons une interface améliorée qui permettra de poser plus facilement des questions sur vos données et de rester au courant des changements. Pour plus d’informations, consultez [Comment Tableau Pulse optimisé par Tableau AI réinvente l’expérience des données.](https://www.tableau.com/fr-fr/blog/tableau-pulse-and-tableau-ai)

Les variables de contexte sont des fonctions qui peuvent être référencées par d’autres fonctions. En d’autres termes, vous pouvez utiliser des variables de contexte pour imbriquer des fonctions dans d’autres fonctions.

Une fois que vous avez défini votre variable de contexte, elle apparaît comme une fonction que vous pouvez utiliser lors de l’ajout de nouvelles fonctions à votre histoire basée sur des données Tableau.

**Remarque :** vous pouvez définir plusieurs variables de contexte pour chaque phrase personnalisée, mais vous devez définir chaque variable de contexte séparément pour chaque élément de contenu personnalisé.

## Définir une variable de contexte

1. Dans votre Histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur Ajouter un élément personnalisé.
3. Cliquez sur le menu à droite de votre zone de contenu personnalisé et sélectionnez Définir le contexte.  
      
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Définir le contexte » est mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_set.png)
4. Cliquez sur Ajouter un contexte.
5. Nommez la variable de contexte et cliquez sur Définir la fonction.
6. Définissez votre fonction personnalisée et choisissez une dimension.  
      
    ![Un champ ouvert pour nommer une variable de contexte, un bouton « Ajouter un contexte » et des champs pour définir la fonction personnalisée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_add.png)
7. Cliquez sur Ajouter à la section.
8. Cliquez de nouveau dans la phrase où vous avez défini votre variable de contexte.
9. Suivez les étapes pour [Ajouter des fonctions](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_customize.htm#Add).  
      
    ![La boîte de dialogue de la fonction est ouverte et le champ de définition de la fonction personnalisée affiche les différentes options de contexte personnalisées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_shows.png)

Désormais, votre variable de contexte est répertoriée en tant qu’option dans la liste déroulante Valeur de dimension lors de l’ajout de votre fonction.  

## Quand utiliser une variable contextuelle : faire référence à deux mesures ou plus  

Supposons que vous souhaitiez faire référence à deux mesures ou plus dans une phrase analytique de votre Histoire basée sur des données. Sans variable contextuelle, nous pourrions écrire une phrase pour une seule mesure à la fois. Mais si nous utilisons une variable contextuelle, nous pouvons faire référence à plusieurs mesures dans une phrase.  

Pour faire référence à deux mesures ou lpus avec une variable contextuelle, votre Histoire basée sur des données doit contenir :

> - 1 dimension
> - 2 mesures ou plus

1. Dans votre Histoire basée sur des données, cliquez sur Modifier pour ouvrir la boîte de dialogue Modifier.
2. Cliquez sur Ajouter un élément personnalisé.
3. Cliquez sur le menu à droite de votre zone de contenu personnalisé et sélectionnez Définir le contexte.
4. Cliquez sur Ajouter un contexte.
5. Nommez la variable de contexte et cliquez sur Définir la fonction.
6. Définissez votre fonction personnalisée et choisissez une dimension.
7. Cliquez sur Ajouter à la section.  
      
    ![Image qui montre une variable contextuelle avec fonction définie d’étiquette de tri décroissant, mesure de SUM(GDP), Classement 1 et Dimension de pays/région](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_setfuction.png)
8. Cliquez de nouveau dans la phrase où vous avez défini votre variable de contexte.
9. Ajoutez votre première fonction et remplissez les champs obligatoires. Dans cet exemple, nous avons sélectionné DimensionValueLabel, puis Pays/région dans Dimension, et enfin le pays avec le PIB le plus élevé (notre variable contextuelle) dans Valeur de dimension.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées à l’étape 9 sont sélectionnées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_custom_context_func1.png)

1. Cliquez sur Ajouter à la section.
2. Ajoutez votre deuxième fonction et remplissez les champs obligatoires. Dans cet exemple, nous avons sélectionné Valeur , puis choisi Pays/région dans Dimension, SUM(Taux d’emprunt) dans Masure et le pays avec le PIB le plus élevé (notre variable contextuelle) dans Valeur de dimension.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées à l’étape 10 sont sélectionnées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_custom_context_func2.png)

1. Cliquez sur Ajouter à la section.
2. Cliquez sur Enregistrer.

Votre Histoire basée sur des données écrit une phrase qui nous donne un aperçu d’une mesure secondaire (Taux d’emprunt) pour le pays qui nous intéresse (le pays avec le PIB le plus élevé).  
  
![Image avec une phrase rendue dans l’histoire basée sur des données qui indique que les États-Unis ont l’AVG(PIB) le plus élevé et un taux d’emprunt de 0,7 milliard de dollars dans cet ensemble de données.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_sentence.png)  

## Quand utiliser une variable contextuelle : analyse d’une période à l’autre

Une variable de contexte est utile lorsque vous souhaitez analyser les performances sur deux périodes différentes dans votre Histoire basée sur des données. Vous pouvez créer une phrase personnalisée qui décrit une mesure affichée dans votre section d’exploration hiérarchique et compare la mesure à différentes périodes comme d’une année sur l’autre ou d’un mois sur l’autre.  

Pour mettre en place une analyse d’une période sur l’autre, votre histoire basée sur des données doit avoir :

> - 2 dimensions : 1 dimension de période (principale) et 1 dimension sans période de temps (secondaire)
> - 1 à 3 mesures

1. Créez votre Histoire basée sur des données.
2. Dans la boîte de dialogue Champs, assurez-vous que votre dimension de période est triée en premier et cliquez sur Suivant.
3. Dans la boîte de dialogue Histoire, sélectionnez Continu, puis cliquez sur OK.
4. Ouvrez la boîte de dialogue Modifier et sélectionnez Ajouter un élément personnalisé dans la première zone d’exploration hiérarchique.
5. Créez deux variables de contexte qui représentent vos périodes, par exemple « Trimestre actuel » et « Trimestre précédent ».  
      
    ![Image qui montre deux ensembles de variables contextuelles, une pour un trimestre en cours et une pour un trimestre précédent](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_quarters.png)
6. Créez une phrase _augmentation_ en ajoutant des fonctions et un langage personnalisés. Le contenu de cette phrase se traduit par « augmentation de \[X%\] de \[CurrentDimensionValueLabel\] au cours du trimestre ».
7. Tapez la fonction suivie du mot « augmentation » dans la zone de texte personnalisée.
8. Ajoutez la fonction qui renvoie la variation en pourcentage de votre mesure au cours de votre période.  
      
    ![La boîte de dialogue de la fonction s’ouvre et les options répertoriées aux étapes 1 à 8 sont sélectionnées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_increased.png)
9. Cliquez sur Ajouter à la section.
10. [Dupliquer le contenu personnalisé](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_customize.htm#Duplicat) et créez une version _diminution_ en remplaçant le mot « augmentation » par « diminution ». Les fonctions restent les mêmes.  
      
    ![Boîte de dialogue Modifier l’histoire dans laquelle une phrase de l’histoire est sélectionnée, le menu est donc ouvert. L’option « Dupliquer » est mise en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_duplicate.png)
11. [Ajouter des conditions](https://help.tableau.com/current/public/desktop/fr-fr/data_stories_customize.htm#Add2) pour chaque phrase afin qu’une seule soit écrite, en fonction des données.  
      
    ![La boîte de dialogue de condition est ouverte et un contenu personnalisé est entré pour l’augmentation par rapport au trimestre précédent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_addcondition.png)
12. Pour la phrase _augmentation_, définissez des conditions conformes à l’exemple suivant :

> Argument de gauche = fonction de valeur
> 
> Dimension = Trimestre(OrderDate). Sélectionnez votre dimension de période
> 
> Mesure = SUM(Total des commandes). Sélectionnez la mesure que vous avez utilisée pour le calcul
> 
> Valeur de dimension = Trimestre en cours. Une des variables de contexte
> 
> Valeur de dimension de filtre = valeur de la région actuelle (dynamique). Il s’agit de la variable de contexte prédéfinie
> 
> Argument du milieu => (supérieur à)
> 
> Argument de droite = Fonction de valeur
> 
> Dimension = Trimestre(DateCommande). Sélectionnez votre dimension de période
> 
> Mesure = Total (Total des commandes). Sélectionnez la mesure que vous avez utilisée pour le calcul
> 
> Valeur de dimension = Trimestre précédent. Une des variables de contexte
> 
> Valeur de dimension de filtre = valeur de la région actuelle (dynamique). Il s’agit de la variable de contexte prédéfinie  
>   
> ![La boîte de dialogue de condition est ouverte et le contenu personnalisé est entré comme décrit à l’étape 12.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/data_stories_context_period_analysis.png)  

1. Pour la phrase _diminution_, définissez les mêmes conditions, mais remplacez le signe > (supérieur à) par le signe < (inférieur à). Les arguments de droite et de gauche restent les mêmes.
2. Cliquez sur Enregistrer et votre Histoire basée sur des données rédige une phrase qui inclut les informations issues de l’analyse des deux périodes.