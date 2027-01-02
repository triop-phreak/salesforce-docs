---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e99f5238ba922cad10f1e038810ea2dd1fd6e8c5cbd1bb556cc4650e8ec5360c
title: Organiser et personnaliser des champs dans le volet Données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/datafields_dwfeatures.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/datafields_dwfeatures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdfd677eeb23938ba007c493a89f390f4cd893f684dcf1880adab19c7ca7e8ab
description: Organize and customize fields in the Data pane using folders, sorting, and search.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Organiser et personnaliser des champs dans le volet Données

Le volet Données comporte de nombreuses fonctionnalités pour vous aider à organiser et personnaliser la sémantique de votre source de données.

Les options de regroupement et de tri sont uniquement disponibles pour les sources de données relationnelles, et non pour les sources de données de type cube (multidimensionnelles).

## Organiser le volet Données

Par défaut, les sources de données de table unique sont regroupées par dossier. Les sources de données à plusieurs tables regroupent par défaut les champs en fonction de la table d’où ils proviennent.

Le regroupement par dossier vous permet de décider manuellement comment organiser les champs.

Le regroupement par table rassemble les dimensions et les mesures sous leur table. Cette structure est utile lorsque des champs portant des noms similaires apparaissent dans plusieurs tables.

Quelle que soit le paramètre par défaut, vous pouvez basculer entre le regroupement par table de source de données et le regroupement par dossier.

> [!TIP]
> 
> **Conseil** : vous pouvez basculer entre le regroupement par dossier ou le regroupement par table à tout moment. Toutes les informations du dossier sont conservées.

### Regroupement par dossier

Il est possible de regrouper dans des dossiers des éléments du volet Données, tels que des champs, des paramètres et des ensembles.

- Ouvrez le menu du volet Données (sous les sources de données) et sélectionnez **Regrouper par dossier**.

![menu du volet Données ouvert affichant les options Regrouper par et Trier par](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_data_pane_menu.png)

- Faites un clic droit sur un champ dans le volet Données, et sélectionnez **Regrouper par** > **Dossier**.

![menu du champ avec l’option Regrouper par](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_group_by_folder.png)

**Remarque** : de nombreux menus contextuels du volet Données changent en fonction de la manière dont vous y accédez. Si le menu ne contient pas ce que vous recherchez, essayez d’ouvrir le menu à partir d’un autre emplacement. Vous pouvez y accéder en faisant un clic droit sur un champ, un clic droit sur un espace blanc dans le volet Données ou encore en utilisant le menu déroulant près de la barre de recherche.  
  
Certaines options n’apparaissent pas ou ne sont pas disponibles selon les autres paramètres (tels que Créer un dossier).

Avant la configuration des dossiers, tous les champs sont répertoriés avec les dimensions en haut et les mesures en bas.

### Créer des dossiers

Après avoir défini l’option Regrouper par sur Dossier, créez vos dossiers.

1. Dans le volet Données, sélectionnez les champs que vous souhaitez regrouper et faites un clic droit (ou un clic droit sur une zone vide du volet Données).
2. Cliquez sur Dossiers > **Créer un dossier**.
3. Lorsque vous y êtes invité, attribuez un nom au nouveau dossier.

Les dossiers servent à organiser les champs par ordre alphabétique dans le volet Données. Vous pouvez commencer le nom du dossier par un nombre pour les forcer à apparaître dans un ordre spécifique.

### Ajouter des champs à des dossiers

Après avoir créé la structure des dossiers, il est temps de placer les champs dans les dossiers.

- Faites glisser un champ au-dessus du nom du dossier. Si le dossier est développé, faites glisser le champ dans la zone générale du dossier.

![un dossier mis en surbrillance et ses champs dans le volet Données](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_drag_to_folder.png)

- Sinon, vous pouvez faire un clic droit sur un champ et sélectionner **Dossier** > **Ajouter au dossier** > puis choisir le dossier souhaité.

![Menu contextuel développé à partir d’un champ, avec mise en surbrillance de l’option Ajouter au dossier.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_add_to_folder.png)

Les champs ne peuvent apparaître que dans un dossier, mais vous pouvez dupliquer un champ (clic droit > Dupliquer) que vous souhaitez rendre disponible dans plusieurs dossiers.

## Trier les champs dans le volet Données

Qu’ils soient regroupés par table ou par dossier, vous pouvez configurer le mode de tri des champs. Les options **Trier par** se trouvent également dans le menu du volet Données.

![menu du volet Données ouvert affichant les options Regrouper par et Trier par](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_data_pane_menu.png)

Vous pouvez baser votre tri sur l’une des options suivantes :

- Trier par nom. Répertorie les dimensions et les mesures par ordre alphabétique en fonction de leurs alias de champ.
- Trier par ordre de la source de données. Répertorie les dimensions et les mesures dans l’ordre qui est le leur dans la source de données sous-jacente.

## Rechercher des champs

Vous pouvez filtrer le volet Données de manière à n’afficher que certains types de champs. Sélectionnez l’icône Filtrer par à côté de la zone de recherche pour afficher la liste cliquable des options : dimensions, mesures, calculs ou champs avec commentaires. Effacez le filtre à l’aide du signe X dans le champ de recherche.

![menu Filtrer par affichant les quatre options](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_filter_by.png)

### Recherche d’un champ

Dans le volet Données, vous pouvez rechercher des éléments tels que des champs, des dossiers ou des hiérarchies.

1. Cliquez dans la barre de recherche en haut du volet Données sous les sources de données.
2. Lorsque vous effectuez une saisie dans la zone de recherche, la recherche filtre le contenu du volet Données de manière à afficher tous les champs, dossiers ou hiérarchies contenant la chaîne que vous avez saisie.

![Volet Données avec texte saisi dans le champ de recherche avec filtre.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_field_type_search.png)

4. Utilisez les préfixes **Filtrer par** pour limiter votre recherche à des types de champs spécifiques, par exemple en tapant « D: » avant de rechercher « nom » pour n’obtenir que les dimensions contenant la chaîne « nom ».

- **C:** pour les calculs
- **D:** pour les dimensions
- **M:** pour les mesures
- **F:** pour les champs avec commentaires

## Trouver un champ dans le volet Données

À partir d’un champ de la vue, vous pouvez facilement localiser ce même champ dans le volet Données. Cette fonction peut être utile lorsque vous recherchez un champ spécifique dans une longue liste de champs ou lorsque des champs portent des noms similaires.

Pour trouver un champ dans le volet Données :

1. Faites un clic droit sur la pile dans la vue pour ouvrir le menu déroulant.
2. Sélectionnez **Rechercher dans le volet Données**.

Le champ du volet Données est mis en surbrillance, tout comme si vous cliquiez dessus.

![Menu déroulant du champ Genre et ce même champ mis en surbrillance dans le volet Données](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/inspectdata_find-in-data-pane.png)

## Renommer des champs

Vous pouvez renommer des champs dans le volet Données. Par exemple, renommez un champ appelé Customer Segment dans la source de données sous Business Segment dans Tableau. Lorsque vous renommez un champ, le nom du champ ne change pas dans la source de données sous-jacente. Le changement affecte seulement ce qui apparaît dans Tableau. Le nom de champ modifié est enregistré avec le classeur et il l’est également lorsque vous exportez la source de données. Vous pouvez renommer tout type de champ : dimensions, mesures, ensembles ou paramètres.

### Renommer un champ

1. Cliquez sur un nom de champ dans le volet Données et maintenez le bouton de la souris enfoncé jusqu’à ce que le nom de champ s’affiche dans une zone de modification :
    
    ![Renommer un champ.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/field_rename.gif)
    
    Vous pouvez également appuyer sur F2 ou Ctrl + Enter pour que le champ devienne modifiable.
2. Saisissez le nouveau nom du champ et appuyez sur Enter.

Le champ affiche le nouveau nom dans le volet Données.

### Rétablir le nom de champ par défaut

Pour rétablir le nom d’un champ, cliquez sur le nom du champ dans le volet Données et maintenez le bouton de la souris enfoncé jusqu’à ce que le nom du champ s’affiche dans la zone. À droite du champ de modification, vous verrez une petit flèche circulaire sur laquelle vous pouvez cliquer pour rétablir le nom du champ de la source de données d’origine :

![Renommer un champ.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/field_rename2.gif)

Pour rétablir les noms de plusieurs champs qui se trouvaient dans la source de données d’origine, sélectionnez-les tous, faites un clic droit, puis choisissez Réinitialiser les noms.

## Regrouper des champs

Vous regroupez des champs pour créer un produit croisé de membres issus de différentes dimensions. Vous pouvez regrouper des dimensions si vous souhaitez encoder une vue de données à l’aide de plusieurs dimensions.

Pour regrouper les champs, sélectionnez plusieurs dimensions dans le volet Données, puis cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur les champs et sélectionnez Créer > Champ combiné.

**Remarque :** Dans le cas des bases de données de type cube (multidimensionnelles), vous devez sélectionner des niveaux de différentes hiérarchies. Dans Tableau, les sources de données de type cube sont prises en charge uniquement dans Windows.

Par exemple, les sélections présentées dans l’exemple permettent de créer un nouveau champ comportant les dimensions Catégorie et Sous-catégorie.

![Un menu déroulant avec sélection de l’option de création d’un champ combiné.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/Combine_fields_menu.png)

Les deux dimensions sont regroupées en une nouvelle dimension. Le nom du champ est automatiquement créé à partir du nom des champs d’origine. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le nouveau champ et sélectionnez Renommer pour changer le nom.

Lorsque vous utilisez le nouveau champ dans une vue, un en-tête est créé pour chaque regroupement des deux dimensions d’origine. Par exemple, la vue ci-dessous affiche les membres des champs combinés Catégorie et Sous-catégorie.

![Feuille affichant les données de vente par région et catégorie de produit.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/groups16.png)

**Remarque :** pour afficher le nom complet des sources de données de type cube, cliquez avec le bouton droit de la souris sur le champ combiné dans le volet Données, puis sélectionnez Qualifier les noms des membres.

## Masquer ou afficher des champs

Vous pouvez sélectionner les champs du volet Données à masquer ou à afficher.

- **Pour masquer un champ** : cliquez dessus avec le bouton droit de la souris (Ctrl+clic sur un Mac) et sélectionnez Masquer.
- **Pour afficher les champs cachés** : sélectionnez Afficher les champs cachés dans le menu du volet Données. Les champs masqués sont ensuite affichés dans le volet Données avec une icône masquée ![](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/mfr_icon_hidden.png "Icône de champ masqué").
- **Pour afficher un champ** : affichez les champs masqués, puis cliquez sur l’icône pour afficher le champ.
- **Pour masquer tous les champs inutilisés** : sélectionnez Masquer tous les champs inutilisés dans le menu du volet Données pour masquer rapidement tous les champs inutilisés dans le classeur.

![flèche déroulante en surbrillance à côté du champ de recherche dans le volet Données, avec le menu développé et l’option Afficher les champs masqués en surbrillance.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/dw_unhide.png)

**Remarque :** Le masquage des champs peut permettre de réduire la taille du fichier d’extrait de données car les champs masqués sont automatiquement exclus de l’extrait.

## Ajouter des champs calculés au volet Données

Vous pouvez créer des champs calculés dans le volet Données. Ces nouveaux champs calculés peuvent être utilisés comme tout autre champ. Sélectionnez Créer un champ calculé dans le menu du volet Données. Vous pouvez également sélectionner Analyse > Créer un champ calculé.

![Créer un champ calculé.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/field_createcalcfield.gif)

## Autres articles de cette section