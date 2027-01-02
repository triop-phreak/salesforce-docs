---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2b96de3307b1f4c899ccf793a17513b963cdb4f245ef0e71e16cb279b895c12
title: Trier des données dans une visualisation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/sortgroup_sorting_computed_howto.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/sortgroup_sorting_computed_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85f37b571e92c6316dc7050a0ed0617420221540bcd52a03c4c960ad520d6878
description: Sort data in a Tableau visualization using axis, header, or toolbar options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Trier des données dans une visualisation

Vous pouvez trier les données dans Tableau de nombreuses manières.Lors de l’affichage d’une visualisation, les données peuvent être triées à l’aide d’options à un seul clic à partir d’un axe, d’un en-tête ou d’une étiquette de champ.Dans l’environnement de création, les options de tri supplémentaires incluent le tri manuel dans les en-têtes et les légendes, l’utilisation des icônes de tri de la barre d’outils, ou le tri depuis le menu de tri.

> [!TIP]
> 
> **Conseil** : pour explorer par vous-même, téléchargez le [classeur](https:\\mkt.tableau.com\Help\Sorting.twbx) utilisé dans ces exemples (nécessite Tableau Desktop).

## Tri rapide à partir d’un axe, d’un en-tête ou d’une étiquette de champ

Il y a plusieurs façons de trier une visualisation à l’aide de boutons de tri à un seul clic.

Dans tous les cas, **un** clic trie dans l’ordre décroissant, **deux** clics dans l’ordre croissant et **trois** clics effacent le tri.

![Emplacements des icônes de tri dans une visualisation.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_quicksorticons.png)

Icônes de tri affichées sur une étiquette de champ (Teinte), un en-tête (Vert clair) ou un axe (Métrique A)

Le tri se met à jour en cas de changement dans les données sous-jacentes.

### Trier à partir d’un axe

1. Survolez un axe numérique pour faire apparaître l’icône de tri.
2. Cliquez sur l’icône pour trier.

![Trier à partir d’un axe.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_fromaxis.png)

Tri : la couleur est triée à l’intérieur de chaque Teinte par ordre décroissant de Métrique A

Le tri est appliqué à **Couleur** (tri des lignes) sur la base des valeurs de **Métrique A**. S’il existe des dimensions hiérarchiques telles que Teinte > Couleur, le tri est appliqué à la dimension la plus proche.Dans cet exemple, **Couleur** triera à l’intérieur de **Teinte**.Le magenta foncé ne peut pas être trié jusqu’en haut de la visualisation parce qu’il doit rester à l’intérieur du volet de la teinte Violette.

### Trier à partir d’un en-tête

1. Survolez un en-tête pour faire apparaître l’icône de tri.Sinon, vous pouvez cliquer sur un en-tête pour afficher son infobulle, qui inclut des options de tri.
2. Cliquez sur l’icône pour trier.

![Trier à partir d’un en-tête.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_fromheader.png)

Tri : les documents sont classés par ordre décroissant de Métrique B pour Vert.

Ce tri est appliqué à **Matériau** (tri de l’ordre des colonnes Peinture, Tissu et Papier) en fonction des valeurs B pour Vert, puisque cet en-tête a été utilisé pour le tri.

### Trier à partir d’une étiquette de champ

1. Survolez une étiquette de champ pour faire apparaître l’icône de tri.
    
    L’icône de tri pour une étiquette de zone est légèrement différente d’un en-tête ou d’un axe.L’option par défaut est le tri alphabétique, mais il y a aussi un menu vous permettant de choisir le tri par champ dans la vue.
    
    ![Trier à partir d’un menu d’étiquette de champ.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_fieldlabelmenu.png)
2. Cliquez sur l’icône A-Z ![une icône montrant un A empilé sur un Z avec une flèche vers le bas à côté des lettres](/tableau/current/fr-fr/public/desktop/fr-fr/Img/icon_sort_az.png)pour trier par ordre alphabétique.Sinon, cliquez sur le menu pour sélectionner un champ à trier.L’icône affiche alors l’icône de barre et vous pouvez cliquer pour trier.

![Trier à partir d’une étiquette de champ.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_fromfieldlabel.png)

Tri : les teintes sont classées par ordre décroissant selon la Métrique B.

Ici, le tri est appliqué à la dimension la plus extérieure (Teinte) sur la base du total de la Métrique B. (La Métrique B est agrégée pour toutes les couleurs dans chaque teinte et la Teinte est triée selon cette valeur combinée.Par conséquent, Violet vient en premier, puis Vert, et ensuite Bleu.)

### Icônes de tri manquantes

Si les icônes de tri n’apparaissent pas, il se peut que cette fonctionnalité ait été désactivée ou qu’il ne soit pas possible de trier la vue.Les icônes de tri ne sont pas disponibles sur les axes dans les nuages de points ou pour les calculs de table.Par exemple, les nuages de points ne peuvent pas être triés à partir d’un axe numérique parce que la position des repères est entièrement déterminée par les données.

## Options de tri pendant la création

Dans un environnement de création, des options supplémentaires sont disponibles.

### Trier à partir de la barre d’outils

1. Sélectionnez la dimension que vous souhaitez trier.
    
    Si vous ne sélectionnez pas un champ avant le tri, le comportement par défaut consiste à trier la dimension la plus profonde.
2. Choisissez le bouton de tri approprié (croissant ou décroissant) dans la barre d’outils.

![Trier des lignes à partir de la barre d’outils.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_fromtoolbar.gif)

Dans cet exemple, le tri est appliqué à la **Teinte** sauf si le champ **Matériau** est sélectionné avant le tri.Le tri de la barre d’outils s’applique également à la mesure la plus à gauche, en l’occurrence Métrique B. Pour trier par Métrique A, inversez l’ordre des métriques sur l’étagère Colonnes ou utilisez une autre méthode de tri.Cet exemple illustre l’effet du tri par Matériau.La teinte est supprimée de la vue.

### Trier par glisser-déplacer

Pour trier manuellement, sélectionnez un en-tête dans une visualisation ou une légende et faites-le glisser à l’emplacement correct - une ligne noire épaisse indique où déposer l’en-tête.

![Trier dans une légende par glisser-déposer.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_legend.png)

**Remarque** : le tri sur une légende modifie également l’ordre des repères, et non simplement le mode d’affichage de la légende.Ce qui est le plus bas dans la légende devient le repère le plus bas dans la visualisation, c’est-à-dire le plus près de l’axe ou de l’en-tête, ou bien en-dessous dans les nuages de points et autres types de visualisations avec chevauchement éventuel de repères.

### Trier des champs spécifiques dans la visualisation

Tableau utilise la bibliothèque ICU (International Components for Unicode) actuelle pour déterminer l’ordre de tri.Vous pouvez personnaliser le tri à l’aide du menu Trier pour des champs spécifiques.(Le menu Trier n’est pas disponible pour les mesures continues.)

1. Faites un clic droit (Windows) ou Ctrl+clic (Mac) sur le champ que vous souhaitez trier et sélectionnez Trier.
2. Sélectionnez une option Trier par puis configurez son comportement :

- Ordre de la source de données trie les données selon l’ordre de tri des données dans la source de données.En général, pour les sources de données relationnelles, il s’agit d’un ordre de tri naturel.L’ordre de tri naturel est un tri alphabétique où les nombres à plusieurs chiffres sont traités comme un seul caractère.Par exemple, le tri naturel met 2 avant 19 parce que 2 est inférieur à 19, alors que le tri alphabétique met 19 avant 2 parce que 1 est inférieur à 2.
    
    Si vous utilisez une source de données multidimensionnelle de type cube, cet ordre représente l’ordre hiérarchique défini des membres d’une dimension.
- Alphabétique trie les données dans l’ordre alphabétique.Ce tri est sensible à la casse et trie \[A-Z\] avant \[a-z\] et traite les chiffres individuellement (par exemple, 19 vient avant 2).
    
    Pour créer un tri non sensible à la casse, créez un champ calculé à l’aide des fonctions UPPER() ou LOWER() pour supprimer les variations dans la capitalisation.Pour plus d’informations, voir [Fonctions de chaîne](https://help.tableau.com/current/public/desktop/fr-fr/functions_functions_string.htm).
- Champ vous permet de sélectionner la valeur de champ utilisée pour déterminer l’ordre de tri.Le champ n’a pas besoin d’être utilisé dans la visualisation.Vous pouvez aussi sélectionner une agrégation pour le champ de tri.Les options d’agrégation disponibles dépendent du type de champ.
- Manuel vous permet de sélectionner une valeur et de la déplacer à la position souhaitée, soit en la faisant glisser dans la liste, soit en utilisant les flèches à droite.
- Imbriqué vous permet de sélectionner la valeur de champ utilisée pour déterminer l’ordre de tri.Le champ n’a pas besoin d’être utilisé dans la visualisation.Vous pouvez aussi sélectionner une agrégation pour le champ de tri.Les options d’agrégation disponibles dépendent du type de champ.

## Tris imbriqués

Lorsque les valeurs à trier apparaissent dans plusieurs volets, il y a deux façons de les trier : Imbriqué et Non imbriqué (ou comparatif).Dans l’image ci-dessous, les trois valeurs de **Teinte** sont présentes pour les trois **Matériaux**.Le tri imbriqué prend en compte les valeurs indépendamment par volet plutôt qu’en agrégat sur l’ensemble des volets.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Imbriqué</td><td>Non imbriqué</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/sort_nested.png" alt="Un tri imbriqué."></td><td><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/sort_nonested.png" alt="Un tri non imbriqué."></td></tr><tr><td><p>Un tri imbriqué considère chaque panneau indépendamment et trie les lignes par volet.</p><p>Le violet est trié au-dessus du vert pour le tissu et le papier, mais au-dessous du vert pour la peinture.</p></td><td><p>Un tri non imbriqué prend en compte la valeur à travers les volets et a le même ordre de valeurs par volet.</p><p>Le violet est au-dessus du vert pour tous les matériaux parce que, dans l’ensemble, le violet est plus élevé que le vert.</p></td></tr><tr><td>Les tris imbriqués semblent corrects dans le contexte du volet, mais ne transmettent pas les informations agrégées sur la façon dont les valeurs se comparent globalement.</td><td>Les tris non imbriqués peuvent sembler incorrects dans un seul volet, mais ils expriment de manière cohérente la façon dont les valeurs agrégées se comparent globalement.</td></tr><tr><td>Le tri à partir d’un axe génère un tri imbriqué par défaut.</td><td>Le tri à partir d’une étiquette de champ génère un tri non imbriqué par défaut.</td></tr></tbody></table>

**Remarque :** lorsque vous créez un tri imbriqué, le tri se propage lorsque vous descendez dans la hiérarchie des dimensions.Par exemple, un tri imbriqué sur Teinte s’appliquera à Couleur.

Si une dimension a été placée sur la même étagère qu’une mesure, cette mesure aura un axe dans la vue pour chaque valeur de la dimension.L’utilisation de l’icône de tri des axes génère un tri imbriqué spécifique à cette valeur.

![Un tri avec axes imbriqués.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_nestedaxes.png)

Dans ce scénario, un champ supplémentaire est ajouté à la boîte de dialogue du menu de tri pour la dimension imbriquée.Pour arrêter de décomposer le tri par cette valeur, décochez la case Filtrer par.

![Un filtre de tri imbriqué.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_nestedfilterby.png)

## Comprendre les tris « incorrects »

On a tendance à penser qu’une vue est mal triée alors qu’en fait, la logique de tri n’est tout simplement pas claire.Une vue avec un tri imbriqué lorsqu’un tri non imbriqué est attendu (ou vice versa) peut être perçu comme incorrect.Le tri lorsqu’il y a plusieurs volets peut également donner des résultats qui semblent non triés.

Par exemple, cette vue peut sembler non triée alors qu’en fait, elle est triée sur Teinte par la Métrique A.

![Une vue triée par teinte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_incorrect1.png)

Simplifiez la vue pour rendre le tri plus évident.

![Une vue simplifiée triée par teinte.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/sort_incorrect2.png)

Survolez les icônes de tri pour voir la description du tri ou simplifiez temporairement la vue pour mieux comprendre ce qui se passe.

## Effacer les tris

Vous pouvez trier les données de plusieurs zones d’une vue.Parfois, il peut être utile d’effacer tous les tris à la fois.

Pour supprimer le tri sur un champ spécifique, faites un clic droit pour ouvrir le menu et sélectionnez Supprimer le tri.

Pour supprimer tous les tris dans la vue, ouvrez le menu à côté de l’icône de suppression de la feuille dans la barre d’outils et sélectionnez Supprimer les tris.Sinon, dans le menu Feuille de calcul, cliquez sur Supprimer > Tris.

## Supprimer la possibilité de trier

En tant qu’auteur, vous pouvez désactiver les icônes de tri dans le contenu publié.Cette option peut être utile pour préserver le tri de la visualisation au fur et à mesure que vous la créez.Naviguez jusqu’au menu Feuille de travail et désélectionnez l’option Afficher les commandes de tri.Les icônes de tri n’apparaissent pas lorsqu’un consommateur de la vue survole un axe, un en-tête ou une étiquette de champ.

Le masquage des étiquettes de champs, des en-têtes ou de l’axe supprime également les icônes de tri.