---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e036c8048c3a5c9b759744c4122ae402b9d0bf99030dbc1a67311131164ff7b6
title: Créer et configurer un site Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4a7947b40a7dba782d6298090ecdbe1671936e32a880318824235f95fe503c4
description: Vous êtes dans le Guide de migration manuelle de Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Créer et configurer un site Tableau Cloud

Vous êtes dans le [Guide de migration manuelle de Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/emg_intro.htm). Ce guide décrit comment migrer manuellement les déploiements Tableau Server avec moins de 100 utilisateurs vers Tableau Cloud.

Dans le processus de migration décrit dans ce guide, vous devez en tout premier demander à votre responsable de compte de faire passer vos licences Tableau de Server à Cloud. Si vous souhaitez tester Tableau Cloud avant votre migration, vous pouvez également [essayer Tableau Cloud](https://www.tableau.com/fr-fr/products/trial) à tout moment.

## Étape 1 : Adressez-vous à un responsable de compte Tableau pour la transition des licences

La première étape de votre migration consiste à travailler avec votre responsable de compte pour faire passer vos licences de Server à Cloud. Après cela, vous disposez de 60 jours d’accès aux deux produits. La plupart des clients comptant 100 utilisateurs au maximum réalisent ce processus de migration en une semaine. Vous devriez donc largement avoir le temps d’accéder aux deux produits lors de la transition. Vous pouvez vous adresser à votre responsable de compte si vous avez besoin de davantage de temps.

## Étape 2 : Créer des sites Tableau Cloud supplémentaires

Si vous avez créé plusieurs sites sur Tableau Server, vous souhaiterez peut-être créer des sites équivalents sur Tableau Cloud à l’aide de [Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_intro.htm). En tant qu’administrateur cloud, vous pouvez [ajouter des sites](https://help.tableau.com/current/online/fr-fr/cloud_manager_sites.htm) à des environnements de contenu distincts, gérer les utilisateurs et les licences et contrôler les autorisations. Le nombre de sites Tableau Cloud que vous pouvez créer dépend de l’édition Tableau que vous avez achetée.

Après avoir créé des sites supplémentaires, continuez avec les étapes restantes de cette rubrique pour chaque site.

## Étape 3 : Spécifier une méthode d’authentification

La méthode d’authentification par défaut sera Nom d’utilisateur et Mot de passe (TableauID). L’authentification multifacteur est requise pour les utilisateurs de TableauID afin de garantir un accès sécurisé à Tableau Cloud. Nous prenons également en charge de nombreuses options d’authentification unique conformes aux normes de l’industrie. Pour plus d’informations, consultez [Authentification](https://help.tableau.com/current/online/fr-fr/security_auth.htm) pour déterminer la méthode d’authentification la plus appropriée pour votre organisation.

## Étape 4 : Se familiariser avec le site

Parcourez les [paramètres du site](https://help.tableau.com/current/online/fr-fr/sites_add.htm) et assurez-vous qu’ils sont configurés de manière appropriée pour les besoins de votre organisation.

## Étape 5 : Configurer la connectivité de données

La façon dont Tableau Cloud se connecte aux données diffère selon l’endroit où les données sont stockées. Chaque méthode peut nécessiter une préparation différente et est décrite ci-dessous. Si vous hésitez sur l’option la plus pertinente, veuillez contacter votre responsable de compte.

### Données cloud accessibles au public

Les données cloud accessibles au public incluent Google Drive, Dropbox, OneDrive et Snowflake, par exemple.

Si la connexion est une base de données, vous devrez peut-être activer Tableau Cloud pour l’interroger. Pour activer la connectivité, consultez [Autoriser l’accès aux données de cloud publiées sur Tableau Cloud](https://help.tableau.com/current/pro/desktop/fr-fr/publish_tableau_online_ip_authorization.htm).

Pour les fichiers plats tels que les fichiers Excel et .csv : nous vous recommandons d’enregistrer ces fichiers dans un magasin cloud tel que Google Drive, Dropbox ou OneDrive. Vous pouvez ensuite activer la connectivité directe aux données depuis Tableau Cloud. Si ce n’est pas une option, vous devrez configurer Tableau Bridge pour maintenir la connectivité aux fichiers plats enregistrés localement.

### Données sur site, fichiers locaux ou données de cloud privé

Les fichiers locaux, les données de cloud privé et les données sur site peuvent être des fichiers SQL Server, Oracle ou Excel locaux, par exemple.

Si vous avez des exigences en matière de confidentialité des données, vous devrez installer et configurer [Tableau Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_install.htm). Tableau Bridge assure une communication sécurisée entre Tableau Cloud et les données derrière des pare-feu. Installez Bridge derrière votre pare-feu sur un ordinateur distinct qui a accès à vos données. Voir [À propos du client Bridge](https://help.tableau.com/current/online/fr-fr/to_bridge_client.htm).

Facultatif : pour les fichiers locaux (Excel, CSV, etc.), vous pouvez les enregistrer dans un magasin cloud comme Google Drive, Dropbox, Onebox au lieu d’utiliser Tableau Bridge.

## Workflow de migration

Ce guide est organisé selon un processus par étapes pour migrer vers Tableau Cloud :

1. [Planifier votre migration](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part1.htm)
2. **Vous êtes à cette étape :** Créer et configurer un site Tableau Cloud 00
3. [Migrer des connexions virtuelles](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part2-5.htm)
4. [Migrer des sources de données, des classeurs et des flux vers Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part3.htm)
5. [Recréer des programmations d’actualisation pour Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part4.htm)
6. [Configurer l’autorisation et l’accès au contenu pour les utilisateurs migrés](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part5.htm)
7. [Ajouter des utilisateurs restants à Tableau Cloud](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part6.htm)
8. [Liste de contrôle pour la migration des utilisateurs](https://help.tableau.com/current/guides/migration/fr-fr/cloud_migration_part7.htm)