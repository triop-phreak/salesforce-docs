---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52be61c3339e18a879a943a521f3f4c56527b05b8a8ef33db6da31084500dfcc
title: Créer une boîte à moustaches
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e28a47fdec98ee251f0d553d53a261c4855c93cad4b905ea0a2aed0ec97ba78
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une boîte à moustaches

Utilisez les boîtes à moustaches, également appelés diagrammes de Tukey, pour afficher la distribution des valeurs le long d’un axe.

Les boîtes indiquent la moitié, soit 50 %, des données (les deux quartiles du milieu de la distribution des données). Vous pouvez configurer des lignes, appelées _moustaches_, pour afficher tous les points dans 1,5 fois l’écart interquartile (1,5 fois la largeur de la boîte adjacente) ou l’étendue maximale des données, comme ci-dessous :

![Une boîte à moustaches affichant le poids moyen par sexe.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot1.png)

Les blocs de création de base pour une boîte à moustaches sont les suivants :

- **Type de repère** : Cercle
- **Étagère Colonnes** : Dimension
- **Étagère Lignes** : Mesure
- **Détails** : Dimension
- **Ligne de référence** : Boîte à moustaches. Pour des informations sur la manière d’ajouter une ligne de référence, consultez [Lignes, bandes, distributions et boîtes de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm).

Pour créer une boîte à moustaches qui affiche les remises par région et segment client, suivez cette procédure :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Segment vers Colonnes.
3. Faites glisser la mesure Remise vers Lignes. Tableau crée un axe vertical ainsi qu’un graphique à barres, à savoir le type de graphique par défaut lorsqu’il existe une dimension sur l’étagère Colonnes et une mesure sur l’étagère Lignes.
4. Cliquez sur le champ Remise sur l’étagère Lignes et passez la souris sur Mesure (Somme) puis modifiez l’agrégation en **Moyenne**.
5. Faites glisser la dimension Région vers Colonnes et déposez-la à droite de Segment. Vous disposez désormais d’une hiérarchie de dimensions à deux niveaux de gauche à droite dans la vue, avec les régions (indiquées dans la partie inférieure) imbriquées dans les segments (indiqués dans la partie supérieure).
6. Cliquez sur Montre-moi dans la barre d’outils, puis sélectionnez le type de graphique Boîte à moustaches.
    
    ![Grille Montre-moi des options de graphiques avec sélection de l’option de création d’une boîte à moustaches.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_1.png)
    
    Tableau affiche la boîte à moustaches :
    
    ![Une boîte à moustaches qui illustre la remise moyenne par segment.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_2_10.0.png)

Remarquez que chaque boîte à moustaches ne présente que quelques repères. Par ailleurs, Tableau a réaffecté Région de l’étagère Colonnes à la fiche **Repères**. Lorsque vous avez remplacé le type de graphique par une boîte à moustaches, Tableau a déterminé ce que les repères de la boîte devaient représenter. Il a déterminé que les repères devaient représenter des régions. Nous allons modifier cela.

1. Faites glisser Région de la fiche **Repères** vers Colonnes, à droite de Segment.
    
    ![Une boîte à moustaches qui illustre la remise moyenne par segment et région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_3_10.0.png)
    
    Les lignes horizontales représentent des boîtes à moustaches aplaties. Cela se produit lorsque les boîtes sont basées sur un seul repère. Les boîtes à moustaches servent à afficher une distribution de données, ce qui peut s’avérer difficile lorsque les données sont agrégées, comme c’est le cas dans la vue actuelle.
2. Pour désagréger les données, sélectionnez Analyse > Agréger les mesures. Cette option active ou désactive l’agrégation. Les données étant agrégées par défaut dans Tableau, la première fois que vous choisissez cette commande, elle a pour effet de désagréger les données. Pour plus d’informations, consultez [Comment désagréger les données](https://help.tableau.com/current/public/desktop/fr-fr/calculations_aggregation.htm#DisAggData).
    
    À présent, vous ne voyez plus un repère pour chaque colonne de la vue, mais une plage de repères, un pour chaque ligne de votre source de données.
    
    ![Un graphique en boîte à moustaches montrant la remise par segment et par région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_4_10.0.png)
    
    La vue affiche désormais les informations qui nous intéressent. Les autres étapes améliorent la lisibilité de la vue et son intérêt.
3. Cliquez sur le bouton Permuter ![Bouton Échanger les axes.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/environ_swap.png) pour échanger les axes. Les boîtes à moustaches vont maintenant de gauche à droite :
    
    ![Un graphique en boîte à moustaches montrant la remise par segment et par région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_5_10.0.png)
4. Cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur l’axe inférieur, puis choisissez Modifier une ligne de référence.
5. Dans la boîte de dialogue Modifier une ligne, une bande ou une boîte de référence, dans la liste déroulante Remplissage, sélectionnez un thème de couleur qui vous intéresse.
    
    ![La boîte de dialogue Modifier la boîte à moustaches.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_6_10.0.png)
    
    Consultez [Ajouter une boîte à moustaches](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm#Add_a_Box_Plot) dans l’article **Lignes, bandes, distributions et boîtes de référence** pour plus d’informations sur ces options.

Votre vue est désormais terminée :

![Un graphique en boîte à moustaches horizontale affiche les remises par segment et par région.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/boxplot_7_10.0.png)

Pour plus d’informations sur les boîtes à moustaches, consultez [Lignes, bandes, distributions et boîtes de référence](https://help.tableau.com/current/public/desktop/fr-fr/reference_lines.htm).