---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ce1b0b29bf280e91ba28de3e229b596affc9aefe4da593a9049ab00d2026a63
title: Configurer OAuth externe pour Impala
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/config_oauth_impala.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/config_oauth_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5beb208e6ebf17fadbc169e232ac0667cae4c790304bdb0f5ae5f3b29b0e151
description: Configure external OAuth 2.0/OIDC identity federation for Impala in Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Configurer OAuth externe pour Impala

Depuis Tableau 2025.3 pour Tableau Desktop et Tableau Server, et 2026.1 pour Tableau Cloud, vous pouvez utiliser OAuth 2.0/OIDC pour fédérer l’identité depuis un fournisseur d’identité externe vers Impala.

Selon le fournisseur d’identité, plusieurs étapes différentes sont nécessaires pour configurer l’intégration.Nous vous présentons ici un aperçu général.

## Configurer l’IdP sur Impala

Pour plus d’informations sur la configuration de votre IdP sur Impala, consultez [Configuration de l’authentification OAuth](https://docs.cloudera.com/cdp-private-cloud-base/7.1.9/impala-secure/topics/impala-oauth.html "Lien vers la documentation Cloudera pour la configuration d’OAuth sur Impala") dans la documentation Cloudera.

## Configurer l’IdP

1. Créer des clients OAuth sur l’IDP pour Tableau Desktop, et pour Tableau Server ou Tableau Cloud.Le client Tableau Desktop doit activer [`PKCE`](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce) et utiliser les redirections `http://localhost`.
2. Créez des fichiers de configuration Tableau OAuth.Pour plus de détails sur la façon de procéder, voir [Configuration et utilisation d’OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth) sur [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentation OAuth sur GitHub"), et des exemples [ici](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Exemples OAuth sur GitHub.").N’hésitez pas à nous envoyer des exemples d’autres fournisseurs d’identité.
    
    1. Veillez à ajouter le préfixe « `custom_` » aux ID de configuration Tableau OAuth.
        
        **Remarque :** les ID de configuration OAuth ont une limite maximum de 36 caractères.Les identifiants plus longs ne génèrent pas nécessairement d’erreur, mais ne fonctionneront pas.
    2. Si votre IdP prend en charge le port localhost dynamique, désactivez `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Dans le cas contraire, veillez à ajouter plusieurs URL de rappel localhost à la liste d’autorisations dans le fichier de configuration et sur l’IdP.
3. Installez les nouveaux fichiers de configuration Tableau OAuth dans le dossier `OAuthConfigs` associé à chaque application sur les hôtes de bureau (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) et sur chaque site Tableau Server et Tableau Cloud qui utilisera OAuth, via la page Paramètres du site.Pour plus de détails, voir [Configurations OAuth personnalisées sur Tableau Desktop](https://tableau.github.io/connector-plugin-sdk/docs/oauth#custom-oauth-configs-on-desktop) et [Clients OAuth au niveau du site](https://tableau.github.io/connector-plugin-sdk/docs/oauth#site-level-oauth-clients).

## Se connecter à Impala

L’utilisateur doit sélectionner l’option Se connecter avec OAuth, puis le Fournisseur OAuth qu’il a installé auparavant.

![](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/impala_oauth_connect.png)