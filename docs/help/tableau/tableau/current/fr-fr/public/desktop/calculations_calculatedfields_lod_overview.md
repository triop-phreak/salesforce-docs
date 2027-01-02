---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bccb8a68341fb9426d14242bec192f86dbee8febd6aa64fb654297b1d0b4140b
title: "Présentation : Expressions de niveau de détail"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/calculations_calculatedfields_lod_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_lod_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73b5a80a9a8faa05581f9aa107c8eaf2f8cac5eac00873360e13b1ed6c5b2b8f
description: Understand how Level of Detail expressions are computed at row and view levels in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Comment les expressions LOD fonctionnent dans Tableau

Cet article explique comment les expressions LOD sont calculées et fonctionnent dans Tableau. Pour plus d’informations sur les expressions LOD et la manière dont elles fonctionnent, consultez le livre blanc [Comprendre les expressions LOD (Level of Detail)](https://www.tableau.com/fr-fr/learn/whitepapers/understanding-lod-expressions) sur le site Web de Tableau.

## Expressions au niveau de la ligne et expressions au niveau de la vue

Dans Tableau, les expressions faisant référence à des colonnes de sources de données **non agrégées** sont calculées pour chaque ligne de la table sous-jacente. Dans ce cas, la dimensionnalité de l’expression est de _niveau ligne_. Voici un exemple d’expression au niveau de la ligne :

`[Sales] / [Profit]`

Ce calcul sera évalué dans chaque ligne de la base de données. Pour chaque ligne, la valeur Ventes de cette ligne sera divisée par la valeur Profit de cette ligne, produisant une nouvelle colonne avec le résultat de la multiplication (un rapport de profit).

Si vous créez un calcul avec cette définition, l’enregistrez sous le nom \[ProfitRatio\], puis le faites glisser du volet Données vers une étagère, Tableau agrège généralement les champs calculés de la vue :

`SUM([ProfitRatio])`

En revanche, les expressions faisant référence à des colonnes de sources de données **agrégées** sont calculées à la dimensionnalité définie par les dimensions de la vue. Dans ce cas, la dimensionnalité de l’expression est de niveau vue. Voici un exemple d’expression au niveau de la vue :

`SUM(Sales) / SUM(Profit)`

Si vous faites glisser ce calcul d’une étagère (ou si vous le saisissez directement sur une étagère en tant que calcul ad hoc), Tableau l’encapsule dans une fonction AGG :

AGG(SUM(Sales) / SUM(Profit))

C’est ce que l’on appelle un calcul d’agrégation. Pour plus de détails, consultez [Fonctions d’agrégation dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_aggregate_create.htm).

Les champs de dimension et d’ensemble placés sur l’un des emplacements en surbrillance dans l’image suivante contribuent au niveau de détail de la vue :

![Les étagères et les sections de visualisation liées aux expressions LOD sont mises en évidence dans un tableau de bord Tableau vide. Les zones en surbrillance sont les pages, les colonnes, les lignes, la zone de la feuille et les repères suivants dans la fiche Repères : couleur, taille, étiquette, détails et chemin.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_shelves.png)

Avant la prise en charge des expressions de niveau de détail par Tableau, il n’était pas possible de créer des calculs à un niveau de détail différent du niveau de la vue. Par exemple, si vous tentez d’enregistrer l’expression suivante, Tableau affiche le message d’erreur : « Impossible de combiner les arguments d’agrégation et de non-agrégation à cette fonction » :

`[Sales] – AVG([Sales])`

Dans ce cas, l’intention de l’utilisateur était de comparer les ventes en magasin de chaque magasin à la moyenne des ventes de tous les magasins. Ceci peut désormais se faire avec une expression de niveau de détail :

`[Sales] - {AVG([Sales])}`

C’est ce que l’on appelle une expression de niveau de détail à l’échelle de la table. Consultez [À l’échelle de la table](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_lod.htm#Table).

## Limitations des expressions LOD

Les limitations et contraintes suivantes s’appliquent aux expressions de niveau de détail. Voir également [Contraintes de la source de données pour les expressions LOD](#Data).

- Les expressions de niveau de détail qui font référence à des mesures en virgule flottante peuvent se comporter de façon peu fiable lorsqu’elles sont utilisées dans une vue qui nécessite la comparaison des valeurs de l’expression. Pour plus de détails, consultez [Comprendre les types de données dans les calculs Tableau](https://help.tableau.com/current/public/desktop/fr-fr/functions_operators.htm#Data).
- Les expressions de niveau de détail ne sont pas affichées sur la page Source de données. Voir [Volet Source de données](https://help.tableau.com/current/public/desktop/fr-fr/environment_datasource_page.htm#e).
- Les expressions de niveau de détail contenant une fonction USERNAME ( ) apparaissent dans les sources de données publiées, mais la fonction est supprimée lors de la création d’un classeur à l’aide de cette source de données.
- Lors du référencement d’un paramètre dans une déclaration de dimensionnalité, utilisez toujours le nom du paramètre, et non pas sa valeur.
- Dans le cadre de la fusion de données, le champ de liaison provenant de la source de données principale doit se trouver dans la vue pour que vous puissiez utiliser une expression de niveau de détail provenant de la source de données secondaire. Consultez [Résoudre les problèmes liés à la fusion des données](https://help.tableau.com/current/public/desktop/fr-fr/multipleconnections_troubleshooting.htm).

De plus, certaines sources de données ont des limites de complexité. Tableau ne désactive pas les calculs de ces bases de données, mais des erreurs de requête peuvent survenir si les calculs deviennent trop complexes.

## Les expressions de niveau de détail peuvent être des dimensions ou des mesures

Lorsque vous enregistrez une expression de niveau de détail, Tableau l’ajoute à la zone Dimensions ou Mesures dans le volet Données.

Les expressions de niveau de détail FIXED peuvent se traduire par des mesures ou des dimensions, selon le champ sous-jacent dans l’expression d’agrégation. Ainsi MIN(\[Date\])} sera une dimension car \[Date\] est une dimension, et {fixed Store : SUM(\[Sales\])} sera une mesure car \[Sales\] est une mesure. Lorsqu’une expression de niveau de détail FIXED est enregistrée en tant que mesure, vous avez la possibilité de la déplacer vers les dimensions.

Les expressions de niveau de détail INCLUDE et EXCLUDE sont toujours des mesures.

## Filtres et expressions LOD

Il existe plusieurs types de filtres différents dans Tableau qui sont exécutés dans l’ordre suivant de haut en bas.

![Une liste de types de filtres comprend des filtres d’extrait, de source de données, contextuels, de dimension, de mesure et de calcul de table.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_filters.png)

Le texte de droite montre où les expressions de niveau de détail sont évaluées dans cette séquence.

Les filtres d’extrait (en orange) ne sont pertinents que si vous créez un extrait Tableau à partir d’une source de données. Les filtres de calculs de tables (bleu foncé) sont appliqués après l’exécution des calculs et masquent les repères sans filtrer les données sous-jacentes utilisées dans les calculs.

Si vous connaissez SQL, vous pouvez considérer les filtres de mesure comme équivalant à la clause HAVING dans une requête, et les filtres de dimension comme équivalant à la clause WHERE.

Les calculs FIXED sont appliqués avant les filtres de dimension, de sorte que si vous ne promouvez pas les champs de votre étagère Filtre au rang de [Utiliser les filtres contextuels](https://help.tableau.com/current/public/desktop/fr-fr/filtering_context.htm), ils sont ignorés. Par exemple, supposons que vous ayez le calcul suivant sur une étagère dans une vue, et \[État\] sur une autre étagère :

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

Ce calcul vous donnera le ratio des ventes d’un État par rapport aux ventes totales.

Si vous placez ensuite \[État\] sur l’étagère Filtres pour masquer certains des États, le filtre n’affectera que le numérateur du calcul. Dans la mesure où le dénominateur est une expression de niveau de détail FIXED, il continuera de diviser les ventes pour les États qui se trouvent toujours dans la vue par les ventes totales de tous les États, y compris ceux qui ont été éliminés de de la vue.

Les expressions de niveau de détail INCLUDE et EXCLUDE sont prises en compte après les filtres de dimension. Ainsi, si vous voulez des filtres à appliquer à votre expression de niveau de détail FIXED et ne voulez pas utiliser de Filtres contextuels, envisagez de les récrire comme des expressions INCLUDE ou EXCLUDE.

## Agrégation et expressions LOD

Le niveau de détail de la vue détermine le nombre de repères de votre vue. Lorsque vous ajoutez une expression de niveau de détail à la vue, Tableau doit rapprocher les deux niveaux de détail, c’est-à-dire celui de la vue et celui de votre expression.

Le comportement d’une expression de niveau de détail dans la vue diffère selon que le niveau de détail de l’expression est plus grossier, plus fin que le niveau de détail de la vue ou identique à celui-ci. Que voulons-nous dire par "plus grossier" ou "plus fin" dans ce cas ?

### L’expression de niveau de détail est plus grossière que le niveau de détail de la vue

Une expression a un niveau de détail plus grossier que la vue quand elle fait référence à un sous-ensemble des dimensions de la vue. Par exemple, pour une vue qui contient les dimensions \[Catégorie\] et \[Segment\], vous pouvez créer une expression de niveau de détail qui n’utilise qu’une de ces dimensions :

`{FIXED [Segment] : SUM([Sales])}`

Dans ce cas, l’expression a un niveau de détail plus grossier que la vue. Sa valeur est basée sur une dimension (\[Segment\]), tandis que la vue est basée sur deux dimensions (\[Segment\] et \[Catégorie\]).

Le résultat est que l’utilisation de l’expression de niveau de détail dans la vue provoque la réplication de certaines valeurs, c’est-à-dire qu’elles apparaissent plusieurs fois.

![Une table qui affiche les ventes par segment de clientèle et catégorie de produit, avec des flèches indiquant la relation entre les retours d’expression LOD, les dimensions de la feuille de visualisation et leur réplication en tant que résultats par ventes de segment.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/calculations_lod_replication.png)

Les valeurs répliquées sont utiles pour comparer des valeurs spécifiques à des valeurs moyennes dans une catégorie. Par exemple, le calcul suivant soustrait les ventes moyennes pour un client des ventes moyennes générales :

`[Sales] - {FIXED [Customer Name] : AVG([Sales])}`

Lorsque les valeurs sont en cours de réplication, la modification de l’agrégation pour le champ pertinent de la vue (par exemple de AVG en SUM) ne modifiera pas le résultat de l’agrégation.

### L’expression de niveau de détail est plus fine que le niveau de détail de la vue

Une expression a un niveau de détail plus fin que la vue quand elle fait référence à un surensemble des dimensions de la vue. Lorsque vous utilisez une telle expression dans la vue, Tableau agrège les résultats jusqu’au niveau de la vue. Par exemple, l’expression de niveau de détail suivante fait référence à deux dimensions :

`{FIXED [Segment], [Category] : SUM([Sales])}`

Lorsque cette expression est utilisée dans une vue qui ne comporte que \[Segment\] comme niveau de détail, les valeurs _doivent être agrégées_. Voici ce que vous voyez si vous faites glisser cette expression sur une étagère :

`AVG([{FIXED [Segment]], [Category]] : SUM([Sales]])}])`

Une agrégation—dans le cas présent, moyenne—est affectée automatiquement par Tableau. Vous pouvez modifier l’agrégation selon les besoins.

### Ajout d’une expression de niveau de détail à la vue

Le type d’expression (FIXED, INCLUDE ou EXCLUDE) détermine si l’expression de niveau de détail est agrégée ou répliquée dans la vue et si la précision de l’expression est plus grossière ou plus fine que celle de la vue.

- Les expressions de niveau de détail INCLUDE auront le même niveau de détail que la vue ou un niveau plus fin. Les valeurs ne seront donc jamais répliquées.
- Les expressions à niveau de détail FIXED peuvent avoir un niveau de détail plus fin, plus grossier que la vue, ou identique à celle-ci. Le besoin d’agréger les résultats d’un niveau de détail FIXED dépend des dimensions qui figurent dans la vue.
- Les expression EXCLUDE niveau de détail entraînent toujours l’affichage de valeurs répliquées dans la vue. Lorsque des calculs incluant des expressions EXCLUDE niveau de détail sont placées sur une étagère, Tableau utilise par défaut l’agrégation ATTR (et non SUM ou AVG) pour indiquer que l’expression ne fait pas réellement l’objet d’une agrégation et que la modification de l’agrégation n’aura pas d’effet sur la vue.

Les expressions de niveau de détail sont toujours automatiquement encapsulées dans une agrégation lorsqu’elles sont ajoutées à une étagère de la vue, sauf si elles sont utilisées comme dimensions. Ainsi, si vous double-cliquez sur une étagère et saisissez

`{FIXED[Segment], [Category] : SUM([Sales])}`

puis appuyez sur Entrée pour valider l’expression ; ce que vous voyez à présent sur l’étagère est

`SUM({FIXED[Segment], [Category] : SUM([Sales])})`

Cependant, si vous double-cliquez dans l’étagère pour modifier l’expression, ce que vous voyez en mode d’édition est l’expression d’origine.

Si vous encapsulez une expression de niveau de détail dans une agrégation lorsque vous la créez, Tableau utilise l’agrégation que vous spécifiez au lieu d’en affecter une lorsque tout calcul incluant cette expression est placé sur une étagère. Lorsqu’aucune agrégation n’est nécessaire (parce que le niveau de détail de l’expression est plus grossier que celui de la vue), l’agrégation que vous avez spécifiée apparaît toujours lorsque l’expression est sur une étagère, mais elle est ignorée.

## Contraintes de la source de données pour les expressions LOD

Pour certaines sources de données, seules les versions plus récentes prennent en charge les expressions de niveau de détail. Certaines sources de données ne prennent pas du tout en charge les expressions de niveau de détail.

De plus, certaines sources de données ont des limites de complexité. Tableau ne désactive pas les calculs de ces bases de données, mais des erreurs de requête peuvent survenir si les calculs deviennent trop complexes.

<table class="table--stripes"><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Source de données</b></td><td class="BodyD-Column1-Body1"><b>Assistance</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Vectorwise</td><td class="BodyD-Column1-Body2">Non pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Amazon EMR Hadoop Hive</td><td class="BodyD-Column1-Body1">Pris en charge pour la version&nbsp;0.13 de Hive et les versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Amazon Redshift</td><td class="BodyD-Column1-Body2">Pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Aster Database</td><td class="BodyD-Column1-Body1">Pris en charge pour la version 4.5 et versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cloudera Hadoop</td><td class="BodyD-Column1-Body2">Pris en charge pour la version&nbsp;0.13 de Hive et les versions ultérieures.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Cloudera Impala</td><td class="BodyD-Column1-Body1">Pris en charge pour la version&nbsp;1.2.2 d’Impala et les versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Cubes (sources de données multidimensionnelles)</td><td class="BodyD-Column1-Body2">Non pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">DataStax Enterprise</td><td class="BodyD-Column1-Body1">Non pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">EXASOL</td><td class="BodyD-Column1-Body2">Pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Firebird</td><td class="BodyD-Column1-Body1">Pris en charge pour la version&nbsp;2.0 et versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Generic ODBC</td><td class="BodyD-Column1-Body2">Limité. Dépend de la source de données spécifique.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Google Big Query</td><td class="BodyD-Column1-Body1">Pris en charge pour SQL standard, non pris en charge pour SQL hérité.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Hortonworks Hadoop Hive</td><td class="BodyD-Column1-Body2"><p>Pris en charge pour la version&nbsp;0.13 de Hive et les versions ultérieures.</p><p>Sur la version&nbsp;1.1 de HIVE les expressions de niveau de détail qui produisent des liaisons croisées ne sont pas fiables.</p><p>Une liaison croisée se produit en l’absence de champ explicite pour la liaison. Par exemple, pour une expression de niveau de détail <code>{fixed [Product Type] : sum(sales)}</code> lorsque la vue ne contient qu’une dimension [<span class="uicontrol">Ship Mode</span>], Tableau crée une liaison croisée. Une liaison croisée produit des lignes qui combinent chaque ligne de la première table avec chaque ligne de la seconde table.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">IBM BigInsights</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM DB2</td><td class="BodyD-Column1-Body2">Pris en charge pour la version 8.1 et versions ultérieures.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MarkLogic</td><td class="BodyD-Column1-Body1">Pris en charge pour la version&nbsp;7.0 et versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft Access</td><td class="BodyD-Column1-Body2">Non pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Connexions basées sur Microsoft Jet (connecteurs hérités pour Microsoft Excel, Microsoft Access, et texte)</td><td class="BodyD-Column1-Body1">Non pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Microsoft SQL Server</td><td class="BodyD-Column1-Body2">SQL&nbsp;Server&nbsp;2005 et versions ultérieures.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">MySQL</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">IBM PDA (Netezza)</td><td class="BodyD-Column1-Body2">Version&nbsp;7.0 et versions ultérieures prises en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Oracle</td><td class="BodyD-Column1-Body1">Version&nbsp;9i et versions ultérieures prises en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Actian Matrix (ParAccel)</td><td class="BodyD-Column1-Body2">Version 3.1 et versions ultérieures prises en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Pivotal Greenplum</td><td class="BodyD-Column1-Body1">Pris en charge pour la version 3.1 et versions ultérieures.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">PostgreSQL</td><td class="BodyD-Column1-Body2">Version&nbsp;7 et versions ultérieures prises en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Progress OpenEdge</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP HANA</td><td class="BodyD-Column1-Body2">Pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">SAP Sybase ASE</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">SAP Sybase IQ</td><td class="BodyD-Column1-Body2">Version 15.1 et versions ultérieures prises en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Spark SQL</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Splunk</td><td class="BodyD-Column1-Body2">Non pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Extrait de données Tableau</td><td class="BodyD-Column1-Body1">Pris en charge.</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Teradata</td><td class="BodyA-Column1-Body2">Pris en charge.</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Vertica</td><td class="BodyD-Column1-Body1">Pris en charge pour la version&nbsp;6.1 et versions ultérieures.</td></tr></tbody></table>

## Voir également

[Créer des expressions LOD dans Tableau](https://help.tableau.com/current/public/desktop/fr-fr/calculations_calculatedfields_lod.htm)

[Comprendre les expressions LOD (Level of Detail)](https://www.tableau.com/fr-fr/learn/whitepapers/understanding-lod-expressions)