---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70dfb0f7b329b84a8240ebddcafb37de387e3e8d07d20980e90275098f9c889c
title: Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03eb5c27d23cd316d6087160905000d4f44eb70cbb5e72e8f24d8696776602df
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Maintenant que vous avez ajouté vos sources de données, classeurs et flux Prep à Tableau Cloud, vous êtes prêt à ajouter vos utilisateurs. Avant cela, il est important de comprendre comment Tableau détermine qui a accès à quelles données. Tableau Cloud vous permet de désigner qui a accès au contenu et de restreindre l’accès aux données dans une source de données.

Nous utiliserons des outils d’accès au contenu pour restreindre qui a accès à un élément de contenu, et des outils de sécurité au niveau des lignes pour restreindre les données qu’un utilisateur peut voir dans une source de données.

## Accès au contenu

Les projets, les projets imbriqués et les éléments de contenu individuels sont tous soumis à des règles d’autorisations. Vous pouvez voir comment ces règles sont utilisées dans votre environnement Tableau Server, puis les recréer dans Tableau Cloud. Consultez [Autorisations](https://help.tableau.com/current/online/fr-fr/permissions.htm).

## Sécurité au niveau des lignes

Si vous avez des sources de données ou des classeurs avec une sécurité au niveau des lignes, vos autorisations et calculs de sécurité au niveau des lignes devront être mis à jour pour Tableau Cloud car les noms d’utilisateurs et de groupes peuvent changer lors d’une conversion. Consultez [Restreindre l’accès au niveau des lignes de données](https://help.tableau.com/current/pro/desktop/fr-fr/publish_userfilters.htm) et [Créer une stratégie de données pour la sécurité au niveau de la ligne](https://help.tableau.com/current/online/fr-fr/dm_vconn_create_rlspolicy.htm).

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm)
2. [Créer et configurer un site Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm)
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm)
6. **Vous êtes à cette étape** : Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés
7. [Ajouter des utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration des utilisateurs](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm)