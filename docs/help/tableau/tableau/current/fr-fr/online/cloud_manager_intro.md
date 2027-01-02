---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fabf862c9902583f63c4488f05fecf9197279aafc5440a18b912ed1eebc3bcd
title: Utiliser Tableau Cloud Manager
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/fr-fr/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c192120cd9aa553faf8f9b783f7d10cdf499ca39562227ba4a8b4e488ed8988d
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Passer au contenu principal](#main-content)

# Utiliser Tableau Cloud Manager

Tableau Cloud Manager (TCM) fournit aux administrateurs une interface de gestion centralisée permettant de superviser les sites Tableau Cloud de leur organisation. Avec TCM, les administrateurs Cloud peuvent créer et modifier des sites, gérer les utilisateurs et surveiller la consommation de licences sur plusieurs sites, le tout à partir d’un seul emplacement. Toutes les modifications apportées au sein de TCM sont appliquées au niveau supérieur (locataire), puis partagées sur tous les sites associés, garantissant ainsi une administration et une gouvernance rationalisées.

Pour plus d’informations sur les fonctionnalités de l’API REST de Tableau Cloud Manager, consultez [API REST de Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/fr-fr/index.html).

Les administrateurs Cloud sont les seuls utilisateurs ayant accès à Tableau Cloud Manager, un rôle attribué explicitement dans TCM. Alors que la plupart des administrateurs Cloud accèdent généralement à un seul locataire TCM, la structure de votre organisation peut permettre l’accès à plusieurs locataires.

Maintenant que nous avons discuté des capacités de TCM, explorons les concepts qu’il gère dans Tableau Cloud.

## Comprendre l’administration des locataires et des sites dans Tableau Cloud

Avant de vous lancer dans Tableau Cloud Manager (TCM), il est important d’assimiler les concepts de locataire et de site pour comprendre la structure administrative de Tableau Cloud.

**Locataire :** un locataire dans Tableau Cloud est la couche administrative de niveau supérieur qui englobe le déploiement Tableau Cloud de votre organisation. Considérez le locataire comme un conteneur englobant tous vos sites, utilisateurs et licences. Les administrateurs Cloud opèrent à ce niveau via TCM, ce qui garantit un contrôle centralisé sur Tableau Cloud. Au sein de cette structure, TCM agit comme un emplacement centralisé permettant de configurer les modifications pour plusieurs sites, telles que l’ajout ou la suppression d’utilisateurs et la gestion des licences.

**Site :** un site, quant à lui, se situe à un niveau inférieur au locataire et peut être considéré comme un espace de travail ou un environnement dédié pour une équipe, un service ou un projet spécifique. Chaque site possède son propre ensemble de contenu, d’utilisateurs et d’autorisations, gérés par les administrateurs du site. Même si les administrateurs de site contrôlent leurs sites individuels, y compris la gestion des classeurs, des sources de données et de l’accès utilisateur, ils opèrent dans le cadre des contraintes définies au niveau du locataire. Les sites fournissent une zone centralisée pour la collaboration et l’analytique sans exposer les fonctions administratives du locataire.

![](/tableau/current/fr-fr/online/fr-fr/Img/tcm_tenant_sites.png)

En résumé, le locataire est la couche administrative qui contient tous les sites et un site est un environnement confiné dans lequel les équipes peuvent travailler de manière indépendante. Cette structure permet un contrôle centralisé au niveau du locataire et une gestion flexible au niveau du site, les organisations pouvant ainsi adapter leur utilisation de Tableau Cloud de manière efficace et sécurisée.

## Autres articles de cette section