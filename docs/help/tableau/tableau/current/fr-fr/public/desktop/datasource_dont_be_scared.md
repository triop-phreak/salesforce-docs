---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4bbe84d8867239544071f47013f5765e035944adddb49afa01049d408e7f8be4
title: Maîtriser les relations
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/datasource_dont_be_scared.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/datasource_dont_be_scared.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40e5e9b75a3371536043dc0d551fd4dacc60e786625745e82552b359fc2b5fd8
description: Get comfortable with relationships that combine tables without flattening them into one table.
---
[Passer au contenu principal](#main-content)

# Maîtriser les relations

Les nouvelles fonctionnalités de modélisation des données créent des sources de données flexibles construites autour des relations.

Les relations combinent les données de différentes tables en examinant les colonnes (champs) que ces tables ont en commun pour intégrer les informations de chaque table dans l’analyse.

À la différence des jointures ou des unions, les relations constituent une source de données sans aplatir plusieurs tables en une seule table. Pour cette raison, les sources de données reliées savent de quelle table chaque champ est issu. Cela signifie que chaque champ conserve son contexte, ou son niveau de détail. Les sources de données reliées peuvent donc traiter les tables avec une granularité différente sans problèmes de duplication ou de perte de données.

Dans une source de données reliée, les jointures ne sont pas fixées à l’avance. Au lieu de fusionner toutes les données (et d’avoir à travailler avec toutes les données indépendamment de ce que chaque visualisation nécessite), seules les données pertinentes sont combinées, par feuille et selon les besoins. Lorsque vous faites un glisser-déposer, Tableau évalue les relations des champs et des tables pertinents. Ces relations sont utilisées pour écrire des requêtes avec les types de jointure, les agrégations et la manipulation des valeurs null corrects.

Vous pouvez réfléchir à la façon dont les données s’emboîtent et aux questions auxquelles vous voulez répondre, plutôt que sur la façon de combiner les données ou de compenser les artefacts provenant de la source de données.

Les relations ne remplacent pas les précédentes manières de combiner les données : jointures, unions et fusions. Les relations sont plutôt la nouvelle manière flexible de rassembler des données provenant de sources multiples. Les méthodes existantes ne disparaissent pas et sont toujours utiles dans des scénarios spécifiques.

**Remarque** : pour plus d’informations sur le fonctionnement des requêtes relationnelles, consultez ces billets du blog Tableau :

- [Relations, 1ère partie : Présentation des nouvelles fonctionnalités de modélisation des données dans Tableau](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relations, 2ème partie : Conseils et astuces](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relations, 3ème partie : Poser des questions sur plusieurs tables liées](https://www.tableau.com/fr-fr/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Consultez également les podcasts vidéo consacrés aux relations sur le site [Action Analytics](https://action-analytics.com/library/), par exemple [Pourquoi Tableau a-t-il inventé les relations ?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Cliquez sur « Video Podcast » dans [Library](https://action-analytics.com/library/) (Bibliothèque) pour afficher plus de titres.

## Utiliser les relations

Cette rubrique décrit en détail la création d’une source de données reliée et son utilisation pour l’analyse. Si vous souhaitez suivre la procédure, vous pouvez [télécharger l’ensemble de données Bookshop](https://help.tableau.com/current/pro/desktop/fr-fr/bookshop_data.htm). Choisissez Bookshop.xlsx pour que les données brutes démarrent de zéro, ou MinimalBookshop.tdsx pour commencer par les bases de la source de données reliées configurées pour vous.

**Remarque :** les relations sont disponibles partir de Tableau 2020.2.

### Vidéo : Données migrées

Si vous ouvrez un classeur existant depuis une version précédente de Tableau (version 2020.1 ou antérieure) dans Tableau 2020.2 ou ultérieur, il se peut que votre onglet Source de données affiche une table Données migrées.

Plusieurs vidéos sont intégrées dans cette rubrique. Pour votre commodité, une transcription est fournie dans la section à développer sous chaque vidéo.

Transcription vidéo pour Données migrées

Dans un classeur créé avant que les relations soient disponibles (avant la version 2020.2), votre source de données peut sembler différente. S’il y avait des tables liées ou réunies, elles apparaissent sous la forme d’une table logique unique nommée Migrated Data (Données migrées). Double-cliquez pour voir les tables sous-jacentes. Elles sont toujours là, et votre analyse se déroulera toujours comme prévu.

Notez que lorsque vous n’utilisez que la table Données migrées, le volet Données se comporte davantage comme les versions précédentes de Tableau Desktop.

Vous pouvez même relier de nouvelles tables directement à la table Données migrées pour étendre le modèle de données.

Après que vous avez ajouté des relations au modèle de données, le volet Données est mis à jour à la nouvelle disposition, avec les dimensions et les mesures conservées dans chaque table, et la table Données migrées s’affiche sous la forme d’une table unique fusionnée.

### Vidéo : Options de performance

**Remarque** : L’interface de modification des relations présentée dans cette vidéo diffère légèrement de la version actuelle, mais possède les mêmes fonctionnalités.

Transcription vidéo pour Options de performance

Pour toute relation, il existe des options de performance ainsi que des champs connexes. Tableau choisit automatiquement des paramètres par défaut sûrs pour ces options. Toutefois, si vous êtes sûr des caractéristiques de vos données, la modification de ces options peut fournir à Tableau plus d’informations sur la meilleure façon de configurer les jointures automatiques lors de l’analyse. La configuration des options de cardinalité et d’intégrité référentielle fournit à Tableau plus d’informations sur la façon d’optimiser les requêtes.

#### Cardinalité

La cardinalité indique si les enregistrements des champs de liaison sont uniques ou non. Si plusieurs livres peuvent avoir le même auteur, mais que chaque auteur n’est répertorié qu’une seule fois dans la table des auteurs, la cardinalité pour AuthID serait Plusieurs pour les livres et Un pour l’auteur entre ces deux tables. Ce paramètre influe sur la façon dont Tableau gère l’agrégation avant ou après la jointure.

#### Intégrité référentielle

L’intégrité référentielle indique si un enregistrement dans une table est garanti d’avoir une relation dans une autre table. Si chaque livre a un auteur, l’intégrité référentielle est établie entre Livre et Auteur. Si tous les auteurs n’ont pas de livre, il n’y a pas d’intégrité référentielle entre Auteur et Livre. Ce paramètre influe sur la façon dont Tableau choisit un type de jointure et gère les enregistrements sans correspondances.

Pour plus d’informations, voir [Cardinalité et intégrité référentielle](https://help.tableau.com/current/public/desktop/fr-fr/cardinality_and_ri.htm).

## Exemple : Données de l’exemple Bookshop

Nous allons faire une analyse avec cette source de données dans un instant. Parlons maintenant des données.

L’ensemble de données (fictif) concerne les livres, et il est important de prendre en compte la distinction entre un livre et une édition. Un livre est l’œuvre conceptuelle elle-même, avec des attributs tels que le titre, l’auteur et le genre. Il y a aussi les éditions d’un livre, avec des attributs tels qu’un prix et un format (couverture rigide ou livre de poche), qui sont identifiés avec un ISBN. L’édition d’un livre a un éditeur et un nombre de pages, alors qu’un livre peut avoir remporté un prix ou faire partie d’une série.

Vous pouvez suivre l’exemple en téléchargeant [MinimalBookshop.tdsx](https://help.tableau.com/samples/en-us/bookshop/MinimalBookshop.tdsx), ou être aventureux et créer le modèle vous-même depuis [bookshop.xlsx](https://help.tableau.com/samples/en-us/bookshop/Bookshop.xlsx). Notez que vous pouvez masquer de nombreux champs d’identification une fois que les tables sont combinées.

![Un schéma de base de données pour les données de livres.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/Bookshop_schema.png)

### Vidéo : Travailler avec plusieurs tables

**Remarque** : L’interface de modification des relations présentée dans cette vidéo diffère légèrement de la version actuelle, mais possède les mêmes fonctionnalités.

Transcription vidéo Travailler avec plusieurs tables

### Volet Source de données

Avant d’accéder à un onglet de feuille, notez que la grille de données, ci-dessous, affiche seulement les champs d’une table à la fois. Si nous cliquons sur une autre table, nous verrons les données qu’elle contient. Il n’y a pas de vue d’ensemble parce que les données connexes ne sont pas rassemblées avant d’être utilisées dans une analyse. Pour l’instant, les données restent dans chaque table et sont donc affichées par table.

Si nous cliquons sur une table avec une jointure ou une union sous-jacente, nous voyons ces données fusionnées, avec les valeurs null que cela peut impliquer.

### Volet Données

Lorsque nous cliquons sur une feuille, vous remarquerez peut-être que le volet Données semble différent de celui des versions précédentes de Tableau. Au lieu d’une organisation principale basée sur les dimensions et les mesures, il est maintenant axé sur les tables. Chaque table a sa propre ventilation de dimensions et de mesures, indiquée par cette ligne. Il est toujours possible de regrouper par dossiers à la place, si vous préférez.

### Nombre d’enregistrements et Total

Il n’y a pas non plus de champ **Nombre d’enregistrements**. Le concept de nombre d’enregistrements a en effet changé. La source de données ne comporte pas un seul champ Nombre d’enregistrements. Chaque table comporte un champ **Total**, qui peut être considéré comme un champ local de nombre d’enregistrements pour cette table.

Pour avoir une idée du nombre d’enregistrements pour plusieurs tables en même temps, vous pouvez utiliser les options Noms de mesures et Valeurs de mesures ou sélectionner plusieurs fois les champs Total et utiliser Montre-moi pour créer une visualisation.

### Vidéo : Calculs de base

Transcription vidéo pour Calculs de base

Nous pouvons effectuer quelques calculs pour rendre cet ensemble de données un peu plus convivial. Tout d’abord, nous pouvons créer un calcul pour le nom d’auteur complet qui réunit le prénom et le nom de famille. Nous allons créer un calcul appelé **Nom d’auteur** qui est tout simplement un prénom, un espace et un nom de famille. Notez que ce calcul reste dans la table Auteur parce qu’il utilise des champs issus uniquement de cette table.

\[First Name\] + " " + \[Last Name\]

Lorsque nous faisons une vente, le montant des ventes est une combinaison du prix — fixé par l’éditeur et spécifique à l’édition, ou à l’ISBN — et de toute remise au moment de la vente. Ainsi, le calcul **Montant des ventes** sera le prix moins la remise. Notez que nous utilisons la fonction ZN, ou Zero Null, pour gérer les ventes sans remises de manière à ne pas obtenir de valeurs null. Ce calcul accède à la zone partagée au bas du volet Données car il utilise des champs issus de plusieurs tables. Les calculs agrégés accéderont également au bas du volet Données.

\[Price\] \* (1-ZN(\[Discount\]))

### Vidéo : Ensembles et groupes

Transcription vidéo pour Ensembles et groupes

Nous allons créer un ensemble pour les livres de manière à identifier s’ils appartiennent à une série. Dans le volet Données, cliquez avec le bouton droit sur Titre et sélectionnez Créer > Ensemble. Nous allons le nommer **Dans une série**. Dans l’onglet **Condition**, choisissez **Par champ** avec **Nom de la série**, **Total**, en tant que >= 1.

Dans la table Edition, le champ Format est assez détaillé, indiquant également s’il s’agit de marché de masse et de livres de poche du commerce. Parfois, ce détail est utile, mais parfois nous voulons généraliser entre la couverture rigide et le livre de poche. Faites un clic droit sur votre champ **Format** dans le volet Dimensions et sélectionnez Créer > Groupe. Nous allons l’appeler **Couverture**. Faites un Ctrl-Clic pour sélectionner tout sauf Couverture rigide, puis cliquez sur **Groupe**. Le nom du groupe est automatiquement mis en évidence, et nous pouvons l’appeler **Livres de poche**.

Comme avec le calcul du Nom d’auteur, ces éléments que nous venons de créer sont pertinents dans une seule table et restent donc au sein de ces tables dans le volet Données.

## Analyser les données reliées

Comparons la manière dont se déroule l’analyse dans le cas des relations et des jointures. Nous vous recommandons de télécharger le [classeur d’accompagnement](https://help.tableau.com/samples/en-us/bookshop/dontbescaredq2.twbx) plutôt que de poursuivre avec votre propre source de données ci-dessus.

### Question : pour les auteurs avec des livres appartenant à une série, qui a le plus d’événements de tournée de livres ?

### Vidéo : Travailler avec différents niveaux de détails

Transcription de la vidéo

Examinons les auteurs avec lesquels nous allons travailler. À l’aide de la source de données reliée, nous intégrons **Author Name** (Nom de l’auteu) et **Series Name** (Nom de la série) aux lignes.

Étant donné que les sources de données basées sur des relations éliminent les données sans correspondances dans des tables qui ne contiennent que des dimensions, nous nous concentrons sur les données qui sont pertinentes pour nous. Nous pouvons voir qu’il y a sept auteurs, dont deux ont écrit pour deux séries. Si vous ne voulez pas voir que des valeurs correspondantes, vous pouvez restaurer ces valeurs sans correspondances (ce qui ressemble plus à l’ancien comportement) en allant sur le menu Analyse - Disposition de table et en cochant Afficher les lignes vides.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 690px;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Relation</td><td style="font-weight: bold;">Jointure</td></tr><tr><td><p>Utilisation de la source de données reliée&nbsp;:</p><ol><li value="1">Amenez l’ensemble <b>Dans une série </b>depuis la table Book sur l’étagère Filtres. Le paramètre par défaut consiste à filtrer uniquement les membres de l’ensemble.</li><li value="2">Amenez <b>Author Name</b> (Nom de l’auteur) sur Lignes.</li><li value="3">Amenez <b>Book Tour Events</b> (Événements de tournée de livres) sur Colonnes.</li></ol></td><td><p>Utilisation de la source de données liée&nbsp;:</p><ol><li value="1">Amenez l’ensemble <b>Dans une série </b>sur l’étagère Filtres.</li><li value="2">Amenez <b>Author Name</b> (Nom de l’auteur) sur Lignes.</li><li value="3">Amenez <b>Book Tour Events</b> (Événements de tournée de livres) sur Colonnes.</li></ol><p>Nos chiffres ici sont un peu décalés.</p></td></tr></tbody></table>

Pour les données liées, nous savons qu’il y a duplication en raison de la jointure, et nous savons aussi que certains auteurs couvrent des séries. Pour cette raison, nous ne pouvons pas simplement changer l’agrégation sur, par exemple, MIN ou MAX, parce que nous perdons des informations pour les auteurs avec des œuvres en plusieurs séries.

Ce que nous voulons vraiment, c’est le nombre d’événements par série, visualisé par l’auteur. Il s’agit d’un cas classique pour les expressions de niveau de détail (LOD). Nous allons créer un calcul **Événements par série** :

{FIXED \[Series Name\] : MIN (\[Book Tour Events\])}

Notez que le paramètre MIN permet de gérer la duplication des événements pour une seule série.

Maintenant, si nous intégrons ce nouveau champ aux colonnes au lieu du champ d’événements d’origine, nous obtenons les valeurs correctes.

Pour les données basées sur une relation, nous n’avons pas eu besoin de faire tout cela. Les relations sont suffisamment intelligentes pour comprendre le niveau de détail natif et la relation de la table Author avec les tables Book et Info jusqu’à la table Series, et pour lier et agréger correctement la mesure Events avec Author Name, le tout sans avoir à écrire des calculs LOD.

N’ayez donc pas peur d’utiliser une relation pour vos données. Voyez par vous-même ! Vous pouvez [télécharger les données de l’exemple Bookshop](https://help.tableau.com/current/pro/desktop/fr-fr/bookshop_data.htm) ou utiliser vos propres données. Essayez de filtrer, d’utiliser des calculs de table, de créer divers types de graphiques, de configurer des options de performance et de pousser les relations aussi loin que possible.

### Conseils en cas d’utilisation de données reliées

- Utilisez [Afficher les données sous-jacentes](https://help.tableau.com/current/public/desktop/fr-fr/inspectdata_viewdata.htm) pour vérifier les données représentées par un repère.
- Si vous n’êtes pas tenu d’utiliser la jointure (mais vous pourriez être obligé d’y recourir pour diverses [raisons](https://help.tableau.com/current/pro/desktop/fr-fr/relate_tables.htm#features-of-different-options-for-combining-data-relationships-joins-and-blends)), l’utilisation d’une relation offre plus de flexibilité.
- Si vous ne voulez pas voir que des valeurs sans correspondances, vous pouvez restaurer ces valeurs sans correspondances en accédant au menu Analyse > Disposition de table > Afficher des lignes vides.

## Ressources associées

Prêt à vous attaquer aux calculs avec des relations ? Consultez [Maîtriser les calculs dans les relations](https://help.tableau.com/current/public/desktop/fr-fr/datasource_dont_be_scared_calcs.htm).

Prêt à vous lancer dans des analyses complexes avec des relations ? Consultez [Maîtriser les relations en profondeur](https://help.tableau.com/current/public/desktop/fr-fr/datasource_dont_be_scared_deeper.htm).

Pour plus d’informations sur les fondements techniques des relations expliqués par l’équipe de gestion des produits, consultez la série consacrée aux relations sur le blog Tableau.

- [Relations, 1ère partie : Présentation des nouvelles fonctionnalités de modélisation des données dans Tableau](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relations, 2ème partie : Conseils et astuces](https://www.tableau.com/fr-fr/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relations, 3ème partie : Poser des questions sur plusieurs tables liées](https://www.tableau.com/fr-fr/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Consultez également les podcasts vidéo consacrés aux relations sur le site [Action Analytics](https://action-analytics.com/library/), par exemple [Pourquoi Tableau a-t-il inventé les relations ?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Cliquez sur « Video Podcast » dans [Library](https://action-analytics.com/library/) (Bibliothèque) pour afficher plus de titres.

## Autres articles de cette section