---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95b19802d286c595472f1d04ba4234fb0bf199cce3e267a944beabcf4ecaafc2
title: Connexion privée sortante pour Athena
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74191c5c9acaf10fb3395c209c33126c29a3135648f3625e10123ef62c5c5c0b
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Athena

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- Votre site Tableau Cloud et le fournisseur de données hébergées par AWS doivent partager la même zone géographique AWS. Pour une table comprenant les pods Tableau Cloud et les zones géographiques connexes, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Informations Tableau Cloud pour le fournisseur de données

Non applicable. Amazon Athena fonctionne sans configuration préalable du service du point de terminaison. Vous n’avez donc pas à obtenir le nom de ressource Amazon (ARN) de gestion des identités et des accès (IAM) depuis Tableau Cloud et à l’ajouter au service du point de terminaison.

## Informations du fournisseur de données pour Tableau Cloud

Tableau Cloud exige un nom de service du point de terminaison d’Amazon Athena. Choisissez un nom de service du point de terminaison pour la zone géographique de votre site dans la liste des [points de terminaison et quotas Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html). (Utilisez la colonne « point de terminaison ».)

Remarque : Inversez l’ordre des éléments du nom de domaine pour respecter le format requis de nom de service du point de terminaison dans la boîte de dialogue Créer une connexion privée de Tableau Cloud.

**Exemple**

- **Sur la page [Points de terminaison et quotas Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html) :**  
    Point de terminaison : athena.us-east-2.amazonaws.com
- **Dans la boîte de dialogue Créer une connexion privée :**  
    Nom de service du point de terminaison : com.amazonaws.us-east-2.athena