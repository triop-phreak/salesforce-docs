---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c90a52e38810528168c25272fe2dcb63f029000aab6f7c6ab8df587ae6682d3c
title: Connexion privée sortante
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_overview.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 715af5feec25f92e8ae107bb7b7acbce81b1cc48872755d8d7015db33b07cf10
description: Overview of the steps for setting up a private connection in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante

La fonctionnalité Connexion privée sortante pour AWS (Amazon Web Services) permet aux administrateurs de nuage de créer des connexions sécurisées, privées et dédiées entre Tableau Cloud et les fournisseurs de données hébergés par AWS. Ces connexions privées sont mises en service sur AWS PrivateLink, à l’aide d’un espace d’adresses IP privé, ce qui signifie que le trafic de données ne transite pas par l’Internet public. Le caractère privé et sécurisé des connexions privées répond à une exigence clé : restreindre le trafic de données aux réseaux privés.

![Schéma de connexion privée, comprenant les nuages AWS et Tableau, le point de terminaison, le service du point de terminaison et le fournisseur de données](/tableau/current/fr-ca/online/fr-ca/Img/private_connect_diagram.png)

Après avoir créé et préparé la connexion privée, les Creators utilisent l’adresse de connexion comme toute autre adresse de base de données dans les boîtes de dialogue de connexion aux classeurs et aux sources de données. De même, les administrateurs et les utilisateurs Creators utilisent l’adresse de connexion lors de la création de connexions virtuelles.

Voici les fournisseurs de données AWS pris en charge :

- Athena
- Aurora MySQL
- Databricks
- Dremio
- Heroku Postgres
- MariaDB
- Microsoft SQL
- MySQL
- Oracle
- Palantir
- PostgreSQL
- Redshift
- Snowflake
- Teradata Vantage Cloud
- Teradata Vantage On-Premise

Vos droits d’utilisation des connexions privées sortantes dépendent de votre rôle :

- Les **administrateurs Cloud** créent des connexions privées sortantes dans Tableau Cloud Manager (TCM) et les affectent aux sites. Ils peuvent également fournir des informations de connexion aux Creators et aux groupes qui les prennent en charge.
- Les administrateurs de site ont un accès en lecture seule aux informations concernant les connexions privées sortantes affectées à leur site. Ils peuvent également fournir des informations de connexion aux Creators et aux groupes qui les prennent en charge.
- Les utilisateurs Creator se connectent de manière sécurisée aux données stockées dans AWS avec des connexions privées sortantes. L’utilisation d’une connexion privée sortante dans un classeur, une source de données ou une connexion virtuelle est aussi simple que celle d’une connexion standard et régulière, sauf que l’utilisateur Creator utilise une adresse de connexion spéciale fournie par l’administrateur de site ou l’administrateur de nuage. Le trafic de données ne transite pas par l’Internet public, mais reste confiné aux connexions privées entre les nuages privés virtuels (VPC) AWS.

## Exemples de cas d’utilisation

### Scénario 1 : Éviter l’Internet public

Les données de votre organisation sont hébergées dans Snowflake. La stratégie de sécurité réseau empêche Tableau Cloud d’accéder aux données Snowflake via l’Internet public.

**Avec une connexion privée sortante**

Vous créez une connexion privée sortante entre votre site Tableau Cloud et vos données Snowflake. Les données transitent de manière sécurisée et privée entre Tableau Cloud et Snowflake, sans transiter par l’Internet public.

### Scénario 2 : Migrer de Bridge, utilisation de l’espace d’adresse privée

Les données de votre organisation sont hébergées dans Redshift. La stratégie de sécurité réseau exige que Tableau Cloud accède aux données Redshift à l’aide d’adresses IP privées. Vous devez donc utiliser Tableau Bridge pour établir cette connexion. Tableau Bridge est gratuit, mais il entraîne des frais de gestion.

**Avec une connexion privée sortante**

Vous créez une connexion privée sortante entre votre site Tableau Cloud et vos données Redshift. Désormais, les données transitent de manière sécurisée et privée entre Tableau Cloud et Redshift, en utilisant des adresses IP privées, sans passer par l’Internet public et sans nécessiter Tableau Bridge. La Connexion privée sortante facilite la gestion, mais des frais s’appliquent pour le transfert de données.

Pour plus d’informations sur la migration de Connexion privée sortante depuis Bridge ou Data Connect, consultez [Migrer de Tableau Bridge vers Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_migrate_from_bridge.htm).

## Licences requises

La fonctionnalité Connexion privée sortante fonctionne avec Tableau Cloud dans les éditions de licence Enterprise ou Tableau+, mais exige une licence complémentaire pour chaque connexion privée. Pour plus d’informations sur l’octroi de licences et la tarification, contactez votre gestionnaire de compte.

Les données utilisées via la connexion privée sortante sont facturées au téraoctet. Pour plus d’informations sur l’utilisation de la connexion privée sortante, consultez [Licences pour la connexion privée](https://help.tableau.com/current/online/fr-ca/license_product_keys.htm#private-connect-licensing).

## Présentation de la configuration de haut niveau

La connexion privée sortante se compose de :

- le fournisseur de données (hébergé par AWS)
- le service de point de terminaison (AWS)
- le point de terminaison (Tableau Cloud)

Pour les connexions privées sortantes à Athena, Heroku Postgres et Teradata Vantage Cloud, votre site Tableau Cloud et le fournisseur de données hébergées par AWS doivent partager la même zone géographique AWS. Pour une table comprenant les pods Tableau Cloud et les zones géographiques connexes, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Fournisseur de données et composants AWS

Le fournisseur de données hébergées par AWS et le service du point de terminaison AWS sont configurés dans AWS.

Pour la plupart des fournisseurs de données hébergés par AWS, le service du point de terminaison AWS doit autoriser explicitement la connexion depuis votre site Tableau Cloud. Le service du point de terminaison AWS identifie votre site Tableau Cloud via un nom de ressource Amazon (ARN) de gestion des identités et des accès (IAM) pour sa zone géographique.

Pour autoriser l’accès, le service du point de terminaison AWS doit ajouter l’ARN IAM de Tableau Cloud à la liste des principaux autorisés.

## Composant Tableau Cloud

L’extrémité Tableau Cloud de la connexion privée sortante est configurée dans Tableau Cloud Manager (TCM).

Tableau Cloud nécessite le nom de service du point de terminaison AWS. Tableau Cloud peut également nécessiter les informations d’adresse personnalisées du service du point de terminaison, si le fournisseur de données l’exige.

## Étapes typiques de configuration

Voici le processus _typique_ de configuration d’une connexion privée sortante :

1. **AWS** : configurez le fournisseur de données et créez le service du point de terminaison. (Vous devrez peut-être faire appel à un tiers. Vous trouverez plus de détails dans les rubriques spécifiques à chaque fournisseur de données sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).)
2. **TCM** : obtenez l’ARN IAM de Tableau Cloud pour la zone géographique.
3. **AWS** : ajoutez l’ARN IAM de Tableau Cloud comme principal autorisé sur le service du point de terminaison. (Vous devrez peut-être faire appel à un tiers. Vous trouverez plus de détails dans les rubriques spécifiques à chaque fournisseur de données sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).)
4. **AWS** : obtenez le nom de service du point de terminaison.
5. **TCM** : créez la connexion privée sortante en utilisant le nom de service du point de terminaison AWS. (Une adresse de connexion personnalisée peut également être requise ou autorisée. Vous trouverez plus de détails dans les rubriques spécifiques à chaque fournisseur de données sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).)

Les écarts par rapport au processus standard de configuration sont fonction du fournisseur de données et figurent dans les rubriques spécifiques à chaque fournisseur de données sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm).

Une fois que les deux extrémités sont correctement configurées et que la connexion privée est prête, les utilisateurs Creators peuvent l’utiliser pour se connecter de manière sécurisée et privée au fournisseur de données hébergé par AWS.

## Créer votre connexion privée sortante

Pour créer et configurer une connexion privée sortante pour vos sites :

1. Consultez la sous-rubrique de votre fournisseur de données hébergé par AWS sous [Configuration de la connexion privée sortante : AWS](https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws.htm)
2. Consultez la rubrique [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Autres articles de cette section