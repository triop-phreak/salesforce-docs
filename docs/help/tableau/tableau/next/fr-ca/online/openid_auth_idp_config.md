---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 296fb10578004b6f2c74d99f607ed4bc190ac330ef6525cedcb3ee3c8d8e07e3
title: Configurer le fournisseur d’identité pour OpenID Connect
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/fr-ca/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 262234188d54880915e7c84d2d02c7458d32b65eebf6faf104013d235d23a5cf
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Passer au contenu principal](#main-content)

# Configurer le fournisseur d’identité pour OpenID Connect

Cette rubrique explique comment configurer un fournisseur d’identité (IdP) de manière à utiliser OpenID Connect (OIDC) avec Tableau Cloud ou Tableau Cloud Manager (TCM). Il s’agit d’une étape dans un processus à plusieurs étapes. Les rubriques suivantes expliquent comment configurer et utiliser OIDC avec Tableau.

1. Aperçu [OpenID Connect](https://help.tableau.com/v0.0/online/fr-ca/openid_auth.htm)
2. Configurer le fournisseur d’identité pour OpenID Connect (vous êtes ici)
3. [Configuration de Tableau Cloud ou TCM pour OpenID Connect](https://help.tableau.com/v0.0/online/fr-ca/openid_auth_server_config.htm)

Avant de pouvoir utiliser OpenID Connect avec Tableau Cloud et TCM, vous devez posséder un compte auprès d’un fournisseur d’identité (IdP) et un projet ou une application avec lui. Lorsque vous configurez Tableau Cloud et TCM, vous devez pouvoir fournir les informations suivantes :

- **ID client :** il s’agit de l’identifiant que le fournisseur d’identité a affecté à votre application.
- **Secret client :** il s’agit d’un jeton utilisé par Tableau pour vérifier l’authenticité de la réponse du fournisseur d’identité. Cette valeur est un secret et doit être protégée.
- **URL de configuration :** il s’agit de l’URL du document de découverte de la configuration du fournisseur qui contient les métadonnées du fournisseur OpenID.

**Remarque :** L’activation de l’authentification OIDC pour TCM nécessite une configuration et une intégration d’application distinctes de celles de Tableau Cloud.

#### URL de redirection

Certains fournisseurs d’identité exigent une URL de redirection pour le site sur lequel est hébergé Tableau Cloud ou TCM.

#### Algorithme de signature

Tableau Cloud prend en charge RS256 (RSA utilisant SHA-256).