---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15c930adc9f349fa16b753105bf8721718953929596d78daadb8d1474cad48ad
title: Connexion privée sortante pour Teradata Vantage Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b099bd0dae26dec8b8e1343b7fc6cfed5f0b0069a97a411f994dd0e7b4d0888
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Teradata Vantage Cloud

> [!WARNING]
> 
> Depuis le 14 octobre 2025, Data Cloud a été rebaptisé « Data 360 ». Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

1. Vous avez accès à une base de données Teradata Vantage Cloud.
2. Vous pouvez contacter un administrateur Teradata.
3. Votre site Tableau Cloud et la base de données Teradata Vantage Cloud doivent se trouver dans la même région AWS. Pour une table qui inclut des pods Tableau Cloud et les régions associées, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Votre administrateur Teradata Cloud a effectué les étapes des sections suivantes de la documentation Teradata :

- [Configuration de PrivateLink pour AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (Pour obtenir le numéro de compte à ajouter aux comptes de la liste d’autorisations, consultez [Informations Tableau Cloud pour le fournisseur de données](#Tableau).)
- [Création de points de terminaison pour AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Informations Tableau Cloud pour le fournisseur de données

L’ARN IAM doit être ajouté en tant que principal autorisé sur le service de point de terminaison dans AWS. Votre administrateur Teradata aura également besoin du numéro de compte Tableau pour la région AWS.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez Régions IAM et ARN.
5. Trouvez la région de votre site Tableau Cloud.
6. Dans le menu Actions (...), sélectionnez Copier l’ARN IAM.

Une fois que vous avez copié l’ARN IAM de Tableau Cloud, autorisez-le en tant que principal approuvé sur le service de point de terminaison conformément aux instructions de la section [Configurer un service de point de terminaison](https://docs.aws.amazon.com/fr_fr/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

Pour obtenir le numéro de compte :

1. Collez l’ARN IAM à un endroit où vous pouvez le voir en entier (comme dans un éditeur de texte).
2. Trouvez le numéro de compte dans l’ARN IAM. Il s’agit de la chaîne de chiffres au milieu. Par exemple :

- ARN : `arn:aws:iam::012345678910:role/tab-private-connect`
- Numéro de compte : `012345678910`

Fournissez le numéro de compte à votre administrateur Teradata.

## Informations sur le fournisseur de données pour Tableau Cloud

Une fois que votre administrateur Teradata Cloud a suivi les étapes de la section Conditions préalables, il peut vous fournir l’adresse du point de terminaison. Utilisez l’adresse du point de terminaison comme nom du service du point de terminaison dans la boîte de dialogue Créer une connexion privée de Tableau Cloud.