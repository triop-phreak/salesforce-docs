---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 378a0d4174e016a11c9861936fbaf3d5b80072d0298bc7c820d2ff55323c96ad
title: Provisionnement des utilisateurs et synchronisation des groupes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/fr-fr/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ac6d53c38ca139a2512c964f6740f84ce4a00e8538cd2d2d47a431493cda293
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Passer au contenu principal](#main-content)

# Provisionnement des utilisateurs et synchronisation des groupes

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité qui vous permet de réaliser une évaluation approfondie et d’améliorer la manière dont votre organisation utilise les données pour générer un impact. Pour commencer votre parcours, répondez aux questions de notre [évaluation](https://www.tableau.com/fr-fr/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si vous utilisez l'authentification Active Directory, vous devez synchroniser régulièrement tous vos groupes Active Directory. Pour cela, utilisez l'onglet Général de la page Paramètres de Tableau Server. Si vous utilisez Tableau Server sur Linux, la communication avec l'annuaire externe est configurée et gérée à l'aide d'un magasin d'identités LDAP. Dans le cadre de la synchronisation d'utilisateurs et de groupes, Tableau Server configuré avec un magasin d'identités LDAP équivaut à Active Directory. Les fonctionnalités de synchronisation d'Active Directory dans Tableau Server s'intègrent parfaitement avec des solutions d'annuaire LDAP correctement configurées ([Windows](https://help.tableau.com/current/server/fr-fr/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-fr/groups_globalsync.htm)).

## Tableau Cloud

Vous pouvez automatiser l'ajout ou la suppression d'utilisateurs dans Tableau Cloud ou l'ajout ou la suppression de membres de groupes en utilisant votre fournisseur d'identité. Pour gérer les utilisateurs avec un fournisseur d'identité, Tableau Cloud utilise la norme ouverte SCIM (System for Cross-domain Identity Management), qui permet d'automatiser l'échange d'informations sur l'identité des utilisateurs. La norme SCIM est actuellement prise en charge pour les fournisseurs d'identité Okta et OneLogin. Pour plus d’informations, voir [Automatiser le provisionnement des utilisateurs et la synchronisation des groupes via un fournisseur d’identité externe](https://help.tableau.com/current/online/fr-fr/scim_config_online.htm).