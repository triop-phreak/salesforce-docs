---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01d3524ffd26d985f44dd8953c1ecfb19843a5f7a5971544c485ccbf66763613
title: Paramètres et opérateurs spatiaux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58b86066d156c5da8298e060c90073dac2cd26eefbab4c6f1ede35a8826bb149
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Paramètres et opérateurs spatiaux

## Paramètres spatiaux

Vous pouvez créer un paramètre spatial à utiliser dans les calculs à partir de données spatiales. Vous pouvez charger des paramètres spatiaux à partir d’une source de données ou utiliser un texte connu (fichier WKT, Well-Known Text) pour créer des paramètres spatiaux dans Tableau. Un paramètre spatial peut être un point, un polygone, un multipolygone, une ligne ou une collection homogène de ces différents types. Utilisez les paramètres spatiaux de la même manière que vous utilisez d’autres paramètres dans Tableau, tels que les contrôles de paramètres, les actions de paramètres et les valeurs dynamiques.

À compter de Tableau 25.2, vous pouvez utiliser un paramètre de fenêtre d’affichage de carte dynamique pour définir un paramètre de valeur de données spatiales sur le rectangle qui constitue votre fenêtre d’affichage de carte. Cette fonctionnalité vous permet de créer des visualisations de carte plus interactives et plus réactives. Pour en savoir plus, consultez [Paramètres de la fenêtre d’affichage de carte](https://help.tableau.com/current/pro/desktop/fr-fr/Map_Viewport_Parameters.htm).

**Remarque :** les paramètres spatiaux ne peuvent être créés qu’avec des champs provenant de données spatiales, telles que les coordonnées de latitude et de longitude. Ils ne peuvent pas être créés avec des champs de chaîne de texte. Par exemple, un champ de pays est une chaîne de texte à laquelle un rôle géographique est appliqué, mais il s’agit toujours d’une chaîne de texte.

### Créer un paramètre spatial

Pour créer un paramètre à partir du volet Données :

1. Cliquez sur la flèche déroulante en haut à droite et sélectionnez Créer un paramètre.
    
    Sinon, vous pouvez faire un clic droit sur un champ et sélectionner Créer un paramètre.  
      
    ![Boîte de dialogue Créer un paramètre.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_create.png)
2. Dans la boîte de dialogue Créer un paramètre, nommez votre paramètre spatial.
3. Ouvrez la liste déroulante Type de données et sélectionnez Spatial.  
      
    ![Liste déroulante des types de données dans la boîte de dialogue de création de paramètre avec le type Spatial en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/spatialtype_parameter.png)
4. Sous Valeurs autorisées, sélectionnez Tout ou Liste.  
    Sélectionnez Liste pour renseigner les valeurs à l’aide d’un fichier WKT ou à partir d’un champ. Pour les paramètres de domaine de liste, nous vous recommandons d’utiliser un alias lors de la dénomination de votre paramètre. Par exemple, au lieu de nommer votre paramètre spatial POINT(-73.9856 40.7484079), nommez-le Empire State Building. L’utilisation d’un alias n’est disponible que pour les paramètres de domaine de liste.
5. Ouvrez le menu déroulant à côté de Ajouter des valeurs depuis et sélectionnez un champ. Vous pouvez également saisir les valeurs WKT directement dans la grille.
6. Sélectionnez OK.

Le paramètre spatial apparaît au bas du volet Données sous la section Paramètres.

### Visualiser votre paramètre spatial

Pour visualiser le paramètre spatial, utilisez-le dans un calcul.

1. Sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul qui s’ouvre, donnez un nom au champ calculé.
3. Dans l’éditeur de calcul, faites glisser votre paramètre et déposez-le dans la formule.
4. Sélectionnez OK.

Le nouveau champ calculé est ajouté au volet Données. Un signe = précède l’icône du type de données pour indiquer qu’il s’agit d’un champ calculé. Vous pouvez maintenant visualiser votre paramètre en le déposant sur une couche de carte ou en double-cliquant sur la pile.

Vous pouvez modifier les valeurs des paramètres en utilisant un contrôle de paramètre, une action de paramètre ou un paramètre dynamique.

### Afficher une commande de paramètre spatial dans la visualisation

Une commande de paramètre est une fiche de feuille de calcul qui modifie la valeur du paramètre. Elle s’apparente à une fiche de filtre, car elle contient des commandes qui modifient la vue.

Pour afficher la commande de paramètre, faites un clic droit (Ctrl-clic sur Mac) sur le paramètre dans le volet Données puis sélectionnez Afficher le paramètre.  
  
![Menu contextuel des paramètres avec l’option Afficher le paramètre en surbrillance.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/parameter_save.png)  

La commande des paramètres spatiaux peut être utilisée de plusieurs manières différentes. En tant que contrôle de saisie, vous pouvez saisir WKT pour définir la valeur de votre paramètre, ou vous pouvez saisir l’alias du paramètre. Vous pouvez également utiliser des commandes de liste ou de liste déroulante pour afficher votre paramètre spatial.

Pour en savoir plus sur les paramètres et la manière de les utiliser, consultez [Créer des paramètres](https://help.tableau.com/current/pro/desktop/fr-fr/parameters_create.htm).

## Opérateurs spatiaux

Depuis la version 24.3 de Tableau, vous pouvez utiliser des opérateurs spatiaux dans un calcul.

Pour en savoir plus sur les champs géographiques et la manière de les utiliser, consultez [Créer un champ calculé simple dans Tableau](https://help.tableau.com/current/pro/desktop//fr-fr/calculations_calculatedfields_formulas.htm).

### Créer un champ calculé à l’aide d’un opérateur spatial

1. Dans une feuille de calcul dans Tableau, sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul qui s’ouvre, donnez un nom au champ calculé.
3. Dans l’éditeur de calcul, utilisez un opérateur spatial dans la formule,
    
    par exemple UNION(\[Géométrie\]).
4. Sélectionnez OK.

Le nouveau champ calculé est ajouté au volet Données avec une icône ![Signe égal et icône de globe pour indiquer un champ calculé de type spatial.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/spatialcalculatedfieldlogo_28x15.png)devant l’icône du type de données pour indiquer qu’il s’agit d’un champ calculé utilisé avec un opérateur spatial.

### Opérateurs spatiaux disponibles dans Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule les parties de régions restantes lorsque toutes les régions du deuxième argument sont extraites du premier argument dans des zones qui se chevauchent. Supprime les régions du deuxième argument dans les zones qui ne se chevauchent pas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spatialoperator_difference.png" alt="Diagramme de Venn dont seul le côté gauche est rempli, et non le milieu, à côté de deux zones géographiques montrant uniquement la différence entre les deux."></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule et renvoie les parties des régions du deuxième argument qui chevauchent les régions du premier argument.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Calcule toutes les parties des régions du deuxième argument qui chevauchent les régions du premier argument et les supprime des deux. Renvoie les parties restantes des régions des deux arguments.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spatialoperator_symdifference.png" alt="Diagramme de Venn avec partie centrale supprimée à côté d’une carte de deux ensembles de données spatiales avec zone de chevauchement supprimée."></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Opérateur</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Définition</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>Union monadique (un paramètre) </strong></p><p>Syntaxe&nbsp;: <code>Union (Spatial)</code></p><ul><li><p>Points et chaînes de caractères&nbsp;: renvoie l’entrée d’origine.</p></li><li><p>Polygones&nbsp;: calcule l’union spatiale, en dissolvant tous les polygones distincts d’un multipolygone en polygones plus grands partout où ils se chevauchent. Renvoie un multipolygone (qui est parfois composé d’un seul polygone).</p></li></ul><p><strong>Union dyadique (deux paramètres) </strong></p><p>Syntaxe&nbsp;: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>Points et chaînes de lignes&nbsp;: combine tous les éléments de chaque type à partir des deux paramètres.</p></li><li><p>Polygones&nbsp;: exécute une union spatiale, en dissolvant tous les polygones des deux paramètres en polygones plus grands partout où ils se chevauchent. Renvoie un multipolygone (qui est parfois composé d’un seul polygone).</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Exemple</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/spatialoperator_union.png" alt="Une carte de l’État de Washington avec toutes les villes indiquées par leur propre polygone à côté d’un contour de l’État de Washington après que l’opérateur spatial UNION a été utilisé dans un champ calculé."></p></td></tr></tbody></table>