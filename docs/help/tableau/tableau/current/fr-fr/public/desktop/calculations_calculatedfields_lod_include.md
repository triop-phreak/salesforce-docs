---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be5b87114ae75ac6ca2119f0e8adfe3d03cdf2f4633163e6545b990c3e44a698
title: Expressions de niveau de détail INCLUDE
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd88262acfb4a81127014a5e7ea338d5d2c67a85df429148e8c0ff4a56ff5b64
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Expressions de niveau de détail INCLUDE

Les expressions de niveau de détail INCLUDE calculent les valeurs en utilisant les dimensions spécifiées en plus des dimensions qui se trouvent dans la vue.

Les expressions de niveau de détail INCLUDE peuvent être utiles lorsque vous voulez calculer un niveau de détail fin dans la base de données, puis réagréger et afficher un niveau de détail plus grossier dans votre vue. Les champs basés sur les expressions de niveau de détail INCLUDE changent à mesure que vous ajoutez des dimensions à la vue ou en retirez.

## Exemple 1

L’expression de niveau de détail INCLUDE suivante calcule le total des ventes par client :

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Lorsque ce calcul est placé sur l’étagère Lignes, agrégé en tant que AVG, et lorsque la dimension \[Région\] est placée sur l’étagère Colonnes, la vue montre le montant moyen des ventes client par région :

![Un graphique à barres montrant les ventes moyennes par client par région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_include_ex1.png)

Si la mesure \[Ventes\] est ensuite déplacée vers l’étagère Lignes, le résultat illustre la différence entre la vente moyenne (entre 390K $ et 700K $ par région) et la vente moyenne par client (entre 750 $ et 1100 $ par région) :

![Graphique à barres des ventes moyennes par client et des ventes totales par région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_include_ex1part2.png)

## Exemple 2

L’expression de niveau de détail INCLUDE suivante calcule la somme des ventes par État :

`{ INCLUDE [State] : SUM(Sales)}`

Saisissez directement le calcul dans l’étagère Lignes, puis modifiez l’agrégation sur AVG à l’aide du menu contextuel du champ. La vue qui en résulte affiche la moyenne des ventes par État pour toutes les catégories.

![Un graphique à barres affichant les ventes moyennes par catégorie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_include_ex2a.png)

Cette vue peut encore être améliorée en ajoutant \[Segment\] à Colonnes, puis en copiant le calcul ad hoc de Lignes dans Étiquette (en utilisant Ctrl+Glisser). Dans l’image ci-dessous, nous avons également fait glisser Segment sur Couleur, puis modifié les couleurs pour obtenir un effet esthétique. Nous voyons à présent comment la somme moyenne des ventes par état varie selon les catégories et les segments.

![Un graphique à barres montrant les ventes moyennes par segment et par catégorie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_include_ex2.png)