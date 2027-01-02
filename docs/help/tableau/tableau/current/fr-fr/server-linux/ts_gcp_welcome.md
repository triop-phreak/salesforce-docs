---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adacba0994df753e09d1e4fe5679afa26cb1f9ddfafffac0b555c0f8f852bafd
title: Installer Tableau Server sur Google Cloud Platform
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f3da81edc36ea18abd7f332004583621cee29137bc82cbfb82573586e9ea27d
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une machine virtuelle (VM) Google Compute Engine (GCE), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une VM GCE est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows ? Consultez [Installer Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server/fr-fr/ts_gcp_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server peut tirer parti des nombreux services natifs Google Cloud :

- [Disque persistant Google](https://cloud.google.com/persistent-disk/) : Stockage en blocs dans le cloud pour les machines virtuelles (VM)
- [Stockage Google Cloud](https://cloud.google.com/storage/) : Stockage d’objets unifié dans le cloud pour l’archivage de données.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/) : Service de cloud pour le traitement des données en flux et en lots
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/) : Service de cloud pour l’exécution de clusters Spark et Hadoop.

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server en utilisant n’importe lequel des services Google Cloud suivants. Tableau fournit des [connecteurs](https://help.tableau.com/current/pro/desktop/fr-fr/help.htm#exampleconnections_overview.htm) de données natifs qui vous permettent de vous connecter aux données dans les sources de données Google suivantes :

- [Google Analytics](https://help.tableau.com/current/pro/desktop/fr-fr/examples_googleanalytics.htm) : Outil d’analyse de site Web pour le suivi et les rapports de trafic des sites Web.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/fr-fr/examples_googlebigquery.htm) : Entrepôt de données d’entreprise géré pour l’analytique.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/fr-fr/examples_googlecloudsql.htm) : Service de base de données SQL géré.
- [Google Sheets](https://help.tableau.com/current/pro/desktop/fr-fr/examples_googlesheets.htm) : Tableur inclus dans Google Docs.

## Autres articles de cette section