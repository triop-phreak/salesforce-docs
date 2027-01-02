---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42f3d2c64293d95bb201b58cc474057ae34287f7eceea0f5b66a6fe8c7f61a0d
title: Transformer des valeurs avec des calculs de table
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/calculations_tablecalculations.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 224331d1873ee7197619cbb5c0dc2c838032d775bc1df7d98f41668d8146351a
description: Transform values with table calculations using addressing and partitioning across the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Transformer des valeurs avec des calculs de table

Cet article présente les notions de base des calculs de table et explique comment les créer dans Tableau.

## Qu’est-ce qu’un calcul de table?

  

Un calcul de table est une transformation que vous appliquez aux valeurs d’une visualisation. Un calcul de table est un type de champ calculé spécial qui effectue un calcul sur les données locales de Tableau. Ils sont calculés sur la base des éléments présents dans la visualisation et ne prennent pas en considération les mesures ou les dimensions qui sont exclues de la visualisation.

Vous pouvez utiliser les calculs de table à diverses fins, et notamment :

- Transformer des valeurs en classements
- Transformer des valeurs de manière à afficher des totaux cumulés
- Transformer des valeurs de manière à afficher un pourcentage du total

Pour toute visualisation Tableau, une table virtuelle est déterminée par les dimensions dans la vue. Cette table n’est pas la même que les tables dans votre source de données. Plus spécifiquement, la table virtuelle est déterminée par les dimensions dans le niveau de détail, ce qui désigne les dimensions sur toute étagère ou fiche dans une feuille de calcul Tableau :

![Les étagères et les sections de visualisation liées aux expressions LOD sont mises en surbrillance dans un tableau de bord Tableau vide. Les zones en surbrillance sont les pages, les colonnes, les lignes, la zone de la feuille et les repères suivants de la fiche Repères : couleur, taille, étiquette, détail et chemin.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/calculations_lod_shelves.png)

## Notions de base : Adressage et partitionnement

Lorsque vous ajoutez un calcul de table, vous devez utiliser toutes les dimensions du niveau de détail pour le partitionnement (portée) ou pour l’adressage (direction) .

Les dimensions qui définissent comment regrouper le calcul (la portée des données à laquelle il s’applique) sont appelées des **champs de partitionnement**. La calcul de table est effectué séparément au sein de chaque partition.

Les dimensions restantes, sur lesquelles le calcul de table est effectué, sont appelées des **champs d’adressage** et déterminent la direction du calcul.

Les champs de partitionnement décomposent la vue en plusieurs sous-vues (ou sous-tables), puis le calcul de table est appliqué aux repères dans chaque partition de ce type. La direction de déplacement du calcul (par exemple pour le calcul d’une somme cumulée ou le calcul de la différence entre des valeurs) est déterminée par les champs d’adressage. Ainsi, lorsque vous organisez les champs dans la section Dimensions spécifiques de la boîte de dialogue Calcul de table du haut vers le bas, vous spécifiez la direction dans laquelle le calcul se déplace à travers les différents repères de la partition.

Lorsque vous ajoutez un calcul de table à l’aide des options Calculer au moyen de, Tableau identifie automatiquement certaines dimensions comme adressage et d’autres comme partitionnement, comme résultat de vos sélections. Par contre, lorsque vous utilisez Dimensions spécifiques, c’est à vous de déterminer quelles dimensions sont pour l’adressage et quelles dimensions sont pour le partitionnement.

### Table (horizontale)

Calcul effectué à l’horizontale dans la longueur de la table et redémarré après chaque partition.

Par exemple, dans la table suivante, le calcul est exécuté à l’horizontale sur les colonnes (ANNÉE(Date de commande)) pour chaque ligne (MOIS(Date de commande)).

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations1.png)

### Table (verticale)

Calcul effectué à la verticale dans la longueur de la table et redémarré après chaque partition.

Par exemple, dans la table suivante, le calcul est exécuté à la verticale sur les lignes (MOIS(Date de commande)) pour chaque colonne (ANNÉE(Date de commande)).

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations2.png)

### Table (horizontale puis verticale)

Calcul effectué à l’horizontale dans la longueur de la table puis à la verticale dans la longueur de la table.

Par exemple, dans la table suivante, le calcul est exécuté à l’horizontale sur les colonnes (ANNÉE(Date de commande)), verticalement sur une ligne (MOIS(Date de commande)), puis à nouveau à l’horizontale sur les colonnes de toute la table.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations3.png)

### Table (verticale puis horizontale)

Calcul effectué à la verticale dans la longueur de la table puis à l’horizontale dans la longueur de la table.

Par exemple, dans la table suivante, le calcul est effectué à la verticale sur les lignes (MOIS(Date de commande)), à la verticale sur une colonne (ANNÉE(Date de commande)), puis à nouveau à l’horizontale sur les lignes.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations4.png)

### Volet (vertical)

Calcul effectué dans un volet entier à la verticale.

Par exemple, dans la table suivante, le calcul est effectué à la verticale sur les lignes (MONTH(Date de commande)) pour un seul volet.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations5.png)

### Volet (horizontal puis vertical)

Calcul effectué à l’horizontale sur un volet entier, puis à la verticale sur le volet.

Par exemple, dans la table suivante, le calcul est effectué à la verticale sur les colonnes (ANNÉE(Date de commande)) pour la longueur du volet, à la verticale sur une ligne (MOIS(Date de commande)), puis à nouveau à l’horizontale sur les colonnes pour la longueur du volet.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations6.png)

### Volet (vertical puis horizontal)

Calcul effectué à la verticale sur un volet entier, puis à l’horizontale sur le volet.

Par exemple, dans la table suivante, le calcul est effectué à la verticale sur les lignes (MOIS(Date de commande)) pour la longueur du volet, à l’horizontale sur une colonne (ANNÉE(Date de commande)), puis à nouveau à la verticale sur les colonnes pour la longueur du volet.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations7.png)

### Cellule

Calcule dans une seule cellule.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations8.png)

### Dimensions spécifiques

Calcule uniquement avec les dimensions que vous spécifiez.

Par exemple, dans la visualisation suivante, les dimensions Mois de date de commande et Trimestre de date de commande sont les champs d’adressage (puisqu’ils sont sélectionnés) et Année de la date de commande est le champ de partitionnement (puisqu’il n’est pas sélectionné). Le calcul transforme ainsi la différence d’un mois sur l’autre pour tous les trimestres d’une année. Le calcul recommence pour chaque année.

Notez que si toutes les dimensions sont sélectionnées, toute la table est dans la portée.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations11.png)

#### Au niveau

L’option Au niveau est seulement disponible lorsque vous sélectionnez Dimensions spécifiques dans la boîte de dialogue Calculs de table, et lorsque plusieurs dimensions sont sélectionnées dans le champ immédiatement sous les options Calculer avec (c’est-à-dire quand plus d’une dimension est définie comme champ d’adressage).

Cette option n’est pas disponible lorsque vous définissez un calcul de table au moyen de Calculer avec, parce que ces valeurs établissent des partitions par position. Par contre, avec Dimensions spécifiques, la structure visuelle et le calcul de table n’étant pas nécessairement alignés, l’option Au niveau est disponible pour vous permettre d’affiner votre calcul.

Utilisez ce paramètre pour définir un saut de page (c’est-à-dire un redémarrage du calcul) dans la vue, sur la base d’une dimension particulière. En quoi est-ce différent d’utiliser simplement cette dimension pour le partitionnement? En fait, il s’agit de partitionnement, mais d’un partitionnement par position plutôt que par valeur, c’est-à-dire la manière dont le partitionnement est défini avec les options Calculer avec.

Voici les choix disponibles dans la liste déroulante Au niveau dans l’exemple ci-dessus :

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Le plus détaillé</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Spécifie que le calcul doit être effectué au niveau de la granularité la plus fine. Il s’agit de l’option par défaut.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Trimestre de date de commande</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Spécifie que le calcul doit être effectué au niveau du trimestre.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Mois de date de commande</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Spécifie que le calcul doit être effectué au niveau du mois.</p><p>&nbsp;</p></td></tr></tbody></table>

## Créer un calcul de table

Pour savoir comment créer un calcul de table, suivez les étapes de l’exemple ci-dessous. Pour savoir comment créer des calculs de table rapides, consultez [Calculs de table rapides](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_quick.htm).

### Étape 1 : Créer la visualisation

1. Ouvrez Tableau et connectez-vous à la source de données **Sample - Superstore** enregistrée.
2. Accédez à une nouvelle feuille de calcul.
3. Depuis le volet **Données**, faites glisser Date de la commande vers l’étagère Lignes. La dimension se met à jour à **YEAR(Date de commande)**.
4. Dans l’étagère Lignes, faites un clic droit sur YEAR(Date de commande) et sélectionnez Trimestre.
5. Dans l’étagère Lignes, cliquez sur l’icône + dans TRIMESTRE(Date de commande). **MONTH(Date de commande)** est ajouté à l’étagère.
6. Dans le volet **Données**, sous Dimensions, faites glisser Date de commande vers l’étagère Colonnes. La dimension se met à nouveau à jour à **YEAR(Date de commande)**.
7. Depuis le volet **Données**, faites glisser Ventes vers Texte sur la fiche Repères.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations10.png)

### Étape 2 : Ajouter le calcul de table

1. Dans la fiche Repères, faites un clic droit sur SUM(Ventes) et sélectionnez Ajouter un calcul de table.
2. Dans la boîte de dialogue Calcul de table qui s’affiche, effectuez la procédure suivante :

- Dans **Type de calcul:**, sélectionnez Différence par rapport à.  
    Pour plus d’informations sur les types de calculs de table que vous pouvez utiliser dans Tableau, et la manière dont vous pouvez les configurer, consultez [Types de calculs de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm).
- Dans **Calculer au moyen de**, sélectionnez Table (horizontale). Notez que, lorsque vous sélectionnez comment exécuter le calcul, la visualisation se met à jour avec des indicateurs visuels pour vous guider.  
    Pour plus d’informations sur ces options, consultez la section [Notions de base : Adressage et partitionnement](#Basics).
- Une fois que vous avez terminé, cliquez sur le signe X dans le coin supérieur de la boîte de dialogue Calcul de table pour la fermer.

Le calcul est appliqué aux valeurs de la visualisation.

#### Vérifiez votre travail!

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/table_calculations9.gif)

## Modifier un calcul de table

Pour modifier un calcul de table :

1. Faites un clic droit sur la mesure dans la vue en lui appliquant le calcul de table et sélectionnez Modifier le calcul de table.
2. Dans la boîte de dialogue Calcul de table qui s’affiche, effectuez vos modifications.
3. Une fois que vous avez terminé, cliquez sur le signe X dans le coin supérieur de la boîte de dialogue Calcul de table pour la fermer.

## Supprimer un calcul de table

Pour supprimer un calcul de table :

- Faites un clic droit sur la mesure dans la vue en lui appliquant le calcul de table et sélectionnez Supprimer le calcul de table. Le calcul de table est supprimé de la mesure et la visualisation est mise à jour avec les valeurs d’origine.

## Voir également

[Calculs de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_calculatedfields_understand_types.htm#Table)

[Calculs de table rapides](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_quick.htm)

[Types de calculs de table](https://help.tableau.com/current/public/desktop/fr-ca/calculations_tablecalculations_definebasic_runningtotal.htm)

## Autres articles de cette section