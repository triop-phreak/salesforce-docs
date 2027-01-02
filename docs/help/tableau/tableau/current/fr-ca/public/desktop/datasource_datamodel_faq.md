---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac564021afe4e772247a5068c23c5de8eaf90df881c322944fddf63a20af8401
title: Questions sur les relations, le modèle de données et les sources de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/datasource_datamodel_faq.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42488b35c888e25376a65acf2f1a77a6f59b3a0bf24a068317ddc45eda1f1ce9
description: Answers to common questions about relationships, the data model, and data sources in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Questions sur les relations, le modèle de données et les sources de données

Voici quelques-unes des questions qui ont été soulevées au sujet de la modélisation des données et des relations dans Tableau. Si vous avez une question qui ne figure pas dans cette liste, veuillez la partager avec nous en cliquant sur l’icône bleue **Envoyer des commentaires** en bas à droite de cette page d’aide, (cliquez sur Oui ou Non, ajoutez votre question dans le champ Commentaire, puis cliquez sur Envoyer).

## Relations

### Une relation est-elle juste un autre nom pour une jointure?

Les relations sont une manière dynamique et flexible de combiner les données issues de plusieurs tables pour l’analyse. Une relation décrit comment deux tables logiques indépendantes sont reliées l’une à l’autre, mais ne fusionne pas les tables ensemble ([Qu’est-ce qu’une table logique?](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel.htm)). Lorsqu’une relation est créée entre des tables, celles-ci restent séparées (normalisées), conservant leur niveau de détail natif et leurs domaines individuels. Vous pouvez utiliser des relations pour créer des modèles de données multi-faits ou pour combiner des sources de données publiées.

Vous ne pouvez pas définir un type de jointure pour les relations. Les relations défèrent les jointures au moment et au contexte de l’analyse. Tableau sélectionne automatiquement les types de jointure qui doivent être utilisés en fonction des champs actuels utilisés dans la visualisation. Au cours de l’analyse, Tableau ajuste intelligemment les types de jointure et préserve le niveau de détail natif dans vos données. Vous pouvez voir les agrégations au niveau de détail des champs dans votre visualisation plutôt que d’avoir à penser aux jointures sous-jacentes.

Les relations peuvent être du type plusieurs à plusieurs et gérer des jointures externes complètes. Vous n’avez pas besoin d’utiliser des expressions LOD telles que FIXED pour dédupliquer des données dans des tables reliées.

Nous vous recommandons d’utiliser les relations comme première approche pour combiner vos données, car elles rendent votre préparation et votre analyse de données plus faciles et plus intuitives. N’utilisez les jointures que si vous en avez absolument besoin.

**Pour en savoir plus :** pour des informations connexes sur la combinaison de données à l’aide des relations, consultez également ces rubriques et les billets de blogue :

- [Relier vos données](https://help.tableau.com/current/pro/desktop/fr-ca/relate_tables.htm)
- [Modèle de données Tableau](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel.htm)
- [Différences entre relations et jointures](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_learnmorepage.htm)
- [Utiliser les relations pour l’analyse des données multi-tables](https://help.tableau.com/current/public/desktop/fr-ca/datasource_multitable_normalized.htm)
- [Maîtriser les relations](https://help.tableau.com/current/public/desktop/fr-ca/datasource_dont_be_scared.htm)
- [Relations, 1ère partie : Présentation des nouvelles fonctionnalités de modélisation des données dans Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relations, 2ème partie : Conseils et astuces](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relations, 3ème partie : Poser des questions sur plusieurs tables reliées](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Consultez également les balados vidéo sur les relations à partir d’[Action Analytics](https://action-analytics.com/library/), tels que [Pourquoi Tableau a-t-il inventé des relations?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Cliquez sur « Balado vidéo » dans la [bibliothèque](https://action-analytics.com/library/) pour en voir plus.

### Puis-je utiliser des jointures entre des tables logiques?

Vous devez utiliser les relations entre les tables logiques. Vous ne pouvez utiliser que des jointures entre les tables physiques à l’intérieur d’une table logique. Double-cliquez sur une table logique pour l’ouvrir.

Nous vous recommandons d’utiliser les relations comme première approche pour combiner vos données, car elles rendent votre préparation et votre analyse de données plus faciles et plus intuitives. Utilisez les jointures uniquement si vous en avez absolument besoin, par exemple pour définir explicitement un certain type de jointure.

### Qu’est-il advenu des jointures? Puis-je encore combiner les données de table à l’aide de jointures?

Il est toujours possible de combiner vos données en utilisant des jointures. Il vous suffit d’ouvrir une table logique pour travailler avec les jointures (double cliquez sur une table logique pour l’ouvrir). Les tables que vous liez sont fusionnées en une seule table logique.

[Qu’est-il advenu des jointures?](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_learnmorepage.htm#WhereAreJoins)

### Les relations sont-elles semblables aux fusions? Dans quels cas dois-je utiliser une fusion?

Bien qu’elles prennent en charge l’analyse à différents niveaux de détail, les relations et les fusions affichent des différences distinctes. Vous pouvez également utiliser des fusions lorsque les champs utilisés pour lier deux tables dépendent de la feuille de calcul. Les fusions ne prennent en charge que les jointures gauches, tandis que les relations prennent en charge les jointures externes complètes. Les fusions peuvent être personnalisées feuille par feuille.

[Relations vs. fusions](https://help.tableau.com/current/public/desktop/fr-ca/relate_tables.htm#Relation)

## Sources de données, modèle de données et connexions

### En quoi les sources de données ont-elles changé?

Dans Tableau version 2020.1 et versions ultérieures, les tables que vous combiniez dans la page Source de données à l’aide de jointures et d’unions constituaient le modèle de données dans une source de données. Les données étaient fusionnées en une seule table plate.

Depuis Tableau version 2020.2, une nouvelle couche logique a été ajoutée au modèle de données de Tableau. La couche logique et les relations élargissent vos options d’intégration des données dont vous avez besoin dans Tableau. Vous pouvez désormais créer des modèles de données normalisés avec plusieurs tables à différents niveaux de détail. Les tables reliées ne sont pas fusionnées. Elles restent distinctes. L’utilisation de relations rend la création et l’analyse de données à travers plusieurs tables plus flexibles et plus intuitives.

Vous pouvez toujours créer des sources de données à table unique dans Tableau. Vous pouvez créer une table logique à l’aide d’une combinaison de jointures, d’unions, de SQL personnalisé, etc. Le comportement d’analyse d’une table unique dans Tableau n’a pas changé. L’analyse d’une seule table logique contenant un mélange de dimensions et de mesures fonctionne comme dans Tableau pré-2020.2. Lorsque vous mettez à niveau un classeur ou une source de données vers Tableau version 2020.2 et version ultérieures, une table logique unique représente votre source de données pré-2020.2 et elle fonctionne de la même façon que dans la version précédente.

### Que sont les tables logiques et les tables physiques?

Depuis Tableau version 2020.2, les sources de données utilisent un modèle de données qui a deux couches : une couche logique où vous pouvez relier des tables, et une couche physique où les tables peuvent être liées ou réunies. Les tables que vous faites glisser sur la couche logique utilisent des relations et sont appelées tables logiques. Chaque table logique peut contenir une table physique ou plus dans la couche physique.

Pour plus de détails, consultez [Modèle de données Tableau](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel.htm).

### Peut-il y avoir des relations entre des tables issues de différentes connexions?

Oui. Vous pouvez créer une source de données avec des relations entre des tables issues de différentes connexions. Pour plus d’informations, consultez [Combiner les données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_plan.htm#Combine) dans [Planifier la source de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_plan.htm).

### Tous les types de connexion prennent-ils en charge les tables logiques et les relations?

La plupart des types de connexions relationnelles sont entièrement pris en charge. Les cubes, SAP HANA (avec un attribut OLAP), JSON et Google Analytics sont limités à une seule table logique. Les procédures stockées ne peuvent être utilisées qu’à l’intérieur d’une seule table logique.

Non pris en charge

- Les bases de données multidimensionnelles ne prennent pas en charge la nouvelle couche logique. La connexion à un cube se déroule de la même manière que dans la version pré-2020.2.
- Procédures stockées : ne prennent pas en charge la fédération, les relations ni les jointures. Elles sont représentées dans une seule table logique et ne permettent pas d’ouvrir l’espace de travail Jointure/Union (couche physique).
- Splunk : ne prend pas en charge les jointures gauches (et donc la relation entre tables logiques).
- JSON : ne prend pas en charge la fédération, SQL personnalisé, les jointures ni les relations (uniquement les unions).
- Les sources de données ne prennent pas en charge les calculs LOD. Pour plus d’informations, consultez [Contraintes de la source de données pour les expressions LOD](https://help.tableau.com/current/public/desktop/fr-ca/calculations_calculatedfields_lod_overview.htm#Data).

Prise en charge limitée

- Connexions standard à Salesforce et aux connecteurs de données Web : elles sont représentées sous la forme de tables liées dans une table logique. Il n’est actuellement possible de les ajouter que pour des sources de données de tables logiques uniques. Les connexions standard ne peuvent pas effectuer des jointures à une table existante.
- SAP HANA : ne prend pas actuellement en charge la relation des tables logiques lorsque la connexion utilise l’ensemble d’attributs OLAP.
- L’utilisation d’opérateurs d’inégalité pour définir une relation n’est pas prise en charge dans/;
    - Google BigQuery
    - MapR
    - Salesforce

### Quels sont les types de modèles de données pris en charge?

Consultez [Modèle de données Tableau](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel.htm) et [Schémas de modèle de données pris en charge](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel.htm#ExamplesStarSnowflake)

### Y a-t-il une vue classique utilisable de la page Source de données?

La couche physique de l’espace de travail de la page Source de données est essentiellement la « vue classique » de la page Source de données dans les versions précédentes de Tableau.

La vue par défaut de l’espace de travail Source de données est la couche logique dans Tableau version 2020.2 et versions ultérieures. Vous devez cliquer deux fois sur une table logique dans l’espace de travail de la page Source de données pour accéder à la couche physique de l’espace de travail.

### Comment puis-je créer une source de données à table unique?

Faites glisser une seule table dans l’espace de travail (couche logique) de la page Source de données. Dans la feuille de calcul, utilisez les champs de cette table dans le volet Données pour analyse.

Vous pouvez ajouter des données supplémentaires dans la table logique unique en double-cliquant sur la table. La couche physique de l’espace de travail de la page Source de données s’ouvre alors. Si vous avez besoin d’utiliser des jointures ou des unions, vous pouvez faire glisser les tables que vous voulez lier ou réunir dans l’espace de travail de la couche physique. Les tables physiques sont fusionnées dans leur table logique unique.

![Modèle de données avec deux jointures.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/data_model_singletable_joins.gif)

Cet exemple montre la table Book dans l’espace de travail Relations (couche logique) de la source de données. Double-cliquez sur la table logique Book pour ouvrir l’espace de travail Jointure/Union (couche physique). Les jointures fusionnent les tables Award et Info avec la table Book.

### La sécurité au niveau des lignes a-t-elle changé?

La sécurité au niveau des lignes fonctionne de la même façon. Pour plus d’informations sur la sécurité au niveau des lignes, consultez [Meilleures pratiques en matière de sécurité au niveau des lignes](https://help.tableau.com/current/server/fr-ca/rls_bestpractices.htm) dans l’aide de Tableau Server.

### Comment puis-je utiliser du SQL personnalisé?

Double-cliquez sur la nouvelle option « SQL personnalisé » dans le volet gauche de la page « Source de données ». SQL personnalisé sera contenu par une seule table logique.

### Comment puis-je afficher ou modifier le modèle de données sur le Web?

Vous pouvez afficher et modifier le modèle de données d’une source de données publiée sur le Web. Pour plus d’informations, consultez [Modifier une source de données publiée](https://help.tableau.com/current/public/desktop/fr-ca/edit_datasources.htm).

### Puis-je utiliser une source de données sur Tableau Server ou Tableau Cloud (version 2020.2 et versions ultérieures) dans une version précédente de Tableau Desktop (version 2020.1 et versions antérieures)?

Si vous essayez d’ouvrir une source de données publiée ou un classeur publié depuis Tableau Server ou Tableau Cloud version 2020.2 et versions ultérieures dans une version précédente de Tableau Desktop (version 2020.1 et versions antérieures), toutes les tables logiques reliées à la table racine de la source de données seront supprimées. Il ne restera que la table racine (la première table ajoutée à ce modèle de source de données).

Si vous essayez d’utiliser une source de données locale dans une version antérieure de Tableau :

- Tableau affiche un avertissement indiquant que la source de données provient d’une version plus récente de Tableau qui n’est pas compatible avec la version antérieure.
- Dans la page Source de données, seule la table racine restera dans la source de données.
- Dans le volet Données d’une feuille de calcul Tableau Desktop, Tableau affiche les erreurs (points d’exclamation rouges) à côté des champs affectés si vous essayez d’ouvrir des champs concernés qui ne font pas partie de la table racine.

Si vous essayez d’utiliser une source de données publiée dans une version antérieure de Tableau :

- Tableau affiche un avertissement indiquant que la source de données provient d’une version plus récente de Tableau qui n’est pas compatible avec la version antérieure.
- Dans la page Données d’une feuille de calcul Tableau Desktop, Tableau affiche une erreur (point d’exclamation rouge) en regard de la source de données sélectionnée et un message indiquant que la connexion doit être mise à jour. Cliquez sur **Afficher les détails** pour plus d’informations sur l’erreur.

### Les sources de données publiées peuvent-elles être reliées les unes aux autres?

Oui, à partir de Tableau 2026.2. Pour les versions antérieures, utilisez plutôt la fusion des données.

### Comment les extraits fonctionnent-ils avec des tables logiques reliées?

Les données d’extrait sont désormais stockées en fonction de tables logiques (remplace l’option Table unique) ou de tables physiques (remplace l’option Tables multiples). Pour plus d’informations, consultez [Extraire vos données](https://help.tableau.com/current/public/desktop/fr-ca/extracting_data.htm#extract).

### Si j’ai besoin de rétrograder vers Tableau version 2020.1 et versions antérieures, qu’arrive-t-il aux relations entre les tables logiques?

Si vous rétrogradez un classeur vers Tableau version 2020.1 et versions précédentes, toutes les tables logiques qui étaient liées à la table racine du modèle seront supprimées de la source de données. Seule la table racine (la première table ajoutée à ce modèle) restera.

Toutes les feuilles du classeur utilisées dans les champs des tables logiques (non-racine) ne sont alors plus valides, parce que leurs tables et leurs champs ont été supprimés du modèle de données.

La rétrogradation fonctionne de manière optimale pour les classeurs qui contiennent des sources de données à table unique.

### Comment fonctionne le nouveau modèle de données avec les cubes?

Les cubes fonctionnent de la même façon que dans les versions précédentes de Tableau. Une source de données multidimensionnelle apparaîtra comme source de données à table logique unique, tout comme aujourd’hui. Vous ne pouvez pas créer des relations en utilisant des données de type cube (multidimensionnelle).

## Interaction avec d’autres fonctionnalités et produits Tableau

### La fonctionnalité Expliquer les données est-elle compatible avec les sources de données multi-tables utilisant des relations?

Dans Tableau version 2020.3 ou versions ultérieures, vous pouvez utiliser Expliquer les données avec des sources de données contenant plusieurs tables reliées. Les paramètres de cardinalité et d’intégrité référentielle pour les relations doivent être configurés correctement pour que la fonctionnalité Expliquer les données puisse analyser les données multi-tables reliées.

Dans Tableau version 2020.2 et versions antérieures, vous ne pouvez utiliser la fonctionnalité Expliquer les données qu’avec les sources de données à table unique. Votre source de données peut avoir une table logique unique qui est définie par une ou plusieurs tables physiques.

### La fonctionnalité « Parlez aux données » est-elle compatible avec les sources de données multi-tables?

La fonctionnalité « Parlez aux données » prend en charge les sources de données multi-tables normalisées.

### Comment les nouvelles fonctionnalités de modélisation des données affectent-elles l’utilisation de Tableau Bridge?

L’utilisation de la dernière version de Tableau Bridge devrait assurer une compatibilité totale avec Tableau version 2020.2 et les fonctionnalités ultérieures de modélisation des données.

### Quand dois-je utiliser Tableau Prep plutôt que la création dans Tableau Desktop, Tableau Cloud ou Tableau Server pour créer une source de données?

Tableau Prep nettoie les données et crée des flux, des extraits et des sources de données publiées contenant des tables physiques.

Dans Tableau Desktop, et dans la création Web Tableau Cloud et Tableau Server, vous pouvez créer des sources de données utilisant des modèles de données normalisés. Ces modèles de données peuvent être composés de tables logiques et de tables physiques, et vos sources de données peuvent être enregistrées sous forme de sources de données en direct ou d’extraits.

Seules les tables logiques peuvent être reliées entre elles. Les tables physiques peuvent être liées ou réunies.

## Analyse avec des sources de données multi-tables

### L’analyse fonctionne-t-elle différemment avec les sources de données multi-tables utilisant les relations?

L’utilisation d’une source de données qui comporte plusieurs tables reliées a une incidence sur le mode d’analyse dans Tableau. Étant donné que plusieurs tables reliées ont des domaines indépendants et conservent leur niveau de détail natif, lorsque vous faites glisser des champs dans la vue :

- Les données sont interrogées à leur niveau de détail naturel.
- Seules les données pertinentes pour une visualisation sont interrogées.
- Les relations entre les tables affectent les résultats de la requête. Le flux de création d’une visualisation peut varier selon la manière dont les tables de champs sont reliées les unes aux autres dans le modèle de données, ou si elles ne sont pas reliées directement.

Pour plus d’informations, consultez [Utiliser les relations sans crainte](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_dont_be_scared.htm), [Fonctionnement de l’analyse pour les sources de données utilisant des relations](https://help.tableau.com/current/public/desktop/fr-ca/datasource_multitable_analysis_overview.htm), [Comportement éventuellement surprenant des valeurs sans correspondances pour les dimensions](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_whatschanged.htm#Unmatche) et [Résoudre les problèmes de l’analyse multi-tables](https://help.tableau.com/current/public/desktop/fr-ca/datasource_multitable_analysis_overview.htm#Troubles).

**Remarque** : Dans la version 2024.2 de Tableau et dans les versions ultérieures, le modèle de données Tableau prend en charge l’analyse multi-facteurs et les dimensions partagées via des relations multi-faits. Pour plus d’informations, consultez [À propos des modèles de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_multiple_base_tables.htm), [Quand utiliser un modèle de relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_when_to_use.htm) et [Créer un modèle de données avec des relations multi-faits](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_mfr_build.htm).

### Les expressions LOD fonctionnent-elles de la même façon avec le nouveau modèle de données? Quand dois-je utiliser une expression LOD?

Les expressions et les calculs LOD fonctionnent de la même façon. Étant donné que Tableau comprend désormais le niveau de détail (LOD) de vos tables d’entrée, vous ne devriez pas avoir besoin d’utiliser des calculs LOD pour supprimer les duplications indésirables dues aux jointures.

Vous pouvez toujours utiliser des calculs LOD pour :

- Traiter les duplications indésirables dans vos tables source.
- Calculer des agrégations multi-niveaux (p. ex. une moyenne sur une somme)
- Effectuer une analyse de cohortes (p. ex. calculer la première date de commande pour chaque client)

Si la dimensionnalité d’un calcul LOD comprend des champs issus d’une seule table, ce calcul LOD apparaîtra dans sa propre table dans le volet Données.

### Comment puis-je savoir si j’ai bien combiné mes données avec des relations?

Vous disposez de plusieurs options pour valider votre modèle de données à des fins d’analyse. Au fur et à mesure que vous créez le modèle pour votre source de données, nous vous recommandons d’accéder à une feuille, de sélectionner cette source de données, puis de créer une visualisation qui explore le nombre d’enregistrements, les données attendues, les valeurs sans correspondances, les valeurs null ou les valeurs de mesures répétées. Essayez de travailler avec des champs de différentes tables pour vous assurer que tout se présente comme attendu.

Ce qu’il faut rechercher :

- Vos relations dans le modèle de données utilisent-elles les champs correspondants corrects pour leurs tables?
- L’ajout de plusieurs paires de champs correspondants rendrait-il la relation plus précise?
- Que se passe-t-il si vous faites glisser différentes dimensions et mesures dans la vue?
- Voyez-vous le nombre de lignes attendu?
- Si vous avez modifié l’un des [paramètres d’options de performance](https://help.tableau.com/current/public/desktop/fr-ca/datasource_relationships_perfoptions.htm) par rapport aux paramètres par défaut, les valeurs que vous voyez dans la visualisation correspondent-elles à vos attentes? Si ce n’est pas le cas, vous pouvez vérifier les paramètres, ou les réinitialiser à la valeur par défaut.

Options de validation des relations et du modèle de données :

- Chaque table inclut le nombre total de ses enregistrements, sous la forme d’un champ nommé _TableName(Count)_, au niveau de détail défini pour cette table. Pour voir le total pour une table, faites glisser le champ Total dans la vue. Pour voir le total pour toutes les tables, sélectionnez le champ Total pour chaque table dans le volet Données, puis cliquez sur le tableau de texte dans Montrez-moi.
- Cliquez sur **Afficher les données** dans le volet Données pour voir le nombre de lignes et de données par table. En outre, avant que vous ne commenciez à créer des relations, la visualisation des données à partir de la source de données avant ou pendant l’analyse peut être utile pour vous donner une idée de la portée de chaque table. Pour plus d’informations, consultez [Afficher les données sous-jacentes](https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_viewdata.htm).
- Faites glisser les dimensions sur les lignes pour voir le nombre de lignes dans la barre d’état. Pour voir les valeurs sans correspondances, cliquez sur le menu **Analyse**, puis sélectionnez Disposition de table > Afficher des lignes vides ou Afficher des colonnes vides. Vous pouvez également faire glisser différentes mesures sur la vue, par exemple_<YourTable>(Count)_ à partir d’une des tables représentées dans votre visualisation. Vous avez ainsi l’assurance que vous verrez toutes les valeurs de dimensions de cette table.

### Puis-je voir les requêtes que Tableau génère pour les relations?

Si vous souhaitez voir les requêtes générées pour les relations, vous pouvez utiliser l’enregistrement des performance dans Tableau Desktop.

1. Cliquez sur le menu d’aide, puis sélectionnez **Paramètres et Performances** > **Démarrer l’enregistrement des performances**.
2. Faites glisser les champs dans la vue pour créer votre visualisation.
3. Cliquez sur le menu d’aide, puis sélectionnez **Paramètres et Performances** > **Arrêter l’enregistrement des performances**. Le classeur Enregistrement des performances s’ouvrira automatiquement.
4. Dans le tableau de bord Résumé des performances, sous les événements triés par heure, cliquez sur une barre « Exécution de la requête » et consultez la requête ci-dessous.

Une autre option plus avancée consiste à utiliser [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) sur GitHub. Vous pouvez filtrer sur un mot-clé spécifique à l’aide de la commande `end-protocol.query`. Pour plus d’informations, commencez par la [page wiki Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer/wiki) dans GitHub.

## Modifications apportées aux différentes parties de l’interface

### La page Source de données a-t-elle été transformée? La grille de données? La page Afficher les données? Le volet Données?

La page Source de données (espace de travail, grille de données), le volet Afficher les données et le volet Données ont été mis à jour pour prendre en charge une expérience d’analyse à plusieurs tables.

Votre première vue de l’espace de travail d’une source de données est maintenant la couche logique, c’est-à-dire là où vous définissez les relations. La grille de données affiche les données de ligne pour le niveau de détail de chaque table.

Dans le volet Données, les champs et les champs calculés sont automatiquement organisés selon leur niveau de détail natif.

La fenêtre Afficher les données affiche les données de niveau de ligne au niveau de détail correct, sans réplication, afin de faciliter la validation. Obtenez des totaux de lignes pour chaque table dans le volet Données à l’aide des champs _Table(Count)_.

[Modifications de la page Source de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_whatschanged.htm#Data)

[Grille de données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_whatschanged.htm#Data2)

[Afficher les données](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_whatschanged.htm#View)

[Volet Données dans les feuilles de calcul](https://help.tableau.com/current/public/desktop/fr-ca/datasource_datamodel_whatschanged.htm#Data3)

### Modifications apportées à l’ordre des colonnes des données de la vue dans Tableau 2020.2 et ultérieur

Lorsque vous ouvrez une source de données à partir d’une version précédente de Tableau dans Tableau version 2020.2 et versions ultérieures, il se peut que l’ordre des colonnes soit différent. Les colonnes peuvent être affichées différemment dans la fenêtre des données de la vue, et l’ordre des colonnes peut être différent lorsque vous les exportez au format CSV.

Ce changement apporté au mode de gestion de l’ordre des colonnes dans la fenêtre des données de la vue est nécessaire pour prendre en charge les relations et les tables logiques.

Si vous utilisez des scripts qui dépendent d’un ordre de colonnes personnalisé, nous vous recommandons d’utiliser l’API Extensions Tableau pour les données de la vue quand vous téléchargez des données sous-jacentes au format CSV.

### Comment fonctionne le total de tables par rapport au nombre d’enregistrements?

Vous ne verrez plus le champ Nombre d’enregistrements dans les sources de données qui contiennent des tables logiques. Chaque table inclut le nombre total de ses enregistrements, sous la forme d’un champ nommé _TableName(Count)_, au niveau de détail défini pour cette table. Dans l’exemple précédent, vous pouvez voir _Addresses(Count)_, _Customers(Count)_, et _LineItems(Count)_.

COUNT de table = SUM de Nombre d’enregistrements par table. Vous ne pouvez pas créer des calculs en plus du champ _Count_ d’une table. _Count_ fonctionne en mode agrégation uniquement.

**Remarque :** vous pouvez voir le champ _Nombre d’enregistrements_ dans le volet Données si vous ouvrez un classeur pré-2020.2 qui utilisait _Nombre d’enregistrements_ dans une vue.

### Où les ensembles, les groupes et les champs calculés s’affichent-ils?

Si le champ appartient à une table, il est répertorié sous la table. Si ce n’est pas le cas, le paramètre est répertorié dans la section Paramètres en bas du volet Données.

Les champs calculés sont répertoriés avec leur champ d’origine, si tous leurs champs d’entrée proviennent de la même table.

Les ensembles et les groupes s’affichent sous la table avec leur champ d’origine.

Les champs qui n’appartiennent pas à une table spécifique sont affichés dans la zone générale sous les tables. Il s’agit notamment des calculs agrégés, des calculs qui utilisent des champs issus de plusieurs tables, des noms de mesures et des valeurs de mesures.