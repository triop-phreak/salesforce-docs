---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5ec85c5520ae493e4f4b552ac4873382086b298a77b092467b551450e261611
title: Calculer les écarts réduits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/calculating_z_scores.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/calculating_z_scores.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 989bf7d1faece916b4b169759c9c3b0a9cc253331c9de8c1f83c2ca3be3beef2
description: Calculate z-scores in Tableau using calculated fields for mean and standard deviation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Calculer les écarts réduits

En statistiques, l’écart réduit d’une observation désigne le nombre d’écarts-types qui se trouve au-dessus ou en dessous de la moyenne de la population.

Pour calculer un écart réduit, vous devez connaître la moyenne de population et l’écart-type de population. Pour les cas où il est impossible de mesurer chaque observation d’une population, vous pouvez estimer l’écart-type à l’aide d’un exemple aléatoire.

Créer une visualisation d’écart réduit pour répondre aux questions du type suivant :

- Quel pourcentage de valeurs est-il inférieur à une valeur spécifique?
- Quelles valeurs peuvent être considérées comme exceptionnelles? Par exemple, dans un test de QI, quels scores représentent les 5 % supérieurs?
- Quel est le score relatif d’une distribution par rapport à une autre? Par exemple, Michael est plus grand que la moyenne des hommes, et Emily est plus grande que la moyenne des femmes, mais qui est plus grand relativement dans son sexe?

En règle générale, les écarts réduits inférieurs à -1,96 ou supérieurs à 1,96 sont considérés comme inhabituels et intéressants, c’est-à-dire que d’un point de vue statistique, il s’agit de valeurs tout à fait atypiques.

Cet article explique comment calculer un écart réduit dans Tableau.

1. Connectez-vous à la source de données Exemple - Hypermarché fournie avec Tableau Desktop.
2. Créez un champ calculé pour calculer des ventes moyennes.
    
    Choisissez Analyse > Créer un champ calculé pour ouvrir l’éditeur de calcul. Nommez le calcul Average Sales, et entrez ou collez ce qui suit dans la zone de formule :
    
    `WINDOW_AVG(SUM([Sales]))`
3. Créez un autre champ calculé pour calculer l’écart-type. Nommez le calcul STDEVP Sales, et entrez ou collez ce qui suit dans la zone de formule :
    
    `WINDOW_STDEVP(SUM([Sales]))`
4. Créez un autre champ calculé, cette fois pour calculer l’écart réduit. Nommez le calcul Écart réduit, et entrez ou collez ce qui suit dans la zone de formule :
    
    `(SUM([Sales]) - [Average Sales]) / [STDEVP Sales]`
5. Faites glisser Écart réduit depuis le volet Données vers Colonnes et State vers Lignes.
    
    Notez que le champ Écart réduit dans Colonnes contient une icône de calcul de table sur le côté droit (à savoir un petit triangle) :
    
    ![Une pilule verte étiquetée « Écart réduit »](/tableau/current/fr-ca/public/desktop/fr-ca/Img/z-score1.png)
    
    La fonction STDEVP Sales est basée sur la fonction WINDOW\_STDEVP, qui est une fonction de calcul de table. La fonction Écart réduit, à son tour, est une fonction de calcul de table parce qu’elle inclut STDEVP Sales dans sa définition. Lorsque vous utilisez un champ calculé qui inclut une fonction de calcul de table dans une vue, cela revient au même que d’ajouter un calcul de table à un champ manuellement. Vous pouvez modifier le champ en tant que calcul de table. C’est d’ailleurs ce que vous allez faire ensuite.
6. Cliquez sur le champ Écart réduit dans Colonnes et choisissez Calculer à l’aide de > State.
    
    Les écarts réduits sont ainsi calculés sur la base de chaque État.
7. Cliquez sur l’icône Ordre décroissant dans la barre d’outils :
    
    ![Icône de tri décroissant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/sort_descend.png)
8. Maintenez la touche Ctrl enfoncée et faites glisser le champ Écart réduit de Colonnes vers Couleur.
    
    Utilisez Ctrl + faire glisser pour copier un champ tel que configuré actuellement vers un emplacement supplémentaire.
9. Appuyez sur Ctrl + faites glisser sur Écart réduit depuis Colonnes une nouvelle fois. Cette fois, déposez sur Étiquette.

Vous avez maintenant une distribution d’écarts réduits répartis par État. Les États de Californie et de New York ont tous deux des écarts réduits supérieurs à 1,96. Vous pouvez en conclure que la Californie et New York enregistrent des ventes moyennes largement supérieures aux autres États.

![Un graphique à barres horizontales des écarts réduits par État.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/z-score2.png)