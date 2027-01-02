---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb6932636483e324e78797f1810339cb834988a812865d068ae2db0d79f4f4bf
title: Créer un graphique à secteurs
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/pro/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-ca/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4b27f079f9a8c93bf654b279c55b2388333fc7773bd2a313178979b5fe8942f
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer un graphique à secteurs

Utilisez des graphiques à secteurs pour afficher les proportions d’un ensemble. Il est recommandé d’utiliser uniquement des graphiques à secteurs avec un nombre réduit de tranches.

Les blocs de création de base pour un graphique à secteurs sont les suivants :

- **Type de repère** : Secteurs
- **Couleur** : Dimension.
    - Chaque membre de la dimension est représenté sous forme de tranche ou de coin dans les secteurs. Essayez d’utiliser une dimension avec plus de 5 valeurs uniques.
- **Angle** : Mesure. La propriété **Angle** apparaît sur la fiche Repères lorsque le type de repère est défini sur Secteurs.

Pour créer une vue en graphiques à secteurs qui montre la manière dont les différentes catégories de produits contribuent au profit total, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger depuis la [Page d’exemple de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la mesure Profit vers Colonnes et faites glisser la dimension Catégorie vers Lignes.

Tableau agrège la mesure Ventes sous forme de somme. Par défaut, Tableau affiche un graphique à barres.

![Graphique à barres du profit par catégorie](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/pie_1_10.0.png)5. Cliquez sur Montrez-moi dans la barre d’outils, puis sélectionnez le type de graphique à secteurs. Les graphiques à secteurs nécessitent au moins une dimension et une ou deux mesures. Les champs agrégés, tels que le taux de profit, ne contribuent pas à ces exigences.

![Menu Montrez-moi affichant plusieurs types de graphiques](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/pie_2.png)

Trois événements se produisent lorsque vous cliquez sur l’icône Secteurs dans « Montrez-moi » :

- Le type de repère change en **Secteurs**.
- La mesure **Profit** que vous avez placée sur l’étagère **Colonnes** et qui a été agrégée en tant que SUM est déplacée vers les propriétés **Taille** et **Angle** sur la fiche Repères.
- La dimension **Catégorie** que vous avez placée sur l’étagère **Lignes** est déplacée vers la propriété **Couleur** sur la fiche Repères.

![Un graphique à secteurs](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/pie_3_10.0.png)

Le résultat est un secteur d’assez petite taille. Pour agrandir le graphique :

1. Accédez au menu Ajuster dans la barre d’outils et sélectionnez Vue entière.
2. Cliquez sur la propriété **Taille** de la fiche Repères et faites glisser le curseur jusqu’à ce que le graphique à secteurs ait la taille souhaitée.

12. Ajoutez des étiquettes en faisant glisser la dimension Catégorie depuis le volet Données vers Étiquette sur la fiche Repères.

![Un graphique à secteurs avec des étiquettes de sous-catégorie](/tableau/next/fr-ca/pro/desktop/fr-ca/Img/pie_4.png)

**Remarque :** Les graphiques à secteurs peuvent également s’utiliser comme type de repère dans une visualisation. Pour plus d’information, consultez [Repère Secteurs](https://help.tableau.com/v0.0/pro/desktop/fr-ca/viewparts_marks_marktypes.htm#PieMark).