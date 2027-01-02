---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52c080960c6c2a63c9ca03502e360b9eb146660195521443093a014e24ca789e
title: Connexion privée sortante pour Heroku Postgres
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8db493a240095543472ad61f4d551884a19aab7cea94b5ef1975292dd2ce7f1
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Heroku Postgres

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/v0.0/online/fr-ca/private_connect_setup_tableau_cloud.htm).

Remarque : il n’existe aucun connecteur dédié à la création Web pour Heroku Postgres. Pour se connecter à Heroku Postgres, les utilisateurs finaux utilisent l’adresse de connexion de la connexion privée avec le connecteur Postgres standard.

## Conditions préalables

1. Une application Heroku s’exécutant dans un espace privé ou un espace privé Shield avec une base de données Heroku Postgres en pièce jointe.
2. Votre site Tableau Cloud et la base de données Heroku Postgres doivent partager la même zone géographique AWS. Pour une table comprenant les pods Tableau Cloud et les zones géographiques connexes, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/v0.0/online/fr-ca/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. Le point de terminaison Heroku Postgres a été mis en service. Consultez les étapes 1 à 3 de [Mise en service du point de terminaison Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Informations Tableau Cloud pour le fournisseur de données

Pour obtenir le numéro de compte requis pour mettre en service le point de terminaison Heroku Postgres :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez les régions IAM et les ARN.
5. Trouvez la zone géographique de votre site Tableau Cloud.
6. Dans la colonne ARN IAM, copiez _uniquement_ le numéro de compte et les informations de ressource dans l’ARN. Par exemple, si l’ARN complet est `arn:aws:iam::012345678910:role/tab-private-connect`, copiez `012345678910:role/tab-private-connect`.

## Informations du fournisseur de données pour Tableau Cloud

Consultez l’[Étape 4 : Obtenir le nom de service de votre point de terminaison](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (dans la rubrique d’aide « Connexion à Heroku Postgres dans un espace privé ou un espace Shield via PrivateLink » de Heroku pour obtenir le nom de service du point de terminaison requis pour la boîte de dialogue Créer une connexion privée Tableau Cloud.