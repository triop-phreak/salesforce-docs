---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be71ec7a7f4f849da37bc12e4712ed37ce0974221ab928311b83274234d68578
title: Redimensionner les tables et les cellules
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/formatting_resizetable.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/formatting_resizetable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f6a6b5ae3cd5012acaa4d598f6f07c551cea77e9c4d2ca7ff1e76fccda2df2
description: Resize tables, rows, columns, and cells to control how a view displays.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Redimensionner les tables et les cellules

Vous pouvez modifier la taille des lignes, des colonnes et des cellules composant une table. Le meilleur moyen de redimensionner votre table dépend du type de vue et des composants de la table que vous souhaitez redimensionner.

## Utiliser les commandes pour redimensionner les lignes et les colonnes

1. À partir d’une feuille de calcul dans Tableau Desktop, sélectionnez Format \> Taille de la cellule.  
    À partir d’une feuille de calcul dans Tableau Cloud ou Tableau Server, développez le menu Ajuster et sélectionnez Taille de la cellule.  
    ![Menu des options d’ajustement Web.](https://help.tableau.com/current/public/desktop/fr-ca/Resources/Images/Formatting_web_fit_menu.png "Menu Ajuster développé contenant une option pour la taille de la cellule.")
2. Choisissez la commande Plus grand, Plus basse, Plus large ou Moins large. Pour appliquer rapidement ces commandes, consultez [Raccourcis pour le redimensionnement des lignes et des colonnes (Tableau Desktop)](https://help.tableau.com/current/public/desktop/fr-ca/shortcut.htm#Shortcuts_rows_columns).

Par exemple, dans la vue ci-dessous, nous avons utilisé les commandes Plus large et Plus grand pour améliorer la lisibilité de la vue.

![Une table affichant les données de vente segmentées par zone géographique et par trimestre.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/cellsize1.png)

**Remarque :** tous les membres d’un champ donné ont la même largeur et la même hauteur. Vous ne pouvez pas redimensionner des membres de champs individuels.

## Redimensionner manuellement des lignes et des colonnes

Pour redimensionner manuellement la largeur ou la hauteur des axes ou des en-têtes de lignes et de colonnes :

1. Placez votre curseur sur la bordure verticale ou horizontale d’un en-tête ou d’un axe.
2. Lorsque le curseur de redimensionnement apparaît ![Icône de glissement horizontal.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/symbol_horizdrag.png) , cliquez et faites glisser la bordure vers la gauche, la droite, le haut ou le bas.

![Graphique illustrant comment redimensionner manuellement une colonne en faisant glisser la bordure vers la droite ou la gauche.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_manual1.png)

**Remarque** : Dans l’édition Web, les tables contenant trop de données n’affichent pas le curseur de redimensionnement. Pour contourner ce problème et ajuster la taille de la colonne : filtrez les données, par exemple en cliquant avec le bouton droit de la souris et en ne conservant qu’une seule valeur, redimensionnez la colonne comme vous le souhaitez, puis supprimez le filtre.

## Redimensionner l’intégralité d’une table

Vous pouvez agrandir ou réduire la taille de l’intégralité de la table en sélectionnant Plus grosse ou Moins grosse dans le menu Taille de la cellule. Par exemple, pour augmenter la largeur des colonnes et la hauteur des lignes dans la vue ci-dessous, vous pouvez sélectionner Taille de la cellule > Plus grosse. Cette option augmente à la fois la largeur et la hauteur des volets de façon appropriée visuellement. Notez que la taille des en-têtes de lignes augmente horizontalement lorsque vous redimensionnez la table.

## Redimensionner les cellules

Dans Tableau, la cellule est l’élément de base des tables. Pour un tableau texte, la cellule est bien ce que vous pensez. Il s’agit de l’intersection d’une ligne et d’une colonne, là où le texte apparaît.

Toutefois, selon la vue que vous créez, il n’est pas toujours possible ou utile d’identifier la cellule, comme dans le cas d’un nuage de points par exemple.

Il peut être utile de manipuler les cellules pour améliorer votre vue de données lorsque les dimensions sont les champs internes sur les étagères Lignes et Colonnes. Dans ce cas, il existe deux raccourcis que vous pouvez sélectionner dans le menu Format > Taille de la cellule :

- Carré – ajuste la vue afin que la cellule ait des proportions de 1 :1. Cela se traduit par une cellule carrée, ce qui est utile pour les cartes de densité.
- Texte – ajuste la vue afin que la cellule ait des proportions de 3 :1. Cela est utile pour les tableaux texte.

Par exemple, le tableau texte ci-dessous illustre l’application des options Carré et Texte. L’option Texte impose des proportions de 3 :1 et donne lieu à un tableau compact facile à lire.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b>Carré</b></td><td><b>Texte</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/cellsize4.png" alt="Une table affichant les ventes par segment et par année de commande."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/cellsize6.png" alt="Une table qui affiche les données de ventes par segments et par années différents."></td></tr></tbody></table>

La carte de densité ci-dessous a été modifiée en sélectionnant Cellule carrée dans le menu Format > Taille de la cellule. La cellule possède donc des proportions de 1 :1, et la table est compacte et facile à analyser. Vous pouvez également utiliser le curseur Taille sur la fiche Repères pour ajuster la taille de chaque repère.

![Une carte de densité qui affiche les ventes par segments et par trimestres de 2012 à 2015.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/cellsize5.png)

Après avoir modifié la taille de la cellule, vous pouvez utiliser Ctrl+B et Ctrl+Maj+B pour réduire ou agrandir la taille de la table tout en conservant les proportions de la cellule. Sur un Mac, utilisez la combinaison de touches Command-B et Maj-Command-B.