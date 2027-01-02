---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8bca3d962aafc958b2dc0d8156eeb3df934cfa9b1aa2c91accc083d101931ca
title: Utiliser Tableau Cloud Manager
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f4ca648bfab8e4b54f078d87994cb86c0797a3eb536bf4366c8744e64be4f53
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Passer au contenu principal](#main-content)

# Utiliser Tableau Cloud Manager

Tableau Cloud Manager (TCM) fournit aux administrateurs une interface de gestion centralisée pour superviser les sites Tableau Cloud de leur entreprise. Grâce à TCM, les administrateurs de nuage peuvent créer et modifier des sites, gérer les utilisateurs et surveiller l’utilisation de licences sur plusieurs sites depuis un seul emplacement. Toutes les modifications apportées au sein de TCM sont appliquées au niveau supérieur ou locataire, puis partagées sur tous les sites associés, garantissant ainsi une administration et une gouvernance rationalisées.

Pour plus d’informations sur les fonctionnalités de l'API REST de Tableau Cloud Manager, consultez [API REST de Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/fr-ca/index.html).

Les administrateurs de nuage sont les seuls utilisateurs ayant accès à Tableau Cloud Manager, un rôle attribué explicitement dans TCM. Alors que la plupart des administrateurs de nuage accèdent généralement à un seul locataire TCM, la structure de votre organisation peut permettre l'accès à plusieurs locataires.

Maintenant que nous avons discuté des capacités de TCM, explorons les concepts qu'il gère dans Tableau Cloud.

## Comprendre l'administration des locataires et des sites dans Tableau Cloud

Avant de vous lancer dans Tableau Cloud Manager (TCM), il est important d'apprendre les concepts de locataire et de site pour comprendre la structure administrative de Tableau Cloud.

**Locataire :** un locataire dans Tableau Cloud est la couche administrative de niveau supérieur qui englobe le déploiement Tableau Cloud de votre organisation. Considérez un locataire comme un conteneur contenant tous vos sites, utilisateurs et licences. Les administrateurs de nnuage opèrent à ce niveau via TCM, garantissant un contrôle centralisé sur Tableau Cloud. Au sein de cette structure, TCM agit comme un emplacement centralisé pour configurer les modifications pour plusieurs sites, telles que l'ajout ou la suppression d'utilisateurs et la gestion des licences.

**Site :** un site, en comparaison, est sous un locataire et peut être considéré comme un espace de travail ou un environnement dédié pour une équipe, un service ou un projet spécifique. Chaque site possède son propre ensemble de contenus, d'utilisateurs et d'autorisations, gérés par les administrateurs du site. Même si les administrateurs de site contrôlent leurs sites individuellement, y compris la gestion des classeurs, des sources de données et de l'accès des utilisateurs, ils opèrent dans le cadre des contraintes définies au niveau du locataire. Les sites fournissent une zone ciblée pour la collaboration et l'analyse sans exposer les fonctions administratives du locataire.

![](/tableau/current/fr-ca/online/fr-ca/Img/tcm_tenant_sites.png)

En résumé, le locataire est la couche administrative qui contient tous les sites, et un site est un environnement confiné dans lequel les équipes peuvent travailler de manière indépendante. Cette structure permet un contrôle centralisé au niveau du locataire et une gestion flexible au niveau du site, permettant aux organisations d'adapter leur utilisation de Tableau Cloud de manière efficace et sécurisée.

## Autres articles de cette section