---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cae4b4cf34bd0c24b3d913c99a801191dc8927cb1731a433dcf6b0a06a7ab565
title: Mise en service des comptes utilisateurs et synchronisation des groupes
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/fr-ca/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5da74b1c9fc88f8639a4369528f5102be9d10501af396f548396b706c9ad65f
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[Passer au contenu principal](#main-content)

# Mise en service des comptes utilisateurs et synchronisation des groupes

> [!TIP]
> 
> Ce contenu fait partie de Tableau Blueprint, un cadre de maturité vous permettant d’approfondir et d’améliorer la façon dont votre organisation utilise les données pour générer de l’impact. Pour commencer votre voyage, faites notre [évaluation](https://www.tableau.com/fr-ca/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Si vous utilisez l’authentification Active Directory, vous devez synchroniser tous les groupes Active Directory sur une base régulière en utilisant l’onglet Général de la page Paramètres du serveur. Si vous exécutez Tableau Server sous Linux, la communication de répertoire externe est configurée et gérée avec un magasin d’identité LDAP. Dans le contexte de la synchronisation des utilisateurs et des groupes, Tableau Server, configuré avec un magasin d'identité LDAP, est équivalent à Active Directory. Les fonctions de synchronisation Active Directory de Tableau Server fonctionnent parfaitement avec les solutions de répertoire LDAP correctement configurées ([Windows](https://help.tableau.com/current/server/fr-ca/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/fr-ca/groups_globalsync.htm)).

## Tableau Cloud

Vous pouvez automatiser l’ajout ou la suppression d’utilisateurs dans Tableau Cloud ou l’ajout ou la suppression de membres de groupes en utilisant votre fournisseur d’identité. Pour gérer les utilisateurs avec un fournisseur d’identité, Tableau Cloud utilise la norme ouverte SCIM (System for Cross-domain Identity Management), qui permet d’automatiser l’échange d’information sur l’identité des utilisateurs. La norme SCIM est actuellement prise en charge pour les fournisseurs d’identité Okta et OneLogin. Pour plus d’information, consultez [Automatiser le provisionnement des utilisateurs et la synchronisation des groupes par l’intermédiaire d’un fournisseur d’identité externe](https://help.tableau.com/current/online/fr-ca/scim_config_online.htm).