---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c10ba797296687cecbaf686eda4b55bb42e600a37d53f7b63136e9141acec651
title: Déploiement automatique de Tableau Server sur Alibaba Cloud dans un environnement distribué
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ba7d72ccd4214cd8116ed0a08b74eac909b7415c452df1f1132ddb9be27539d
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Déploiement automatique de Tableau Server sur Alibaba Cloud dans un environnement distribué

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Vous pouvez exécuter Tableau Server sur deux machines virtuelles (VM) dans un environnement distribué, également appelé cluster. Par contre, si vous souhaitez exécuter Tableau Server dans un environnement distribué à haute disponibilité, vous devez lancer au minimum trois instances Alibaba Cloud Elastic Compute Service (ECS) du même type et de la même capacité, et les configurer comme nœuds supplémentaires. Ce scénario part de l’hypothèse que vous avez trois instances ECS avec Tableau Server installé sur chaque instance. Une instance est configurée comme nœud initial, et les deux autres instances sont configurées comme nœuds supplémentaires.

Utilisez les étapes suivantes pour installer et déployer Tableau Server sur un cluster de trois instances ECS dans une configuration évolutive à haute disponibilité.

## Étape 1 : Créer un cloud privé virtuel (VPC) Alibaba

Vous devez avoir un cloud privé virtuel (VPC) Alibaba avec un sous-réseau privé et un sous-réseau public sur trois zones différentes. Pour des informations sur la planification et la création d’un réseau VPC en mode personnalisé avec des sous-réseaux personnalisés, consultez [Planifier et concevoir un VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) sur le site Web d’Alibaba (en anglais).

![Architecture multi-zones avec sous-réseaux publics et privés dans chaque zone.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_alibaba_three_zone.png)

## Étape 2 : Déployer trois instances ECS

Déployez trois instances ECS du même type et de la même capacité, dans le sous-réseau privé et distribuez les nœuds entre les zones disponibles. Sélectionnez les instances conformes à la [configuration système requise](https://help.tableau.com/current/server-linux/fr-fr/ts_alibaba_virtual_machine_selection.htm) pour Tableau Server. Vous allez installer Tableau Server sur chacune des instances ECS et utiliser un nœud comme serveur initial et les deux autres nœuds comme serveurs supplémentaires.

Pour plus d’informations sur l’installation de Tableau Server dans un environnement Linux distribué, consultez [Installations Tableau Server distribuées et à haute disponibilité](https://help.tableau.com/current/server-linux/fr-fr/distrib_ha.htm) et [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-fr/install_additional_nodes.htm).

![Un diagramme de réseau qui éclaire l’architecture de déploiement pour Tableau Server sur Alibaba Cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_alibaba_three_zone_primary_worker.png)

## Étape 3 : Créer un équilibreur de charge serveur Alibaba pour le cluster Tableau Server

Consultez l’article [Mise en œuvre de la haute disponibilité avec un équilibreur de charge serveur](https://www.alibabacloud.com/help/doc-detail/59331.html) (en anglais) sur le site Web d’Alibaba et suivez les étapes pour lancer un équilibreur de charge dans votre cloud virtuel privé (VPC) Alibaba.

1. Créez et lancez un équilibreur de charge public sur Internet. Suivez les étapes de la section [Mise en œuvre de la haute disponibilité avec un équilibreur de charge serveur](https://www.alibabacloud.com/help/doc-detail/59331.htm) sur le site Web d’Alibaba.
2. Vérifiez que votre groupe de sécurité ECS est configuré pour autoriser l’accès sur le port 80 ou 443 uniquement, avec la source limitée aux hôtes et aux plages d’hôtes qui accéderont à Tableau Server. Pour plus d’informations sur les groupes de sécurité ECS, consultez [Cas de configuration des groupes de sécurité ECS](https://www.alibabacloud.com/help/doc-detail/65408.html) le site Web d’Alibaba.
3. Spécifiez le chemin d’accès du ping sous la forme /.
4. Sélectionnez les instances Tableau Server et suivez les instructions de l’article [Création de l’équilibrage de charge inter-zones grâce au gestionnaire de trafic global](https://www.alibabacloud.com/help/doc-detail/85980.html) sur le site Web d’Alibaba de manière à ce que l’équilibreur de charge puisse équilibrer le trafic sur les instances dans plusieurs zones.
5. Mettez à jour Tableau Server de manière à utiliser l’équilibreur de charge. Pour plus d’informations, consultez [Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-fr/distrib_lb.htm) dans l’aide de Tableau Server.