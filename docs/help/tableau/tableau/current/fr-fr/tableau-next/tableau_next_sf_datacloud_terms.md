---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2315d9d20778b3efa18ec5ceab6f51106121d97fb7192f38f655a64d34b8bc1e
title: Comprendre les termes de Salesforce et de Data Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-fr/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc9201e68fbbd2e180a2c365ccf426c6a05fb73885fedb2a84c4651b51e9855f
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Comprendre les termes de Salesforce et de Data Cloud

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

À mesure que [Tableau Next et Tableau](https://help.tableau.com/current/online/fr-fr/tableau_next_tableau_product_overview.htm) développent des intégrations plus complexes, nous ajoutons la possibilité d’effectuer des analyses où vous le souhaitez, quel que soit l’emplacement où résident vos données. Cela signifie que la terminologie et la philosophie de Tableau et de Data 360 commencent à toucher un public de plus en plus large. Les utilisateurs qui sont familiers avec un écosystème peuvent trouver l’autre écosystème déroutant ou étranger, mais au bout du compte, il ne s’agit que de données.

Cette rubrique a pour but d’aider les utilisateurs à s’orienter, quel que soit le système auquel ils sont habitués ou dans lequel ils travaillent.

## Termes et concepts essentiels relatifs aux données

Les mots pour décrire les données ne manquent pas. Au sens le plus générique, un **ensemble de données** est la collection de données avec laquelle vous travaillez.

- Une **base de données** désigne la plate-forme technologique qui contient réellement les données, comme Amazon Redshift, Firebird, Google Sheets ou Oracle.
- Les données sont souvent stockées sous la forme d’une **table** de données. Dans une base de données, il peut y avoir plusieurs tables ou vues. Dans Excel ou Google Sheets, chaque onglet de feuille est une table. Dans un fichier CSV, le fichier entier constitue la table.
- Si les données dont vous avez besoin sont réparties sur plusieurs tables, elles doivent être connectées dans un **modèle de données**. Un modèle de données est la représentation abstraite de la manière dont les tables sont connectées les unes aux autres (les objets de données et leurs relations mutuelles).

## Données dans Salesforce

Dans Data 360, les données sont décomposées en différents concepts.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th>Type de données</th><th>Description</th></tr></thead><tbody><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Flux de données</a></strong></td><td><p>Informations de connexion, telles que la source d’origine (S3, Amazon, Google BigQuery, etc.), ainsi que les champs introduits, le champ représentant la clé primaire, la fréquence d’actualisation des données, etc.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Objet lac de données (DLO)</a></strong></td><td><p>Les données ingérées dans Data&nbsp;360 ou référencées à partir d’un système externe tel que Snowflake, sont stockées dans un DLO. Les données stockées dans un DLO sont nettoyées, transformées et préparées à des fins de calcul et d’analyse.</p><p>Chaque table de données est son propre DLO.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Objet modèle de données (DMO)</a></strong></td><td><p>Objet Data&nbsp;360 qui décrit la structure et le schéma des données stockées dans un ou plusieurs objets lac de données. Un DMO est une table de données, mais il peut provenir d’un ou de plusieurs DLO. Le DMO prend les données du DLO et les mappe dans un format fiable. Les ensembles de règles de résolution d’identité et autres mises en forme de modèles sont appliqués dans le DMO. Il existe des DMO standards et personnalisés.</p><p>La puissance d’harmonisation de Data&nbsp;360 réside dans le <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">mappage des données</a> entre un DLO et un DMO et la nature modélisée de la plupart des DMO.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Objet connaissance calculée (DSI)</a></strong></td><td>Objet modèle de données créé après le traitement d’une connaissance calculée. Les connaissances calculées aident à créer des métriques de type cube avec des mesures et des dimensions sur les données de Data&nbsp;360. Vous pouvez connecter un DSI existant dans Data&nbsp;360 et l’ajouter en tant que ressource de données dans votre espace de travail.</td></tr><tr><td><strong>Fichier CSV (valeurs séparées par des virgules)</strong></td><td><p>Fichier texte qui stocke les données dans un format de type table. Les fichiers CSV sont couramment utilisés pour déplacer des données entre des applications et des programmes.</p><p><i>Pour <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>&nbsp;</i>: il est possible d’intégrer un fichier CSV dans un espace de travail <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>, puis de charger et stocker les données dans Data&nbsp;360 sous forme de DLO.</p></td></tr></tbody></table>

### Petit aparté sur les objets de données Salesforce pour le public Tableau

Le flux de données constitue les informations de connexion.

Le DLO est le vidage brut des données du flux de données. Chaque DLO est une table unique.

Un DMO n’a pas d’équivalent direct dans Tableau. Un DMO peut être mappé à partir de plusieurs DLO (comme une « vue » dans une base de données) et chaque DMO est une table unique.

Un DSI n’a pas d’équivalent dans Tableau où les calculs sont simplement des champs dans une source de données comme n’importe quelle autre.

## Données dans Tableau

Une [source de données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources_about.htm) Tableau comprend des informations de connexion à la base de données, le modèle de données, des informations sur la manière d’accéder aux données (identifiants d’accès, etc.) ou de les actualiser, des informations sémantiques, voire les données elles-mêmes. Les deux principaux éléments de l’interface utilisateur pour la création et la modification d’une source de données sont l’onglet Source de données et le volet Données.

**Onglet Source de données :** c’est dans cet onglet qu’ont lieu les connexions de données à la base de données ou aux fichiers sous-jacents et que vous créez le modèle de données en combinant les tables d’une ou de plusieurs bases de données en une seule source de données [à l’aide de relations, de jointures ou d’unions](https://help.tableau.com/current/pro/desktop/fr-fr/datasource_plan.htm#methods-of-combining-data). Si les données sont laissées dans leur base de données d’origine, il s’agit d’une connexion en direct. Il est également possible d’intégrer une copie des données dans Tableau sous la forme d’un extrait qui peut être actualisé si vous le souhaitez.

**Volet Données :** le volet Données est l’emplacement où les informations sémantiques sont capturées, y compris les noms de champs, les alias de membres, les hiérarchies, les groupes, les ensembles, les calculs, les agrégations et les couleurs par défaut, ainsi que les descriptions de champs.

**Source de données :** prises ensemble, les modifications apportées dans l’onglet Source de données et le volet Données constituent la _source de données_. Une source de données peut être une ressource publiée ou un fichier, ou être contenue dans le classeur dans lequel elle a été créée.

- Une source de données publiée (PDS) est une ressource autonome sur Tableau Cloud ou Tableau Server.
- Localement, vous pouvez également avoir des versions basées sur des fichiers d’une source de données Tableau :
    - `.tds` est l’extension de fichier d’une source de données Tableau qui contient des informations autres que les données (connexion et sémantique uniquement).
    - `.tdsx` est l’extension de fichier d’une source de données Tableau complète qui contient des informations autres que les données, ainsi que les données elles-mêmes.
    - `.hyper` est l’extension de fichier pour un extrait (précédemment `.tde`), qui contient une copie des données (les données elles-mêmes).

**Remarque** : une source de données publiée est l’équivalent le plus proche d’une couche sémantique ou d’un modèle sémantique dans Tableau.

### Petit aparté sur les données Tableau pour le public Salesforce

Tableau exploite des données provenant d’une grande variété de bases de données et de technologies, qu’elles soient locales ou dans le cloud. Étant donné que les données ne proviennent pas d’un cloud Salesforce spécifique avec tous les objets de données spécifiques que cela implique, la modélisation et la mise en forme des données sont très flexibles et il n’y a pas vraiment de concept de formats de données modélisés.

Les modèles de normalisation et les modèles sémantiques sont principalement capturés à l’aide de sources de données publiées (PDS).

![](/tableau/current/fr-fr/tableau-next/fr-fr/Img/tab_next_data_flow_500x708.png)

## Fondamentaux de la sémantique des données

- Les **données** sont les faits bruts (chiffres, observations et mesures).
- Les **informations** sont l’interprétation de ces données ou les connaissances qui découlent du traitement et de la compréhension des données.
- La **sémantique** est le tremplin entre les données sous-jacentes et les informations qui en sortent.

Le terme vient du concept linguistique de sémantique vs syntaxe. La syntaxe est la manière dont vous dites quelque chose, la sémantique en est la signification. Ce concept « _La sémantique est la signification_ » s’applique à la sémantique en tant que contexte des données. La sémantique comprend par exemple la manière dont les tables sont combinées dans le modèle de données, les informations sur les champs ou les colonnes de données et la façon dont elles peuvent interagir les unes avec les autres, des informations supplémentaires telles que l’agrégation par défaut et les calculs effectués en plus des données brutes.

Un ensemble de données peut contenir toutes les informations dont vous avez besoin, mais [si vous n’arrivez pas à en tirer un sens, elles ne servent à rien](https://help.tableau.com/current/pro/desktop/fr-fr/find_good_datasets.htm#4-a-good-data-set-has-metadata-or-a-data-dictionary). Il a besoin de sémantique pour être utile.

Le cas d’utilisation métier est indissociable des détails de la sémantique. La sémantique est la description des données ou de leur contexte métier. La sémantique peut être décomposée en catégories telles que la modélisation des données ; les métadonnées et la description des champs ; les agrégations par défaut ; les hiérarchies, les groupes et les ensembles ; et les calculs.

Quelques exemples :

- **Modélisation des données**
    - Comment connecter les tables de données es unes aux autres ? Faut-il réunir les quatre tables de ventes trimestrielles ? La table des médecins doit-elle être directement reliée à la table des patients, ou les deux doivent-elles être reliées à la table des rendez-vous ?
- **Métadonnées des champs** (nom du champ, type de données, alias de membre)
    - Le _Nom_ est-il le nom d’un compte ou d’un contact ?
    - La _Remise_ est-elle un champ booléen indiquant si une remise est appliquée ou non, un champ de chaîne pour le type Remise ou une mesure discrète du montant de la remise ?
- **Description des champs**
    - Par exemple, ce peut être un commentaire indiquant que _APR_, dans cet ensemble de données, désigne « Adjusted Pitching Runs », et non pas « Annual Percent Return », et qu’il est calculé comme suit `APR = L * IP - R / pf(P)` : où L : nombre moyen de points inscrits à chaque manche dans la ligue, IP : manches lancées, R : points alloués, pf(P) : facteur de parc pour le parc domicile du joueur P.
- **Agrégations par défaut**
    - Les listes doivent-elles être agrégées en tant que COUNT (comptabilisation de chaque instance) ou COUNTD (comptabilisation des valeurs uniques seulement) ?
    - L’agrégation par défaut d’une mesure doit-elle être SUM ou AVG ?
- **Hiérarchies, ensembles, groupes**
    - Dans un ensemble de départements d’une université, le département d’ingénierie peut être son propre collège, alors que les départements d’histoire, de littérature, de philosophie et de sciences politiques peuvent, tous ensemble, former le collège des arts libéraux.
- **Calculs**
    - Champs dérivés de champs qui existent nativement dans les données, mais qui doivent être manipulés ou combinés, par exemple définir un cas de support obsolète comme un dossier ouvert depuis 10 jours pour un compte standard, mais seulement 2 jours pour un compte premium.

## Sémantique dans Tableau et Sémantique Tableau

En l’absence d’une couche sémantique réutilisable, les modèles de données, les définitions sémantiques et les champs calculés peuvent être créés de manière ponctuelle, ce qui entraîne des inefficacités et des risques d’erreur ou de désalignement.

### Sémantique dans Tableau

La sémantique n’a rien de nouveau pour le public de Tableau. Elle fait simplement partie de la source de données, en particulier d’une source de données publiée (PDS). La source de données publiée est l’endroit où vous contrôlez les définitions sémantiques de vos données.

En raison de la philosophie du [cycle de l’analytique visuelle](https://help.tableau.com/current/blueprint/fr-fr/bp_cycle_of_visual_analysis.htm) de Tableau, la sémantique n’a jamais été abstraite en une couche distincte. L’environnement de création est l’emplacement où le modèle de données (onglet Source de données) et la sémantique (le volet Données) sont développés.

### Sémantique Tableau

La [Sémantique Tableau](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) reprend l’approche de séparation de la sémantique en une couche distincte de l’analyse afin que les modèles sémantiques puissent être créés une seule fois et utilisés dans une variété d’analyses ou même de produits. La Sémantique Tableau s’intègre dans Data 360 et les environnements Tableau Next comme étape entre les données et l’analyse. L’unité d’une couche sémantique est un _modèle sémantique_. Le modèle sémantique contient à la fois le modèle de données et les définitions sémantiques des données. Dans la Sémantique Tableau, le Générateur de modèle sémantique est l’interface utilisateur permettant de créer un modèle sémantique. Ces modèles sémantiques peuvent être créés dans Data 360 ou Tableau Next.

## Interopérabilité

Avec le [connecteur Sémantique Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/examples_tableau_semantics.htm) pour Tableau, vous pouvez effectuer des analyses dans Tableau en utilisant un modèle sémantique à partir de Tableau Next. Sinon, via la [création d’un modèle sémantique à partir d’une source de données publiée (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5), vous pouvez effectuer une analyse dans Tableau Next en utilisant une source de données Tableau.