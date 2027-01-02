---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af3b4171677e01cf411f615beecfd4bfd3b1598dcbadb7fcb930aa6d546b0f07
title: Afficher le modèle de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3376a666aaba1525a6cea0086481e8d3b185816d0a98bba2561e592a4dc5c92
description: Use View Data Model to understand the structure of your data source.
---
[Passer au contenu principal](#main-content)

# Utiliser « Afficher le modèle de données » pour comprendre la source de données

La fonctionnalité « Afficher le modèle de données » vous permet de visualiser la structure de votre source de données dans le contexte de la visualisation. Plutôt que de basculer entre une visualisation et l’onglet de la source de données pour vérifier la relation entre les tables, vous pouvez ouvrir une boîte de dialogue dans un onglet de feuille. Comme l’éditeur de calcul, cette boîte de dialogue vous permet d’interagir avec la visualisation lorsqu’elle est ouverte.

## Activer la fonctionnalité « Afficher le modèle de données »

Pour accéder à la boîte de dialogue Afficher le modèle de données, ouvrez le menu Feuille de calcul et sélectionnez Afficher le modèle de données.

- Vous pouvez également utiliser le raccourci clavier Ctrl+Maj+I (Windows) ou Commande+Maj+I (Mac).

Une boîte de dialogue apparaît, affichant le modèle de données de la source de données active comme aide visuelle lors de la création de visualisations.

![Interface utilisateur de l’outil de création de Tableau avec la boîte de dialogue Afficher le modèle de données ouverte](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewdatamodel.png)

## Utiliser Afficher le modèle de données

**Masquer les tables inutilisées**

Lorsque Masquer les tables inutilisées est activé, l’ajout et la suppression de champs dans la visualisation mettront automatiquement à jour le diagramme Afficher le modèle de données. Cette fonctionnalité est particulièrement utile pour [comprendre les relations au niveau du champ dans les sources de données comportant plusieurs tables de base](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Voir de quelle table provient un champ**

Sélectionnez un champ sur une étagère pour que le modèle de données mette en surbrillance sa table native. Dans cette image, le champ **Bus Rider** (Passager) sur l’étagère Couleur provient de la table **Students** (Étudiants), comme l’indique le halo qui entoure cette table.

![](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewdatamodel_indicatedtable.png "Effet de halo autour de la table concernée dans la boîte de dialogue Afficher le modèle de données")

**Lecture seule**

« Afficher le modèle de données » est en lecture seule et ne vous permet pas d’examiner les détails du modèle de données (par exemple, les clauses de relation, les paramètres d’options de performances pour une relation ou la couche physique sous-jacente d’une table). Ces détails ne sont disponibles que dans l’onglet Source de données.

## Compatibilité avec plusieurs sources de données

La fonctionnalité « Afficher le modèle de données » affiche la source de données active. La source de données considérée comme active dépend de la présence ou non d’un champ dans la visualisation.

- **Si l’onglet de la feuille contient au moins un champ utilisé**, la boîte de dialogue affichera toujours cette source de données, quelle que soit la source de données sélectionnée dans le volet Données.
    - Le modèle de données ne peut pas être affiché pour les sources de données multidimensionnelles ou les feuilles de calcul avec une fusion des données active.
- **Si l’onglet Feuille est vide**, la boîte de dialogue de la fonctionnalité Afficher le modèle de données affichera la source de données sélectionnée dans le volet Données. Vous pouvez basculer entre les sources de données pour afficher chaque modèle de données à tour de rôle.
- **S’il existe des couches de carte** impliquant plusieurs sources de données, la couche de carte active détermine quelle source de données est active.

## Masquer les tables inutilisées

Le bouton Masquer les tables inutilisées vous permet de basculer entre un affichage complet de la source de données et un affichage réduit qui montre uniquement les tables utilisées dans la visualisation. Dans ce contexte, _utilisé_ signifie que la table :

- contient un champ dans la visualisation
- est une table directe permettant d’associer les champs utilisés dans la visualisation à partir de tables sans relation directe entre elles.

![la boîte de dialogue de cette fonctionnalité affiche trois tables lorsque seulement deux champs sont utilisés dans la visualisation](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewdatamodel_passthroughtable.png)

Dans ce cas, la visualisation comprend deux champs, l’un de la table Inventaire et l’autre de la table Sous-catégorie. La table Produits apparaît lorsque Masquer les tables inutilisées est activé, car les tables Inventaire et Sous-catégorie sont toutes deux associées à la table Produits, mais pas directement l’une à l’autre. Produits est une table directe et est requise dans le diagramme du modèle de données.

**Remarque** : Le bouton Masquer les tables inutilisées n’est pas disponible pour les feuilles de calcul vierges.