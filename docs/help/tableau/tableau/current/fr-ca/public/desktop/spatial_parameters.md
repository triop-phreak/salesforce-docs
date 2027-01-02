---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e7b1322368af208f1213377d17850d81cab1c34a779529362c90278fad5f039
title: Paramètres et opérateurs spatiaux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9f8249b5125a3878aa9d398a8632b1fee5f1563bd71b528e77ad9d4342c1610
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Paramètres et opérateurs spatiaux

## Paramètres spatiaux

Vous pouvez créer un paramètre spatial à utiliser dans les calculs à partir de données spatiales. Vous pouvez charger des paramètres spatiaux à partir d’une source de données ou utiliser le format WKT (Well-Known Text) pour créer des paramètres spatiaux dans Tableau. Un paramètre spatial peut être un point, un polygone, un multipolygone, une ligne ou une collection homogène de ces types. Utilisez les paramètres spatiaux de la même manière que vous utilisez d’autres paramètres dans Tableau, comme les commandes de paramètres, les actions de paramètres et les valeurs dynamiques.

À compter de Tableau 25.2, vous pouvez utiliser un paramètre de fenêtre de carte dynamique pour définir un paramètre de données spatiales sur le rectangle qui constitue votre fenêtre cartographique. Cette fonctionnalité vous permet de créer des visualisations cartographiques plus interactives et plus réactives. Pour en savoir plus, consultez [Paramètres de fenêtre cartographique.](https://help.tableau.com/current/pro/desktop/fr-ca/Map_Viewport_Parameters.htm)

**Remarque :** Les paramètres spatiaux ne peuvent être créés qu’avec des champs provenant de données spatiales, comme les coordonnées de latitude et de longitude. Ils ne peuvent pas être créés avec des champs de type chaîne de texte. Par exemple, un champ de pays est une chaîne de texte à laquelle un rôle géographique est appliqué, mais il s’agit toujours d’une chaîne de texte.

### Créer un paramètre spatial

Pour créer un paramètre dans le volet Données :

1. Cliquez sur la flèche déroulante en haut à droite et sélectionnez Créer un paramètre.
    
    Vous pouvez aussi cliquer avec le bouton droit de la souris sur un champ et sélectionner Créer un paramètre.  
      
    ![Boîte de dialogue pour créer un paramètre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_create.png)
2. Dans la boîte de dialogue Créer un paramètre, nommez le paramètre spatial.
3. Ouvrez le menu déroulant Type de données et sélectionnez Spatiales.  
      
    ![Menu déroulant Type de données dans la boîte de dialogue pour créer des paramètres avec le type Spatiales en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialtype_parameter.png)
4. Sous Valeurs autorisées, sélectionnez Tout ou Liste.  
    Sélectionnez Liste pour inscrire automatiquement les valeurs en utilisant le format WKT ou à partir d’un champ. Pour les paramètres de domaine de la liste, nous vous recommandons d’utiliser un alias pour nommer votre paramètre. Par exemple, au lieu de nommer votre paramètre spatial POINT(-73.9856 40.7484079), nommez-le Empire State Building. Un alias peut être utilisé uniquement pour les paramètres de domaine de la liste.
5. Ouvrez le menu déroulant à côté de Ajouter des valeurs depuis et sélectionnez un champ. Vous pouvez également saisir les valeurs WKT directement dans la grille.
6. Sélectionnez OK.

Le paramètre spatial apparaît au bas du volet Données, dans la section Paramètres.

### Visualiser votre paramètre spatial

Pour visualiser le paramètre spatial, utilisez-le dans un calcul.

1. Sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul qui s’ouvre, nommez le champ calculé.
3. Dans l’éditeur de calcul, faites glisser votre paramètre et déposez-le dans la formule.
4. Sélectionnez OK.

Le nouveau champ calculé est ajouté au volet Données. Il y a un symbole « = » devant l’icône de type de données pour montrer qu’il s’agit d’un champ calculé. Vous pouvez maintenant visualiser votre paramètre en le déposant sur une couche de carte ou en double-cliquant sur la pile.

Vous pouvez modifier les valeurs des paramètres en utilisant une commande de paramètre, une action de paramètre ou un paramètre dynamique.

### Afficher une commande de paramètre spatial dans la visualisation

Une commande de paramètre est une fiche de feuille de calcul qui modifie la valeur du paramètre. Elles sont similaires aux fiches filtre, car elles contiennent des commandes qui modifient la vue.

Pour afficher la commande du paramètre spatial, faites un clic droit (Ctrl-clic sur Mac) sur le paramètre dans le volet Données, puis sélectionnez Afficher le paramètre.  
  
![Menu contextuel des paramètres avec l’option Afficher le paramètre en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/parameter_save.png)  

La commande de paramètre spatial peut être utilisée de plusieurs manières différentes. En tant que commande de saisie, vous pouvez saisir WKT pour définir la valeur de votre paramètre, ou vous pouvez saisir l’alias du paramètre. Vous pouvez également utiliser des commandes de liste ou de liste déroulante pour afficher votre paramètre spatial.

Pour en savoir plus sur les paramètres et comment les utiliser, consultez [Créer un paramètre](https://help.tableau.com/current/pro/desktop/fr-ca/parameters_create.htm).

## Opérateurs spatiaux

À partir de la version 24.3 de Tableau, vous pouvez utiliser des opérateurs spatiaux dans un calcul.

Pour en savoir plus sur les champs calculés et comment les utiliser, consultez [Créer un champ calculé simple dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_formulas.htm).

### Créer un champ calculé à l’aide d’un opérateur spatial

1. Dans une feuille de calcul dans Tableau, sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul qui s’ouvre, nommez le champ calculé.
3. Dans l’éditeur de calcul, utilisez un opérateur spatial dans la formule.
    
    Par exemple : UNION(\[Géométrie\])
4. Sélectionnez OK.

Le nouveau champ calculé est ajouté au volet Données avec l’icône ![Signe d’égalité et icône de globe pour indiquer un champ calculé contenant un opérateur spatial.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spatialcalculatedfieldlogo_28x15.png) précédant l’icône du type de données pour indiquer qu’il s’agit d’un champ calculé utilisé avec un opérateur spatial.

### Opérateurs spatiaux disponibles dans Tableau

#### DIFFÉRENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule les parties des zones géographiques restantes lorsque toutes les zones géographiques du deuxième argument sont extraites du premier argument dans des zones qui se chevauchent. Rejette les zones géographiques du deuxième argument dans les zones qui ne se chevauchent pas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/spatialoperator_difference.png" alt="Diagramme de Venn avec uniquement le côté gauche rempli et pas le milieu, à côté de deux&nbsp;zones géographiques montrant uniquement la différence entre les deux."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule et renvoie les parties des zones géographiques du deuxième argument qui chevauchent les zones géographiques du premier argument.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule toutes les parties des zones géographiques du deuxième argument qui chevauchent les zones géographiques du premier argument et rejette des deux arguments. Renvoie les parties restantes des zones géographiques des deux arguments.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/spatialoperator_symdifference.png" alt="Diagramme de Venn avec partie centrale rejetée à côté d’une carte de deux ensembles de données spatiales avec zone de chevauchement rejetée."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Union monadique (un paramètre) </strong></p><p>Syntaxe&nbsp;: <code>Union (Spatial)</code></p><ul><li><p>Points et chaînes de lignes&nbsp;: renvoie l’entrée d’origine.</p></li><li><p>Polygones&nbsp;: calcule l’union spatiale en fusionnant tous les polygones distincts d’un multipolygone en polygones plus grands aux zones de chevauchement. Renvoie un multipolygone (parfois composé d’un polygone).</p></li></ul><p><strong>Union dyadique (deux paramètres) </strong></p><p>Syntaxe&nbsp;: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Points et chaînes de lignes&nbsp;: combine tous les éléments de chaque type provenant des deux paramètres.</p></li><li><p>Polygones&nbsp;: effectue l’union spatiale en fusionnant tous les polygones des deux paramètres en polygones plus grands aux zones de chevauchement. Renvoie un multipolygone (parfois composé d’un polygone).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/spatialoperator_union.png" alt="Une carte de l’État de Washington avec toutes les villes symbolisées par leur propre polygone à côté d’un contour de l’État de Washington après que l’opérateur spatial d’union a été utilisé dans un champ calculé."></p></td></tr></tbody></table>