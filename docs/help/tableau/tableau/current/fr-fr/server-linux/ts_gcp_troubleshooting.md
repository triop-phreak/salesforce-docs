---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b1203d864768e379a8b4c22b19f48de88af45e40931ff901e2aa99eafc20dec
title: Résolution des problèmes de Tableau Server sur Google Cloud Platform
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 224c299adbbe82f6148358627ec44c3b3ddf7334fe9b1dfa2813a079adce58e6
description: Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour
---
[Passer au contenu principal](#main-content)

# Résolution des problèmes de Tableau Server sur Google Cloud Platform

## Ceci est un contenu archivé

Les déploiements sur des cloud publics continuent d’être pris en charge, mais le contenu des déploiements de cloud public tiers n’est plus mis à jour.

Pour le contenu le plus récent sur le déploiement de Tableau Server, consultez la section [Déployer](https://help.tableau.com/current/server-linux/fr-fr/install.htm) de l’aide de Tableau Server.

Pour les clients qui ont accès, nous recommandons Tableau Cloud. Pour plus d’informations, consultez :

- [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm)
- [Version d’évaluation de Tableau Cloud pour administrateur](https://help.tableau.com/current/server-linux/fr-fr/install.htm)
- [Tableau Cloud : Premiers pas pour l’administrateur](https://www.tableau.com/fr-fr/learn/get-started/online-admin)

## Introduction

Si vous rencontrez des difficultés avec Tableau Server sur votre machine virtuelle (VM) Google Compute Engine (GCE) ou avec l’accès à Tableau Server après l’installation, consultez ces conseils de résolution des problèmes.

- **Impossible d’accéder au serveur depuis un navigateur distant**
    
    Un ou plusieurs des problèmes suivants vous empêchent d’accéder au serveur depuis un navigateur distant :
    
    - Connectez-vous à l’instance et vérifiez que le serveur est en cours d’exécution.
    - Dans la console Google Compute Engine GCP, assurez-vous que vous avez configuré un point de terminaison pour autoriser le trafic HTTP vers l’instance.
- **Vous recevez le message d’erreur suivant : Tableau Server est sans licence**
    
    Cette erreur peut se produire si vous avez éteint les instances sans commencer par désactiver la licence. Contactez l’[assistance Tableau](http://www.tableau.com/fr-fr/support/request).
- **Tableau Server n’utilise pas tous les cœurs de processeur physique**
    
    Un ou plusieurs des symptômes suivants peut survenir lorsque vous travaillez avec des licences par cœur de Tableau Server :
    
    - Lorsque vous installez Tableau Server, le programme d’installation peut afficher moins de cœurs que prévu sur l’ordinateur qui exécute Tableau Server.
    - Sur la page Licences de Tableau Server, le nombre de cœurs présentés sous Licences en cours d’utilisation est inférieur à celui prévu.
    - Lorsque vous exécutez `tsm licenses list`, Tableau Server peut signaler moins de cœurs utilisés que prévu.
    
    Pour plus d’informations, consultez [Tous les cœurs ne sont pas reconnus par Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=fr-fr).