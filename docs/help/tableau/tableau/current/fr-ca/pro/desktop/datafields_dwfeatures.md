---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f41c831e95f8755c04bf01e231a34a7f47fb9a8846c74167cb290bcf193dff8
title: Organiser et personnaliser les champs du volet Données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/datafields_dwfeatures.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a0680ac00f893ae55951b3939accae9a97b5b2ae3bb4a5999fbe03f574a1528
description: Organize and customize fields in the Data pane using folders, sorting, and search.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Organiser et personnaliser les champs du volet Données

Le volet Données comporte de nombreuses fonctionnalités qui vous permettent d’organiser et de personnaliser la sémantique de votre source de données.

Les options Regrouper et Trier sont uniquement disponibles pour les bases de données relationnelles, et non pour les sources de données multidimensionnelles (cubes).

## Organiser le volet Données

Les sources de données à table unique sont regroupées par défaut par dossier. Les sources de données à plusieurs tables regroupent par défaut les champs en fonction de la table dont ils proviennent.

Le regroupement par dossier vous permet de décider manuellement de l’organisation des champs.

Le regroupement par table permet de rassembler les dimensions et les mesures sous leur table. Cette structure est utile lorsque des champs portant des noms similaires apparaissent dans plusieurs tables.

Quelle que soit la valeur par défaut, vous pouvez basculer entre le regroupement par table de source de données et le regroupement par dossier.

> [!TIP]
> 
> **Conseil** : il est possible de basculer entre le regroupement par dossier ou le regroupement par table à tout moment. Tous les renseignements du dossier sont conservés.

### Regrouper par dossier

Des éléments du volet Données tels que des champs, des paramètres et des ensembles peuvent être regroupés manuellement dans des dossiers.

- Ouvrez le menu du volet Données (sous les sources de données) et sélectionnez **Regrouper par dossier**.

![menu du volet Données ouvert montrant les options Regrouper par et Trier par](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_data_pane_menu.png)

- Ou cliquez avec le bouton droit dans un champ du volet Données et sélectionnez **Regrouper par** > **Couleur**.

![menu du champ ouvert montrant l’option Regrouper par](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_group_by_folder.png)

**Remarque** : De nombreux menus contextuels du volet Données changent en fonction de votre manière d’y accéder. Si le menu ne contient pas ce que vous recherchez, essayez de l’ouvrir d’un autre endroit. Pour y accéder, cliquez avec le bouton droit sur un champ, cliquez avec le bouton droit sur un espace blanc dans le volet Données, ou utilisez le menu déroulant près de la barre de recherche.  
  
Certaines options sont disponibles ou non en fonction d’autres paramètres (comme Créer un dossier).

Avant qu’un dossier ne soit créé, tous les champs sont répertoriés avec les dimensions en haut et les mesures en bas.

### Créer des dossiers

Après avoir défini l’option Regrouper par sur la valeur « Dossier », vous devez créer vos dossiers.

1. Dans le volet Données, sélectionnez les champs que vous souhaitez regrouper et cliquez avec le bouton droit de la souris (ou faites un clic droit dans une zone vide du volet Données).
2. Sélectionnez Dossiers > **Créer un dossier**.
3. Lorsque vous y êtes invité, attribuez un nom au nouveau dossier.

Les dossiers sont triés par ordre alphabétique dans le volet Données. Vous pouvez commencer le nom du dossier par un chiffre pour les faire apparaître dans un ordre spécifique.

### Ajouter des champs aux dossiers

Après avoir créé la structure des dossiers, vous pouvez placer les champs dans les dossiers.

- Faites glisser un champ sur le nom du dossier. Si le dossier est développé, faites glisser le champ dans la zone générale du dossier.

![un dossier en surbrillance et ses champs, dans le volet Données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_drag_to_folder.png)

- Vous pouvez aussi cliquer avec le bouton droit sur un champ et sélectionner **Dossier** > **Ajouter au dossier**, puis choisir le dossier souhaité.

![Menu contextuel développé à partir d’un champ avec, en surbrillance, l’option permettant un ajout au dossier.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_add_to_folder.png)

Les champs ne peuvent apparaître que dans un seul dossier, mais vous pouvez dupliquer (clic droit > Dupliquer) un champ que vous souhaitez faire apparaitre dans plusieurs dossiers.

## Trier les champs dans le volet Données

Qu’ils soient regroupés par table ou par dossier, vous pouvez configurer la manière dont les champs sont triés. Ces options **Trier par** se trouvent également dans le menu du volet Données.

![menu du volet Données ouvert montrant les options Regrouper par et Trier par](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_data_pane_menu.png)

Vous pouvez baser votre tri sur l’une des options suivantes :

- Trier par nom. Répertorie les dimensions et les mesures par ordre alphabétique en fonction des alias de leurs champs.
- Ordre de tri des sources de données. répertorie les dimensions et les mesures dans leur ordre d’affichage dans la source de données sous-jacente.

## Rechercher des champs

Vous pouvez filtrer le volet Données pour n’afficher que certains types de champs. Sélectionnez l’icône Filtrer par en regard du champ de recherche pour afficher la liste cliquable des options : dimensions, mesures, calculs ou champs portant des commentaires. Désactivez le filtre en utilisant le X dans le champ de recherche.

![le menu Filtrer par affichant les quatre options](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_filter_by.png)

### Rechercher un champ

Dans le volet Données, vous pouvez rechercher des éléments tels que des champs, des dossiers ou des hiérarchies.

1. Cliquez dans la barre de recherche en haut du volet Données, sous les sources de données.
2. Lorsque vous tapez dans le champ de recherche, le contenu du volet Données est filtré de manière à afficher les éléments contenant la chaîne que vous avez saisie.

![Volet Données avec texte saisi dans le champ de recherche de filtre.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_field_type_search.png)

4. Utilisez les préfixes **Filtrer par** pour limiter votre recherche à des types de champs spécifiques, par exemple en tapant « D : » avant de rechercher le « nom » pour que seules les dimensions qui contiennent la chaîne « nom » apparaissent.

- **C :** pour les calculs
- **D :** pour les dimensions
- **M :** pour les mesures
- **F :** pour les champs portant des commentaires

## Trouver un champ dans le volet Données

À partir d’un champ dans la vue, vous pouvez facilement localiser ce même champ dans le volet Données. Cette fonction peut être utile lorsque vous devez travailler avec un champ spécifique dans une longue liste de champs, ou lorsque les champs ont des noms similaires.

Pour trouver un champ dans le volet Données :

1. Faites un clic droit sur la pile dans la vue pour ouvrir le menu déroulant
2. Sélectionner **Rechercher dans le volet Données**

Le champ dans le volet Données est mis en surbrillance, comme lorsque vous cliquez dessus.

![le menu déroulant du champ Genre et le même champ mis en surbrillance dans le volet Données](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/inspectdata_find-in-data-pane.png)

## Renommer des champs

Vous pouvez renommer des champs dans le volet Données. Par exemple, renommez un champ appelé Segment de clientèle dans la source de données pour qu’il s’appelle Secteur d’activité dans Tableau. Renommer un champ ne modifie pas le nom du champ dans la source de données sous-jacente. Le changement n’est effectif que dans l’affichage dans Tableau. Le nom de champ modifié est enregistré avec le classeur et il l’est également lorsque vous exportez la source de données. Vous pouvez renommer tout type de champ : dimensions, mesures, ensembles ou paramètres.

### Renommer un champ

1. Cliquez sur un nom de champ dans le volet Données et maintenez le bouton de la souris enfoncé jusqu’à ce que le nom de champ s’affiche dans une zone de modification :
    
    ![Renommez un champ.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/field_rename.gif)
    
    Vous pouvez également appuyer sur F2 ou Ctrl + Entrée pour que le nom du champ devienne modifiable.
2. Saisissez le nouveau nom du champ et appuyez sur Entrée.

Le champ s’affiche avec son nouveau nom dans le volet Données.

### Rétablir le nom de champ par défaut

Pour rétablir le nom d’un champ, cliquez sur le nom de champ dans le volet Données et maintenez le bouton de la souris enfoncé jusqu’à ce que le nom s’affiche dans la zone. À droite du champ de modification, vous verrez une petit flèche circulaire sur laquelle vous pouvez cliquer pour rétablir le nom du champ de la source de données d’origine :

![Renommez un champ.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/field_rename2.gif)

Pour rétablir les noms de plusieurs champs qui se trouvaient dans la source de données d’origine, sélectionnez-les tous, faites un clic droit, puis sélectionnez Réinitialiser les noms.

## Regrouper des champs

Vous regroupez des champs pour créer un produit croisé de membres issus de différentes dimensions. Vous pouvez regrouper des dimensions si vous souhaitez encoder une vue de données à l’aide de plusieurs dimensions.

Pour regrouper les champs, sélectionnez plusieurs dimensions dans le volet Données, puis cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur les champs et sélectionnez Créer > Champ combiné.

**Remarque :** Dans le cas des bases de données cube (multidimensionnelles), vous devez sélectionner des niveaux de différentes hiérarchies. Dans Tableau, les sources de données multidimensionnelles sont prises en charge uniquement dans Windows.

Par exemple, les éléments sélectionnés dans cet exemple permettent de créer un nouveau champ qui comprend les dimensions Catégorie et Sous-catégorie.

![Un menu déroulant où est sélectionnée l’option pour créer un champ combiné.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/Combine_fields_menu.png)

Les deux dimensions sont regroupées en une nouvelle dimension. Le nom du champ est automatiquement créé à partir du nom des champs d’origine. Cliquez avec le bouton droit de la souris (contrôle+clic sur un Mac) sur le nouveau champ et sélectionnez Renommer pour changer le nom.

Lorsque vous utilisez le nouveau champ dans une vue, un en-tête est créé pour chaque regroupement des deux dimensions d’origine. Par exemple, la vue suivante affiche les membres des champs combinés Catégorie et Sous-catégorie.

![Feuille présentant les données de vente par zone géographique et par catégorie de produit.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/groups16.png)

**Remarque :** Pour afficher le nom complet des sources de données multidimensionnelles, cliquez avec le bouton droit de la souris sur un sur le champ combiné dans le volet Données, puis sélectionnez Qualifier le nom des membres.

## Masquer ou afficher des champs

Vous pouvez sélectionner les champs du volet Données à masquer ou à afficher.

- **Pour masquer un champ** : cliquez dessus avec le bouton droit de la souris (contrôle+clic sur un Mac) et sélectionnez Masquer.
- **Pour afficher les champs masqués** : sélectionnez Afficher les champs masqués dans le menu du volet Données. Les champs masqués sont ensuite affichés dans le volet Données avec une icône masquée ![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/mfr_icon_hidden.png "icône masquée").
- **Pour annuler le masquage d’un champ** : affichez les champs masqués, puis cliquez sur l’icône pour annuler le masquage du champ.
- **Pour masquer tous les champs non utilisés** : sélectionnez Masquer tous les champs non utilisés dans le menu du volet Données pour masquer rapidement tous les champs non utilisés dans le classeur.

![flèche déroulante en surbrillance à côté du champ de recherche dans le volet Données, avec le menu développé et l’option Afficher les champs masqués en surbrillance.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/dw_unhide.png)

**Remarque :** Le masquage des champs peut permettre de réduire la taille du fichier d’extrait de données car les champs masqués sont automatiquement exclus de l’extrait.

## Ajouter des champs calculés au volet Données

Vous pouvez créer des champs calculés dans le volet Données. Ces nouveaux champs calculés peuvent être utilisés comme tout autre champ. Sélectionnez Créer un champ calculé dans le menu du volet Données. Vous pouvez également sélectionner Analyse > Créer un champ calculé.

![Créez un champ calculé.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/field_createcalcfield.gif)

## Autres articles de cette section