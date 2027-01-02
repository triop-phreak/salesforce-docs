---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d29958267a697bf1e3a5e05956b5f595b4f9682b522db06bde5c50b708fabb3
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/fr-fr/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b211f442ed6fe1801f10e2e27bbb78886646453d659c8f243f7a8a782c91b18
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

Avant de déployer Tableau Server sur AWS, vous devez être en possession des éléments suivants :

- Un compte AWS.
- Une paire de clés Amazon EC2.
    
    Pour plus d’informations, consultez [Amazon EC2 Paires de clés et instances Windows](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) dans le Guide de l’utilisateur d’Amazon EC2 pour les instances Windows sur le site Web d’AWS.
- Une licence Tableau Server.
    
    - Pour un déploiement Tableau Server autonome, vous devez [contacter le service commercial](https://www.tableau.com/fr-fr/about/contact#contact_sales) pour obtenir une clé produit.
    - Pour un déploiement basé sur un cluster, vous devez utiliser une licence basée sur les utilisateurs (qui couvre tous les utilisateurs autorisés de Tableau Server), une licence basée sur les cœurs (avec 16 cœurs au minimum) ou une licence Tableau Server par souscription. Pour obtenir une clé produit, veuillez [contacter le service commercial](https://www.tableau.com/fr-fr/about/contact#contact_sales).
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/current/server/fr-fr/license_server_overview.htm).
- (Facultatif) Un domaine géré par Amazon Route 53.
- (Facultatif) Un certificat SSL géré par AWS Certificate Manager dans la région où vous déployez Tableau Server.
- Stockage sur une instance Amazon EC2 (un SSD (gp2) à usage général est recommandé).
- (Facultatif) Une adresse IP élastique si vous n’utilisez pas ELB ou Amazon Route 53.