---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a25cc6047eed5810e2f201ed0669f0e2613028ff2556e4a31df567675fdb0d72
title: Créer un nuage de points
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbd368fc494f1d1d30ceb7dcaa79095dd0f1c203014e5dc60855abef14fbcf54
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer un nuage de points

Utilisez les nuages de points pour visualiser facilement les relations entre des variables numériques.

Pour créer un nuage de points dans Tableau, placez au moins une mesure sur les étagères des colonnes et des lignes. Si ces étagères contiennent à la fois des dimensions et des mesures, Tableau place les mesures comme les champs les plus à l’intérieur. Cela signifie que des mesures se trouvent toujours à droite des dimensions placées sur ces étagères. La mention "les plus à l’intérieur" fait référence à la structure de la table.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crée un nuage de points simple</b></td><td><b>Crée une matrice de nuages de points</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/dataview_examples_scatter1a.png" alt="Mesure de la somme des ventes sur l’étagère Colonnes et mesure de la somme du profit sur l’étagère Lignes."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/dataview_examples_scatter1b.png" alt="Mesures de la somme des ventes et Région sur l’étagère Colonnes et mesures de la somme du profit et Catégorie sur l’étagère Lignes."></td></tr></tbody></table>

Un nuage de points peut utiliser plusieurs types de repères. Par défaut, Tableau utilise le type de repère de forme. En fonction de vos données, vous pouvez utiliser un autre type de repère, comme un cercle ou un carré. Pour plus d’informations, consultez [Modifier le type de repères dans la vue](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_marktypes.htm).

Pour utiliser des nuages de points et des courbes de tendance pour comparer les ventes par rapport aux profits, procédez comme suit :

1. Ouvrez la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la mesure Ventes vers Colonnes.
    
    Tableau agrège la mesure sous forme de somme et crée un axe horizontal.
3. Faites glisser la mesure Profit vers Lignes.
    
    Tableau agrège la mesure sous forme de somme et crée un axe vertical.
    
    Les mesures peuvent consister en des données numériques continues. La comparaison de deux nombres entraîne la création d’un graphique de type cartésien, avec des coordonnées x et y.
    
    Vous obtenez ainsi un nuage de points à un repère :
    
    ![Un nuage de points affichant la somme des ventes et du profit avec un seul repère.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_16.png)
4. Faites glisser la dimension Catégorie vers Couleur sur la fiche Repères.
    
    Cette méthode sépare les données en trois repères (un par membre de la dimension), puis encode les repères à l’aide de couleurs.
    
    ![Un nuage de points affichant la somme des ventes et du profit avec trois repères.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_18.png)
5. Faites glisser la dimension Région vers Détail sur la fiche Repères.
    
    Les repères présents dans la vue sont désormais plus nombreux. Le nombre de repères est égal au nombre de régions distinctes dans la source de données multiplié par le nombre de catégories. (Si vous êtes curieux, utilisez le bouton Annuler dans la barre d’outils pour voir ce qui se serait produit si vous aviez déposé la dimension Région sur **Forme** au lieu de Détails.)
    
    ![Un nuage de points de dispersion des ventes et du profit par catégorie de produits.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_19.png)
6. Pour ajouter des courbes de tendance, dans le volet Analyse, faites glisser le modèle Courbe de tendance vers la vue et déposez-le sur un type de modèle.
    
    ![Processus d’ajout d’une courbe de tendance linéaire sur un nuage de points.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_22.png)
    
    Une courbe de tendance fournit une définition statistique de la relation entre deux valeurs numériques. Pour ajouter des courbes de tendance à une vue, les deux axes doivent contenir un champ pouvant être interprété comme un nombre (par définition, c’est toujours le cas avec un nuage de points).
    
    Tableau ajoute trois courbes de tendances linéaires (une pour chaque couleur utilisée pour distinguer les trois catégories).
    
    ![Un nuage de points de dispersion des ventes et du profit par catégorie de produits avec des courbes de tendance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_20.png)
7. Pointez le curseur sur les courbes de tendance pour obtenir des informations statistiques sur le modèle utilisé pour créer la courbe :
    
    ![Une infobulle sur un nuage de points avec des courbes de tendance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/scatter_21.png)
    
    Pour plus d’informations, consultez [Évaluation de la pertinence des courbes de tendance](https://help.tableau.com/current/public/desktop/fr-fr/trendlines_add.htm#significance). Il est également possible de personnaliser la courbe de tendance pour utiliser un autre type de modèle ou pour intégrer des bandes de confiance. Pour plus d’informations, consultez [Ajouter des courbes de tendance à une visualisation](https://help.tableau.com/current/public/desktop/fr-fr/trendlines_add.htm).
    
    ### Consultez également
    
    [Exemple : nuages de points, agrégation et granularité](https://help.tableau.com/current/public/desktop/fr-fr/calculations_aggregation.htm#ExampleScatter)