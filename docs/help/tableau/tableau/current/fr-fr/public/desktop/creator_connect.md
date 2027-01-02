---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b51864cb4fbd911e75f397d0e72e3ea44a4f398acac615be99631bb0cc94fed
title: "Creators : se connecter à des données sur le Web"
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eed1bde54face5cc3982dc1eea8c04cbb77d8933e2b2ca9ed07fb11a657a2e35
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Passer au contenu principal](#main-content)

# Creators : se connecter à des données sur le Web

Avant de pouvoir créer un classeur ou une vue sur le Web pour analyser vos données sur le Web, vous devez vous connecter à vos données.Tableau prend en charge la connexion à des sources de données sur le Web publiées via Tableau Desktop, ou la connexion à des données directement via Tableau Cloud, Tableau Server ou Tableau Public.

Depuis la version 2019.3, Tableau Catalog est disponible dans le cadre de l’offre Data Management pour Tableau Server et Tableau Cloud.Lorsque Tableau Catalog est activé dans votre environnement, en plus de la navigation et de la connexion aux données depuis l’option Explorer, vous pouvez naviguer à d’autres types de données et vous y connecter, par exemple des bases de données et des tables, à partir de Tableau Catalog. Pour plus d’information sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_catalog_overview.htm).Depuis la version 2021.4, Data Management comprend des connexions virtuelles, un point d’accès central aux données.Pour plus d’informations, consultez « À propos des connexions virtuelles et des stratégies de données » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-fr/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm).

## Ouvrir la page Connexion aux données

Sur le Web, vous utilisez la page Connexion aux données pour accéder aux données auxquelles vous souhaitez vous connecter.Après vous être connecté à Tableau Server ou Tableau Cloud, vous pouvez ouvrir cette page de deux manières :

- Accueil \> Nouveau > Classeur
- Explorer > Nouveau > Classeur

Si vous êtes sur Tableau Public, vous pouvez ouvrir cette page à partir de votre profil d’auteur :

- Mon profil \> Créer une visualisation

La boîte de dialogue Se connecter aux données affiche une liste déroulante de contenu mixte populaire.Si vous possédez une licence Data Management, vous pouvez vous connecter aux données avec une connexion virtuelle, et si vous avez Data Management avec Tableau Catalog activé, vous pouvez également vous connecter à des ressources externes, telles que des bases de données, des fichiers et des tables.

Le champ de recherche réactif affiche une liste de suggestions qui se met à jour au fur et à mesure que vous saisissez du texte.Filtrez les résultats par type de données, statut de certification ou d’autres filtres selon le type de données sélectionné.Par exemple, certains types de données peuvent vous permettre de filtrer en fonction des balises, du type de connexion, des avertissements sur la qualité des données ou d’autres critères.Les anciennes versions de la boîte de dialogue sont d’un aspect et d’un fonctionnement légèrement différents, mais la fonction globale est similaire.

![Connectez-vous aux données sur Tableau Cloud avec des options de connexion à des sources de données, des connexions virtuelles, des bases de données et des fichiers ou des tables.](/tableau/current/fr-fr/public/desktop/fr-fr/Img/connect_to_data.png)

Dans la page Connexion aux données, les onglets que vous voyez dépendent du produit que vous utilisez.

Sur Tableau Server, sélectionnez l’un des onglets suivants pour vous connecter aux données : Sur ce site, Fichiers et Connecteurs.

### Se connecter aux données « Sur ce site »

1. Sélectionnez Sur ce site pour parcourir ou rechercher des sources de données publiées.
2. Sélectionnez la source de données sous Nom et cliquez sur le bouton Connexion.

**Remarque :** en plus de vous connecter aux sources de données, lorsque vous disposez de Data Management, vous pouvez utiliser Sur ce site pour vous connecter aux données à l’aide d’une connexion virtuelle.Lorsque Tableau Catalog est activé, vous pouvez également vous connecter à des bases de données, des fichiers et des tables.

### Se connecter à des fichiers

Tableau prend en charge le téléchargement de fichiers Excel, de sources de données textuelles (.xlsx, .csv, .tsv) et de fichiers de données spatiales qui ne nécessitent qu’un seul fichier (.kml, .geojson, .topojson, .json, et fichiers de formes Esri et bases de données spatiales de fichiers Esri compressés dans un .zip) directement dans votre navigateur.Dans l’onglet Fichiers de la fenêtre Se connecter aux données, connectez-vous à un fichier en le faisant glisser et en le déposant dans le champ ou en cliquant sur Télécharger depuis l’ordinateur.La taille de fichier maximale que vous pouvez télécharger est de 1 Go.

### Utiliser des connecteurs

Depuis l’onglet Connecteurs, vous pouvez vous connecter à des données hébergées dans une base de données sur le cloud ou à un serveur de votre entreprise.Vous devez fournir des informations de connexion pour chaque connexion de données que vous effectuez.Par exemple, pour la plupart des connexions de données, vous devez fournir un nom de serveur ainsi que vos informations de connexion.

L’onglet [Connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) contient des informations sur la manière de connecter Tableau à chacun de ces types de connecteurs pour configurer votre source de données.Si le connecteur dont vous avez besoin n’apparaît pas dans l’onglet Connecteurs, vous pouvez vous connecter aux données via Tableau Desktop et publier votre source de données sur Tableau Cloud ou Tableau Server pour la création Web.Pour en savoir plus, consultez [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources.htm) dans Tableau Desktop.

Une fois que Tableau s’est connecté à vos données, le volet Source de données s’ouvre afin que vous prépariez les données pour l’analyse et commenciez à créer votre vue.Pour en savoir plus, consultez [Creators : préparer les données sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/creator_data_prep.htm).

#### Connecteurs Tableau Server

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Connecteur Esri‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA (pour les connexions virtuelles uniquement)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>Listes SharePoint‡</p><p>SingleStore (anciennement MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Non disponible sur les serveurs Linux.

\*\*Google BigQuery nécessite OAuth lors de la création de sources de données depuis le Web.Pour en savoir plus sur la façon dont les administrateurs de serveur peuvent [Configurer OAuth pour Google](https://help.tableau.com/current/server/fr-fr/config_oauth_google.htm).

\*\*\*La création Web Teradata ne prend actuellement pas en charge la fonctionnalité Query Banding.Consultez [Teradata](https://help.tableau.com/current/pro/desktop/fr-fr/examples_teradata.htm) pour plus de détails.

‡Prend en charge les connexions virtuelles si vous avez Data Management.Consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/server/fr-fr/dm_vconn_overview.htm) dans l’aide de Tableau Server pour plus de détails.

#### Connecteurs Tableau Catalog pris en charge

Tableau Catalog prend en charge la connexion à un sous-ensemble de connecteurs de données géré par Tableau Server.Si une source de données, une base de données, un fichier ou une table apparaît en grisé, vous ne pouvez pas vous connecter depuis Tableau Server.Vous pouvez par contre vous connecter à partir du volet Connexion de Tableau Desktop si vous disposez des autorisations correctes.

Sur Tableau Cloud, sélectionnez l’un des onglets suivants pour vous connecter aux données : Sur ce site, Fichiers, Connecteurs et Dashboard Starters.

### Se connecter aux données « Sur ce site »

1. Sélectionnez Sur ce site pour accéder à des sources de données publiées ou les rechercher.
2. Sélectionnez la source de données sous Nom et cliquez sur le bouton Connexion.

**Remarque :** en plus de vous connecter aux sources de données, lorsque vous disposez de Data Management, vous pouvez utiliser Sur ce site pour vous connecter aux données à l’aide d’une connexion virtuelle.Lorsque Tableau Catalog est activé, vous pouvez également vous connecter à des bases de données, des fichiers et des tables.

### Se connecter à des fichiers

Tableau prend en charge le téléchargement de sources de données Excel ou texte (.xlx, .csv, .tsv) directement dans votre navigateur.Dans l’onglet Fichiers du volet Se connecter aux données, connectez-vous à un fichier Excel ou texte en le faisant glisser et en le déposant dans le champ et en cliquant sur Télécharger depuis l’ordinateur.La taille de fichier maximale que vous pouvez télécharger est de 1 Go.

### Utiliser des connecteurs

Depuis l’onglet Connecteurs, vous pouvez vous connecter à des données hébergées dans une base de données sur le cloud ou à un serveur de votre entreprise.Vous devez fournir des informations de connexion pour chaque connexion de données que vous effectuez.Par exemple, pour la plupart des connexions de données, vous devez fournir un nom de serveur ainsi que vos informations de connexion.

La section [Connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) contient des informations sur la façon de connecter Tableau à vos données à l’aide de connecteurs.Si le connecteur dont vous avez besoin n’apparaît pas dans l’onglet Connecteurs, vous pouvez vous connecter aux données via Tableau Desktop et publier votre source de données sur Tableau Cloud ou Tableau Server pour la création Web.Pour en savoir plus, consultez [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_datasources.htm) dans Tableau Desktop.

**Remarque** : si vous ne pouvez pas vous connecter à vos données depuis Tableau Cloud, vérifiez si la base de données est accessible publiquement.Tableau Cloud peut uniquement se connecter à des données accessibles depuis l’Internet public.Si vos données se trouvent derrière un réseau privé, vous pouvez vous connecter à l’aide de Tableau Bridge.Pour en savoir plus, consultez [Publicateurs : Utiliser Tableau Bridge pour garder à jour les données Tableau Cloud](https://help.tableau.com/current/online/fr-fr/qs_refresh_local_data.htm).

#### Connecteurs Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (compatible avec SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Connecteur Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (compatible avec MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (pour les connexions virtuelles uniquement)‡</p><p>Listes SharePoint‡</p><p>SingleStore (anciennement MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Pour plus d’informations sur l’utilisation de la norme OAuth 2.0 pour Google BigQuery, OneDrive et Dropbox dans Tableau Cloud, consultez [Connexions OAuth](https://help.tableau.com/current/online/fr-fr/protected_auth.htm).

\*\*La création Web Teradata ne prend actuellement pas en charge la fonctionnalité Query Banding. Consultez [Teradata](https://help.tableau.com/current/pro/desktop/fr-fr/examples_teradata.htm) pour plus de détails.

‡Prend en charge les connexions virtuelles si vous avez Data Management. Consultez [À propos des connexions virtuelles et des stratégies de données](https://help.tableau.com/current/online/fr-fr/dm_vconn_overview.htm) dans l’aide de Tableau Cloud pour plus de détails.

§ Tableau Cloud ne prend pas en charge SSL à l’aide de Google Cloud SQL.

#### Connecteurs Tableau Catalog pris en charge

Tableau Catalog prend en charge la connexion à un sous-ensemble de connecteurs de données géré par Tableau Cloud.Si une source de données, une base de données, un fichier ou une table apparaît en grisé, vous ne pouvez pas vous connecter depuis Tableau Cloud.Vous pouvez par contre vous connecter à partir du volet Connexion de Tableau Desktop si vous disposez des autorisations correctes.

### Utiliser les Dashboard Starters

Dans Tableau Cloud, vous pouvez créer et analyser rapidement des données à partir de LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM et QuickBooks Online à l’aide des Dashboard Starters.Sur l’onglet Dashboard Starter, dans la liste des modèles prédéfinis, sélectionnez une option et cliquez sur Utiliser le tableau de bord.Consultez [Dashboard Starters pour les sources de données basées sur le cloud](https://help.tableau.com/current/pro/desktop/fr-fr/starters.htm) pour plus de détails.

### Création Web avec Tableau Bridge

Lors de la création de vues de données ou si vous travaillez directement sur le Web dans Tableau Cloud, Tableau Bridge prend en charge toutes les requêtes pour un large éventail de bases de données et d’environnements de données cloud :

- **Connecteurs nommés** : vous pouvez établir de nouvelles connexions de données directement pendant les sessions de création Web pour tous les connecteurs nommés pris en charge exposés dans le volet Connexion de Tableau Cloud.
- **Connecteurs non nommés/génériques** : la création Web est entièrement compatible avec certains connecteurs de base de données non nommés lors de la modification de contenu qui pointe déjà vers une architecture fonctionnelle préexistante soutenue par Bridge. Il s’agit notamment des éléments suivants :
    
    - L’option Modifier la source de données peut ne pas être disponible pour tous les connecteurs non nommés.
    - Modification d’une source de données intégrée dans un classeur cloud existant et fonctionnel.

Tableau ne prend pas en charge la modification des sources de données publiées via la création Web dans tous les scénarios. Les limitations sont les suivantes :

- L’option **Modifier la source de données** peut ne pas être disponible pour les sources de données publiées qui utilisent des connecteurs non nommés (génériques). Le bouton apparaît en grisé.
- La modification d’une source de données publiée en direct qui contient plusieurs connexions à des sources de données Bridge n’est actuellement pas prise en charge et entraînera une erreur.

Pour plus de détails, voir [Connectivité avec Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm).

Sélectionnez l’un des onglets suivants pour vous connecter aux données : sur Tableau Public, Fichiers et Connecteurs.

### Connexion aux données sur Tableau Public

1. Sélectionnez Sur Tableau Public pour parcourir ou rechercher des sources de données publiées.
2. Sur une source de données, cliquez sur le bouton Connexion.

### Se connecter à des fichiers

Tableau prend en charge le téléchargement de sources de données Excel ou texte (.xlx, .csv, .tsv) directement dans votre navigateur.Dans l’onglet Fichiers du volet Se connecter aux données, connectez-vous à un fichier Excel ou texte en le faisant glisser et en le déposant dans le champ et en cliquant sur Télécharger depuis l’ordinateur.La taille de fichier maximale que vous pouvez télécharger est de 1 Go.

Si vous n’avez pas d’ensemble de données, consultez les [exemples d’ensembles de données](https://public.tableau.com/fr-fr/s/resources?qt-overview_resources=1#qt-overview_resources) gratuits sur le site Web de Tableau Public.

### Utiliser des connecteurs

Depuis l’onglet Connecteurs, vous pouvez vous connecter à des données hébergées dans une base de données sur le cloud.Vous devez fournir des informations de connexion pour chaque connexion de données que vous effectuez.Par exemple, pour la plupart des connexions de données, vous devez fournir vos informations de connexion.

La section [Connecteurs pris en charge](https://help.tableau.com/current/pro/desktop/fr-fr/exampleconnections_overview.htm) contient des informations sur la façon de connecter Tableau à vos données à l’aide de connecteurs.Si le connecteur dont vous avez besoin n’apparaît pas dans l’onglet Connecteurs, vous pouvez vous connecter aux données via Tableau Desktop et créer un extrait de données.

**Remarque** : si vous ne pouvez pas vous connecter à vos données depuis Tableau Public, vérifiez si la base de données est accessible publiquement.Tableau Public peut uniquement se connecter à des données accessibles depuis l’Internet public.

#### Connecteurs Tableau Public

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## Après vous être connecté

Une fois que Tableau s’est connecté à vos données, le volet Source de données s’ouvre afin que vous prépariez les données pour l’analyse et commenciez à créer votre vue.Pour en savoir plus, consultez [Creators : préparer les données sur le Web](https://help.tableau.com/current/pro/desktop/fr-fr/creator_data_prep.htm).

## Mettre les données à jour dans la création Web

**Mettre à jour les fichiers téléchargés dans Tableau Cloud ou Tableau Server** : si vous téléchargez manuellement un fichier (Excel ou texte) pour la création Web, Tableau ne peut pas actualiser le fichier automatiquement.Pour mettre à jour vos données, sélectionnez « Modifier la connexion » pour télécharger une nouvelle version du fichier.

Dans Tableau Public, accédez à votre visualisation et cliquez sur Demander une mise à jour.Vous pouvez également garder vos données à jour automatiquement en sélectionnant « Keep this data in sync » (Garder ces données synchronisées) dans Tableau Desktop Public Edition.

**Mettre à jour des sources de données publiées basées sur des fichiers dans Tableau Cloud** : si vous avez une source de données publiée dans Tableau Cloud (publiée via Tableau Desktop) qui utilise des données basées sur des fichiers, vous pouvez la garder à jour à l’aide de Tableau Bridge.Pour plus d’informations, consultez [Développer les options d’actualisation des données à l’aide de Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_sync_local_data.htm).

La modification d’une source de données publiée via la création Web n’est pas prise en charge dans tous les scénarios.Les limitations sont les suivantes :

- L’option Modifier la source de données n’est pas disponible pour les sources de données publiées qui utilisent des connecteurs non nommés (génériques).Le bouton peut apparaître en grisé.
- La modification d’une PDS en direct (qu’elle soit créée via la création Web ou publiée depuis Tableau Desktop) peut entraîner une erreur de connexion.Tableau Cloud peut tenter une connexion directe à la base de données au lieu de passer par Bridge, provoquant l’échec de la demande.
- La modification d’une PDS en direct contenant plusieurs connexions à des sources de données Bridge n’est pas prise en charge actuellement et entraînera une erreur.

Comprendre les erreurs lors de la création Web avec Bridge

Les messages d’erreur affichés pendant les échecs de la création Web peuvent ne pas indiquer clairement un problème lié à Bridge.Scénarios courants et ce qu’ils signifient :

- Une erreur de réseau ou de délai d’expiration de connexion (par ex. « Une erreur liée au réseau ou à l’instance s’est produite » ou « Expiration du délai de connexion ») peut indiquer que Tableau Cloud est revenu à une tentative de connexion directe au lieu d’un routage via Bridge.Vérifiez que votre client Bridge est connecté et affecté au pool correct.
- Une erreur NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL indique qu’il n’y a aucun agent Bridge affecté au pool nommé configuré pour votre site.Affectez un client Bridge actif pour résoudre ce problème.
- Si le bouton Modifier la source de données s’affiche en grisé, la source de données utilise un connecteur non nommé pour lequel la modification via la création Web n’est pas prise en charge actuellement.