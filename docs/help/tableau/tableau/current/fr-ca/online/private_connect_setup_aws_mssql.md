---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b3454560aeed78c936c92ca5a90d86b12c0024d039c5254ab6f28cb1aa4dc9c
title: Connexion privée sortante pour Microsoft SQL
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d46dfa60a89bcdd56868b66381c92addefc1d293e56f1962becc1bef289963a0
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Microsoft SQL

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

1. Si votre base de données est hébergée dans RDS : [Configurer votre environnement Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [Créer et se connecter à une instance de base de données Microsoft SQL](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [Créer un équilibreur de charge réseau pour l’avant de l’instance](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html). Si votre site Tableau Cloud et votre instance Microsoft SQL se trouvent dans différentes zones géographiques, assurez-vous que l’équilibreur de charge est déployé dans plusieurs zones de disponibilité AWS. Si votre équilibreur de charge est déployé dans plusieurs zones de disponibilité AWS, activez l’équilibrage de charge interzone.
4. [Créer un service de point de terminaison VPC pour l’équilibreur de charge réseau](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html). Si votre site Tableau Cloud et votre instance Microsoft SQL se trouvent dans différentes zones géographiques, assurez-vous que la zone géographique de votre site Tableau Cloud est incluse dans l’onglet Zones géographiques prises en charge du service de point de terminaison.

## Informations Tableau Cloud pour le fournisseur de données

L’IAM ARN doit être ajouté en tant que principal rôle autorisé sur le service de point de terminaison dans AWS.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez les régions IAM et les ARN.
5. Trouvez la zone géographique de votre site Tableau Cloud.
6. Dans le menu Actions (…), sélectionnez Copier l’IAM ARN.

Après avoir copié l’ARN IAM de Tableau Cloud, autorisez-le en tant que principal autorisé sur le service du point de terminaison, conformément aux instructions de la section [Configurer un service du point de terminaison](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

## Informations du fournisseur de données pour Tableau Cloud

Utilisez la console de gestion AWS ou l’interface en ligne de commande AWS pour obtenir le nom de service du point de terminaison requis dans la boîte de dialogue Créer une connexion privée dans Tableau Cloud.

## Approche alternative

Comme alternative aux étapes générales des prérequis et des sections suivantes, vous pouvez consulter le billet de blogue [Améliorer la sécurité des données Agentforce avec Connexion privée pour Salesforce Data Cloud et Amazon Redshift – Partie 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) pour savoir comment configurer une connexion privée entre Redshift et Salesforce Data Cloud. Modifiez les instructions comme décrit ci-dessous pour les utiliser avec Microsoft SQL et Tableau Cloud.

Reportez-vous au billet de blogue et appliquez entièrement les instructions des sections suivantes :

- Créer un groupe de sécurité pour l’équilibreur de charge réseau
- Créer un groupe cible
- Créer un équilibreur de charge

Ensuite, dans la section « Créer un service du point de terminaison » du billet de blogue :

- Au lieu des étapes 9 à 12, utilisez la section [Informations de Tableau Cloud pour le fournisseur de données](#private-connect-info-for-data-provider) ci-dessus pour obtenir l’ARN IAM.
- À l’étape 14, entrez l’ARN IAM dans le champ normalement réservé à l’ID principal lors de l’ajout des principaux autorisés au service du point de terminaison.
- À l’étape 15, notez le nom de service du point de terminaison.
- Pour l’étape 17 et ultérieures, configurez la connexion privée dans Tableau Cloud en suivant la procédure [Configuration de la connexion privée : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).