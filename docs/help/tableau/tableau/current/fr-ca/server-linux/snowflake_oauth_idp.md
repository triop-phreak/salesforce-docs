---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5142d195d3767328fd96cf01de3cc25a9c94db3b05048dd300664065b0da21f
title: OAuth externe pour Snowflake
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/snowflake_oauth_idp.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/snowflake_oauth_idp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fbc6791a2d8ce653c225e03a3468d98c1d6a86ca8172d9aca077565d92f2ed47
description: Configure external OAuth to federate identity from an IdP to Snowflake.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# OAuth externe pour Snowflake

Depuis Tableau 2024.3, vous pouvez utiliser OAuth 2.0/OIDC pour fédérer l’identité d’un fournisseur d’identité externe dans Snowflake.

Selon le fournisseur d’identité, plusieurs étapes sont nécessaires pour configurer l’intégration. Voici une présentation générale du processus destinée à vous guider pendant la configuration sans fournir les détails nécessaires que vous trouverez dans la documentation de votre fournisseur d'identité. Nous supposons que vous connaissez la configuration d’OAuth et que vous comprenez les détails techniques requis pour configurer l’authentification à l’aide d’un fournisseur d’identité externe.

## Configurer le fournisseur d’identité sur Snowflake

Pour plus d'informations sur la configuration de votre IdP, consultez [Présentation de External OAuth](https://docs.snowflake.com/fr/user-guide/oauth-ext-overview) dans le système d'aide de Snowflake.

## Configurer le fournisseur d'identité sur Tableau

1. Créez des clients OAuth sur le fournisseur d'identité pour Tableau Desktop, et pour Tableau Cloud ou Tableau Server. Le client Desktop active [PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) et utilise les redirections `http://localhost`.
2. Créez le fichier de configuration OAuth de Tableau. Pour plus de détails sur la procédure à suivre, consultez [Configuration et utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) sur [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth) et des exemples [ici](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth). Nous vous invitons à nous faire part d’exemples supplémentaires concernant d’autres fournisseurs d’identité.
    
    - N’oubliez pas de préfixer les identifiants de configuration OAuth de Tableau avec « custom\_ ».
        
        **Remarque :** Les identifiants de configuration OAuth sont limités à un maximum de 36 caractères. Les ID plus longs peuvent ne pas générer d’erreur, mais ils ne fonctionneront pas.
    - Si votre fournisseur d’identité prend en charge le port dynamique de l’hôte local, désactivez `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Si votre fournisseur d’identité ne prend pas en charge ce port, assurez-vous d’ajouter plusieurs URL de rappel localhost à la liste d’autorisations du fichier de configuration et du fournisseur d’identité.
3. Installez les nouveaux fichiers de configuration Tableau OAuth dans le dossier OAuthConfigs associé à chaque application sur les hôtes de bureau (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) et sur chaque site Tableau Server ou Tableau Cloud qui utilisera OAuth par l’intermédiaire de la page des paramètres du site. Pour en savoir plus, consultez [Configurations OAuth personnalisées sur Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) et [Clients OAuth au niveau du site](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Se connecter à Snowflake

Lors de la connexion, vous devez sélectionner OAuth et choisir la configuration OAuth installée précédemment.

![](/tableau/current/fr-ca/server-linux/fr-ca/Img/snowflake_connect_oauth.png)

## Okta

Si vous utilisez Okta, il est préférable d’utiliser un « serveur d’autorisation personnalisé » plutôt que le « serveur d’autorisation de l’organisation ». Les serveurs d’autorisation personnalisés offrent plus de souplesse. Un serveur d’autorisation personnalisé, appelé « default », est créé par défaut. L’URL d’autorisation devrait se présenter comme suit :

`https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize`

![tableau de bord Okta](/tableau/current/fr-ca/server-linux/fr-ca/Img/athena_okta.png)