---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06b62ea456d42d7488c4c140c269665811653c93b5f2cbd5912229135a6b7e6a
title: Meilleures pratiques visuelles
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01d3a73585f1c5a7ea51838891835b43fdc4602182ccc33d7500035846bbd196
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Meilleures pratiques visuelles

Les polices, les couleurs, l’ombrage, l’alignement, les bordures et les lignes de grille dans votre visualisation sont une partie importante de votre analyse et de l’histoire que vous racontez. Les produits Tableau sont conçus pour vous permettre de créer des visuels attrayants reposant par défaut sur de bonnes pratiques. Ainsi, vous n’avez pas à vous préoccuper de détails comme les polices et les couleurs, sauf si vous y tenez.

Si vous voulez personnaliser votre contenu, vous pouvez contrôler quasiment tous les aspects visuels d’une feuille de calcul. Cette rubrique décrit les bonnes pratiques de visualisation et vous donne des conseils en matière de personnalisation, qu’il s’agisse d’optimisation de vos processus de travail ou d’utilisation des infobulles.

## Mettre en forme le contenu du plus grand élément au plus petit

Lorsque vous modifiez l’apparence de votre travail, appliquez le flux de travail « du plus grand au plus petit ». Commencez par les polices et les titres au niveau du classeur, puis passez au niveau de la feuille de calcul. Effectuez la mise en forme des différents éléments en dernier. Un classeur est le plus grand conteneur possible pour les modifications de mise en forme, et effectuer d’abord des modifications au niveau du classeur vous fera gagner du temps.

![Mise en forme au niveau du chemin entre le menu de la barre d’outils de navigation et le menu de mise en forme du classeur.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_workbook1.png)

Voir [Mettre en forme au niveau du classeur](https://help.tableau.com/current/public/desktop/fr-ca/formatting_workbook.htm), [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-ca/formatting_worksheet.htm) et [Mettre en forme le texte et les nombres](https://help.tableau.com/current/public/desktop/fr-ca/formatting_specific.htm) pour plus de détails.

## Changer de couleur pour une raison précise

Pour modifier les couleurs de vos visuels, Tableau vous simplifie la vie : cliquez sur la fiche Couleur, puis sur Modifier les couleurs. Supposons, par exemple, que vous voulez mettre en avant une donnée présentant un intérêt. Vous pouvez utiliser des couleurs neutres mais vives pour mettre en évidence le contenu sur lequel attirer l’attention de vos observateurs. Si vous souhaitez intégrer la charte graphique de la marque de votre entreprise, vous pouvez créer une palette personnalisée. Consultez [Créer des palettes de couleurs personnalisées](https://help.tableau.com/current/public/desktop/fr-ca/formatting_create_custom_colors.htm) pour obtenir la procédure détaillée.

Lorsque vous modifiez les couleurs, prenez en compte les meilleures pratiques suivantes.

#### Champs discrets et palettes de catégories de couleurs

Les champs discrets sont ceux dont les valeurs sont uniques. Les noms de clients en sont un bon exemple. Tableau associe automatiquement les champs discrets à des palettes de _catégories_ dont les couleurs sont conçues pour se distinguer les unes des autres tout en se mariant harmonieusement dans le visuel.

![Le volet Modifier les couleurs vous permet de sélectionner des éléments de données et d’appliquer une palette de couleurs. La couleur violette est sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/color4.png)

#### Modifier les couleurs pour les champs individuels

Une fois que vous avez sélectionné une palette de catégorie, vous pouvez modifier manuellement les couleurs associées à des champs spécifiques.

1. Dans la boîte de dialogue Modifier les couleurs, double-cliquez (Contrôle-Clic sur Mac) sur l’un des champs du panneau Sélectionner un élément de données.
2. La palette de couleurs pour votre système d’exploitation s’ouvre et vous permet de définir une nouvelle couleur pour l’élément sélectionné.

#### Champs continus et palettes quantitatives

Avec les champs continus, les valeurs de champ font partie d’un ensemble (ex. : les ventes sur une certaine durée). Tableau associe automatiquement ces champs à des palettes _quantitatives_ dont les couleurs appartiennent à une même plage. Si les valeurs des champs sont positives, une seule plage de couleurs est préférable :

![L’élément de légende de la somme des ventes montre une gamme de couleurs bleues qui va du bleu clair à l’extrémité inférieure, de 545 $, au bleu foncé à l’extrémité supérieure, à 105 643 $.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/color5.png)

Si les valeurs sont à la fois positives et négatives, choisissez une plage de deux couleurs :

![Volet Modifier les couleurs pour la mesure Profit avec une palette de couleurs automatique sélectionnée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/color6.png)

## Limiter les couleurs

La couleur utilisée correctement peut améliorer l’analyse. Trop de couleurs peut entraîner une surcharge visuelle pour vos utilisateurs et entraver l’analyse. Dans la vue ci-dessous, les barres empilées représentent les abonnements à des téléphones mobiles et la ligne de tendance correspond à l’utilisation Internet sur une période donnée. Dans la première image, les années ont été placées sur l’étagère Couleurs. Remarquez comment il est difficile de distinguer la ligne de tendance parmi toutes les autres couleurs et comment il est facile de repérer la ligne de tendance dans la deuxième image, où il n’y a que deux couleurs.

![Le tableau de bord contient trop de valeurs sur les couleurs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/dashboard_best_practice2.gif)  
Cliquez sur l’image pour le rejouer.

## Utiliser des polices qui optimisent la lisibilité en ligne  

Les polices typeface de Tableau sont conçues pour être jumelées avec des visuels de données et optimisées pour un affichage à de petites tailles. Les visualisations de données de Tableau les utilisent par défaut.

![Un menu affichant différentes polices disponibles au choix dans le menu Police, avec la famille de polices Tableau en surbrillance.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/format_font_best_practices.png)

Si vous devez utiliser une autre police, choisissez-en une qui optimise la lisibilité en ligne, par exemple :

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Renforcer votre message à l’aide d’infobulles  

Les personnes qui consultent votre tableau de bord utiliseront intuitivement leur souris pour explorer les repères, ce qui fera apparaître des info-bulles. Les infobulles apparaissent par défaut sur la plupart des vues et sont un bon moyen de renforcer l’histoire de vos données. Vous pouvez personnaliser les infobulles en sélectionnant Feuille de calcul > Infobulle

Par exemple, voici une infobulle pour une vue sur les vues de page d’un site Web :

![Infobulle sur un graphique en courbes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tooltip_best_practice1.jpg)

Voici un exemple de la manière dont l’infobulle ci-dessus devrait être réécrite et formatée pour mettre en surbrillance ce qui est important pour les personnes regardant cette vue :

![Infobulle sur un graphique en courbes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tooltip_best_practice2.jpg)

Vous pouvez également réécrire vos infobulles pour raconter une petite histoire. Par exemple, voici une infobulle sur le nombre de plateformes pétrolières en Italie.

![Infobulle sur un graphique en courbes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tooltip_best_practice3.jpg)

Dans l’exemple suivant, l’info-bulle est réécrite sous forme de phrase et les éléments clés sont en gras pour attirer l’attention de l’utilisateur.

![Infobulle sur un graphique en courbes.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/tooltip_best_practice4.jpg)

## Pensez aux axes

Par défaut, une plage d’axe dans Tableau s’ajuste automatiquement en fonction des données dans votre visualisation. Le filtrage et d’autres opérations peuvent modifier la plage des axes. Si vous tentez de créer une comparaison spécifique entre deux vues, la modification des plages des axes peut rendre l’analyse difficile pour vos utilisateurs. Si tel est le cas, vous pouvez définir vos axes sur une plage fixe spécifique. Pour des étapes sur la manière de procéder, consultez [Exemples : Utiliser différentes plages des axes (uniforme, indépendante, fixe)](https://help.tableau.com/current/public/desktop/fr-ca/formatting_editaxes.htm#Examples).

Si vous travaillez sur des données dont la plage est très importante, un axe fixe n’est peut-être pas le plus pratique. Si tel est le cas, ajoutez des lignes de grille à votre visualisation. Les lignes de grille peuvent aider vos utilisateurs à rester orientés lorsque l’axe s’ajuste automatiquement. Consultez [Mettre en forme les lignes](https://help.tableau.com/current/public/desktop/fr-ca/formatting_worksheet.htm#Format_lines_) pour plus d’informations.