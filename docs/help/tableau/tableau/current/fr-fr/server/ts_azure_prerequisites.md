---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9553c22179cb7a96a3c2458fbcf4448d1305ea952dd51a90d61543e893ab7344
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/fr-fr/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 807693ae49d5901ef4eaf48acd45652e60c4fc75f38f3b376b4e1b8f8c15e13a
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Ce dont vous avez besoin avant de démarrer

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server/fr-fr/install.htm) de l’aide de Tableau Server.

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
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server/fr-fr/license_server_overview.htm).
- Bureau à distance Microsoft installé sur votre ordinateur. Vous utilisez le Bureau à distance pour vous connecter à la VM hébergeant Tableau Server. Le Bureau à distance est pré-installé sur les systèmes d’exploitation basés sur Windows. Si vous utilisez un Mac, vous pouvez installer la Bureau à distance en tant que client depuis le [Centre de téléchargement Microsoft](https://www.microsoft.com/fr-fr/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab) . Si vous vous connectez depuis un ordinateur exécutant Linux, vous pouvez utiliser [rdesktop](http://www.rdesktop.org/) pour vous connecter à votre VM Azure exécutant Microsoft Windows. Pour plus d’informations, consultez [Comment se connecter et s’authentifier sur une machine virtuelle Azure exécutant Windows](https://docs.microsoft.com/en-us/azure/virtual-machines/windows/connect-logon) sur le site Web de Microsoft Azure.
- Programme d’installation de Tableau Server. Vous pouvez télécharger le programme d’installation depuis la page [Téléchargement de la version d’évaluation de Tableau Server](http://www.tableau.com/fr-fr/products/server/download).