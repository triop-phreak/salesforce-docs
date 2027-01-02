---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da8e5611a302cfa741fb2cdf608e897b39c513147ad21306644aca9d3498bc2c
title: Calculer les scores Z
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculating_z_scores.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculating_z_scores.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 987770609686f6c8865069a380580bae284931191ce261b1630e012513ca6c89
description: Calculate z-scores in Tableau using calculated fields for mean and standard deviation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Calculer les scores Z

En statistiques, le score Z (ou score standard) d’une observation désigne le nombre d’écarts-types qui se trouve au-dessus ou en dessous de la moyenne de la population.

Pour calculer un score Z, vous devez connaître la moyenne de population et l’écart-type de population. Pour les cas où il est impossible de mesurer chaque observation d’une population, vous pouvez estimer l’écart-type à l’aide d’un exemple aléatoire.

Créer une visualisation de score Z pour répondre aux questions du type suivant :

- Quel pourcentage de valeurs est-il inférieur à une valeur spécifique ?
- Quelles valeurs peuvent être considérées comme exceptionnelles ? Par exemple, dans un test de QI, quels scores représentent les 5 % supérieurs ?
- Quel est le score relatif d’une distribution par rapport à une autre ? Par exemple, Michael est plus grand que la moyenne des hommes, et Emily est plus grande que la moyenne des femmes, mais qui est plus grand relativement dans son sexe ?

En règle générale, les scores Z inférieurs à -1,96 ou supérieurs à 1,96 sont considérés comme inhabituels et intéressants, c’est-à-dire que d’un point de vue statistique, il s’agit de valeurs tout à fait atypiques.

Cet article explique comment calculer un score Z dans Tableau.

1. Connectez-vous à la source de données Exemple - Hypermarché fournie avec Tableau Desktop.
2. Créez un champ calculé pour calculer des ventes moyennes.
    
    Choisissez Analyse > Créer un champ calculé pour ouvrir l’éditeur de calcul. Nommez le calcul Average Sales, et entrez ou collez ce qui suit dans la zone de formule :
    
    `WINDOW_AVG(SUM([Sales]))`
3. Créez un autre champ calculé pour calculer l’écart-type. Nommez le calcul STDEVP Sales, et entrez ou collez ce qui suit dans la zone de formule :
    
    `WINDOW_STDEVP(SUM([Sales]))`
4. Créez un autre champ calculé, cette fois pour calculer le score z. Nommez le calcul Z-score, et entrez ou collez ce qui suit dans la zone de formule :
    
    `(SUM([Sales]) - [Average Sales]) / [STDEVP Sales]`
5. Faites glisser Z-score depuis le volet Données vers Colonnes et State vers Lignes.
    
    Notez que le champ Z-score dans Colonnes contient une icône de calcul de table sur le côté droit (à savoir un petit triangle) :
    
    ![Une pile verte étiquetée « Z-score »](/tableau/current/fr-fr/public/desktop/fr-fr/Img/z-score1.png)
    
    La fonction STDEVP Sales est basée sur la fonction WINDOW\_STDEVP, qui est une fonction de calcul de table. La fonction Z-Score, à son tour, est une fonction de calcul de table parce qu’elle inclut STDEVP Sales dans sa définition. Lorsque vous utilisez un champ calculé qui inclut une fonction de calcul de table dans une vue, cela revient au même que d’ajouter un calcul de table à un champ manuellement. Vous pouvez modifier le champ en tant que calcul de table. C’est d’ailleurs ce que vous allez faire ensuite.
6. Cliquez sur le champ Z-score dans Colonnes et choisissez Calculer au moyen de > State.
    
    Les scores Z sont ainsi calculés sur la base de chaque État.
7. Cliquez sur l’icône Ordre décroissant dans la barre d’outils :
    
    ![Icône de tri par ordre décroissant.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_descend.png)
8. Maintenez la touche Ctrl enfoncée et faites glisser le champ Z-score de Colonnes vers Couleur.
    
    Utilisez Ctrl + faire glisser pour copier un champ tel que configuré actuellement vers un emplacement supplémentaire.
9. Appuyez sur Ctrl + faites glisser sur Z-score depuis Colonnes une nouvelle fois. Cette fois, déposez sur Étiquette.

Vous avez maintenant une distribution de scores Z répartis par État. Les États de Californie et de New York ont tous deux des scores supérieurs à 1,96. Vous pouvez en conclure que la Californie et New York enregistrent des ventes moyennes largement supérieures aux autres États.

![Un graphique à barres horizontales de scores Z par État.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/z-score2.png)