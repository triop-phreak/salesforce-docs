---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52d769bd7626a42719c3c8b573430275915c27e9449317202fa482fb98da09e3
title: Installer Tableau Server sur Microsoft Azure
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e26790b52ee3f38d36f788bc2d830ee17bbbf8fc20a668391d10e61f5979f61
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Microsoft Azure

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une machine virtuelle (VM) Microsoft Azure, vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une VM Microsoft Azure est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows ? Consultez [Installer Tableau Server sur Microsoft Azure](https://help.tableau.com/current/server/fr-fr/ts_azure_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server peut tirer parti des nombreuses caractéristiques natives d’Azure :

- [Base de données SQL Azure](https://docs.microsoft.com/fr-fr/azure/sql-database/) : Base de données relationnelle en tant que service qui utilise le moteur Microsoft SQL Server.
- [Azure Synapse Analytics](https://docs.microsoft.com/en-us/azure/sql-data-warehouse/) : (précédemment Azure SQL Data Warehouse) Système de base de données distribué MPP (massively parallel processing).
- [Apache Spark sur Azure HDInsight](https://docs.microsoft.com/fr-fr/azure/hdinsight/hdinsight-apache-spark-overview) : Structure de traitement parallèle open-source pour les applications d’analytique big data.
- [Azure Active Directory](https://docs.microsoft.com/fr-fr/azure/active-directory/) : Service de répertoire et d’identité basé dans le cloud.

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server en utilisant n’importe laquelle des fonctionnalités Microsoft suivantes. Tableau fournit des [connecteurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#exampleconnections_overview.htm) de données natifs qui vous permettent de vous connecter aux données dans les sources de données Microsoft suivantes :

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/fr-fr/examples_azure_sql_dw.htm) : entrepôt de données dans le cloud pour les entreprises.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/fr-fr/examples_excel.htm) : Tableur inclus dans Microsoft Office.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/fr-fr/examples_sqlserver.htm) : Système de gestion de base de données relationnelle utilisant un langage de requête structuré (SQL).

## Autres articles de cette section