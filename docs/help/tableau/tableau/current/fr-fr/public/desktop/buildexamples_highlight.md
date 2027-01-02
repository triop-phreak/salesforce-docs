---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 061cc79e67a306d646bb63c223cc4b25966ab20a605a3a9986a7b4487d1c9365
title: Construire une table de surlignage ou une carte de chaleur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f5cc3ff8753f03024b2fbc3d3311163c51bb590539d7678c6f7f2aa0e44fdbb
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Construire une table de surlignage ou une carte de chaleur

Utilisez les tables de surlignage pour comparer des données de catégorie à l’aide de couleurs.

Pour créer une table de surlignage dans Tableau, placez une ou plusieurs dimensions sur l’étagère Colonnes et une ou plusieurs dimensions sur l’étagère Lignes. Sélectionnez ensuite Carré en tant que type de repère et placez la mesure qui vous intéresse sur l’étagère Couleur.

Vous pouvez améliorer cette table de surlignage de base en définissant la taille et la forme des cellules de la table pour créer une carte de chaleur.

Pour créer une table de surlignage pour explorer les variations des profits par région, sous-catégorie de produit et segment client, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Segment vers Colonnes.
    
    Tableau crée des en-têtes avec des étiquettes dont le nom est dérivé de celui ces membres de dimension.
3. Faites glisser les dimensions Région et Sous-catégorie vers Lignes en déposant Sous-catégorie à la droite de Région.
    
    Vous avez désormais créé une table imbriquée de données de catégorie (la dimension Sous-catégorie est imbriquée dans la dimension Région).
4. Faites glisser la mesure Profit vers Couleur sur la fiche Repères.
    
    Tableau agrège la mesure sous forme de somme. La légende des couleurs est respectée dans la plage des données continue.
    
    ![Une carte de densité qui affiche le profit pour les segments, les régions et les sous-catégories.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_6.png)
    
    Dans cette vue, seules les données de la région Central sont visibles. Pour consulter les données des autres régions, faites défiler l’écran vers le bas.
    
    Dans la région Central, les photocopieurs semblent constituer la sous-catégorie la plus rentable (bleu foncé), et les relieurs et appareils la catégorie la moins rentable (orange foncé).
5. Pour afficher les options de configuration, cliquez sur Couleur sur la fiche Repères. Dans la liste déroulante Bordure, sélectionnez des bordures de cellule de couleur gris moyen. Chaque cellule est désormais plus visible dans la vue :
    
    ![Carte de densité mise à jour avec une couleur gris moyen pour ses bordures de cellule.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_8.png)
6. La palette de couleurs par défaut est orange-bleu divergent. Une palette rouge-noir divergent peut être plus appropriée pour le profit. Pour modifier la palette de couleurs et faire mieux ressortir les couleurs, procédez comme suit :
    
    - Placez le curseur sur la légende des couleurs de SUM(Profit), puis cliquez sur la flèche déroulante qui apparaît et sélectionnez Modifier les couleurs.
    - Dans la boîte de dialogue Modifier les couleurs, dans le champ Palette, sélectionnez Rouge-noir divergent dans la liste déroulante.
    - Sélectionnez la case à cocher Utiliser la plage de couleurs complète et cliquez sur Appliquer puis cliquez sur OK.
        
        ![Une fenêtre de palette de couleurs avec une échelle de couleurs rouge-noir divergent. L’échelle de couleurs s’étend de -5 300 $ à -12 790 $. L’option Utiliser la plage de couleurs complète est sélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_10.png)
        
        Lorsque cette option est sélectionnée, Tableau affecte une intensité complète aux nombres de début et de fin. Si la plage va de -10 à 100, la couleur représentant des nombres négatifs change plus rapidement que celle représentant des nombres positifs.
        
        Si vous ne sélectionnez pas l’option Utiliser la plage des couleurs complète, Tableau considère que la plage d’intensité de la couleur va de -100 à 100. Le changement de teinte est alors similaire pour les nombres positifs et négatifs. L’effet consiste à améliorer le contraste des couleurs dans la vue.
        
        Pour plus d’informations sur les options de couleur, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties_color.htm).
    
    ![Vue mise à jour avec une palette de couleurs rouge-noir divergent.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_11.png)

## Modifier la taille pour créer une carte de chaleur

1. Faites glisser la mesure Ventes vers Taille sur la fiche Repères pour contrôler la taille des zones selon la mesure Ventes. Vous pouvez comparer les ventes absolues (par taille des zones) et les profits (par couleur).
    
    À l’origine, les repères se présentent comme suit :
    
    ![Une vue qui affiche les tailles initiales des zones.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_12.png)
2. Pour agrandir la taille des repères, cliquez sur **Taille** dans la fiche Repères pour afficher un curseur de taille :
    
    ![Un menu avec des options de couleur, de taille, d’étiquette, de détails et un curseur. Il y a deux boutons intitulés « SUM(Profit) » et « SUM(Ventes) ».](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_13.png)
3. Faites glisser le curseur vers la droite jusqu’à ce que les boîtes dans la vue atteignent une taille optimale. Votre vue est désormais terminée :
    
    ![Une vue avec des cases redimensionnées.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/heat_14.png)