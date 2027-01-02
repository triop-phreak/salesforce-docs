---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0aa68d16e3e090892e9fd74493edfa9deaa1a299aab26352e5ed4645392d843a
title: Utiliser des champs de données dans le volet Données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 287c39e7affc56c731dbbbe0c054752db3d7d6e8c517d169b058a6628befa728
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Utiliser des champs de données dans le volet Données

Tableau affiche les connexions aux sources de données et les champs de données pour le classeur dans le volet Données sur le côté gauche de l’espace de travail.

**Remarque :** pour savoir comment vous lancer dans la création de visualisations, consultez [Prise en main](https://help.tableau.com/current/pro/desktop/fr-ca/gettingstarted_overview.htm). Pour plus d’informations sur les nombreuses manières dont vous pouvez personnaliser les champs dans le volet Données, consultez [Organiser et personnaliser les champs du volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm) et [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm).

## Sections du volet Données

Lorsque vous vous connectez à vos données et que vous créez la source de données, les connexions et les champs s’affichent sur le côté gauche du classeur dans le volet Données. Pour des informations sur la connexion à des données, consultez [Connexion aux données et préparation des données](https://help.tableau.com/current/pro/desktop/fr-ca/data.htm).

Les connexions de sources de données actuelles sont répertoriées en haut du volet Données. Si plus d’une connexion est disponible, cliquez sur une connexion pour la sélectionner et commencer à travailler avec ces données.

Vous créez des visualisations en ajoutant des champs à la vue depuis le volet Données. Pour plus d’informations, consultez [Commencer à créer une visualisation en faisant glisser des champs vers la vue](https://help.tableau.com/current/pro/desktop/fr-ca/buildmanual_dragging.htm).

Les champs peuvent être organisés par table (Regrouper par table de source de données) ou dossier (Regrouper par dossier). Les dimensions sont affichées au-dessus de la ligne grise, et les mesures sous la ligne grise pour chaque table ou dossier. Dans certains cas, une table ou un dossier peut contenir uniquement des dimensions, ou uniquement des mesures pour commencer.

- Les champs calculés sont répertoriés avec leur champ d’origine, si tous leurs champs d’entrée proviennent de la même table.
- Les ensembles sont répertoriés sous la table avec leur champ d’origine.
- Les paramètres s’appliquent à tout le classeur et sont affichés dans la zone Paramètres.
- Les champs qui n’appartiennent pas à une table spécifique apparaissent dans la zone générale sous les tables. Il s’agit notamment des calculs agrégés, des calculs qui utilisent des champs issus de plusieurs tables, des noms de mesures et des valeurs de mesures.
- Dans la version 2024.2 et les versions ultérieures : les noms des champs apparaissent en gris clair dans le volet Données lorsqu’ils ne sont liés à aucun champ utilisé dans la vue. Vous pouvez toujours utiliser ces champs pour l’analyse dans la visualisation, mais les champs non liés sont évalués différemment des champs liés, dans l’analyse. Vous pourriez constater ce comportement si vous [utilisez une source de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm "Lien vers la rubrique d’aide À propos des modèles de données avec des relations multi-faits").

Sous les connexions de sources de données, dans le volet Données, vous trouverez les champs disponibles dans la source de données sélectionnée. Vous pouvez basculer entre les volets Données et Analyse dans une feuille de calcul. Pour des informations sur le volet Analyse, consultez [Appliquer une analyse avancée à une vue (volet Analyses)](https://help.tableau.com/current/pro/desktop/fr-ca/environ_workspace_analytics_pane.htm).

![Volet de données affichant les connexions aux sources de données et les champs de données du classeur.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_data_pane_allfields.png)

Champs issus d’une source de données à table unique dans le volet Données

Le volet Données inclut :

- **Champs de dimension** - champs contenant des valeurs qualitatives (comme des noms, des dates ou des données géographiques). Vous pouvez utiliser des dimensions pour catégoriser, segmenter et révéler les détails dans vos données. Les dimensions affectent le niveau de détail dans la vue. Il peut s’agir de dates, de noms de clients ou de segments clients.
- **Champs de mesure** - champs contenant des valeurs numériques quantitatives pouvant être mesurées. Vous pouvez leur appliquer des calculs et les agréger. Lorsque vous faites glisser une mesure dans la vue, Tableau applique une agrégation à cette mesure (par défaut). Exemples de mesures : ventes, profit, nombre d’employés, température, fréquence.
    
    Pour plus d’informations sur les dimensions et les mesures, consultez [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm).
- **Champs calculés** - si vos données sous-jacentes n’incluent pas tous les champs dont vous avez besoin pour répondre à vos questions, vous pouvez créer de nouveaux champs dans Tableau en utilisant des calculs. Ces champs sont appelés des « champs calculés » et sont enregistrés comme faisant partie de votre source de données.
    
    Pour plus d’informations sur les champs calculés, consultez [Créer des champs personnalisés avec des calculs](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_calculatedfields.htm).
- **Ensembles** - sous-ensembles de données que vous définissez. Les ensembles sont des champs personnalisés basés sur des dimensions et des critères existants que vous spécifiez. Pour plus d’informations, consultez [Créer des ensembles](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_sets_create.htm).
    
    Les ensembles nommés issus d’un serveur MS Analysis Services ou d’un connecteur de traitement analytique en ligne Teradata apparaissent également dans Tableau dans cette zone du volet Données. Vous pouvez interagir avec ces ensembles nommés de la même manière qu’avec d’autres ensembles personnalisés dans Tableau.
- **Paramètres** - valeurs pouvant être utilisées comme espaces réservés dans des formules, ou pour remplacer des valeurs constantes dans des champs calculés et des filtres. Pour plus d’informations, consultez [Créer des paramètres](https://help.tableau.com/current/pro/desktop/fr-ca/parameters_create.htm).

**Remarque :** Dans les sources de données multidimensionnelles, les champs sont explicitement définis comme des dimensions ou mesures lorsque la base de données est créée. Dans les sources de données relationnelles, Tableau organise automatiquement les champs. Par défaut, les champs contenant du texte, une date ou une valeur booléenne sont des dimensions, tandis que les champs contenant des valeurs numériques sont des mesures.

Par défaut, les noms de champs définis dans la source de données s’affichent dans le volet Données. Vous pouvez renommer des champs et des noms de membres, créer des hiérarchies et organiser les champs en groupes et en dossiers. Pour plus d’informations, consultez [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm), [Organiser et personnaliser les champs du volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm) et [Créer des hiérarchies](https://help.tableau.com/current/pro/desktop/fr-ca/qs_hierarchies.htm)

## Les colonnes deviennent des champs de mesure et de dimension dans la vue

Les sources de données contiennent des champs. Dans les sources de données relationnelles auxquelles vous vous connectez, les champs sont déterminés par les colonnes d’une table ou d’une vue. Chaque champ contient un attribut unique des données, tel que le nom du client, les ventes totales, le type de produit, etc.

Pour les sources de données de type cube (multidimensionnelles), les champs sont déterminés par les dimensions et les mesures d’un cube. Dans Tableau, les sources de données multidimensionnelles sont prises en charge uniquement dans Windows.

Voici un exemple de champs dans une feuille de calcul Excel.

![Exemple de données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/sample_data1.png)

Lorsque vous commencez à créer une visualisation dans une feuille de calcul, ces colonnes sont disponibles en tant que champs dans le volet Données. Pour plus de détails, consultez [Sections du volet Données](#Areas).

Chaque champ est associé à un type de données (que vous pouvez modifier si nécessaire) et à un rôle : dimension discrète, dimension continue, mesure discrète ou mesure continue. Pour plus de détails, consultez [Types de données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_datatypes.htm) et [Dimensions et mesures, Bleu et vert](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles.htm).

Chaque champ inclut également des paramètres par défaut, par exemple une agrégation par défaut. Pour plus de détails, consultez [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm) et [Agrégation de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/calculations_aggregation.htm).

## Champs créés automatiquement par Tableau

Le volet Données peut également contenir plusieurs champs qui ne proviennent pas de vos données d’origine : Noms de mesures et Valeurs de mesures, Nombre d’enregistrements, Latitude et Longitude.

### Noms de mesures et valeurs de mesures

- Le champ Valeurs de mesures contient toutes les mesures de vos données, rassemblées dans un seul champ avec des valeurs continues. Faites glisser les champs de mesures individuelles hors de la fiche Valeurs de mesures pour les supprimer de la vue.
- Le champ Noms de mesures contient tous les noms de toutes les mesures de vos données, rassemblées dans un seul champ avec des valeurs discrètes.

Pour des informations sur l’utilisation des valeurs de mesures et les noms de mesures dans les visualisations, consultez [Valeurs de mesures et noms de mesures](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_understanddatawindow_meavalues.htm).

### Total de tables

Depuis Tableau 2020.2, chaque table d’une source de données dispose d’un champ Total (Count), sous la forme de _NameofTable_(Count). Le champ du total de tables est un champ calculé, généré automatiquement.

COUNT de tables = SUM du nombre d’enregistrements par table

Pour voir le total pour une table, faites glisser le champ Total dans la vue. Pour voir le total pour toutes les tables, sélectionnez le champ Total pour chaque table dans le, puis cliquez sur le tableau de texte dans Montrez-moi.  

Vous ne pouvez pas créer des calculs au-dessus du champ Total d’une table, et il est agrégé seulement.

### Nombre d’enregistrements (avant la version 2020.2)

S’il est utilisé dans une visualisation créée dans une version précédente de Tableau, vous pouvez éventuellement voir un champ « Nombre d’enregistrements ».

Dans les versions de Tableau antérieures à 2020.2, le champ Nombre d’enregistrements est un champ calculé généré automatiquement et défini sur le nombre 1. Ce nombre est associé avec chaque ligne de la source de données. Si vous ajoutez le champ Nombre d’enregistrements à la vue, vous verrez le nombre total de lignes d’une source de données (le nombre d’enregistrements). Vous pouvez utiliser le champ Nombre d’enregistrements pour obtenir les totaux rapides des valeurs de diverses dimensions. L’affichage du nombre d’enregistrements peut vous aider à voir si les jointures de données fonctionnent comme attendu.

### Latitude (générée) et Longitude (générée)

Lorsqu’il identifie des champs comme étant des champs géographiques, Tableau géocode automatiquement les données et ajoute les champs Latitude (générée) et Longitude (générée). Vous pouvez utiliser ces champs pour placer vos données sur des cartes dynamiques. Pour plus d’informations sur la manière d’utiliser ces champs, et les meilleures pratiques de création de cartes dans Tableau, consultez [Cartes et analyse des données géographiques dans Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/maps.htm) [Affecter des rôles géographiques](https://help.tableau.com/current/pro/desktop/fr-ca/maps_geographicroles.htm), [Données de lieux prises en charge par Tableau pour la création de vues de carte](https://help.tableau.com/current/pro/desktop/fr-ca/maps_data.htm),

## Exécuter des tâches courantes dans le volet Données

**Pour sélectionner une connexion de source de données pour l’analyse**, cliquez sur le nom de connexion de la source de données dans le volet Données. Pour plus d’informations, consultez [Naviguer dans les sources de données dans le volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/multipleconnections_navigateconnections.htm).

![Un volet de données affichant la source de données connectée.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environment_datapane_selectds.png)

Pour afficher un menu contextuel pour la source de données, cliquez sur Données dans le menu supérieur, puis cliquez sur la source de données dans la liste. Pour plus d’informations, consultez [Modifier les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/howto_connect.htm).

Pour effectuer des recherches dans des champs du volet Données, cliquez sur l’icône Loupe, puis tapez du texte dans la zone de texte. Pour plus d’informations, consultez [Rechercher des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm#Find).

Pour voir les données sous-jacentes, cliquez sur l’icône Afficher les données en haut du volet Données.

![L’icône Afficher les données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/View_Data_Icon.png)

Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/pro/desktop/fr-ca/inspectdata_viewdata.htm).

![Une fenêtre Afficher les données présentant les données sous-jacentes de la vue.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/environ_workspace_datawindow2.png)

Dans les cas où Tableau mal catégorisé par erreur un champ en tant que dimension ou mesure, vous pouvez le convertir et modifier son rôle.

**Pour convertir une mesure en une dimension**, faites glisser la mesure au-dessus de la ligne grise, là où se trouvent d’autres dimensions, dans le volet **Données**. Pour plus d’informations, consultez [Convertir une mesure en dimension](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_typesandroles_convertdimtomeas.htm).

## Modifier les champs de données en fonction de vos besoins

Lorsque vous faites glisser un champ dans la vue, il aura certains paramètres et caractéristiques par défaut. Vous pouvez personnaliser un champ qui est déjà dans la vue, juste pour cette instance du champ. Vous pouvez aussi modifier ses paramètres dans le volet Données pour que le champ utilise désormais ces paramètres.

Vous pouvez contrôler la définition d’un champ dans la vue, selon la manière dont vous souhaitez utiliser les données de ce champ.

Remarque : pour modifier les paramètres par défaut d’un champ avant de le faire glisser dans la vue, faites un clic droit dessus (Contrôle+clic sur un Mac). Vous pouvez ensuite modifier ces paramètres et propriétés par défaut à partir de son menu contextuel.

Pour plus d’informations sur les nombreuses manières dont vous pouvez personnaliser les champs dans le volet Données, consultez [Organiser et personnaliser les champs du volet Données](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_dwfeatures.htm) et [Modifier les paramètres par défaut des champs](https://help.tableau.com/current/pro/desktop/fr-ca/datafields_fieldproperties.htm).

## Données relationnelles contre données multidimensionnelles

Les volets Données des sources de données relationnelles et des sources de données multidimensionnelles sont illustrés ci-dessous. Les volets des deux sources de données sont quasiment identiques car les champs y sont organisés en dimensions et en mesures. Toutefois, la source de données de multidimensionnelle contient une hiérarchie des dimensions. Par exemple, la dimension Employee du volet Données multidimensionnelles contient des membres hiérarchiques tels que Manager Name et Employee Dept.

Les sources de données relationnelles n’ont pas de hiérarchies intégrées. Toutefois, elles possèdent souvent des dimensions associées dotées d’une hiérarchie inhérente. Par exemple, une source de données peut contenir des champs tels que Pays, État et Ville. Ces champs peuvent être regroupés dans une hiérarchie nommée Emplacement. Vous pouvez regrouper des hiérarchies relationnelles en les faisant glisser et en les déposant dans le volet Données. Pour plus d’informations, consultez [Créer des hiérarchies](https://help.tableau.com/current/pro/desktop/fr-ca/qs_hierarchies.htm).

**Remarque :** Dans Tableau, les sources de données de type cube (multidimensionnelles) sont uniquement prises en charge par Windows.

![Deux volets de données côte à côte. L’un répertorie toutes les dimensions et l’autre affiche les dimensions groupées.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/schema4.png)

Volet Données avec données relationnelles (image de gauche) contre données multidimensionnelles (image de droite)

Vous pouvez développer ou réduire les hiérarchies à la fois dans les volets Données relationnelles et Données multidimensionnelles en cliquant sur la flèche. Vous pouvez masquer le volet Données en cliquant sur le bouton Réduire ![Icône de la fenêtre Comprendre les données, représentée par deux pointes de flèche, l’une pointant vers le haut et l’autre pointant vers le bas.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/datafields_understanddatawindow_relational1.png) situé dans l’angle supérieur droit du volet Données.

Pour en savoir plus sur les sources de données multidimensionnelles, consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm).