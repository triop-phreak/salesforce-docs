---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72cf61adb0feab045209e968e9eb3dde8757ea07ea6b8c39c27d51e638b69494
title: Modifier les sources de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a60066b09ffcd5e1206902f3ab594c17cf967e585148dddf7858b983813c0b5
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Modifier les sources de données

Pour améliorer les fonctionnalités de votre classeur, modifiez la source de données qu’il utilise. En modifiant votre source de données, vous pouvez exécuter différentes tâches, comme l’ajout de tables à l’aide d’une jointure. Pour mieux comprendre les tâches d’édition courantes, consultez les ressources suivantes :

- **Ajouter des tables à vos données** : apprenez à [combiner plusieurs tables](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm) dans votre source de données afin d’obtenir une perspective globale et de réaliser des analyses plus éclairées.
- **Se connecter à une requête SQL personnalisée (Tableau Desktop)** : découvrez comment vous [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/public/desktop/fr-ca/customsql.htm) afin de tirer pleinement parti du SQL pour extraire des données et les manipuler en fonction de vos besoins spécifiques.
- **Utiliser une procédure stockée (Tableau Desktop)** : tirez des enseignements de votre [Utiliser une procédure stockée](https://help.tableau.com/current/public/desktop/fr-ca/connect_basic_stored_procedures.htm), qui vous permettent d’exécuter des ensembles prédéfinis d’actions ou de calculs sur vos données.

## Comment modifier la source de données

1. Dans le menu Données de n’importe quelle feuille de calcul, sélectionnez une source de données.
2. Sélectionnez Modifier la source de données.
3. Sur la page Source de données, apportez les modifications souhaitées à la source de données. La table de données est mise à jour avec les données de la nouvelle source de données.

![Connexion à une source de données sur Tableau.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_1.01.png)

  

## Parcourir la grille des données

La page Source de données contient des options pour l’analyse et la visualisation de vos données. L’une d’elle est le tri qui favorise une organisation structurée de vos données. Le tri des colonnes et des lignes permet d’organiser les informations à votre disposition et de les rendre intelligibles.

### Trier par colonne

Le tri par colonne est un moyen simple et efficace de mettre de l’ordre dans vos données. Que vous soyez adepte du tri en fonction de la table ou de la source de données, le processus est simple. La grille permet d’effectuer un tri par colonne en accédant à la liste déroulante Trier les champs et en sélectionnant l’option de tri souhaitée.

![Un menu déroulant affichant les options de tri des sources de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_sort_columns.png)

**Remarque** : Un état de tri Modifié peut se produire lorsque certaines tâches entraînent l’ajout de nouvelles colonnes à la grille.

### Trier les lignes

Pour classer les lignes dans un ordre spécifique, utilisez simplement le bouton de tri. Un simple clic suffit pour trier les lignes par ordre croissant. Cliquez à nouveau sur le bouton de tri pour trier par ordre décroissant. Pour supprimer la sélection, cliquez à nouveau sur le bouton de tri.

![Une liste déroulante de noms de clients, triés dans un ordre alphabétique croissant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_sort_rows.png)

## Modifier ou réinitialiser les noms de champs

Dans Tableau, il est essentiel que les noms de colonnes soient clairs et significatifs afin d’optimiser l’analyse et la visualisation des données.

### Renommer un champ

Pour générer un champ dans Tableau :

1. Repérez le champ dont vous souhaitez modifier le nom.
2. Double-cliquez sur le nom actuel.
3. Entrez le nouveau nom du champ.
4. Appuyez sur Entrée ou cliquez en dehors du champ pour enregistrer les modifications.

![Nom du client trié dans un ordre croissant.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_rename_column.png)

### Réinitialiser les noms

Si vous avez modifié le nom d’un champ et que vous souhaitez revenir au nom d’origine, Tableau propose une option de réinitialisation :

1. Cliquez sur le menu déroulant du champ.
2. Sélectionnez **Réinitialiser le nom**.

Le nom sera réinitialisé à son nom d’origine tel que spécifié dans les données sous-jacentes.

![Un menu déroulant avec l’option Réinitialiser les noms sélectionné.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_reset_name.png)

### Rétablir les modifications de désignation apportées automatiquement

La commande Rétablir permet de réinitialiser les noms de champs qui ont modifiés automatiquement suite aux améliorations de désignation que Tableau a effectuées. Pour plus d’informations, consultez [Comprendre les améliorations de la détection de type et de la désignation des champs](https://help.tableau.com/current/public/desktop/fr-ca/data_clean_adm.htm).

### Créez des calculs.

Les calculs permettent d’effectuer des manipulations de données complexes et d’obtenir de nouveaux aperçus à partir de votre ensemble de données existant. Tableau propose les trois principaux types de calculs suivants :

- Expressions de base
- Expressions de niveau de détail (LOD)
- Calculs de table

Pour obtenir de l’aide sur le choix du calcul à utiliser, consultez [Choisir le type de calcul approprié](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields_understand_which.htm).

Vous pouvez créer des calculs, des groupes ou des compartiments basés sur les champs existants de la source de données. Pour commencer, cliquez sur la flèche déroulante dans la colonne et sélectionnez l’une des options qui s’affiche.

**Remarque** : Si vous créez un calcul agrégé, les valeurs affichées dans la grille ne sont pas utiles tant que le calcul n’est pas utilisé dans le contexte de niveau de détail de la vue.

![Un menu déroulant affiche la sélection choisie pour créer un champ calculé.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_calcs_groups_bins.png)

### Afficher les données extraites

Lorsque vous utilisez le connecteur de données Web, vous pouvez visualiser les données extraites dans la grille, y compris les calculs limités aux extraits tels que MEDIAN. Il convient de noter qu’en mode Extrait, l’ordre des lignes des valeurs dans la source de données peut être différent de l’ordre des lignes en mode En direct.

![Vue montrant les calculs d’extraits pour les ventes de valeur médiane.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/grid_extract.png)

### Copier des valeurs

Pour copier des valeurs dans la grille, procédez comme suit.

1. Sélectionnez les valeurs souhaitées.
2. Faites un clic droit sur les valeurs sélectionnées.
3. Sélectionnez **Copier** dans le menu.

## Examiner votre sémantique

Utilisez la grille des métadonnées dans Tableau pour analyser et modifier la sémantique de votre source de données. La grille permet d’évaluer les colonnes de vos données et leurs types de données respectifs. Vous pouvez effectuer des tâches de gestion courantes, par exemple, renommer, masquer, modifier les types de données et modifier le rôle géographique d’une colonne.

**Remarque :** Il peut arriver que certaines tâches de gestion de la sémantique diffèrent lorsqu’il s’agit de sources de données multidimensionnelles.

### Vue sémantique par défaut

Une fois votre source de données correctement configurée, les renseignements apparaissent dans la grille. En cas de connexion à une source de données multidimensionnelle, les données s’affichent automatiquement. La vue par défaut peut être différente pour d’autres types de sources de données, comme les extraits de données Salesforce ou Tableau.

### Vérifier la sémantique

La grille des métadonnées affiche les colonnes de votre source de données sous forme de lignes, avec des renseignements essentiels sur chaque colonne, notamment le type de données de la colonne, le nom du champ dans Tableau et le nom du champ distant.

### Gérer la sémantique

En fonction du type de données auxquelles vous êtes connecté, vous pouvez effectuer des tâches telles que le masquage simultané de plusieurs colonnes ou le renommage rapide de colonnes.

## Modifier l’emplacement de votre source de données dans un classeur

Lorsque vous utilisez des données de votre classeur, vous pourriez avoir besoin de modifier l’emplacement de votre source de données. Si le nom ou l’emplacement de la source de données a changé, ou si vous souhaitez appliquer votre analyse à une source de données similaire, cette section vous montrera comment rediriger votre classeur vers l’emplacement approprié sans que cela n’affecte vos contenus.

### Modifier l’emplacement d’une source de données

1. Faites un clic droit sur la source de données que vous souhaitez modifier dans le volet Données.
2. Dans le menu, sélectionnez **Modifier la connexion**.
3. La boîte de dialogue Modifier la connexion vous offre deux options :
    - Accédez au nouvel emplacement de la source de données en parcourant le système de fichiers de votre ordinateur.
    - Sélectionnez carrément une nouvelle source de données en cliquant sur le bouton **Parcourir** et en choisissant un autre fichier.
4. Après avoir sélectionné le nouvel emplacement ou la nouvelle source de données, cliquez sur **OK** pour enregistrer les modifications.

![Une fenêtre Tableau affichant une connexion à un fichier Microsoft Excel.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_201.png)

## Remplacer les références d’un champ

Lorsque vous remplacez une source de données, toutes les feuilles de calcul du classeur qui se référaient précédemment à la source de données d’origine se réfèrent désormais à la nouvelle source de données. Toutefois, si la nouvelle source de données ne contient pas les mêmes noms de champs qu’à l’origine, les champs non valides sont marqués d’un point d’exclamation. Pour résoudre ce problème, remplacez les références de ces champs.

Par exemple, supposons que votre classeur soit connecté à une source de données contenant un champ « Nom du client ». Vous remplacez la source de données et l’un de ses noms de champ est « Nom ». Dans ce cas, le champ « Nom du client » s’affichera quand même dans le volet Données, mais il sera marqué comme étant non valide.

Remplacez les références du champ pour le rendre à nouveau valide. Vous pouvez ainsi mapper le champ non valide à un champ valide dans la nouvelle source de données. Ici, mappez « Nom du client » à « Nom ».

![Champs de sources de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_501.png)

### Remplacer les références d’un champ

1. Faites un clic droit (ou Ctrl+clic sur un Mac) sur la champ non valide dans le volet Données.
2. Sélectionnez **Remplacer les références.**
3. Dans la boîte de dialogue Remplacer les références, choisissez un champ de la nouvelle source de données correspondant au champ non valide.

![Menu contextuel du champ avec une option permettant de remplacer les références.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_502.png)

## Renommer la source de données

Lorsque vous établissez une connexion à une source de données dans Tableau Desktop, vous êtes invité à attribuer un nom à la source de données. Ce nom sert à identifier la source de données dans Tableau et peut être utile lorsqu’un même classeur utilise plusieurs sources de données. Il vous permet de suivre les détails spécifiques de chaque connexion.

### Renommer une source de données

1. Accédez au menu Données.
2. Sélectionnez **Renommer.**

En nommant correctement vos connexions, vous pouvez facilement distinguer les différentes sources de données et les gérer efficacement. Vous pouvez également consulter les propriétés d’une connexion en sélectionnant la source de données dans le menu Données, puis **Propriétés**.

![Options Modifier les connexions dans le volet Source de données.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_401.png)

## Dupliquer la source de données(Tableau Desktop)

Il peut arriver que vous souhaitiez apporter des modifications à une source de données, par exemple ajouter des tables, masquer et afficher des champs, ou définir les paramètres par défaut d’un champ. Lorsque vous effectuez ces modifications, cela affecte toutes les feuilles utilisant la source de données. Vous pouvez dupliquer la source de données afin de pouvoir effectuer vos modifications sans affecter les feuilles existantes. Pour dupliquer une source de données dans Tableau Desktop, procédez comme suit :

1. Ouvrez votre classeur dans Tableau Desktop.
2. Accédez au menu Données en haut de l’écran.
3. Sélectionnez la source de données que vous souhaitez dupliquer.
4. Dans le menu déroulant, choisissez **Dupliquer.**

**Remarque :** Après avoir dupliqué une source de données, le nom en double sera accompagné de la mention « copy ». Cela permet de différencier la source originale de la source dupliquée.

![Dupliquer une source de données et la déplacer vers un espace de travail.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/howto_connect_img_301.png)