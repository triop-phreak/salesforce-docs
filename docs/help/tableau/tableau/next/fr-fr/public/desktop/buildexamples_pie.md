---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74f43bd2e26539f9a5d95e9abfc9c6e36016e981e235be460dc8931ccca62bcd
title: Créer un graphique à secteurs
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-fr/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e493847f66a7fbc5221cd80c85e29eeccdc09ae136f28aaf71b2a3b7aa9321b8
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer un graphique à secteurs

Utilisez des graphiques à secteurs pour afficher les proportions d’un ensemble. Il est recommandé d’utiliser uniquement des graphiques à secteurs avec un petit nombre de tranches.

Les blocs de création de base pour un graphique à secteurs sont les suivants :

- **Type de repère** : Secteur
- **Couleur** : Dimension.
    - Chaque membre de la dimension est représenté comme une tranche ou une part du graphique à secteurs. Essayez d’utiliser une dimension ne comportant pas plus de 5 valeurs uniques.
- **Angle** : Mesure. La propriété **Angle** apparaît sur la fiche Repères lorsque le type de repère est défini sur Secteur.

Pour créer une vue en graphiques à secteurs qui montre la contribution des différentes catégories de produits au profit total, procédez comme suit :

1. Connectez-vous à la source de données Exemple - Hypermarché (si nécessaire, vous pouvez la télécharger à partir de la [page d’échantillons de données Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Faites glisser la mesure Profit vers Colonnes, et la dimension Catégorie vers Lignes.

Tableau agrège la mesure Sales sous forme de somme. Par défaut, Tableau affiche un graphique à barres.

![Graphique à barres du profit par catégorie](/tableau/next/fr-fr/public/desktop/fr-fr/Img/pie_1_10.0.png)5. Cliquez sur Montre-moi dans la barre d’outils, puis sélectionnez le type de graphique à secteurs. Les graphiques à secteurs nécessitent au moins une dimension, et une ou deux mesures. Les champs agrégés, tels que le taux de profit, ne contribuent pas à ces exigences.

![Menu Montre-moi affichant plusieurs types de graphiques](/tableau/next/fr-fr/public/desktop/fr-fr/Img/pie_2.png)

Trois événements se produisent lorsque vous cliquez sur l’icône de secteur dans Montre-moi :

- Le type de repère change en **Secteur**.
- La mesure **Profit**, que vous avez placée sur l’étagère **Colonnes** et agrégée en tant que SUM, se déplace vers les deux propriétés **Taille** et **Angle** sur la fiche Repères.
- La dimension **Catégorie**, que vous avez placée sur l’étagère **Lignes**, se déplace vers la propriété **Couleur** sur la fiche Repères.

![Graphique à secteurs](/tableau/next/fr-fr/public/desktop/fr-fr/Img/pie_3_10.0.png)

Le résultat est un secteur d’assez petite taille. Pour agrandir le graphique :

1. Accédez au menu Ajuster dans la barre d’outils et sélectionnez Vue entière.
2. Cliquez sur la propriété **Taille** dans la fiche Repères et faites glisser le curseur jusqu’à ce que le graphique à secteurs ait la taille souhaitée.

12. Ajoutez des étiquettes en faisant glisser la dimension Catégorie depuis le volet Données vers Étiquette sur la fiche Repères.

![Graphique à secteurs avec des étiquettes de sous-catégorie](/tableau/next/fr-fr/public/desktop/fr-fr/Img/pie_4.png)

**Remarque** : les graphiques à secteurs peuvent également s’utiliser comme repère de cercle dans une visualisation. Pour plus d’informations, consultez [Repère Secteurs](https://help.tableau.com/v0.0/public/desktop/fr-fr/viewparts_marks_marktypes.htm#PieMark).