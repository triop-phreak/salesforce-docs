---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5180f9dbc1c9613930f7abe1bf3fdd7a1f7cc1b6431f38b4715ad607fb038871
title: Connexion à vos données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f27fe97bc185619122e8d9fe57919af10f37ee08577a4d6b2006a83ec3dce79c
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Connexion à vos données

Avant de créer une vue et d’analyser vos données, vous devez d’abord connecter Tableau Desktop à vos données. : Tableau Desktop prend en charge la connexion à une variété de données, qui sont hébergées dans différents emplacements. Par exemple, vos données peuvent être hébergées sur votre ordinateur dans une feuille de calcul ou un fichier texte, ou dans une base de données big data, relationnelle ou cube (multidimensionnelle) sur un serveur de votre entreprise. Vous pouvez autrement vous connecter à des données du domaine public disponibles en ligne, par exemple des données de l’U.S. Census Bureau, ou à une source de données dans le nuage telle que Google Analytics, Amazon Redshift ou Salesforce. Pour une présentation visuelle de ce processus, visionnez la vidéo de formation [Connexion aux données avec Tableau Desktop](https://www.tableau.com/fr-ca/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (3 minutes).

Depuis la version 2019.3, Tableau Catalog est disponible comme partie intégrante de l’offre de Gestion des données pour Tableau Server et Tableau Cloud. Lorsque Tableau Catalog est activé dans votre environnement, en plus de vous connecter aux sources de données publiées, vous pouvez vous connecter aux bases de données et aux tables depuis Tableau Server dans le volet Connexion dans Tableau Desktop. Pour plus d’informations sur Tableau Catalog, consultez « À propos de Tableau Catalog » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_catalog_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_catalog_overview.htm). À partir de la version 2021.4, Gestion des données comprend des connexions virtuelles, un point d’accès central aux données. Pour plus d’informations, consultez « À propos des connexions virtuelles et des stratégies de données » dans l’aide de [Tableau Server](https://help.tableau.com/current/server/fr-ca/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/fr-ca/dm_vconn_overview.htm).

Pour des ressources et vidéos connexes, consultez [Connexion aux données avec Tableau Desktop](https://www.tableau.com/fr-ca/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089).

## Tableau Desktop et Tableau Studio

Dans Tableau Studio, vous pouvez vous connecter à vos données directement à partir de la barre d’outils en sélectionnant Se connecter. Dans le menu Se connecter, choisissez parmi les options de connexion suivantes :

Sources de données publiées : consultez votre site Tableau Server ou Tableau Cloud désigné, ou connectez-vous-y.

Fichiers : connectez-vous à une feuille de calcul, à un fichier texte ou à un fichier de données local. Dans la boîte de dialogue Se connecter à un fichier, vous pouvez faire glisser et déposer un fichier dans la zone de téléversement ou cliquer sur Parcourir pour sélectionner des fichiers sur votre ordinateur.

Connecteurs : connectez-vous à un serveur, à une base de données ou à une application infonuagique. Dans la boîte de dialogue Connecteurs, choisissez parmi les connecteurs disponibles, notamment Microsoft SQL Server, MySQL, Oracle et Amazon Redshift, ou utilisez la barre de recherche pour trouver un connecteur dans la liste complète des sources de nuage d’entreprise et de bases de données.

Sources de données enregistrées : connectez-vous à une source de données enregistrée. Dans la boîte de dialogue Sources de données enregistrées, utilisez la barre de recherche pour filtrer vos connexions enregistrées, ou sélectionnez une fiche dans la liste.

Lorsque vous lancez Tableau Desktop, les connecteurs de données qui sont disponibles sont répertoriés dans le volet **Connexion**, c’est-à-dire le volet de gauche de la page de **démarrage**. Dans Recherche de données, sélectionnez Tableau Server pour trouver des données à l’aide de Tableau Server ou Tableau Cloud. Les types de fichier sont répertoriés en premier, puis les types de serveur courants, ou les serveurs auxquels vous vous êtes connecté récemment. Cliquez sur **Plus** pour voir la liste complète des connecteurs de données que vous pouvez utiliser.

Pour les fichiers et les bases de données pris en charge, Tableau fournit des connecteurs intégrés qui sont conçus et optimisés pour ces types de données. Si votre type de fichier ou de base de données figure sous Connexion, utilisez ce connecteur intégré pour vous connecter à vos données. Si votre type de fichier ou de base de données ne figure pas dans la liste, vous avez peut-être la possibilité de créer votre propre connexion à l’aide de l’une des options Autres bases de données (JDBC), Autres bases de données (ODBC), un Connecteur de données Web ou un Module d’extension de connecteur créé à l’aide de Tableau Connector SDK. Tableau fournit une prise en charge limitée pour les connexions que vous créez à l’aide de ces options.

Les connecteurs de données pris en charge par votre exemplaire de Tableau Desktop sont déterminés par la version que vous avez achetée. Pour plus d’informations, consultez la liste des [connecteurs de données](https://help.tableau.com/current/pro/desktop/fr-ca/exampleconnections_overview.htm) sur le site Web de Tableau. Après vous être connecté aux sources de données, vous pouvez enregistrer les connexions pour qu’elles s’affichent sous la section **Sources de données enregistrées** dans le volet **Connexion**.

Vous fournissez divers renseignements pour chaque connexion de données que vous souhaitez effectuer. Par exemple, pour la plupart des connexions de données, vous devez fournir un nom de serveur ainsi que vos identifiants de connexion. Avec certaines connexions de données, vous pouvez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm), et les serveurs compatibles SSL nécessitent que vous sélectionniez la case à cocher Nécessite SSL lors de votre connexion. Les sections suivantes traitent des renseignements spécifiques que vous devez fournir pour chaque type de données auquel vous souhaitez vous connecter.

**Conseil :** Vous pouvez créer une source de données rapidement dans Tableau en copiant et en collant des données à l’aide du presse-papiers. Pour plus d’informations, consultez [Créer une source de données et ajouter une nouvelle connexion avec les données du presse-papiers](https://help.tableau.com/current/pro/desktop/fr-ca/clipboard_datasource.htm).

## Création Web Tableau Server et Tableau Cloud

Connectez-vous à votre site Tableau et sélectionnez Nouveau > Créer un classeur dans la page d’accueil pour ouvrir la page Se connecter aux données. Les onglets que vous voyez sur les pages dépendent du produit que vous possédez.

Sur Tableau Server, sélectionnez l’un des onglets suivants pour vous connecter aux données :

- **Sur ce site**. Parcourez ou recherchez des sources de données publiées. Si vous disposez de Gestion des données, vous pouvez également vous connecter aux données à l’aide d’une connexion virtuelle. Si vous avec activé Gestion des données avec Tableau Catalog, vous pouvez également vous connecter à des ressources externes telles que des bases de données, des fichiers et des tables.
- **Fichiers**. Téléversez des sources de données Excel ou texte (.xlx, .csv, .tsv) directement dans votre navigateur.
- **Connecteurs**. Connectez-vous à des données hébergées dans une base de données dans le nuage ou à un serveur de votre entreprise.

Pour plus d’informations sur la connexion aux données, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/creator_connect.htm).

Sur Tableau Cloud, sélectionnez l’un des onglets suivants pour vous connecter aux données :

- **Sur ce site**. Parcourez ou recherchez des sources de données publiées. Si vous disposez de Gestion des données, vous pouvez également vous connecter aux données à l’aide d’une connexion virtuelle. Si vous avec activé Gestion des données avec Tableau Catalog, vous pouvez également vous connecter à des ressources externes telles que des bases de données, des fichiers et des tables.
- **Fichiers**. Téléversez des sources de données Excel ou texte (.xlx, .csv, .tsv) directement dans votre navigateur.
- **Connecteurs**. Connectez-vous à des données hébergées dans une base de données dans le nuage ou à un serveur de votre entreprise.
- **Dashboard Starters**. Utilisez-les pour créer et analyser des données provenant d’Oracle Eloqua, Salesforce, ServiceNow ITSM et QuickBooks Online.

Pour plus d’informations sur la connexion aux données, consultez [Creators : se connecter à des données sur le Web](https://help.tableau.com/current/pro/desktop/fr-ca/creator_connect.htm).

Les connecteurs de données pris en charge par votre site Tableau sont déterminés au niveau du serveur de votre site et de votre niveau de licence. Pour plus d’informations, consultez [Que puis-je faire avec un site Tableau?](https://help.tableau.com/current/pro/desktop/fr-ca/web_author_overview.htm)

Après vous être connecté aux sources de données, vous pouvez enregistrer les connexions pour qu’elles s’affichent dans la section **Sources de données** de votre site.

## Demander un nouveau connecteur

Si Tableau n’a pas de connecteur natif (intégré) pour vos données, envisagez d’en demander un sur la communauté Tableau. Utilisez les [Idées](https://community.tableau.com/community/ideas) dans la communauté pour rechercher votre connecteur et voir s’il a été demandé, et si tel est le cas, votez pour lui. Si l’idée n’est pas répertoriée, ajoutez-la. Tableau examine régulièrement les idées proposées par la communauté pour déterminer les fonctions à ajouter au produit.

## Autres articles de cette section