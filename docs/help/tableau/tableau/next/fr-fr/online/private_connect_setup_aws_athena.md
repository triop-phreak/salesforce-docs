---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3223af86355ec189b28a46ca18cadf3e6d7c13c44f81cbf747e8984249aa48b1
title: Connexion privée sortante pour Athena
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ea648e59611ba4cadc10eecaf16373ba1ce5eb99c69ecf3dc4393452199192c
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Athena

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/v0.0/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/v0.0/online/fr-fr/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- Votre site Tableau Cloud et votre fournisseur de données hébergé par AWS doivent se trouver dans la même région AWS. Pour une table qui inclut des pods Tableau Cloud et les régions associées, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/v0.0/online/fr-fr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).

## Informations Tableau Cloud pour le fournisseur de données

Non applicable. Amazon Athena n’exige pas de configurer un service de point de terminaison. Cela signifie qu’il n’est pas nécessaire d’obtenir le nom de ressource Amazon (ARN) de gestion des identités et des accès (IAM) depuis Tableau Cloud et de l’ajouter au service de point de terminaison.

## Informations sur le fournisseur de données pour Tableau Cloud

Tableau Cloud exige un nom de service de point de terminaison de la part d’Amazon Athena. Choisissez un nom de service de point de terminaison pour la région de votre site dans la liste [Points de terminaison et quotas Amazon Athena](https://docs.aws.amazon.com/fr_fr/general/latest/gr/athena.html). (Utilisez la colonne « point de terminaison ».)

Remarque : inversez les éléments de nom de domaine afin qu’ils correspondent au format Nom de service de point de terminaison attendu dans la boîte de dialogue Créer une connexion privée de Tableau Cloud.

**Exemple**

- **Depuis la page [Points de terminaison et quotas d’Amazon Athena](https://docs.aws.amazon.com/fr_fr/general/latest/gr/athena.html) :**  
    Point de terminaison : athena.us-east-2.amazonaws.com
- **Dans la boîte de dialogue Créer une connexion privée :**  
    Nom du service de point de terminaison : com.amazonaws.us-east-2.athena