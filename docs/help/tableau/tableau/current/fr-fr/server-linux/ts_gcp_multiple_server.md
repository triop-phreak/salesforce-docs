---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a9eef4b0810faafb8637aafe05e5020fe12c92781869c8879653883c348e9ac
title: Auto-déploiement de Tableau Server sur Google Cloud Platform dans un environnement distribué
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5fcd1ec45e7c2b7515512313e67b4c83566a64219cd6a40831d4d5c65dba1116
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Auto-déploiement de Tableau Server sur Google Cloud Platform dans un environnement distribué

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Vous pouvez exécuter Tableau Server sur deux machines virtuelles (VM) dans un environnement distribué, également appelé cluster. Par contre, si vous souhaitez exécuter Tableau Server dans un environnement distribué à haute disponibilité, vous devez lancer au minimum trois machines virtuelles (VM) Google Cloud Engine (GCE) du même type et de la même capacité, et les configurer comme nœuds supplémentaires. Ce scénario part de l’hypothèse que vous avez trois VM Google Compute Engine avec Tableau Server installé sur chaque instance. Une instance est configurée comme nœud initial, et les deux autres instances sont configurées comme nœuds supplémentaires.

Utilisez les étapes suivantes pour installer et déployer Tableau Server sur un cluster de trois VM Google Compute Engine dans une configuration évolutive à haute disponibilité.

## Étape 1 : Créer un cloud privé virtuel (VPC) Google Compute Platform

Vous devez avoir un cloud privé virtuel (VPC) en mode personnalisé Google Cloud Platform avec un sous-réseau privé et un sous-réseau public sur trois zones différentes. Pour des informations sur la planification et la création d’un réseau VPC en mode personnalisé avec des sous-réseaux personnalisés, consultez [Utilisation de réseaux VPC](https://cloud.google.com/vpc/docs/using-vpc) sur le site Web de Google.

![Diagramme de trois zones de disponibilité.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_gcp_three_zone.png)

## Étape 1 : Créer un projet Google Cloud Platform en conformité avec la loi HIPAA

À l’aide du didacticiel [Configurer un projet Google Cloud en conformité avec la loi HIPAA](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project?hl=fr) et du Cloud Healthcare Data Protection Toolkit, vous pouvez utiliser cette architecture pour construire une infrastructure basée sur Google Cloud en quelques étapes en traitant la configuration comme du code. Le diagramme suivant illustre comment l’architecture vous aide à répondre aux meilleures pratiques en matière de sécurité et de conformité à l’aide de blocs de construction réutilisables : un script de configuration Google Cloud Deployment Manager et des modèles de configuration paramétrés.

![Diagramme de trois zones de disponibilité.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_gcp_three_zone.png)

## Étape 2 : Déployer trois VM Google Compute Engine

Déployez trois machines virtuelles (VM) Google Compute Engine du même type et de la même capacité, dans le sous-réseau privé, avec chaque VM dans sa propre zone. Sélectionnez les VM conformes à la [configuration système requise](https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_virtual_machine_selection.htm) pour Tableau Server. Vous allez installer Tableau Server sur chacune des VM Google Compute Engine et utiliser un nœud comme serveur initial et les deux autres nœuds comme serveurs supplémentaires.

Pour plus d’informations sur l’installation de Tableau Server dans un environnement Linux distribué, consultez [Installations Tableau Server distribuées et à haute disponibilité](https://help.tableau.com/current/server-linux/fr-fr/distrib_ha.htm) et [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-fr/install_additional_nodes.htm).

![Diagramme d’architecture avec trois zones principales.](/tableau/current/fr-fr/server-linux/fr-fr/Img/ts_gcp_three_zone_primary_worker.png)

## Étape 3 : Créer un équilibreur de charge Google Compute Platform pour le cluster Tableau Server

Consultez l’article [Configurer un équilibreur de charge](https://cloud.google.com/iap/docs/load-balancer-howto) sur le site Web de Google et suivez les étapes pour lancer un équilibreur de charge dans votre cloud virtuel privé (VPC) Google Cloud Platform.

1. Créez et lancez un équilibreur de charge sur Internet, ou un équilibreur de charge accessible en interne :
    
    - Pour lancer un équilibreur de charge sur Internet, suivez les étapes décrites dans [Configuration de l’équilibrage de charge HTTP(S)](https://cloud.google.com/compute/docs/load-balancing/http/) sur le site Web de Google et sélectionnez deux sous-réseaux publics. Veillez à configurer l’équilibrage de charge avec SSL, comme expliqué dans [Certificats SSL](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) sur le site Web de Google.
    - Pour lancer un équilibreur de charge accessible en interne, suivez les étapes décrites dans [Configuration de l’équilibrage de charge interne](https://cloud.google.com/compute/docs/load-balancing/internal/) sur le site Web de Google et sélectionnez deux sous-réseaux publics.
2. Vérifiez que les règles de votre pare-feu de votre réseau VPC sont configurées pour autoriser l’accès sur le port 80 ou 443 uniquement, avec la source limitée aux hôtes et aux plages d’hôtes qui accéderont à Tableau Server. Pour plus d’informations sur les règles de pare-feu, consultez [Présentation des règles de pare-feu](https://cloud.google.com/vpc/docs/firewalls) sur le site Web de Google.
3. Spécifiez le chemin d’accès du ping sous la forme /.
4. Sélectionnez les instances Tableau Server et suivez les instructions de l’article [Création de l’équilibrage de charge inter-zones](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example) sur le site Web de Google de manière à ce que l’équilibreur de charge puisse équilibrer le trafic sur les instances dans plusieurs zones.
5. Mettez à jour Tableau Server de manière à utiliser l’équilibreur de charge. Pour plus d’informations, consultez [Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-fr/distrib_lb.htm) dans l’aide de Tableau Server.