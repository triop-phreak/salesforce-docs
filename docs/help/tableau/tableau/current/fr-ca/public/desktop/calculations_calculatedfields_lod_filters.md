---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2300c24b3d44adde8b2658d45f6b0d7b61307dde46e4b1e803fc38148816c0f
title: Filtres et expressions LOD
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0d3cea9048e9e71eb5e4ace1257db515744a7eb98eab9fd982b3012f1a12022
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Filtres et expressions LOD

Il existe plusieurs types de filtres différents dans Tableau qui sont exécutés dans l’ordre suivant de haut en bas.

![Une liste de types de filtres comprenant des filtres d’extraits, de sources de données, de contextes, de dimensions, de mesures et de calculs de table. ](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calculations_lod_filters.png)

Le texte de droite montre où les expressions de niveau de détail sont évaluées dans cette séquence.

Les filtres d’extrait (en orange) ne sont pertinents que si vous créez un extrait Tableau à partir d’une source de données. Les filtres de calculs de tables (bleu foncé) sont appliqués après l’exécution des calculs et masquent les repères sans filtrer les données sous-jacentes utilisées dans les calculs.

Si vous connaissez SQL, vous pouvez considérer les filtres de mesure comme équivalant à la clause HAVING dans une requête, et les filtres de dimension comme équivalant à la clause WHERE.

Les calculs FIXED sont appliqués avant les filtres de dimension, de sorte que si vous ne promouvez pas les champs de votre étagère Filtre au rang de [Utiliser des filtres contextuels](https://help.tableau.com/current/public/desktop/fr-ca/filtering_context.htm), ils sont ignorés. Par exemple, supposons que vous ayez le calcul suivant sur une étagère dans une vue, et \[État\] sur une autre étagère :

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Ce calcul vous donnera le ratio des ventes d’un État par rapport aux ventes totales.

Si vous placez ensuite \[État\] sur l’étagère Filtres pour masquer certains des États, le filtre n’affectera que le numérateur du calcul. Dans la mesure où le dénominateur est une expression de niveau de détail FIXED, il continuera de diviser les ventes pour les États qui se trouvent toujours dans la vue par les ventes totales de tous les États, y compris ceux qui ont été éliminés de la vue.

Les expressions de niveau de détail INCLUDE et EXCLUDE sont prises en compte après les filtres de dimension. Ainsi, si vous voulez des filtres à appliquer à votre expression de niveau de détail FIXED et ne voulez pas utiliser de Filtres contextuels, envisagez de les réécrire comme des expressions INCLUDE ou EXCLUDE.