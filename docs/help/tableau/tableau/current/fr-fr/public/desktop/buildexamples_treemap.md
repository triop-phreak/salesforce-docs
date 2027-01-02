---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 881295e54cf799f42f7911be9e0697ccd624e5e6740a54bd6e5fae15ad6ceb2c
title: Créer une arborescence
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a8b6d9c620e2613b038d9a8a8c28e043e30c55dd3f2185838fa4bcdce08e4396
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une arborescence

Utilisez des arborescences pour afficher des données dans des rectangles imbriqués. Utilisez les dimensions pour définir la structure de l’arborescence et les mesures pour définir la taille ou la couleur des rectangles individuels. Les arborescences constituent des visualisations de données relativement simples qui peuvent fournir des informations précises dans un format visuellement attrayant.

Les blocs de création de base pour une arborescence sont les suivants :

- **Type de repère** : Automatique ou Carré
- **Couleur** : Dimension ou Mesure
- **Taille** : Mesure
- **Étiquette** ou Détails : Dimension(s)

Pour créer une arborescence qui montre les ventes cumulées agrégées sur une plage de catégories de produits, procédez comme suit.

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Sous-catégorie vers Colonnes.
    
    Un axe horizontal apparaît et affiche les catégories de produits.
3. Faites glisser la mesure Ventes vers Lignes.
    
    Tableau agrège la mesure en tant que somme et crée un axe vertical, générant un graphique à barres, à savoir le type de graphique par défaut lorsqu’il existe une dimension sur l’étagère Colonnes et une mesure sur l’étagère Lignes.
4. Cliquez sur Montre-moi dans la barre d’outils, puis sélectionnez le type de graphique Arborescence.
    
    ![Un outil de sélection de graphiques qui met en surbrillance le type de graphique en arborescence.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tree_1.png)
    
    Tableau affiche l’arborescence suivante :
    
    ![Une arborescence montre les ventes dans différentes sous-catégories de fournitures de bureau, en surlignant les téléphones et les chaises comme meilleures ventes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tree_2_10.0.png)
    
    Dans cette arborescence, la taille et la couleur des rectangles sont déterminées par la valeur des Ventes (plus la somme des ventes est élevée pour chaque catégorie, plus sa boîte est foncée et grande).
5. Faites glisser la dimension Mode d’expédition vers Couleur sur la fiche Repères. Dans la vue obtenue, Mode d’expédition détermine la couleur des rectangles et les trie en conséquence dans quatre zones distinctes. Ventes détermine la taille des rectangles :
    
    ![Un graphique en arborescence qui affiche les ventes dans différentes sous-catégories de produits.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tree_3_10.0.png)
6. Essayez une autre option de modification de l’arborescence : cliquez sur le bouton **Annuler** pour supprimer le Mode d’expédition de la vue.
7. Faites glisser la mesure Profit vers Couleur sur la fiche Repères. Profit détermine désormais la couleur des rectangles et Ventes leur taille :
    
    ![Un graphique en arborescence qui révèle les sous-catégories de produits en fonction de leur profit total.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/tree_4_10.0.png)

En plus des arborescences, la Taille et la Couleur sont des éléments essentiels. Vous pouvez placer des mesures sur Taille et Couleur, mais placer une mesure à tout autre endroit n’a aucun effet. Les arborescences peuvent accepter tout nombre de dimension, y compris une ou même deux Couleur(s). Mais au-delà de cette limite, l’ajout de dimensions ne fait qu’éclater la carte en un nombre encore plus important de rectangles de plus petite taille. Pour savoir comment placer deux dimensions sur Couleurs dans une arborescence, voir [Exemple – Plusieurs champs sur Couleur](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties_color_ex1.htm).