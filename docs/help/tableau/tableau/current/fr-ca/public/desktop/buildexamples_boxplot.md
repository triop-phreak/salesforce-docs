---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75a969ad8115fc5146666229e3534ec7f35f806df6338ecb0280af80168b246f
title: Créer une boîte à moustaches
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea569372e79230642bc4132702e7bac2402feedd65569d63b37bdb01b4748c25
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer une boîte à moustaches

Utilisez les boîtes à moustaches, également appelés diagrammes de quartiles, pour afficher la distribution des valeurs le long d’un axe.

Les boîtes indiquent la moitié, soit 50 %, des données (les deux quartiles du milieu de la distribution des données). Vous pouvez configurer des lignes, appelées _moustaches_, pour afficher tous les points dans 1,5 fois l’écart interquartile (1,5 fois la largeur de la boîte adjacente) ou l’étendue maximale des données, comme ci-dessous :

![Une boîte à moustaches qui affiche le poids moyen par sexe.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot1.png)

Les blocs de création de base pour une boîte à moustaches sont les suivants :

- **Type de repère** : Cercle
- **Étagère Colonnes** : Dimension
- **Étagères Lignes** : Mesure
- **Détail** : Dimension
- **Ligne de référence** : Boîte à moustaches. Pour en savoir plus sur la manière d’ajouter une ligne de référence, consultez [Lignes, bandes, distributions et boîtes de référence](https://help.tableau.com/current/public/desktop/fr-ca/reference_lines.htm).

Pour créer une boîte à moustaches qui affiche les remises par région et segment client, suivez cette procédure :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Segment vers Colonnes.
3. Faites glisser la mesure Remise vers Lignes. Tableau crée un axe vertical et un graphique à barres, à savoir le type de graphique par défaut lorsqu’il existe une dimension sur l’étagère Colonnes et une mesure sur l’étagère Lignes.
4. Cliquez sur le champ Remise sur l’étagère Lignes et survolez Mesure (somme), puis changez l’agrégation en **Moyenne**.
5. Faites glisser la dimension Région vers Colonnes et déposez-la à droite de Segment. Vous disposez désormais d’une hiérarchie de dimensions à deux niveaux de gauche à droite dans la vue, avec les régions (indiquées dans la partie inférieure) imbriquées dans les segments (indiqués dans la partie supérieure).
6. Cliquez sur Montrez-moi dans la barre d’outils, puis sélectionnez le type de graphique boîte à moustaches.
    
    ![Grille « Montrez-moi » les options de graphique où est sélectionnée une option pour créer une boîte à moustaches.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_1.png)
    
    Tableau affiche la boîte moustaches :
    
    ![Une boîte à moustaches qui illustre la remise moyenne par segment.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_2_10.0.png)

Remarquez que chaque boîte à moustaches ne présente que quelques repères. Par ailleurs, Tableau a réaffecté Région de l’étagère Colonnes à la fiche **Repères**. Lorsque vous avez remplacé le type de graphique par une boîte à moustaches, Tableau a déterminé ce que les repères de la boîte devaient représenter. Il a déterminé que les repères devaient représenter des régions. Nous allons modifier cela.

1. Faites glisser Région de la fiche **Repères** vers Colonnes, à droite de Segment.
    
    ![Une boîte à moustaches qui affiche la remise moyenne par segment et par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_3_10.0.png)
    
    Les lignes horizontales représentent des boîtes à moustaches aplaties. Cela se produit lorsque les boîtes sont basées sur un seul repère. Les boîtes à moustaches servent à afficher une distribution de données, ce qui peut s’avérer difficile lorsque les données sont agrégées, comme c’est le cas dans la vue actuelle.
2. Pour désagréger les données, sélectionnez Analyse > Agréger les mesures. Cette option active ou désactive l’agrégation. Puisque les données sont agrégées par défaut dans Tableau, la première fois que vous la sélectionnez, elle a pour effet de désagréger les données. Pour plus d’informations, consultez [Comment désagréger les données](https://help.tableau.com/current/public/desktop/fr-ca/calculations_aggregation.htm#DisAggData).
    
    À présent, vous ne voyez plus un repère pour chaque colonne de la vue, mais une plage de repères, un pour chaque ligne de votre source de données.
    
    ![Une boîte à moustaches qui affiche la remise par segment et par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_4_10.0.png)
    
    La vue affiche désormais l’information qui nous intéresse. Les autres étapes améliorent la lisibilité de la vue et son intérêt.
3. Cliquez sur le bouton Permuter![Bouton Permuter les axes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/environ_swap.png) pour permuter les axes. Les boîtes à moustaches vont maintenant de gauche à droite :
    
    ![Une boîte à moustaches qui affiche la remise par segment et par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_5_10.0.png)
4. Cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur l’axe inférieur, puis choisissez Modifier une ligne de référence.
5. Dans la boîte de dialogue Modifier une ligne, une bande ou une zone de référence, dans la liste déroulante Remplissage, sélectionnez un thème de couleur qui vous intéresse.
    
    ![La boîte de dialogue Modifier une boîte à moustaches.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_6_10.0.png)
    
    Consultez [Ajouter une boîte à moustaches](https://help.tableau.com/current/public/desktop/fr-ca/reference_lines.htm#Add_a_Box_Plot) dans l’article **Lignes, bandes, distributions et zones de référence** pour plus d’informations sur ces options.

Votre vue est désormais terminée :

![Une boîte à moustaches horizontale affiche les remises par segment et par zone géographique.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/boxplot_7_10.0.png)

Pour plus d’informations sur les boîtes à moustaches, consultez [Lignes, bandes, distributions et boîtes de référence](https://help.tableau.com/current/public/desktop/fr-ca/reference_lines.htm).