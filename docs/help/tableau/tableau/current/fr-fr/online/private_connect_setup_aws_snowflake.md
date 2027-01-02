---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f867daacd588c33b579d82c3cab73a2df27b82d336d3b2f5b66b95ec273f931a
title: Connexion privée sortante pour Snowflake
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/fr-fr/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d841ad3283b1506d11b9106c90e051746efff2f141c86e04d9d8e7e327c5857
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Snowflake

Cette rubrique couvre les informations de configuration spécifiques au fournisseur de données. Les informations générales relatives à la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-fr/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud dans [Configuration d’une connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-fr/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- Votre édition de Snowflake est Business Critical Edition.
- Votre compte Snowflake possède au moins un entrepôt.
- Si vous utilisez OAuth, choisissez un fournisseur Oauth externe au lieu de Snowflake Oauth. Pour plus d’informations sur l’utilisation d’un fournisseur OAuth externe avec Snowflake, consultez [OAuth externe pour Snowflake.](https://help.tableau.com/current/pro/desktop/fr-fr/snowflake_oauth_idp.htm)
- Facultatif, mais pratique : vous avez accès à un utilisateur administrateur de compte Snowflake pour exécuter la [fonction SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/fr/sql-reference/functions/system_get_privatelink_config) Snowflake. Si ce n’est pas le cas, vous pouvez obtenir les informations auprès du support Snowflake en cas de besoin.

## Informations Tableau Cloud pour le fournisseur de données

La prise en charge de Snowflake nécessite l’ARN IAM pour activer PrivateLink.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Allez à Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez Régions IAM et ARN.
5. Trouvez la région de votre site Tableau Cloud.
6. Dans le menu Actions (...), sélectionnez Copier l’ARN IAM.

Après avoir obtenu l’ARN IAM, ouvrez une demande d’assistance Snowflake. Demandez à ce que PrivateLink soit activé et fournissez l’ARN IAM depuis laquelle autoriser les connexions.

## Informations sur le fournisseur de données pour Tableau Cloud

En tant qu’administrateur de compte Snowflake, invoquez la [fonction SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/fr/sql-reference/functions/system_get_privatelink_config) et obtenez les valeurs suivantes à partir de la sortie :

- privatelink-vpce-id
- privatelink-account-url

Si vous n’avez pas accès à un compte d’administrateur de compte Snowflake, utilisez votre demande d’assistance Snowflake et demandez les valeurs **privatelink-vpce-id** et **privatelink-account-url**.

Une fois que vous avez les valeurs, entrez-les dans la boîte de dialogue Créer une connexion privée de Tableau Cloud :

- Entrez la valeur **de privatelink-vpce-id** dans le champ Nom du service de point de terminaison.
- Entrez la valeur **privatelink-account-url** dans le champ Adresse personnalisée.