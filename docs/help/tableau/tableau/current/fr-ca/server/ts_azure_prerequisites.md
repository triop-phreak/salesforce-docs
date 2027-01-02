---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddcc2b85af2537fc0ba436883c74d214804d36899884fd2c6ec3d95c3d6ba853
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server/fr-ca/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c320658541182312f3c42c521ebf85d6c70fe576fbc8997ea3258cc306bf8caa
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Ce dont vous avez besoin avant de démarrer

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le et la section [Déployer](https://help.tableau.com/current/server/fr-ca/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour en savoir plus, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-ca/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-ca/learn/get-started/online-admin)

## Introduction

Avant de déployer Tableau Server sur Microsoft Azure, vous devez être en possession des éléments suivants :

- Un abonnement Microsoft Azure. Si vous n’avez pas encore d’abonnement, vous pouvez vous inscrire à une version d’évaluation sur le site Web [Essai gratuit Microsoft Azure](https://azure.microsoft.com/fr-ca/pricing/free-trial/).
- Une licence Tableau Server.
    
    - Pour un déploiement Tableau Server autonome, vous devez [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales) pour obtenir une clé de produit.
    - Pour un déploiement basé sur un groupement, vous devez utiliser une licence basée sur les utilisateurs (qui couvre tous les utilisateurs autorisés de Tableau Server), une licence basée sur les cœurs (avec 16 cœurs au minimum) ou une licence Tableau Server par souscription. Pour obtenir une clé produit, veuillez [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales).
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server/fr-ca/license_server_overview.htm).
- Bureau à distance Microsoft installé sur votre ordinateur. Vous utilisez le Bureau à distance pour vous connecter à la VM hébergeant Tableau Server. Le Bureau à distance est pré-installé sur les systèmes d’exploitation basés sur Windows. Si vous utilisez un Mac, vous pouvez installer la Bureau à distance en tant que client depuis le [Centre de téléchargement Microsoft](https://www.microsoft.com/fr-ca/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot :overviewtab) . Si vous vous connectez depuis un ordinateur exécutant Linux, vous pouvez utiliser [rdesktop](http://www.rdesktop.org/) pour vous connecter à votre VM Azure exécutant Microsoft Windows. Pour plus d’informations, consultez [Comment se connecter et s’authentifier sur une machine virtuelle Azure exécutant Windows](https://docs.microsoft.com/fr-ca/azure/virtual-machines/windows/connect-logon) sur le site Web de Microsoft Azure.
- Programme d’installation de Tableau Server. Vous pouvez télécharger le programme d’installation depuis la page [Téléchargement de la version d’évaluation de Tableau Server](http://www.tableau.com/fr-ca/products/server/download).