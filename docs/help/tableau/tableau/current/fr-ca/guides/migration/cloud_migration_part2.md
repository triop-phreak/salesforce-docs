---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d8496685e0fe9a10547cbfc09300195664d3152dbe2b3b863fa71aa5546a553
title: Créer et configurer un site Tableau Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2e5917d774a064ea6f0164c9823c498f2dd0c841864876c4b26349257fdd37a
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer et configurer un site Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud.](https://help.tableau.com/current/guides/migration/fr-ca/emg_intro.htm) Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Le processus de migration décrit dans ce guide commence par une collaboration avec votre gestionnaire de compte pour faire passer vos licences Tableau de Server à Cloud. Si vous souhaitez [tester Tableau Cloud](https://www.tableau.com/fr-ca/products/trial) avant votre migration, vous pouvez le faire à tout moment.

## Étape 1 : Collaborer avec un gestionnaire de compte Tableau pour transférer l’octroi de licences

La première étape de votre migration consiste à collaborer avec votre gestionnaire de compte pour faire passer vos licences de Server à Cloud. Une fois cette étape franchie, vous avez accès aux deux produits pendant 60 jours. La plupart des clients comptant 100 utilisateurs ou moins effectuent ce processus de migration en une semaine, ce qui laisse suffisamment de temps pour accéder aux deux produits pendant la transition. Vous pouvez collaborer avec votre gestionnaire de compte si vous avez besoin de plus de temps.

## Étape 2 : Créer des sites Tableau Cloud supplémentaires

Si vous avez créé plusieurs sites sur Tableau Server, vous souhaiterez peut-être créer des sites équivalents sur Tableau Cloud à l’aide du [Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_intro.htm). En tant qu’administrateur Cloud, vous pouvez [ajouter des sites](https://help.tableau.com/current/online/fr-ca/cloud_manager_sites.htm) pour séparer les environnements de contenu, gérer les utilisateurs et les licences et contrôler les autorisations. Le nombre de sites Tableau Cloud que vous pouvez créer dépend de l’édition de Tableau que vous avez achetée.

Une fois des sites supplémentaires créés, poursuivez les autres étapes de cette rubrique pour chaque site.

## Étape 3 : Spécifier une méthode d’authentification

La méthode d’authentification par défaut est le nom d’utilisateur et le mot de passe (TableauID). L’authentification multifacteur est requise pour les utilisateurs de TableauID afin de sécuriser leur accès à Tableau Cloud. Nous prenons également en charge de nombreuses options d’authentification unique conformes aux normes de l’industrie. Pour plus d’information, consultez la section [Authentification](https://help.tableau.com/current/online/fr-ca/security_auth.htm) pour déterminer la méthode d’authentification la plus adaptée à votre organisation.

## Étape 4 : Se familiariser avec le site

Passez en revue les [paramètres du site](https://help.tableau.com/current/online/fr-ca/sites_add.htm) et assurez-vous que leur configuration convient aux besoins de votre organisation.

## Étape 5 : Configurer la connectivité des données

La façon dont Tableau Cloud se connecte aux données diffère de l’endroit où les données sont stockées. Chaque méthode, décrite ci-dessous, peut nécessiter une préparation différente. Pour savoir quelle option vous convient, veuillez contacter votre gestionnaire de compte.

### Données du nuage accessibles au public

Les données du nuage accessibles au public incluent Google Drive, Dropbox, OneDrive et Snowflake, par exemple.

Si la connexion est une base de données, vous devrez peut-être activer Tableau Cloud pour l’interroger. Pour activer la connectivité, consultez [Autoriser l’accès aux données dans le nuage publiées sur Tableau Cloud](https://help.tableau.com/current/pro/desktop/fr-ca/publish_tableau_online_ip_authorization.htm).

Pour les fichiers plats tels que les fichiers Excel et .csv : nous vous recommandons de sauvegarder ces fichiers dans un magasin basé dans le nuage tel que Google Drive, Dropbox ou OneDrive. Vous pouvez ensuite activer la connectivité directe aux données depuis Tableau Cloud. Si ce n’est pas possible, vous devrez configurer Tableau Bridge pour maintenir la connectivité aux fichiers plats sauvegardés localement.

### Données sur site, fichiers locaux ou données dans le nuage privé

Les fichiers locaux, les données dans le nuage privé et les données sur site peuvent être des fichiers SQL Server, Oracle ou des fichiers Excel locaux, par exemple.

Si vous avez des exigences en matière de données privées, vous devrez installer et configurer [Tableau Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_install.htm). Tableau Bridge fournit une communication sécurisée entre Tableau Cloud et les données grâce à une protection par pare-feu. Installez Bridge derrière votre pare-feu sur un ordinateur distinct qui a accès à vos données. Consultez la section [À propos du client Bridge](https://help.tableau.com/current/online/fr-ca/to_bridge_client.htm).

Facultatif : vous pouvez sauvegarder les fichiers locaux (Excel, CSV, etc.) dans un magasin basé dans le nuage tel que Google Drive, Dropbox, Onebox au lieu d’utiliser Tableau Bridge.

## Flux de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part1.htm)
2. **Vous êtes ici :** Créer et configurer un site Tableau Cloud 00
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux Tableau Prep vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part5.htm)
7. [Ajouter les utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration de l’utilisateur final](https://help.tableau.com/current/guides/migration/fr-ca/cloud_migration_part7.htm)