---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e142514769ab2d337f1e58e04fc75c371e98d517731a9cb41b4efdfcf98c4d32
title: Déploiement automatique de Tableau Server sur Microsoft Azure dans un environnement distribué
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9c3edf53422dfabc18370df6763a170455ad574e7e6e64b509093a06b20abc7
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Déploiement automatique de Tableau Server sur Microsoft Azure dans un environnement distribué

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Vous pouvez exécuter Tableau Server sur deux machines virtuelles (VM) dans un environnement distribué, également appelé groupement. Par contre, si vous souhaitez exécuter Tableau Server dans un environnement distribué à haute disponibilité, vous devez lancer au minimum trois machines virtuelles (VM) Microsoft Azure du même type et de la même capacité, et les configurer comme nœuds worker. Ce scénario part de l’hypothèse que vous avez trois VM Microsoft Azure avec Tableau Server installé sur chaque instance. Une instance est configurée comme nœud principal, et les deux autres instances sont configurées comme nœuds supplémentaires.

Utilisez les étapes suivantes pour installer et déployer Tableau Server sur un groupement de trois VM Microsoft Azure dans une configuration évolutive à haute disponibilité.

## Étape 1 : Créer un réseau virtuel Azure (VNet)

Vous devez avoir un réseau virtuel Azure (VNet) existant avec un sous-réseau privé couvrant trois zones de disponibilité. Pour savoir comment planifier et créer un VNet comportant des sous-réseaux publics et privés, consultez [Réseau virtuel Azure](https://docs.microsoft.com/fr-ca/azure/virtual-network/virtual-networks-overview), [Planifier et créer des réseaux virtuels Azure](https://docs.microsoft.com/fr-ca/azure/virtual-network/virtual-network-vnet-plan-design-arm) et [Créer un réseau virtuel comportant plusieurs sous-réseaux](https://docs.microsoft.com/fr-ca/azure/virtual-network/virtual-networks-create-vnet-arm-pportal) sur le site Web de Microsoft Azure.

## (Facultatif) Étape 2 : Créer un service Azure Active Directory pour VNet

Suivez les étapes décrites dans l’article [Activer Azure Active Directory Domain Services à l’aide du portail Azure](https://docs.microsoft.com/fr-ca/azure/active-directory-domain-services/active-directory-ds-getting-started), sur le site Web de Microsoft Azure pour créer un répertoire basé entièrement géré dans Microsoft Azure. Lorsque vous créez un annuaire avec Microsoft AD, le service Azure Active Directory crée deux serveurs d’annuaire et des serveurs DNS. Les serveurs d’annuaire sont créés dans différents sous-réseaux de votre réseau virtuel à des fins de redondance, afin que votre annuaire reste accessible même en cas de panne.

Utilisez le sous-réseau privé disponible dans votre réseau Azure VNet pour créer Microsoft AD afin de pouvoir exécuter Tableau Server sur différentes zones de disponibilité.

**Remarque :** si vous souhaitez utiliser SSL avec votre déploiement, utilisez Microsoft Azure Application Gateway au lieu de Microsoft Azure Load Balancer.

![Diagramme d’un déploiement multizone pour Tableau Server dans Microsoft Azure.](/tableau/current/fr-ca/server-linux/fr-ca/Img/ts_azure_three_zone_primary_worker.png)

## Étape 3 : Déployer trois VM Azure

Déployez trois machines virtuelles (VM) Microsoft Azure sur trois [Zones de disponibilité](https://docs.microsoft.com/fr-ca/azure/availability-zones/az-overview#regions-that-support-availability-zones). Veillez à sélectionner une région prenant en charge les zones de disponibilité. Sélectionnez une VM conforme à la [configuration système requise](https://help.tableau.com/current/server-linux/fr-ca/ts_azure_virtual_machine_selection.htm) pour Tableau Server. Vous utiliserez un nœud comme serveur initial, et les deux nouveaux nœuds comme serveurs supplémentaires. Toutes les instances doivent être du même type et de la même capacité.

Après avoir lancé les VM Microsoft Azure, connectez-vous à elles depuis l’une des instances Remote Desktop Gateway (RDGW) en utilisant les informations d’identification que vous avez déchiffrées pour le compte d’administrateur local.

## Étape 4 : Installer et configurer Tableau Server

Vous allez installer Tableau Server sur les machines virtuelles (VM) Microsoft Azure que vous avez lancées dans [Déploiement automatique de Tableau Server sur Microsoft Azure dans un environnement distribué](#Step3) et configurer les instances en tant que serveur initial et le reste en tant que serveurs supplémentaires. Pour plus d’informations sur l’installation et la configuration de Tableau Server sur un serveur initial et des serveurs supplémentaires, consultez [Installer et configurer des nœuds supplémentaires](https://help.tableau.com/current/server-linux/fr-ca/install_additional_nodes.htm).

Utilisez un hôte bastion pour gérer l’accès aux VM depuis le réseau virtuel. Pour plus d’informations, consultez [Planification d’un environnement bastion](https://docs.microsoft.com/fr-ca/microsoft-identity-manager/pam/planning-bastion-environment) sur le site Web de Microsoft Azure.

## Étape 5 : Créer un équilibreur de charge Azure pour le groupement Tableau Server

Consultez l’article [Qu’est-ce qu’Azure Load Balancer?](https://docs.microsoft.com/fr-ca/azure/active-directory-domain-services/active-directory-ds-getting-started) sur le site Web de Microsoft Azure et suivez la procédure pour lancer un équilibreur de charge depuis votre réseau virtuel Azure (VNet).

1. Créez et lancez un équilibreur de charge sur Internet, ou un équilibreur de charge accessible en interne :
    
    - Pour lancer un équilibreur de charge public sur Internet, suivez les étapes décrites dans [Équilibrer la charge des machines virtuelles entre des zones de disponibilité avec un équilibreur de charge standard à l’aide du portail Azure](https://docs.microsoft.com/fr-ca/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) sur le site Web de Microsoft Azure et sélectionnez deux sous-réseaux publics. Veillez à configurer l’équilibreur de charge avec SSL, comme expliqué dans [Configurer une passerelle d’application avec un arrêt SSL à l’aide du portail Azure](https://docs.microsoft.com/fr-ca/azure/application-gateway/application-gateway-ssl-portal) sur le site Web de Microsoft Azure.
    - Pour lancer un équilibreur de charge accessible en interne, suivez les étapes décrites dans [Créer un équilibreur de charge interne dans le portail Azure](https://docs.microsoft.com/fr-ca/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) sur le site Web de Microsoft Azure et sélectionnez deux sous-réseaux publics.
2. Vérifiez que votre groupe de sécurité est configuré pour autoriser l’accès sur le port 80 ou 443 uniquement, avec la source limitée aux hôtes et aux plages d’hôtes qui accéderont à Tableau Server.
3. Spécifiez le chemin d’accès du ping sous la forme /.
4. Sélectionnez les instances Tableau Server et assurez-vous que l’option **Activer l’équilibrage de charge entre zones** est sélectionnée afin que l’équilibreur de charge puisse équilibrer la charge du trafic sur les différentes instances dans plusieurs zones de disponibilité.
5. Mettez à jour Tableau Server de manière à utiliser l’équilibreur de charge. Pour plus d’informations, consultez [Ajouter un équilibreur de charge](https://help.tableau.com/current/server-linux/fr-ca/distrib_lb.htm) dans l’aide de Tableau Server.