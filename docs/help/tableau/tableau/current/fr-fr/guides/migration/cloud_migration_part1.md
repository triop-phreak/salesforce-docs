---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8c5d5aa9df392195f6406b84ea2409f9f9689074f18c14f647e2b5287c41552
title: Planifier votre migration
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4945ae3dbd80d1a66b394ebc715debc08be9428cae893a1256c2e18987ce2e72
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Planifier votre migration

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Cette rubrique vous guide à travers deux tâches de planification importantes que vous devez effectuer avant la migration : votre stratégie de connectivité des données et la définition de votre mécanisme d’authentification. Vous trouverez une liste synthétique des différences de fonctionnalités dans la rubrique d’aide de Tableau Server _Considérations techniques concernant la migration de Tableau Server vers Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/fr-fr/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/migrate_server_to_cloud_overview.htm)). Lancez l’[Évaluation de la préparation technique à la migration vers Tableau Cloud](https://exchange.tableau.com/fr-fr/products/921) pour voir si vous devez adapter certains cas d’utilisation avant de migrer vers Tableau Cloud.

## En savoir plus sur Tableau Cloud

Si vous débutez avec Tableau Cloud, nous vous recommandons d’explorer la plate-forme en vous inscrivant à un [cours autoguidé](https://www.tableau.com/fr-fr/learn/training/elearning) en ligne. Ces cours peuvent servir d’introduction à Tableau Cloud et vous fourniront un contexte utile lorsque vous planifierez votre migration.

Si vous êtes habitué à administrer Tableau Server aujourd’hui, vous constaterez que bon nombre de vos tâches sont largement identiques dans Tableau Cloud. Cependant, avec le passage à Tableau Cloud, les tâches liées au déploiement et à la gestion du logiciel seront gérées par Tableau en tant que service géré. Vous pouvez nous laisser le soin de gérer les mises à niveau. Accédez au billet de blog [Dois-je déplacer mes analyses vers Tableau Cloud ?](https://www.tableau.com/fr-fr/blog/should-i-move-my-analytics-cloud) pour plus de détails. Avec Tableau Cloud, vous pourrez consacrer davantage d’énergie à assurer une connectivité fluide des données, à doter les utilisateurs des meilleures pratiques et à développer une communauté d’analytique. Pour plus de détails sur ce qu’implique la gestion d’un site Tableau Cloud et pour accéder à un ensemble de ressources qui vous aideront à démarrer en tant qu’administrateur, visitez la page [Administration de site Tableau Cloud](https://www.tableau.com/fr-fr/learn/get-started/online-admin).

## Planifier votre stratégie de données pour Tableau Cloud

Tableau Cloud peut se connecter à des dizaines de sources de données, mais il est essentiel que vous développiez un plan de connectivité des données avant d’entamer une migration. Dans cette section, nous allons vous expliquer la meilleure façon de procéder et décrire les deux manières dont Tableau Cloud se connecte aux données.

L’objectif à ce stade est de vérifier que vous pouvez prendre en charge vos exigences actuelles en matière de données après votre migration vers Tableau Cloud.

### Grand ménage : votre contenu vous donne-t-il satisfaction ?

Avant d’évaluer les différents types de données et les modalités de migration de vos sources de données, classeurs et projets dans Tableau Cloud, nous vous recommandons de profiter de cette migration pour faire un grand ménage. La plupart des organisations qui exécutent Tableau Server depuis plus d’un an ou deux collectent une certaine quantité de contenus obsolètes : classeurs, sources de données, projets et flux. Nous vous recommandons de suivre ces étapes avant de procéder à la migration :

- Vous pouvez utiliser la vue administrative _Contenu obsolète_ ([Windows](https://help.tableau.com/current/server/fr-fr/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/adminview-stale-content.htm)) dans Tableau Server pour identifier le contenu qui n’est plus utilisé. Il n’est généralement pas judicieux de déplacer un contenu ancien et archivé vers Tableau Cloud. Faites-lui vos adieux !
- Comme la plupart des organisations qui utilisent Tableau Server depuis un certain temps, votre hiérarchie de contenus et votre structure d’autorisations ont probablement évolué de manière organique et sans doute un peu désordonnée. Lorsque vous planifiez la migration, développez une stratégie qui optimisera les structures de projets, de groupes et d’autorisations dans votre nouveau site Tableau Cloud.
- Si vous êtes un client Tableau Data Management, utilisez les outils pour gérer le nettoyage, la combinaison et le traitement des données en vue du déplacement en attente.

### Optimiser les performances des tableaux de bord

En matière de performances, d’une manière générale, si vos tableaux de bord sont lents sur Tableau Server, ils le seront probablement également sur Tableau Cloud. Avant de migrer, résolvez tous les problèmes de performances du tableau de bord en suivant les étapes décrites dans [Optimiser les performances du classeur](https://help.tableau.com/current/pro/desktop/fr-fr/performance_tips.htm). En apportant des ajustements avant la migration, vous avez l’assurance de bénéficier des mêmes performances améliorées sur Tableau Cloud.

### Faites une liste et créez une stratégie de source de données

Après avoir nettoyé le contenu existant, il est temps de faire l’inventaire de vos sources de données. L’objectif de cet exercice est de déterminer comment vous allez prendre en charge les utilisateurs de votre organisation avec les sources de données qu’ils utilisent actuellement.

Pour chaque source de données :

- Effectuez une vérification croisée avec la table des connecteurs Tableau Cloud dans la section suivante. Si elle est prise en charge, vous pouvez continuer directement. Si elle n’est pas dans la table...
- Effectuez une vérification croisée de [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm) pour déterminer si votre type de données est pris en charge par Tableau Bridge.
- Si la source de données est un fichier statique, Tableau Cloud prend en charge le téléchargement de sources de données Excel ou texte (.xlsx, .csv, .tsv) directement depuis le navigateur ou Tableau Desktop. La taille de fichier maximale que vous pouvez télécharger est de 1 Go. Plus probablement, vos utilisateurs se connectent à ces types de fichiers dans un répertoire commun partagé. Si tel est le cas, vous pouvez télécharger ces fichiers sur un espace cloud public tel que Google Drive, Dropbox ou OneDrive, par exemple. Sinon, vous pouvez utiliser Bridge. Vous (ou vos utilisateurs) pouvez ensuite configurer Tableau Cloud pour vous connecter à ces espaces dans le cas d’une connexion de données en direct.
- Lancez l’[Évaluation de la préparation technique à la migration vers Tableau Cloud](https://exchange.tableau.com/fr-fr/products/921) pour voir si vous devez adapter certains cas d’utilisation avant de migrer vers Tableau Cloud.

#### Connecteurs Tableau Cloud pris en charge

Les connecteurs suivants sont pris en charge dans Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatible avec SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connecteur Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatible avec MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (pour les connexions virtuelles uniquement)‡</p><p>Listes SharePoint‡</p><p>SingleStore (anciennement MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Pour plus d’informations sur l’utilisation de la norme OAuth 2.0 pour Google BigQuery, OneDrive et Dropbox dans Tableau Cloud, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-fr/protected_auth.htm).

\*\*La création Web Teradata ne prend actuellement pas en charge la fonctionnalité Query Banding. Consultez [Teradata](https://help.tableau.com/current/pro/desktop/fr-fr/examples_teradata.htm) pour plus de détails.

‡Prend en charge les connexions virtuelles si vous avez Data Management. Consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm) dans l’aide de Tableau Cloud pour plus de détails.

§ Tableau Cloud ne prend pas en charge SSL à l’aide de Google Cloud SQL.

## Comptes utilisateur et authentification

La deuxième étape de planification essentielle consiste à identifier le mécanisme d’authentification que vous souhaitez utiliser pour les utilisateurs de Tableau Cloud.

Le compte utilisateur par défaut sur Tableau Cloud s’appelle TableauID. TableauID requiert une authentification multifacteur (MFA) pour garantir un accès sécurisé à Tableau Cloud. Consultez [À propos de l’authentification multifacteur et de Tableau Cloud](https://help.tableau.com/current/online/fr-fr/security_auth.htm#mfa_requirement) dans la documentation de Tableau Cloud.

Si votre organisation utilise un fournisseur d’identité (IdP) pour activer l’authentification, vous pouvez probablement l’utiliser pour Tableau Cloud. Nous prenons en charge l’authentification Salesforce et Google OpenID de manière native. Vous pouvez également configurer SAML pour Azure, Okta, OneLogin, AD FS, PingOne ou tout fournisseur d’identité prenant en charge l’authentification SAML 2.0 standard.

Avant de continuer, passez en revue les options d’[authentification](https://help.tableau.com/current/online/fr-fr/security_auth.htm) Tableau Cloud pour développer un plan.

Si votre organisation gère les identités avec Azure AD, Okta ou OneLogin, vous pouvez également provisionner automatiquement les utilisateurs et les groupes dans Tableau Cloud. Voir [Automatiser l’approvisionnement des utilisateurs et la synchronisation des groupes via un fournisseur d’identité externe](https://help.tableau.com/current/online/fr-fr/scim_config_online.htm).

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. **Vous êtes à cette étape** : Planifier votre migration
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm)
7. [Ajouter des utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration des utilisateurs](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm)