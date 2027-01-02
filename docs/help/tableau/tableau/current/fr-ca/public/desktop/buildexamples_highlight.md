---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d477a0a93c4aad230b6b07a3c0defab769b657cd7a19f1c46f55a4f53a0a637
title: Construire une table de mise en surbrillance ou une carte de densité
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4ce68ea4a89b976a970b5f00d6328d58b3350c56b5140c3412db856912dee12
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Construire une table de mise en surbrillance ou une carte de densité

Utilisez les tables de mise en surbrillance pour comparer des données de catégorie à l’aide de couleurs.

Pour créer une table de mise en surbrillance dans Tableau, placez une ou plusieurs dimensions sur l’étagère Colonnes et une ou plusieurs dimensions sur l’étagère Lignes. Sélectionnez ensuite Carré en tant que type de repère et placez la mesure qui vous intéresse sur l’étagère Couleur.

Vous pouvez améliorer cette table de mise en surbrillance de base en définissant la taille et la forme des cellules de la table pour créer une carte de densité.

Pour créer une table de mise en surbrillance pour explorer les variations des profits par région, sous-catégorie de produit et segment client, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la dimension Segment vers Colonnes.
    
    Tableau crée des en-têtes avec des étiquettes dont le nom est dérivé de celui des membres de dimension.
3. Faites glisser les dimensions Région et Sous-catégorie vers Lignes en déposant Sous-catégorie à la droite de Région.
    
    Vous avez désormais créé une table imbriquée de données de catégorie (la dimension Sous-catégorie est imbriquée dans la dimension Région).
4. Faites glisser la mesure Profit vers Couleur sur la fiche Repères.
    
    Tableau agrège la mesure sous forme de somme. La légende des couleurs est respectée dans la plage de dates continues.
    
    ![Une carte de densité qui affiche le profit dans les segments, les zones géographiques et les sous-catégories.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_6.png)
    
    Dans cette vue, seules les données de la région Central sont visibles. Pour consulter les données des autres zones géographiques, faites défiler l’écran vers le bas.
    
    Dans la zone géographique Central, les photocopieurs semblent constituer la sous-catégorie la plus rentable (bleu foncé), et les relieurs et appareils la catégorie la moins rentable (orange foncé).
5. Pour afficher les options de configuration, cliquez sur Couleur sur la fiche Repères. Dans la liste déroulante Bordure, sélectionnez une bordure de cellule en gris moyen. Chaque cellule est désormais plus visible dans la vue :
    
    ![Carte de densité mise à jour avec une couleur gris moyen pour ses bordures de cellules. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_8.png)
6. La palette de couleurs par défaut est orange-bleu divergent. Une palette rouge-noir divergent peut être plus appropriée pour le profit. Pour modifier la palette de couleurs et faire mieux ressortir les couleurs, procédez comme suit :
    
    - Placez le curseur sur la légende des couleurs de SUM(Profit), puis cliquez sur la flèche déroulante qui apparaît et sélectionnez Modifier les couleurs.
    - Dans la boîte de dialogue Modifier les couleurs, dans le champ Palette, sélectionnez Rouge-noir divergent dans la liste déroulante.
    - Sélectionnez la case à cocher Utiliser la plage de couleurs complète et cliquez sur Appliquer puis cliquez sur OK.
        
        ![Un volet de la palette de couleurs avec une échelle de couleurs rouge-noir divergent. L’échelle de couleurs s’étend de -5 300 $ à 12 790 $. L’option Utiliser la plage de couleurs complète est sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_10.png)
        
        Lorsque cette option est sélectionnée, Tableau affecte une intensité complète aux nombres de début et de fin. Si la plage va de -10 à 100, la couleur représentant des nombres négatifs change plus rapidement que celle représentant des nombres positifs.
        
        Si vous ne sélectionnez pas l’option Utiliser la plage des couleurs complète, Tableau considère que la plage d’intensité de la couleur va de -100 à 100. Le changement de teinte est alors similaire pour les nombres positifs et négatifs. L’effet consiste à améliorer le contraste des couleurs dans la vue.
        
        Pour plus d’informations sur les options de couleur, consultez [Palettes de couleurs et effets](https://help.tableau.com/current/public/desktop/fr-ca/viewparts_marks_markproperties_color.htm).
    
    ![Vue mise à jour avec une palette de couleurs rouge-noir divergentes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_11.png)

## Modifier la taille pour créer une carte de densité

1. Faites glisser la mesure Ventes vers Taille sur la fiche Repères pour contrôler la taille des zones selon la mesure Ventes. Vous pouvez comparer les ventes absolues (par taille des zones) et les profits (par couleur).
    
    À l’origine, les repères se présentent comme suit :
    
    ![Une vue qui affiche les tailles initiales des zones.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_12.png)
2. Pour agrandir la taille des repères, cliquez sur **Taille** dans la fiche Repères pour afficher un curseur de taille :
    
    ![Un menu avec des options de couleur, de taille, d’étiquette, de détail et un curseur. Il y a deux boutons intitulés « SOMME (Profit) » et « SOMME (Ventes) ».](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_13.png)
3. Faites glisser le curseur vers la droite jusqu’à ce que les boîtes dans la vue atteignent une taille optimale. Votre vue est désormais terminée :
    
    ![Une vue avec des zones redimensionnées.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/heat_14.png)