---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f527c41e25d029b826817bc26e32bc7e9309bff88f0f59c5d0976bb4bcd71209
title: Exemple – Plusieurs champs sur Couleur
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64d259e00b5a282eb8747097e5783f09e42f4615d9dfa3f168456740ddcb1eff
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Exemple – Plusieurs champs sur Couleur

Si vous déposez un champ sur Couleur, puis que vous déposez un champ différent sur Couleur, le second champ remplace le premier. Toutefois, selon le type de graphique, par exemple des arborescences et des graphiques à puces, vous pouvez déposer plusieurs champs sur Couleur. Vous pouvez utiliser un champ pour définir la teinte, et l’autre pour afficher les dégradés de cette teinte.

Suivez ces étapes en utilisant de source de données Exemple - Hypermarché pour créer une arborescence avec deux champs dans Couleur.

1. Faites glisser Catégorie et Sous-catégorie sur Colonnes.
2. Faites glisser Sales vers Taille sur la fiche Repères.
3. Cliquez sur Montre moi dans la barre d’outils, puis sélectionnez le type de graphique Arborescence.
    
    ![Aperçu de Montre-moi avec une arborescence en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/showme_treemap.png)
    
    Tableau transfère tous les champs à la fiche Repères, en plaçant SUM(Ventes) à la fois sur Taille et Couleur, et Catégorie et Sous-catégorie sur Étiquette :
    
    ![Une arborescence illustre les ventes totales par catégorie et sous-catégorie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap_10.0.png)
4. Cliquez sur l’icône Étiquette à gauche de Catégorie dans la fiche Repères et choisissez Couleur :
    
    ![Fiche Repères avec la liste déroulante Catégorie développée et l’option de couleur sélectionnée.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap2_10.0.png)
    
    Catégorie remplace SUM(Ventes) dans Couleur. Les repères sont encore dimensionnés en fonction de la somme des Ventes, mais sont maintenant colorés par Catégorie :
    
    ![Une arborescence avec trois couleurs représentant les ventes dans trois catégories et leurs sous-catégories.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap3_10.0.png)
5. Cliquez sur l’icône Étiquette à gauche de Sous-catégorie dans la fiche Repères, et choisissez Couleur.
    
    Tableau utilise des couleurs distinctes, de catégorie, pour le premier champ, Catégorie, et une plage de couleurs séquentielles pour distinguer les valeurs dans le second champ, Sous-catégorie :
    
    ![Une arborescence avec différentes couleurs représentant les ventes dans trois catégories et leurs sous-catégories.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap4_10.0.png)
    
    La taille des rectangles individuels est encore déterminée par les valeurs Ventes, par Catégorie et Sous-catégorie.
    
    Les deux champs (Catégorie et Sous-catégorie) sont liés dans une hiérarchie. De ce fait, si vous échangez leur position dans la fiche Repères, en déplaçant Sous-catégorie au-dessus de Catégorie, l’effet est le même que si vous aviez supprimé complètement Catégorie de la vue. L’arborescence change pour afficher un rectangle de couleur unique pour chaque Sous-catégorie :
    
    ![Une arborescence avec des rectangles de couleur unique pour chaque sous-catégorie.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap5_10.0.png)
    
    Lorsque les deux champs dans Couleur ne sont pas liés au sein d’une hiérarchie, vous pouvez changer l’ordre des champs dans la fiche Repères de manière à ce que le champ qui a été utilisé pour les couleurs des catégories soit utilisé pour les couleurs séquentielles, et vice-versa.
    
    Si les couleurs choisies par Tableau ne vous conviennent pas, vous pouvez les modifier. Pour ouvrir la boîte de dialogue Modifier les couleurs, effectuez ce qui suit :
    
    - Dans Tableau Desktop, double-cliquez sur la légende des couleurs.
    - Dans Tableau Server ou Tableau Cloud, cliquez sur la flèche déroulante dans l’angle supérieur droit de la légende.
6. Améliorez la lisibilité de la vue en ajoutant Catégorie, Sous-catégorie et Ventes à Étiquette. Les utilisateurs peuvent pointer afin de voir les infobulles pour tout rectangle trop petit pour afficher le texte par défaut.
    
    ![Une arborescence avec des rectangles de couleur unique pour chaque sous-catégorie et des infobulles pour chaque rectangle.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/twocolor_treemap6_10.0.png)