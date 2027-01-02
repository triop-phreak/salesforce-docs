---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d4d0bc081d4ab9cbc16b2bb08d674f577036f75520bcb782fd7143f187695aa
title: Rôle et tâches de l’administrateur de nuage
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/fr-ca/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 10e857aa58616f3882d661eade058ef08b1fa4a5ad5c34202bd9fad72bb6f1af
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[Passer au contenu principal](#main-content)

# Rôle et tâches de l’administrateur de nuage

Cette rubrique décrit le rôle d'un administrateur de nuage, en soulignant en quoi il diffère du rôle d'administrateur de site, et définit les principales responsabilités impliquées dans Tableau Cloud Manager (TCM).

## Notre définition du rôle d’administrateur de nuage

L'administrateur de nuage est chargé de superviser les sites Tableau Cloud de votre organisation. Contrairement à l'administrateur de site qui gère les paramètres spécifiques du site et les autorisations de contenu, l'administrateur de nuage opère au niveau du locataire, assumant des responsabilités plus larges telles que la gestion des utilisateurs sur plusieurs sites, la surveillance des licences et la création de sites. Pour plus d'informations sur l'administration des locataires et des sites dans Tableau Cloud, consultez [Comprendre l'administration des locataires et des sites dans Tableau Cloud](https://help.tableau.com/current/online/fr-ca/cloud_manager_intro.htm#tenant-site-info).

### Licences et accès

Le rôle d'un administrateur de nuage est unique par rapport aux rôles sur le site traditionnels. Les administrateurs de nuage ont uniquement accès à Tableau Cloud Manager et, comme ils n'ont pas accès au site, ils ne consomment pas de licence Tableau Cloud. Si l'accès au site est requis, les administrateurs de nuage peuvent s'attribuer un rôle sur le site via TCM, accédant ainsi à n'importe quel site au sein du locataire.

## Principales responsabilités d'un administrateur de nuage

Voici les principales responsabilités des administrateurs de nuage dans Tableau Cloud Manager :

- **Gérer les utilisateurs sur tous les sites :** les administrateurs de nuage supervisent les utilisateurs sur tous les sites de Tableau Cloud, par exemple en ajoutant ou en supprimant des utilisateurs et en ajustant les rôles du site au niveau du locataire.
- **Importation groupée d'utilisateurs sur plusieurs sites :** les administrateurs de nuage peuvent importer un grand nombre d'utilisateurs et configurer l'accès au site à l'aide de fichiers CSV. L’importation groupée est utile pour gérer l’accès des utilisateurs sur plusieurs sites dans le cadre de déploiements à grande échelle.
- **Suivre l'ensemble des licences :** les administrateurs de nuage surveillent et gèrent activement les licences Tableau Cloud en définissant des limites de rôles sur le site, permettant ainsi aux administrateurs de site d'ajouter des utilisateurs jusqu'à un nombre spécifié.
- **Créer des sites :** les administrateurs de nuage sont responsables de la création et de la suppression de sites dans Tableau Cloud. Ils définissent le cadre initial des sites en attribuant le nom, la région et l'administrateur initial du site. Après avoir configuré un site, la responsabilité d'administration est ensuite transférée aux administrateurs de site qui gèrent les opérations au niveau du site.

### Tâches hors de la portée de l'administrateur de nuage

Les administrateurs de nuage se concentrent sur la gestion au niveau des locataires et ne gèrent pas directement la gestion quotidienne de sites spécifiques. Pour accéder au site et effectuer des tâches telles que la définition d'autorisations de site spécifiques, la gestion du contenu et la personnalisation en détail des sites, ils doivent également se voir attribuer le rôle d'administrateur de site. Pour plus d'informations sur la modification de l’appartenance d'un utilisateur à un site, consultez [Gérer l’adhésion au site des utilisateurs](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm#manage-site-membership).

Dans cette rubrique, nous avons examiné les différences entre les rôles d'administrateur de nuage et d'administrateur de site. Cependant, il est possible qu’une seule et même personne assume les deux rôles au sein de votre organisation. En pratique, vous pouvez répartir ces responsabilités selon les besoins de votre environnement.