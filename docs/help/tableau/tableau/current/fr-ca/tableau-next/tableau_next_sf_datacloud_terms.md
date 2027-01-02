---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09683abc2d278787bb72a24caae69decd0a472906bd602d8922b473c83c006dc
title: Comprendre les termes de Salesforce et de Data Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/fr-ca/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c607aed838092d86312f156c98af65fbccac6e4ac0e791814f3300e85463de25
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Passer au contenu principal](#main-content)

# Comprendre les termes de Salesforce et de Data Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Alors que [Tableau Next et Tableau](https://help.tableau.com/current/online/fr-ca/tableau_next_tableau_product_overview.htm) renforcent leurs intégrations, nous ajoutons la possibilité d’effectuer des analyses où vous le souhaitez, peu importe où vos données sont hébergées. Cela signifie que la terminologie et les approches de Tableau et de Data 360 commencent à converger. Les utilisateurs habitués à un écosystème peuvent trouver l’autre écosystème déroutant ou étranger, mais au final, il s’agit toujours de données.

Cette rubrique vise à aider les utilisateurs à s’orienter, quel que soit le système qu’ils utilisent habituellement ou dans lequel ils sont amenés à travailler.

## Termes et concepts de données essentiels

Le vocabulaire relatif aux données est riche et varié. Au sens large, un **ensemble de données** désigne l’ensemble des données que vous utilisez.

- Une **base de données** est la plateforme technologique qui stocke réellement les données, comme Amazon Redshift, Firebird, Google Sheets ou Oracle.
- Les données sont souvent stockées sous la forme d’une **table** de données. Dans une base de données, il peut y avoir plusieurs tables ou vues. Dans Excel ou Google Sheets, chaque onglet de feuille est une table. Dans un fichier CSV, le fichier entier constitue la table.
- Si les données dont vous avez besoin sont réparties dans plusieurs tables, elles doivent être connectées dans un **modèle de données**. Un modèle de données est une représentation abstraite des relations entre les tables (les objets de données et leurs relations).

## Données dans Salesforce

Dans Data 360, les données sont ventilées selon différents concepts.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th>Type de données</th><th>Description</th></tr></thead><tbody><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Flux de données</a></strong></td><td><p>Les informations de connexion, comme la source d’origine (S3, Amazon, Google BigQuery,&nbsp;etc.), les champs importés, le champ utilisé comme clé primaire, la fréquence d’actualisation des données,&nbsp;etc.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Objet de lac de données (DLO)</a></strong></td><td><p>Les données ingérées dans Data&nbsp;360 ou référencées depuis un système externe, comme Snowflake, sont stockées dans un DLO. Les données stockées dans un DLO sont nettoyées, transformées et préparées pour le calcul et l’analyse.</p><p>Chaque table de données correspond à un DLO distinct.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Objet de modèle de données (DMO)</a></strong></td><td><p>Un objet Data&nbsp;360 décrivant la structure et le schéma des données stockées dans un ou plusieurs objets de lac de données. Un DMO est une table de données, mais il peut provenir d’un ou de plusieurs DLO. Le DMO convertit les données du DLO et les transforme en un format standardisé. Les ensembles de règles de résolution d’identité et autres mises en forme modélisés sont appliqués dans le DMO. Il existe des DMO standard et personnalisés.</p><p>Le <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">mappage des données</a> d’un DLO vers un DMO, combiné à la nature modélisée de la plupart des DMO, constituent la puissance d’harmonisation de Data&nbsp;360.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Objet de connaissance calculée (CIO)</a></strong></td><td>Un objet de modèle de données créé après le traitement d’une connaissance calculée. Les connaissances calculées aident à créer des métriques de type cube avec des mesures et des dimensions à partir des données de Data&nbsp;360. Vous pouvez connecter un objet de connaissance calculée (Calculated insight object, CIO) existant dans Data&nbsp;360 et l’ajouter comme ressource de données dans votre espace de travail.</td></tr><tr><td><strong>Valeurs séparées par des virgules (CSV)</strong></td><td><p>Fichier texte qui stocke les données dans un format de table. Les fichiers CSV sont couramment utilisés pour transférer des données entre applications et programmes.</p><p><i>Pour <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></i>&nbsp;: un fichier CSV peut être importé dans un espace de travail <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>, et ses données peuvent être téléversées et stockées dans Data&nbsp;360 en tant que DLO.</p></td></tr></tbody></table>

### Note sur les objets de données Salesforce pour les utilisateurs Tableau

Le flux de données correspond aux informations de connexion.

Le DLO est la copie brute des données du flux de données. Chaque DLO est une table unique.

Un DMO n’a pas d’équivalent direct dans Tableau. Un DMO peut être généré par plusieurs DLO (comme une « vue » dans une base de données) et chaque DMO correspond à une seule table.

Un CIO n’a pas d’équivalent dans Tableau, où les calculs sont des champs standards dans la source de données, comme tout autre champ.

## Données dans Tableau

Une [source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources_about.htm) Tableau comprend des informations de connexion à la base de données, le modèle de données, des informations d’accès aux données (identifiants d’accès, etc.) et d’actualisation de données, des informations sémantiques, et parfois même les données elles-mêmes. Les deux principaux éléments de l’interface utilisateur pour créer et modifier une source de données sont l’onglet Source de données et le volet Données.

**Onglet Source de données :** Dans l’onglet Source de données, les connexions de données à la base de données ou aux fichiers sous-jacents sont établies, le modèle de données est créé en combinant des tables d’une ou de plusieurs bases de données en une seule source de données via des [relations, des jointures et des unions](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_plan.htm#methods-of-combining-data). Si les données restent dans leur base de données d’origine, il s’agit d’une connexion en direct. Une copie des données peut également être importée dans Tableau sous forme d’extrait qui peut être actualisé si nécessaire.

**Volet Données :** Dans le volet Données, les informations sémantiques sont définies, notamment les noms de champs, les alias de membres, les hiérarchies, les groupes, les ensembles, les calculs, les agrégations et couleurs par défaut, et les descriptions de champs.

**Source de données :** Ensemble, les modifications apportées dans l’onglet Source de données et le volet Données forment la _source de données_. Une source de données peut être un actif publié ou un fichier. Elle peut également être intégrée directement au classeur où elle a été créée.

- Une source de données publiée (PDS) est une ressource autonome dans Tableau Cloud ou Tableau Server.
- Localement, vous pouvez également avoir des versions basées sur des fichiers pour une source de données Tableau :
    - L’extension de fichier `.tds` désigne une source de données Tableau contenant les métadonnées (connexion et sémantique uniquement).
    - L’extension de fichier `.tdsx` désigne une source de données Tableau complète contenant des métadonnées elles-mêmes (connexion et sémantique uniquement).
    - L’extension de fichier `.hyper` désigne un extrait (précédemment `.tde`), contenant une copie des données (les données elles-mêmes).

**Remarque** : Une source de données publiée est l’équivalent le plus proche d’une couche sémantique ou d’un modèle sémantique dans Tableau.

### Note sur les données Tableau pour le public Salesforce

Tableau exploite des données provenant d’une grande variété de bases de données et de technologies, locales ou dans le nuage. Comme les données ne proviennent pas d’un nuage Salesforce avec tous les objets de données spécifiques que cela implique, la modélisation et la mise en forme des données sont très flexibles et il n’existe pas de véritables formats de données modélisés.

Les modèles standard et sémantiques sont principalement gérés via des sources de données publiées (PDS).

![](/tableau/current/fr-ca/tableau-next/fr-ca/Img/tab_next_data_flow_500x708.png)

## Fondamentaux de la sémantique des données

- **Les données** sont des faits bruts (nombres, observations et mesures).
- **L’information** est l’interprétation de ces données, ou la connaissance qui découle de leur traitement et de leur compréhension.
- **La sémantique** est le pont entre les données sous-jacentes et les informations qui en découlent.

Le terme provient du concept linguistique opposant sémantique et syntaxe. La syntaxe, c’est la manière de le dire; la sémantique, c’est le sens. Ce concept de la _sémantique, c’est le sens_ s’applique à la sémantique dans le contexte des données. La sémantique englobe notamment la manière dont les tables sont combinées dans le modèle de données, les informations sur les champs ou les colonnes de données et leurs interactions, les informations supplémentaires telles que l’agrégation par défaut, et les calculs effectués sur les données brutes.

Un ensemble de données peut contenir toutes les informations qu’il vous faut, mais [sans la capacité d’en extraire du sens, il ne sert à rien](https://help.tableau.com/current/pro/desktop/fr-ca/find_good_datasets.htm#4-a-good-data-set-has-metadata-or-a-data-dictionary). Sans sémantique, il ne peut pas être utile.

Le cas d’utilisation métier est indissociable des détails de la sémantique. La sémantique est la description des données ou de leur contexte métier. La sémantique peut être divisée en différentes catégories, comme la modélisation des données; les métadonnées et descriptions des champs; les agrégations par défaut; les hiérarchies, groupes et ensembles; ainsi que les calculs.

Quelques exemples :

- **Modélisation des données**
    - Comment les tables de données peuvent être reliées entre elles. Doit-on réunir les quatre tables de ventes trimestrielles? La table des médecins doit-elle être directement liée à celle des patients, ou les deux tables doivent-elles être liées à la table des rendez-vous?
- **Métadonnées des champs** (nom de champ, type de données, alias de membre)
    - _Nom_ est-il le nom d’un compte ou d’un contact?
    - _Remise_ est-il un champ booléen indiquant si une remise est appliquée ou non, un champ de type chaîne pour le type de remise, ou une mesure discrète du montant de la remise?
- **Descriptions des champs**
    - Par exemple, précisez que dans cet ensemble de données, _APR_ désigne Adjusted Pitching Runs (Points de lancer ajustés), et non Annual Percent Return (Taux annuel en pourcentage). Le calcul s’effectue comme suit `APR = L * IP - R / pf(P)` où L : nombre moyen de points par manche lancée dans la ligue, IP : manches lancées, R : points accordés, pf(P) : facteur de parc pour le stade d’attache du joueur P.
- **Agrégations par défaut**
    - Doit-on agréger les Inscriptions en utilisant COUNT (comptage de chaque occurrence) ou COUNTD (comptage des valeurs uniques seulement)?
    - L’agrégation par défaut d’une mesure doit-elle être SUM ou AVG?
- **Hiérarchies, ensembles, groupes**
    - Dans un ensemble de départements universitaires, le département d’ingénierie peut constituer une faculté autonome, alors que les départements d’histoire, de littérature, de philosophie et de sciences politiques peuvent être regroupés en faculté des arts et sciences.
- **Calculs**
    - Les champs dérivés sont créés à partir de champs natifs dans les données, mais requièrent une manipulation ou une combinaison. Par exemple, on pourrait définir une demande d’assistance obsolète comme étant ouverte depuis 10 jours pour un compte standard, mais seulement depuis 2 jours pour un compte premium.

## Sémantique dans Tableau et Sémantique Tableau

Sans une couche sémantique réutilisable, les modèles de données, les définitions sémantiques et les champs calculés peuvent être créés ponctuellement et répétés, ce qui entraîne des inefficacités et des risques d’erreur ou d’incohérence.

### Sémantique dans Tableau

La sémantique n’est pas nouvelle pour les utilisateurs de Tableau. Elle est historiquement intégrée aux sources de données, particulièrement les sources de données publiées (PDS). La source de données publiée est l’endroit où vous contrôlez les définitions sémantiques de vos données.

Dans l’approche Tableau, où [l’analytique visuelle est cyclique](https://help.tableau.com/current/blueprint/fr-ca/bp_cycle_of_visual_analysis.htm), la sémantique n’a traditionnellement pas été construite dans une couche dédiée. C’est dans l’environnement de création qu’on construit conjointement le modèle de données (onglet Source de données) et la sémantique (volet Données).

### Sémantique Tableau

[Sémantique Tableau](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) adopte une approche qui consiste à séparer la sémantique en une couche distincte de l’analyse afin de pouvoir créer des modèles sémantiques et les utiliser dans une variété d’analyses ou de produits. Sémantique Tableau s’intègre dans les environnements Data 360 et Tableau Next et constitue l’étape entre les données et l’analyse. L’unité de la couche sémantique est un _modèle_ sémantique. Le modèle sémantique contient à la fois le modèle de données et les définitions sémantiques des données. Dans Sémantique Tableau, Semantic Model Builder est l’interface utilisateur permettant de créer un modèle sémantique. Ces modèles sémantiques peuvent être créés dans Data 360 ou Tableau Next.

## Interopérabilité

Le [connecteur Sémantique Tableau](https://help.tableau.com/current/pro/desktop/fr-ca/examples_tableau_semantics.htm) pour Tableau, permet d’effectuer des analyses dans Tableau en utilisant un modèle sémantique provenant de Tableau Next. Alternativement, en créant un [modèle sémantique à partir d’une source de données publiée (PDS),](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) vous pouvez effectuer une analyse dans Tableau Next en utilisant une source de données de Tableau.