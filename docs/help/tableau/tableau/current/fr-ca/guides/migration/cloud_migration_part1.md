---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49dc14bb14267c5bb28cb23696656f8769990591495b0904404a6a8461b9e16f
title: Planifier votre migration
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41d3ce9628b7babc2c4367a9f13ce6ddc53e31250c4891e1059f2f3082362c0a
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Planifier votre migration

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Cette rubrique vous présente deux tâches de planification importantes que vous devez effectuer avant la migration : votre stratégie de connectivité des données et l’établissement de votre mécanisme d’authentification. Vous trouverez une liste qui résume les différences de fonctionnalités dans la rubrique d’aide de Tableau Server, _Considérations techniques pour la migration de Tableau Server vers Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/fr-ca/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/migrate_server_to_cloud_overview.htm)). Exécutez l’[Évaluation de l’état de préparation technique à la migration vers Tableau Cloud](https://exchange.tableau.com/fr-ca/products/921) pour savoir s’il faut adapter certains cas d’utilisation avant de migrer vers Tableau Cloud.

## Découvrir Tableau Cloud

Si vous débutez dans Tableau Cloud, nous vous recommandons d’en apprendre davantage sur la plateforme en vous inscrivant à un [cours autoguidé](https://www.tableau.com/fr-ca/learn/training/elearning) en ligne. Ces cours peuvent servir d’introduction à Tableau Cloud et vous permettront de mettre les choses en contexte lorsque vous planifiez votre migration.

Si vous avez déjà des notions d’administration de Tableau Server, vous constaterez que bon nombre de vos tâches sont en grande partie les mêmes dans Tableau Cloud. Cependant, avec le passage à Tableau Cloud, les tâches de déploiement et de gestion du logiciel seront prises en charge par Tableau en tant que service géré. Vous pouvez nous confier les mises à niveau. Consultez le billet de blog [Dois-je déplacer mes analyses vers Tableau Cloud?](https://www.tableau.com/fr-ca/blog/should-i-move-my-analytics-cloud) pour obtenir plus de détails. Avec Tableau Cloud, vous pourrez consacrer davantage vos efforts pour fluidifier la connectivité des données, doter les utilisateurs des meilleures pratiques et développer une communauté d’analystes. Pour en savoir plus sur la gestion d’un site Tableau Cloud, et pour obtenir un ensemble de ressources qui vous aideront à vous familiariser dans l’administration, rendez-vous sur la page [administrateur de site Tableau Cloud](https://www.tableau.com/fr-ca/learn/get-started/online-admin).

## Planifier votre stratégie de données pour Tableau Cloud

Tableau Cloud peut se connecter à des dizaines de sources de données, mais il est essentiel que vous élaboriez un plan de connectivité des données avant de commencer une migration. Dans cette section, nous vous présenterons la meilleure façon de procéder et nous décrirons les deux façons dont Tableau Cloud se connecte aux données.

L’objectif à ce stade est de valider votre capacité à prendre en charge vos besoins actuels en matière de données après la migration vers Tableau Cloud.

### Nettoyage : êtes-vous satisfait de votre contenu?

Avant de commencer à évaluer les différents types de données et la manière dont vous allez migrer toutes vos sources de données, vos classeurs et vos projets dans Tableau Cloud, nous vous recommandons de profiter de cette migration pour faire un peu de nettoyage. La plupart des organisations qui utilisent Tableau Server depuis plus d’un an ou deux collectent une certaine quantité de contenu obsolète : classeurs, sources de données, projets et flux. Nous vous recommandons de suivre ces étapes avant de procéder à la migration :

- Vous pouvez utiliser la vue administrative _Contenu obsolète_ ([Windows](https://help.tableau.com/current/server/fr-ca/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/adminview-stale-content.htm)) dans Tableau Server pour déterminer le contenu qui n’est plus utilisé. Il est généralement absurde de déplacer d’anciens contenus archivés vers Tableau Cloud. N’y pensez même pas!
- Comme la plupart des organisations qui utilisent Tableau Server depuis un certain temps, la hiérarchie de votre contenu et la structure de vos autorisations ont probablement « évolué » de manière naturelle et sans doute un peu désordonnée. Lorsque vous planifiez la migration, élaborez une stratégie qui optimisera les structures de projets, de groupes et d’autorisations dans votre nouveau site Tableau Cloud.
- Si vous êtes un client Tableau Data Management, utilisez les outils pour gérer le nettoyage, la combinaison et le traitement des données dans le cadre de la migration en cours.

### Optimiser les performances du tableau de bord

En matière de performances, rappelez-vous que si vos tableaux de bord sont lents sur Tableau Server, ils le seront probablement aussi sur Tableau Cloud. Avant de migrer, résolvez tous les problèmes de performances du tableau de bord en suivant les étapes décrites dans [Optimiser les performances du classeur](https://help.tableau.com/current/pro/desktop/fr-ca/performance_tips.htm). En procédant à des ajustements avant la migration, vous êtes assuré de bénéficier des mêmes performances améliorées sur Tableau Cloud.

### Dresser une liste et créer une stratégie de source de données

À l’issue du nettoyage du contenu existant, il faut dresser un inventaire de vos sources de données. Cet exercice vise à déterminer comment vous aiderez les utilisateurs de votre organisation avec les sources de données qu’ils utilisent actuellement.

Pour chaque source de données :

- comparez-la avec la table du connecteur Tableau Cloud dans la section suivante. Si elle est prise en charge, vous pourrez facilement établir les prochaines étapes. Si elle ne figure pas dans la table...
- Consultez la section [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-ca/to_sync_local_data.htm) pour déterminer si votre type de données est pris en charge par Tableau Bridge.
- Si la source de données est un fichier statique, Tableau Cloud prend en charge le téléversement de sources de données Excel ou texte (.xlsx, .csv, .tsv) directement à partir du navigateur ou de Tableau Desktop. La taille de fichier maximale que vous pouvez téléverser est de 1 Go. Il est plus probable que vos utilisateurs se connectent à ces types de fichiers dans un répertoire commun partagé. Si c’est le cas, vous pouvez téléverser ces fichiers vers un nuage public tel que Google Drive, Dropbox ou OneDrive, par exemple. Si ce n’est pas le cas, vous pouvez utiliser Bridge. Vous (ou vos utilisateurs) pouvez ensuite configurer Tableau Cloud pour vous connecter à ces espaces en vue d’une connexion de données en direct.
- Exécutez l’[Évaluation de l’état de préparation technique à la migration vers Tableau Cloud](https://exchange.tableau.com/fr-ca/products/921) pour savoir s’il faut adapter certains cas d’utilisation avant de migrer vers Tableau Cloud.

#### Connecteurs Tableau Cloud pris en charge

Les connecteurs suivants sont pris en charge dans Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatible avec SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama par Salesforce‡</p><p>Denodo‡</p><p>Dremio par Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connecteur Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatible avec MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>Protocole de données ouvertes‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (pour les connexions virtuelles uniquement)‡</p><p>Listes SharePoint‡</p><p>SingleStore (anciennement MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Pour plus d’information sur l’utilisation de la norme OAuth 2.0 pour Google BigQuery, OneDrive et Dropbox dans Tableau Cloud, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-ca/protected_auth.htm).

\*\*La création Web Teradata ne prend actuellement pas en charge la fonctionnalité Bandes de requêtes. Consultez [Teradata](https://help.tableau.com/current/pro/desktop/fr-ca/examples_teradata.htm) pour plus de détails.

‡ Prend en charge les connexions virtuelles si vous disposez de Gestion des données. Consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/online/fr-ca/dm_vconn_overview.htm) dans l’aide de Tableau Cloud pour plus de détails.

§Tableau Cloud ne prend pas en charge SSL à l’aide de Google Cloud SQL.

## Comptes utilisateurs et authentification

La deuxième étape essentielle de la planification consiste à définir le mécanisme d’authentification que vous souhaitez utiliser pour les utilisateurs de Tableau Cloud.

Le compte utilisateur par défaut sur Tableau Cloud est appelé TableauID. TableauID nécessite une authentification multifacteur (MFA) pour sécuriser l’accès à Tableau Cloud. Consultez [À propos de l’authentification multifacteur et de Tableau Cloud](https://help.tableau.com/current/online/fr-ca/security_auth.htm#mfa_requirement) dans la documentation de Tableau Cloud.

Si votre organisation utilise un fournisseur d’identité (IdP) pour activer l’authentification, vous pouvez sans doute l’utiliser pour Tableau Cloud. Nous prenons en charge l’authentification Salesforce et Google OpenID de manière native. Vous pouvez également configurer SAML pour Azure, Okta, OneLogin, AD FS, PingOne ou tout autre fournisseur d’identité prenant en charge l’authentification standard SAML 2.0.

Avant de continuer, passez en revue les options [d’authentification](https://help.tableau.com/current/online/fr-ca/security_auth.htm) de Tableau Cloud afin d’élaborer un plan.

Si votre organisation gère les identités avec Azure AD, Okta ou OneLogin, vous avez également la possibilité de provisionner automatiquement des utilisateurs et des groupes dans Tableau Cloud. Consultez la section [Automatiser le provisionnement des utilisateurs et la synchronisation des groupes par l’intermédiaire d’un fournisseur d’identité externe](https://help.tableau.com/current/online/fr-ca/scim_config_online.htm).

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. **Vous êtes ici** : Planifier votre migration
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration de l’utilisateur final](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm)