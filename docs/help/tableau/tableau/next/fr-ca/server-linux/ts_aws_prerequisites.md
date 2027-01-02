---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae56ee753ad075760ba4de68af73fda9692e59ba7415c13c8ad0e688f83dd98b
title: Ce dont vous avez besoin avant de démarrer
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d143f872a228a76e528530667d44a6569240136d0b552ac7d0f9bd7d908599e6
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

Avant de déployer Tableau Server sur AWS, vous devez être en possession des éléments suivants :

- Un compte AWS.
- Une paire de clés Amazon EC2.
    
    Pour plus d’informations, consultez [Amazon EC2 Paires de clés](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-key-pairs.html) dans le _Guide de l’utilisateur d’Amazon EC2 pour les instances Linux_ sur le site Web d’AWS.
- Une licence Tableau Server.
    
    - Pour un déploiement Tableau Server autonome, vous devez [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales) pour obtenir une clé de produit.
    - Pour un déploiement basé sur un groupement, vous devez utiliser une licence basée sur les utilisateurs (qui couvre tous les utilisateurs autorisés de Tableau Server), une licence basée sur les cœurs (avec 16 cœurs au minimum) ou une licence Tableau Server par souscription. Pour obtenir une clé produit, veuillez [contacter le service commercial](https://www.tableau.com/fr-ca/about/contact#contact_sales).
    
    Pour plus d’informations sur les options de licence pour Tableau Server, consultez [Présentation des licences](https://help.tableau.com/v0.0/server-linux/fr-ca/license_server_overview.htm).
- (Facultatif) Un domaine géré par Amazon Route 53.
- (Facultatif) Un certificat SSL géré par AWS Certificate Manager dans la région où vous déployez Tableau Server.
- Stockage sur une instance Amazon EC2 (un SSD (gp2) à usage général est recommandé).
- (Facultatif) Une adresse IP élastique si vous n’utilisez pas ELB ou Amazon Route 53.