---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f10972b8e2db3da726b0ee2ec854f12513826af14098a7bb5c3ee382908fa78
title: Volet Source de données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30f48b3f51b873711ba982d0bb46b40e51501daac133358b45b642f8c0810b9b
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Volet Source de données

Lors de votre analyse dans Tableau, vous avez la possibilité de modifier la source de données. Vous pouvez le faire depuis le volet Source de données, vers lequel Tableau vous dirige après que vous avez établi la connexion initiale à vos données. Vous pouvez également accéder à ce volet en cliquant sur l’onglet **Source de données** depuis n’importe quel emplacement dans le classeur.

Le volet Source de données contient généralement quatre zones principales : volet gauche, espace de travail, grille de données et grille de métadonnées ou sémantique.

![Un volet Source de données identifiant quatre zones principales : volet gauche, espace de travail, grille de données et grille de métadonnées.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/environ_workspace_datasource_page.png)

**A.** [Volet gauche](#Left) : affiche la source de données connectée et d’autres détails sur vos données.

**B.** [Espace de travail](#Canvas) : couche logique - L’espace de travail s’ouvre avec la couche logique, où vous pouvez créer des relations entre les tables logiques.

**C.** [Espace de travail](#Canvas) : couche physique - Double-cliquez sur une table dans la couche logique pour accéder à la couche physique, où vous pouvez ajouter des jointures et des unions entre les tables.

**D.** [Grille de données](#Data) : affiche les 1 000 premières lignes de données contenues dans la source de données Tableau.

**E.** [Grille de métadonnées](#Metadata) : affiche les champs de votre source de données sous forme de lignes.

[Retour en haut](#top)

* * *

## Volet gauche

La partie gauche du volet Source de données affiche des détails sur vos données, à savoir les données auxquelles Tableau Desktop est connecté. Vous pouvez également utiliser le volet gauche pour ajouter d’autres connexions à la source de données et créer des liaisons entre les bases de données.

- Pour les données basées sur un fichier, le volet gauche affiche le nom ainsi que les classeurs du fichier.
- Pour les données relationnelles, le volet gauche affiche le serveur, la base de données ou le schéma, et les tables de la base de données.
- Pour les données cube (multidimensionnelles), le volet gauche ne s’affiche pas.

## Espace de travail

Lorsque vous vous connectez à des sources de données relationnelles et basées sur des fichiers dans Tableau, vous pouvez faire glisser des tableaux sur la zone de l’espace de travail pour commencer à configurer votre source de données. L’espace de travail comporte deux couches conceptuelles : une couche logique et une couche physique. Par défaut, la couche logique est affichée, présentant les relations entre les tables logiques. Pour accéder à la couche physique, double-cliquez sur une table logique et commencez à créer des jointures et des unions entre les tables dans la couche physique.

Les tables logiques peuvent comporter des descriptions qui apparaissent dans leurs infobulles. Ces infobulles apparaissent uniquement dans l’onglet Source de données.

Pour ajouter une description, sélectionnez une table dans l’espace de travail et cliquez sur l’icône de modification (crayon) à côté de la description dans le volet inférieur.

![Infobulle de table avec une description du champ et une mise en surbrillance autour de la section Description du volet inférieur](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/environ_workspace_datasource_tabledescriptions.png)

Dans la création Web, tous les liens d’une description sont actifs et il suffit de cliquer dessus pour les ouvrir directement.

**Cubes**

Lorsque vous travaillez avec des sources de données multidimensionnelles, la section supérieure du volet Source de données affiche les catalogues, requêtes et cubes disponibles. Vous pouvez ainsi vous connecter aux données de sources multidimensionnelles et les analyser dans Tableau.

### Actualisation de votre source de données

Vous pouvez mettre à jour vos données lorsqu’elles changent, en fonction du type de données auxquelles vous êtes connecté. Par exemple, si vous êtes connecté à un extrait de données, vous pouvez l’actualiser à l’aide du bouton **Actualiser** qui apparaît à côté de la zone Connexion dans la partie gauche du volet.

Pour plus d’informations sur les options de mise à niveau, consultez [Actualiser des sources de données](https://help.tableau.com/current/pro/desktop/fr-fr/refreshing_data.htm).

Pour plus d’informations sur l’actualisation d’extraits de données Tableau, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-fr/extracting_refresh.htm).

## Grille de données

Pour analyser les champs et les premières lignes de données de la source de données Tableau, utilisez la grille de données. La grille de données permet d’apporter des modifications sémantiques à la source de données Tableau, telles que trier ou masquer des champs, renommer des champs, créer des calculs et ajouter des alias. Lorsque vous êtes dans la couche logique, vous pouvez voir les données propres à la table sélectionnée.

La couche physique affiche les données fusionnées résultant des jointures et des unions. Depuis le connecteur Web, les sources de données basées sur des fichiers et sources de données relationnelles en mode Extrait, la grille permet d’accéder aux données d’extrait, y compris les calculs limités aux extraits.

- Dans la couche logique, vous voyez les données de la table sélectionnée.
- Dans la couche physique, vous voyez les données fusionnées basées sur les jointures et les unions.

Sélectionnez des champs.

Pour sélectionner plusieurs champs dans la grille, sélectionnez une colonne et faites glisser la souris de façon à sélectionner d’autres colonnes.

Pour sélectionner tous les champs, cliquez sur la zone en haut à gauche de la grille comme dans cet exemple.

![Un diagramme qui montre où cliquer dans le coin supérieur gauche de la grille pour sélectionner tous les champs.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/environ_workspace_datasource_preview_click.png)

**Remarque :** la grille ne s’affiche pas pour les données multidimensionnelles.

## Grille de métadonnées

La grille de métadonnées affiche les champs de votre source de données sous la forme de lignes pour que vous puissiez procéder à une analyse sémantique et effectuer les tâches telles que renommer des champs ou masquer plusieurs champs à la fois. Lorsque vous êtes connecté à des données de type cube ou à des données limitées à des extraits, la grille de métadonnées s’affiche par défaut.