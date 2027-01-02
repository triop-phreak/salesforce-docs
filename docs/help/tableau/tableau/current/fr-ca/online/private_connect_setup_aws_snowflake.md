---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bc71da9f0ed737151d80c37a1b42bd8b508455a278117994d27d97945d51a17
title: Connexion privée sortante pour Snowflake
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/fr-ca/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c26270fffa15f32dcb89abccb0246896d9c0b18b4afa3a99190c9e79e4b449d
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Connexion privée sortante pour Snowflake

Cette rubrique présente les informations de configuration spécifiques au fournisseur de données. Les informations générales concernant la configuration d’une connexion privée sont disponibles dans [Connexion privée sortante](https://help.tableau.com/current/online/fr-ca/private_connect_setup_overview.htm), et les informations sur la configuration du point de terminaison Tableau Cloud se trouvent dans [Configuration de la connexion privée sortante : Tableau Cloud](https://help.tableau.com/current/online/fr-ca/private_connect_setup_tableau_cloud.htm).

## Conditions préalables

- Vous utilisez l’édition Business Critical de Snowflake.
- Votre compte Snowflake possède au moins un entrepôt.
- Si vous utilisez OAuth, utilisez un fournisseur Oauth externe au lieu de Snowflake Oauth. Pour plus d’informations sur l’utilisation d’un fournisseur OAuth externe avec Snowflake, consultez [OAuth externe pour Snowflake.](https://help.tableau.com/current/pro/desktop/fr-ca/snowflake_oauth_idp.htm)
- Facultatif, mais recommandé : Vous disposez d’un compte administrateur Snowflake pour exécuter la [fonction SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config). Sinon, vous pouvez obtenir ces informations auprès du support Snowflake en cas de besoin.

## Informations Tableau Cloud pour le fournisseur de données

La prise en charge de Snowflake nécessite l’ARN IAM pour activer PrivateLink.

Pour obtenir l’ARN IAM :

1. Connectez-vous à Tableau Cloud Manager (TCM).
2. Accédez aux Paramètres.
3. Sélectionnez l’onglet Connexion privée.
4. Développez les régions IAM et les ARN.
5. Trouvez la zone géographique de votre site Tableau Cloud.
6. Dans le menu Actions (…), sélectionnez Copier l’IAM ARN.

Après avoir obtenu l’ARN IAM, ouvrez une demande d’assistance Snowflake. Demandez l’activation de PrivateLink et fournissez l’ARN IAM à autoriser pour les connexions.

## Informations du fournisseur de données pour Tableau Cloud

En tant qu’administrateur de compte Snowflake, invoquez la [fonction SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) et obtenez les valeurs suivantes du résultat :

- privatelink-vpce-id
- privatelink-account-url

Si vous n’avez pas accès à un compte administrateur Snowflake, utilisez votre demande d’assistance Snowflake et demandez les valeurs **privatelink-vpce-id** et **privatelink-account-url**.

Une fois ces valeurs obtenues, entrez-les dans la boîte de dialogue Créer une connexion privée de Tableau Cloud :

- Entrez la valeur de **privatelink-vpce-id** dans le champ Nom de service du point de terminaison.
- Entrez la valeur de **privatelink-account-url** dans le champ Adresse personnalisée.