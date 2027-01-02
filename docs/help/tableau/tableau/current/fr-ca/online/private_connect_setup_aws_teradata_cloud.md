---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc8c99056f4e28f6fcfecc84d300795d0b0f03d71f775b5dedc0f82ac695e8ee
title: Connexion privée sortante pour Teradata Vantage Cloud
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c375e703180dcfd1dde07b82e1cd4c0cc39f2473473fb41d4b6aa43d153d588
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Teradata Vantage Cloud

> [!WARNING]
> 
> Le 14 octobre 2025, Data Cloud a été rebaptisé Data 360. Au cours de cette transition, vous verrez peut-être des références à Data Cloud dans notre application et dans notre documentation. Bien que le nom soit nouveau, la fonctionnalité et le contenu restent inchangés.

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

1. Vous avez accès à une base de données Teradata Vantage Cloud.
2. Vous pouvez contacter un administrateur Teradata.
3. Votre site Tableau Cloud et la base de données Teradata Vantage Cloud doivent se trouver dans la même zone géographique AWS. Pour une table comprenant les pods Tableau Cloud et les zones géographiques connexes, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
4. Votre administrateur Teradata Cloud a effectué les étapes des sections suivantes de la documentation Teradata :

- [Configurer PrivateLink pour AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (Pour obtenir le numéro de compte à ajouter aux comptes de la liste d’autorisations, consultez [Informations Tableau Cloud pour le fournisseur de données](#Tableau).)
- [Créer des points de terminaison pour AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## Informations Tableau Cloud pour le fournisseur de données

L’IAM ARN doit être ajouté en tant que principal rôle autorisé sur le service de point de terminaison dans AWS. Votre administrateur Teradata aura également besoin du numéro de compte Tableau pour la région AWS.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez les régions IAM et les ARN.
5. Trouvez la zone géographique de votre site Tableau Cloud.
6. Dans le menu Actions (…), sélectionnez Copier l’IAM ARN.

Après avoir copié l’ARN IAM de Tableau Cloud, autorisez-le en tant que principal autorisé sur le service du point de terminaison, conformément aux instructions de la section [Configurer un service du point de terminaison](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions).

Pour obtenir le numéro de compte :

1. Collez l’ARN IAM à un endroit où vous pouvez le voir en entier (comme dans un éditeur de texte).
2. Trouvez le numéro de compte dans l’ARN IAM. Il s’agit de la chaîne de chiffres qui se situe au milieu. Par exemple :

- ARN : `arn:aws:iam::012345678910:role/tab-private-connect`
- Numéro de compte : `012345678910`

Fournissez le numéro de compte à votre administrateur Teradata.

## Informations du fournisseur de données pour Tableau Cloud

Une fois que votre administrateur Teradata Cloud a suivi les étapes de la section Prérequis, il peut vous fournir l’adresse du point de terminaison. Utilisez l’adresse du point de terminaison comme nom de service du point de terminaison dans la boîte de dialogue Créer une connexion privée de Tableau Cloud.