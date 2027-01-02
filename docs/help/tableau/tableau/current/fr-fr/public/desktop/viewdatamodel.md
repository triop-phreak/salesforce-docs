---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58e1caa4a052bdaa521450c35d1931a01d91408993f19b519d66a3e32bd0d75f
title: Afficher le modèle de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4902edd11a2a0a5e06c827b29c480bcbd0f7552bd313bd700a8a954dc5bb3ff
description: Use View Data Model to understand the structure of your data source.
---
[Passer au contenu principal](#main-content)

# Utiliser l’option Afficher le modèle de données pour comprendre la source de données

L’option Afficher le modèle de données vous permet de visualiser la structure de votre source de données dans le contexte de la visualisation. Plutôt que de faire l’aller-retour entre une visualisation et l’onglet de la source de données pour vérifier la relation entre les tables, vous pouvez ouvrir une boîte de dialogue depuis un onglet de feuille. Comme l’éditeur de calcul, cette boîte de dialogue vous permet d’interagir avec la visualisation lorsqu’elle est ouverte.

## Activer l’option Afficher le modèle de données

Pour accéder à la boîte de dialogue Afficher le modèle de données, ouvrez le menu Feuille de calcul et sélectionnez Afficher le modèle de données.

- Vous pouvez également utiliser le raccourci clavier Ctrl+Maj+I (Windows) ou Commande+Maj+I (Mac).

Une boîte de dialogue apparaît, affichant le modèle de données de la source de données active comme aide visuelle lors de la création de visualisations.

![L’interface utilisateur de création de Tableau avec la boîte de dialogue Afficher le modèle de données ouverte](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdatamodel.png)

## Utiliser l’option Afficher le modèle de données

**Masquer les table inutilisés**

Lorsque l’option Masquer les tables inutilisées est activée, le diagramme Afficher le modèle de données est automatiquement mis à jour en cas d’ajout et de suppression de champs dans la visualisation. Cette fonction peut être particulièrement utile pour [comprendre les relations au niveau des champs dans les sources de données comportant plusieurs tables de base](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/fr-fr/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Voir de quelle table un champ est issu**

Sélectionnez une pile sur une étagère pour que le modèle de données mette en surbrillance sa table native. Dans cette image, le champ **Bus Rider** sur l’étagère Couleur provient de la table **Students** , comme l’indique la brillance autour de cette table.

![](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdatamodel_indicatedtable.png "Effet de brillance autour de la table concernée dans la boîte de dialogue Afficher le modèle de données")

**Lecture seule**

L’option Afficher le modèle de données est en lecture seule et ne vous permet pas d’inspecter les détails du modèle de données (tels que les clauses de relation ou les paramètres d’options de performances pour une relation, ou encore la couche physique sous-jacente d’une table). Ces détails ne sont disponibles que dans l’onglet Source de données.

## Utiliser plusieurs sources de données

L’option Afficher le modèle de données affiche la source de données active. La source de données considérée comme active varie selon que la visualisation contient un champ ou non.

- **Si l’onglet de la feuille contient au moins un champ utilisé**, la boîte de dialogue affichera toujours cette source de données, quelle que soit la source de données sélectionnée dans le volet Données.
    - Le modèle de données ne peut pas être affiché pour les sources de données multidimensionnelles ou les feuilles de calcul avec fusion des données active.
- **Si l’onglet de la feuille est vide**, la boîte de dialogue de l’option Afficher le modèle de données affichera la source de données sélectionnée dans le volet Données. Vous pouvez basculer entre les sources de données pour afficher chaque modèle de données à tour de rôle.
- **S’il y a des couches de carte** impliquant plusieurs sources de données, la couche de carte active détermine quelle source de données est active.

## Masquer les table inutilisés

Avec le bouton-bascule Masquer les tables inutilisées, vous pouvez basculer entre l’affichage de la source de données entière et une version réduite affichant uniquement les tables utilisées dans la visualisation. Dans ce contexte, _utilisé_ signifie que la table :

- soit comporte un champ dans la visualisation
- soit est une table de transfert servant à relier les champs utilisés dans la visualisation depuis des tables sans relation directe entre elles

![Boîte de dialogue de l’option Afficher le modèle de données affichant trois tables lorsque deux champs seulement sont utilisés dans la visualisation](/tableau/current/fr-fr/public/desktop/fr-fr/Img/viewdatamodel_passthroughtable.png)

Dans ce cas, la visualisation se compose de deux champs, l’un de la table Inventaire et l’autre de la table Sous-catégorie. La table Produits est présente lorsque Masquer les tables inutilisées est activé car les tables Inventaire et Sous-catégorie sont toutes deux liées à la table Produits, mais pas directement l’une à l’autre. La table Produits est une table de transmission, qui est requise dans le diagramme du modèle de données.

**Remarque** : l’option Masquer les tables inutilisées n'est pas disponible pour les feuilles de calcul vierges.