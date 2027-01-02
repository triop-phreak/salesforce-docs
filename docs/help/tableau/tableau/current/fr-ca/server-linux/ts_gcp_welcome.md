---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e72012344ef3252350cd49cbb62291a20720dfd6d0f7a612c4c51b0b6c886e96
title: Installer Tableau Server sur Google Cloud Platform
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a530608a8e790f189160e757adc311d274309de29844ab0ecd53d397035b9494
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Installer Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Lorsque vous installez Tableau Server sur une machine virtuelle (VM) Google Compute Engine (GCE), vous disposez toujours des fonctionnalités avancées de Tableau Server dans un environnement local. L’exécution de Tableau Server sur une VM GCE est un excellent choix si vous souhaitez bénéficier de la flexibilité de l’évolutivité verticale et de l’évolutivité horizontale sans avoir à acheter et gérer un parc de serveurs coûteux. Par exemple, vous pouvez configurer Tableau Server pour la haute disponibilité, et l’intégrer avec toutes les applications professionnelles courantes (par exemple, Active Directory) sur lesquelles s’appuient de nombreuses entreprises.

Vous recherchez Tableau Server sur Windows? Consultez [Installer Tableau Server sur Google Cloud Platform](https://help.tableau.com/current/server/fr-ca/ts_gcp_welcome.htm "Ouvre la rubrique dans un nouvel onglet de navigateur").

Tableau Server peut tirer parti des nombreux services natifs Google Cloud :

- [Disque persistant Google :](https://cloud.google.com/persistent-disk/) Stockage en blocs dans le nuage pour les machines virtuelles (VM)
- [Stockage Google Cloud :](https://cloud.google.com/storage/) Stockage d’objets unifié dans le nuage pour l’archivage de données.
- [Google Cloud Dataflow :](https://cloud.google.com/dataflow/) Service en nuage pour le traitement des données en flux et en lots
- [Google Cloud Dataproc :](https://cloud.google.com/dataproc/) Service en nuage pour l’exécution de groupements Spark et Hadoop.

Vous pouvez aussi stocker les données que vous utilisez avec Tableau Server en utilisant n’importe lequel des services Google Cloud suivants. Tableau fournit des [connecteurs](https://help.tableau.com/current/pro/desktop/fr-ca/help.htm#exampleconnections_overview.htm) de données natifs qui vous permettent de vous connecter aux données dans les sources de données Google suivantes :

- [Google Analytics](https://help.tableau.com/current/pro/desktop/fr-ca/examples_googleanalytics.htm) : Outil d’analyse de site Web pour le suivi et les rapports de trafic des sites Web.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/fr-ca/examples_googlebigquery.htm) : Entrepôt de données d’entreprise géré pour l’analytique.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/fr-ca/examples_googlecloudsql.htm) : Service de base de données SQL géré.
- [Google Feuilles de calcul](https://help.tableau.com/current/pro/desktop/fr-ca/examples_googlesheets.htm) : Feuille de calcul incluse dans Google Documents.

## Autres articles de cette section