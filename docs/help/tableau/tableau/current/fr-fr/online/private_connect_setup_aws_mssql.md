---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c452f8b82ec6084dfd6ec598a54b62641a5dda84d1d4f63c68ee7d974823edd
title: Connexion privée sortante pour Microsoft SQL
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe720ad47d80ea07c46b9e470124d678bccf11e90146a2c73c0d691884ee7865
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Microsoft SQL

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

1. Si votre base de données est hébergée dans RDS : [Configuration de votre environnement Amazon RDS](https://docs.aws.amazon.com/fr_fr/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Création et connexion à une instance de base de données Microsoft SQL](https://docs.aws.amazon.com/fr_fr/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [Création d’un équilibreur de charge réseau devant l’instance](https://docs.aws.amazon.com/fr_fr/elasticloadbalancing/latest/network/network-load-balancers.html). Si votre site Tableau Cloud et votre instance Microsoft SQL se trouvent dans des régions différentes, assurez-vous que l’équilibreur de charge est déployé dans plusieurs zones de disponibilité AWS. Si votre équilibreur de charge est déployé dans plusieurs zones de disponibilité AWS, activez l’équilibrage de charge inter-zones.
4. [Création d’un service de point de terminaison VPC pour l’équilibreur de charge réseau](https://docs.aws.amazon.com/fr_fr/vpc/latest/privatelink/create-endpoint-service.html). Si votre site Tableau Cloud et votre instance Microsoft SQL se trouvent dans des régions différentes, assurez-vous que la région de votre site Tableau Cloud se trouve dans l’onglet Régions prises en charge du service de point de terminaison.

## Informations Tableau Cloud pour le fournisseur de données

L’ARN IAM doit être ajouté en tant que principal autorisé sur le service de point de terminaison dans AWS.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez Régions IAM et ARN.
5. Trouvez la région de votre site Tableau Cloud.
6. Dans le menu Actions (...), sélectionnez Copier l’ARN IAM.

Une fois que vous avez copié l’ARN IAM de Tableau Cloud, autorisez-le en tant que principal approuvé sur le service de point de terminaison conformément aux instructions de la section [Configurer un service de point de terminaison](https://docs.aws.amazon.com/fr_fr/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Informations sur le fournisseur de données pour Tableau Cloud

Utilisez AWS Management Console ou l’interface en ligne de commande AWS pour obtenir le nom du service de point de terminaison nécessaire à la boîte de dialogue Créer une connexion privée dans Tableau Cloud.

## Approche alternative

Comme alternative aux étapes générales des conditions préalables et des sections suivantes, vous pouvez vous référer au billet de blog [Améliorer la sécurité des données Agentforce avec la Connexion privée pour Salesforce Data Cloud et Amazon Redshift – Partie 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) pour plus d’informations sur la configuration d’une connexion privée entre Redshift et Salesforce Data Cloud. Ajustez les instructions comme décrit ci-dessous pour utiliser Microsoft SQL et Tableau Cloud à la place.

À partir de l’article de blog, suivez les instructions de ces sections dans leur intégralité :

- Créer un groupe de sécurité pour l’équilibreur de charge réseau
- Créer un groupe cible
- Créer un équilibreur de charge

Ensuite, à partir de la section « Create an endpoint service » (Créer un service de point de terminaison) de l’article de blog :

- Au lieu des étapes 9 à 12, utilisez la section [Informations Tableau Cloud pour le fournisseur de données](#private-connect-info-for-data-provider) ci-dessus pour obtenir l’ARN IAM.
- À l’étape 14, utilisez l’ARN IAM à la place de l’ID du principal lors de l’ajout de principaux autorisés au service de point de terminaison.
- À l’étape 15, notez le nom du service de point de terminaison.
- Pour l’étape 17 et les étapes suivantes, configurez la connexion privée dans Tableau Cloud comme décrit dans [Configuration d’une connexion privée : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).