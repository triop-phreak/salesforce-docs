---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 836e1b0146fc9cfd95dd56126a253853c2923ce1ef8359a48eae957b4d29a9c0
title: Page Source de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: befd8814cf6b1b9375a76d8ec23a5657ff07967a46eb3d737001ee8a2b28a2df
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Page Source de données

Au cours de l’analyse dans Tableau, vous avez la possibilité de modifier la source de données. Cela peut se faire sur la page de la source de données, vers laquelle Tableau vous dirige une fois que la connexion initiale à vos données a été établie. Vous pouvez également accéder à la page Source de données en sélectionnant l’onglet **Source de données** à partir de n’importe quel emplacement dans le classeur.

La page Source de données contient généralement quatre zones principales : volet gauche, espace de travail, grille de données et grille de métadonnées ou sémantique.

![Une page Source de données dans laquelle sont identifiées les quatre zones principales : volet gauche, espace de travail, grille de données et grille de métadonnées.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_workspace_datasource_page.png)

**A.** [Volet gauche](#Left) : affiche la source de données connectée et les autres informations concernant vos données.

**B.** [Espace de travail](#Canvas) couche logique - l’espace de travail s’ouvre avec la couche logique, où vous pouvez créer des relations entre les tables logiques.

**C.** [Espace de travail](#Canvas) couche physique - double-cliquez sur une table dans la couche logique pour accéder à la couche physique, où vous pouvez ajouter des jointures et des unions entre les tables.

**D.** [Grille de données](#Data) : affiche les 1 000 premières lignes de données contenues dans la source de données Tableau.

**E.** [Grille de métadonnées](#Metadata) : affiche les champs de votre source de données sous forme de lignes.

[Retour en haut](#top)

* * *

## Volet gauche

Le volet gauche de la page Source de données affiche des renseignements sur vos données. Les données auxquelles Tableau Desktop est connecté. Vous pouvez également utiliser le volet gauche pour ajouter d’autres connexions à la source de données et créer des jointures entre bases de données.

- Pour les données basées sur un fichier, le volet gauche affiche le nom du fichier et les classeurs dans le fichier.
- Pour les données relationnelles, le volet gauche affiche le serveur, la base de données ou le schéma, et les tables dans la base de données.
- Pour les données multidimensionnelles, le volet gauche n’apparaît pas.

## Espace de travail

En vous connectant à des sources de données relationnelles et basées sur des fichiers dans Tableau, vous pouvez faire glisser les tables vers la zone de l’espace de travail pour lancer la configuration de votre source de données. L’espace de travail est divisé en deux couches conceptuelles : une couche logique et une couche physique. La couche logique s’affiche par défaut, mettant en évidence les relations entre les tables logiques. Pour accéder à la couche physique, double-cliquez sur une table logique et commencez à créer des jointures et des unions entre les tables dans la couche physique.

Les tables logiques peuvent avoir des descriptions qui apparaissent dans leurs infobulles. Ces infobulles apparaissent uniquement dans l’onglet Source de données.

Pour ajouter une description, sélectionnez une table dans l’espace de travail et cliquez sur l’icône de modification (crayon) à côté de la description dans le volet inférieur.

![l’infobulle d’une table avec une description du champ et une mise en surbrillance autour de la section Description du volet inférieur](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_workspace_datasource_tabledescriptions.png)

Dans la création Web, tous les liens d’une description sont actifs et peuvent être cliqués pour s’ouvrir directement.

**cubes**

Lorsque vous utilisez des sources de données multidimensionnelles, la partie supérieure de la page Source de données affiche les catalogues disponibles, les requêtes et les cubes que vous pouvez utiliser. Ainsi, vous pouvez vous connecter aux données provenant de sources de données multidimensionnelles et les analyser dans Tableau.

### Actualisation de votre source de données

Vous pouvez mettre à jour vos données lorsqu’elles changent, en fonction du type de données auxquelles vous êtes connecté. Par exemple, si vous êtes connecté à un extrait de données, vous pouvez l’actualiser en cliquant sur le bouton **Actualiser** situé à côté de la zone « Connexion » du côté gauche du volet.

Pour plus d’informations sur les options de mise à niveau, consultez [Actualiser des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/refreshing_data.htm).

Pour plus d’informations sur l’actualisation d’extraits de données Tableau, consultez [Actualiser les extraits](https://help.tableau.com/current/pro/desktop/fr-ca/extracting_refresh.htm).

## Grille de données

Pour analyser les champs et les premières lignes de données contenues dans la source de données Tableau, utilisez la grille de données. La grille de données permet d’apporter diverses modifications sémantiques à la source de données Tableau, par exemple trier ou masquer des champs, renommer des champs, créer des calculs et ajouter des alias. Lorsque vous utilisez la couche logique, vous voyez les données spécifiques à la table sélectionnée.

La couche physique affiche les données fusionnées résultant des jointures et des unions. Pour les sources de données de connecteur de données Web et les sources de données basées sur des fichiers et sources de données relationnelles en mode Extrait, la grille permet d’accéder aux données d’extrait, y compris les calculs limités aux extraits.

- Dans la couche logique, vous voyez les données de la table sélectionnée.
- Dans la couche physique, vous voyez les données fusionnées basées sur les jointures et les unions.

Sélectionner des champs

Pour sélectionner plusieurs champs dans la grille, sélectionnez une colonne et faites glisser la souris de façon à sélectionner d’autres colonnes.

Pour sélectionner tous les champs, cliquez sur la zone en haut à gauche de la grille, comme dans cet exemple.

![Un diagramme qui montre où cliquer dans le coin supérieur gauche de la grille pour sélectionner tous les champs.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_workspace_datasource_preview_click.png)

**Remarque :** La grille ne s’affiche pas pour les données multidimensionnelles.

## Grille de métadonnées

La grille de métadonnées affiche les champs dans votre source de données sous la forme de lignes pour que vous puissiez analyser la sémantique de votre source de données Tableau et effectuer les tâches telles que renommer des champs ou masquer plusieurs champs à la fois. Lorsque vous êtes connecté à des données multidimensionnelles ou à des données limitées à des extraits, la grille des métadonnées s’affiche par défaut.