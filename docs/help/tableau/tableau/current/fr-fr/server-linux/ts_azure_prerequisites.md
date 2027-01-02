---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a42c6eddd56f3b87f3b707dc948c5b2f0450982e4080b64b5dfd7e9a2a6ad684
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6e7cb430ccc52a3a1e92d60904117dd6b8d470ead6eb9b7fd2baa347c809d48
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Ce dont vous avez besoin avant de démarrer

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Avant de déployer Tableau Server sur Microsoft Azure, vous devez être en possession des éléments suivants :

- Un abonnement Microsoft Azure. Si vous n’avez pas encore d’abonnement, vous pouvez vous inscrire à une version d’évaluation sur le site Web [Essai gratuit Microsoft Azure](https://azure.microsoft.com/fr-fr/pricing/free-trial/).
- Une licence Tableau Server.
    
    - Pour un déploiement Tableau Server autonome, vous devez [contacter le service commercial](https://www.tableau.com/fr-fr/about/contact#contact_sales) pour obtenir une clé produit.
    - Pour un déploiement basé sur un cluster, vous devez utiliser une licence basée sur les utilisateurs (qui couvre tous les utilisateurs autorisés de Tableau Server), une licence basée sur les cœurs (avec 16 cœurs au minimum) ou une licence Tableau Server par souscription. Pour obtenir une clé produit, veuillez [contacter le service commercial](https://www.tableau.com/fr-fr/about/contact#contact_sales).
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server-linux/fr-fr/license_server_overview.htm).
- Un client Secure Shell (SSH) ou un client Remote Desktop Protocol (RDP) installé sur votre ordinateur. Si vous vous connectez depuis un ordinateur exécutant Microsoft Windows, vous devrez installer un client SSH, par exemple [PuTTY](http://www.putty.org/), ou un client RDP (Remote Desktop Protocol) en tant que [xrdp](http://www.xrdp.org/), pour vous connecter à votre VM Azure exécutant Linux. Pour plus d’informations, consultez [Installer et configurer le Bureau à distance pour effectuer une connexion à une machine virtuelle Linux dans Azure](https://docs.microsoft.com/fr-fr/azure/virtual-machines/linux/use-remote-desktop) sur le site Web de Microsoft Azure.
- Programme d’installation de Tableau Server. Vous pouvez télécharger le programme d’installation depuis la page [Téléchargement de la version d’évaluation de Tableau Server](http://www.tableau.com/fr-fr/products/server/download).