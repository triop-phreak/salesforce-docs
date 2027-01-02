---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3754be8be0a5c3beab7ea9b0bbfb6c45760b13641bbe5ea9aeda5b93a57edd7
title: Configurer OAuth externe pour Impala
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/config_oauth_impala.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cd1f7d522af5db8800e11d860880020cfae853612247e0bbc5785c2420a8705
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer OAuth externe pour Impala

Depuis Tableau 2025.3 pour Tableau Desktop et Tableau Server, et depuis la version 2026.1 dans Tableau Cloud, vous pouvez utiliser Oauth 2.0/OIDC pour fédérer les identités provenant d’un fournisseur d’identité externe dans Impala.

Selon le fournisseur d’identité, plusieurs étapes sont nécessaires pour configurer l’intégration. Voici une présentation générale du processus.

## Configurer le fournisseur d’identité dans Impala

Pour plus d’informations sur la configuration de votre fournisseur d’identité dans Impala, consultez la rubrique [Configuration de l’authentification OAuth](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Lien vers la documentation Cloudera pour la configuration d’OAuth dans Impala") de la documentation Cloudera.

## Configurer le fournisseur d’identité

1. Créer des clients OAuth sur le fournisseur d’identité pour Tableau Desktop, et sur Tableau Server ou Tableau Cloud. Le client Tableau Desktop doit activer [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) et utiliser les redirections `http://localhost`.
2. Créez les fichiers de configuration Tableau OAuth. Pour plus de détails sur la procédure à suivre, consultez [Configuration et utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) sur [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentation OAuth sur GitHub") et des exemples [ici](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Exemples OAuth sur GitHub."). Nous vous invitons à nous faire part d’exemples concernant d’autres fournisseurs d’identité.
    
    1. N’oubliez pas de préfixer les identifiants de configuration Tableau OAuth avec « `custom_` ».
        
        **Remarque :** Les identifiants de configuration OAuth sont limités à un maximum de 36 caractères. Les ID plus longs peuvent ne pas générer d’erreur, mais ils ne fonctionneront pas.
    2. Si votre fournisseur d’identité prend en charge le port dynamique de l’hôte local, désactivez `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`. Si votre fournisseur d’identité ne prend pas en charge ce port, assurez-vous d’ajouter plusieurs URL de rappel localhost à la liste d’autorisations du fichier de configuration et du fournisseur d’identité.
3. Installez les nouveaux fichiers de configuration Tableau OAuth dans le dossier `OAuthConfigs` associé à chaque application sur les hôtes de bureau (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) et sur chaque site Tableau Server ou Tableau Cloud qui utilisera OAuth par l’intermédiaire de la page de configuration du site. Pour en savoir plus, consultez [Configurations OAuth personnalisées sur Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) et [Clients OAuth au niveau du site](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Se connecter à Impala

L’utilisateur doit cliquer sur Se connecter avec OAuth et sélectionner le Fournisseur OAuth installé plus tôt.

![](/tableau/next/fr-ca/server-linux/fr-ca/Img/impala_oauth_connect.png)