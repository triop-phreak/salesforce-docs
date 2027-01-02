---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4ed3048079a4044b987198885c11de3744028668360f4124702edace4f13938
title: Connexion privée sortante pour Heroku Postgres
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcfb6000b0ddc353510d211216f0723e581974a0c8a47d337e3656a854560f16
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Heroku Postgres

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).

Remarque : il n’existe pas de connecteur dédié à la création Web pour Heroku Postgres. Pour se connecter à Heroku Postgres, les utilisateurs finaux utilisent l’adresse de connexion de la connexion privée avec le connecteur Postgres standard.

## Conditions préalables

1. Une application Heroku s’exécutant dans un espace privé ou un espace privé Shield avec une base de données Heroku Postgres jointe.
2. Votre site Tableau Cloud et votre base de données Heroku Postgres doivent se trouver dans la même région AWS. Pour une table qui inclut des pods Tableau Cloud et les régions associées, consultez [Adresses IP pour Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud).
3. Le point de terminaison Heroku Postgres a été provisionné. Consultez les étapes 1 à 3 de [Provisionnement du point de terminaison Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint).

## Informations Tableau Cloud pour le fournisseur de données

Pour obtenir le numéro de compte requis pour provisionner le point de terminaison Heroku Postgres :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez Régions IAM et ARN.
5. Trouvez la région de votre site Tableau Cloud.
6. Dans la colonne ARN IAM, copiez _uniquement_ le numéro de compte et les informations de ressource dans l’ARN. Par exemple, si l’ARN complet est `arn:aws:iam::012345678910:role/tab-private-connect`, copiez `012345678910:role/tab-private-connect`.

## Informations sur le fournisseur de données pour Tableau Cloud

Consultez [Étape 4 : Obtenir le nom de service de votre point de terminaison](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (« Connexion à Heroku Postgres dans un espace privé ou un espace Shield via PrivateLink » dans la rubrique d’aide de Heroku) pour obtenir le nom de service du point de terminaison nécessaire à la boîte de dialogue Créer une connexion privée de Tableau Cloud.