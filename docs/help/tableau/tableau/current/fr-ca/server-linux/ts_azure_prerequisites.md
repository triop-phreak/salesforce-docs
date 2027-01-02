---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 851ed188ff3bb7b84bd9c47aa7014540b2fb017a82cceb6725e8186c09436790
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13483c3f0fa283face71d2095879f637e3e81bead0cf473ad5b218c9634b507c
description: Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Ce dont vous avez besoin avant de démarrer

## Ceci est un contenu archivé

Les déploiements sur des nuages publics continuent d’être pris en charge, mais le contenu des déploiements de nuage public tiers n’est plus mis à jour.

Pour consulter le dernier contenu de déploiement de Tableau Server, consultez le [déploiement](https://help.tableau.com/current/server-linux/fr-ca/install.htm) et la section de l’aide de Tableau Server.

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
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server-linux/fr-ca/license_server_overview.htm).
- Un client Secure Shell (SSH) ou un client Remote Desktop Protocol (RDP) installé sur votre ordinateur. Si vous vous connectez depuis un ordinateur exécutant Microsoft Windows, vous devrez installer un client SSH, par exemple [PuTTY](http://www.putty.org/), ou un client RDP (Remote Desktop Protocol) en tant que [xrdp](http://www.xrdp.org/), pour vous connecter à votre VM Azure exécutant Linux. Pour plus d’informations, consultez [Installer et configurer le Bureau à distance pour effectuer une connexion à une machine virtuelle Linux dans Azure](https://docs.microsoft.com/fr-ca/azure/virtual-machines/linux/use-remote-desktop) sur le site Web de Microsoft Azure.
- Programme d’installation de Tableau Server. Vous pouvez télécharger le programme d’installation depuis la page [Téléchargement de la version d’évaluation de Tableau Server](http://www.tableau.com/fr-ca/products/server/download).