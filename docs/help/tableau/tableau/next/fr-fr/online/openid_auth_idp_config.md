---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4f39c7c17eef4b0ceb4644d53a2aaf371924f073defdc63b9468b07866d98c4
title: Configurer le fournisseur d’identité pour OpenID Connect
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f22d02118cf5fed64c057575370e89f3af9b28f0fe0f9d3d132456bd7d17cf50
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Passer au contenu principal](#main-content)

# Configurer le fournisseur d’identité pour OpenID Connect

Cette rubrique explique comment configurer un fournisseur d’identité (IdP) pour utiliser OpenID Connect avec (OIDC) avec Tableau Cloud ou Tableau Cloud Manager (TCM). Il s’agit d’une étape dans un processus à plusieurs étapes. Les rubriques suivantes expliquent comment configurer et utiliser OIDC avec Tableau.

1. Aperçu de [OpenID Connect](https://help.tableau.com/v0.0/online/fr-fr/openid_auth.htm)
2. Configuration du fournisseur d’identité pour OpenID Connect (vous êtes ici)
3. [Configurer Tableau Cloud ou TCM pour OpenID Connect](https://help.tableau.com/v0.0/online/fr-fr/openid_auth_server_config.htm)

Avant de pouvoir utiliser OpenID Connect avec Tableau Cloud et TCM, vous devez posséder un compte auprès d’un fournisseur d’identité (IdP) et un projet ou une application avec l’IdP. Lorsque vous configurez Tableau Cloud et TCM, vous devez être en mesure de fournir les informations suivantes :

- **ID client :** identifiant que l’IdP a attribué à votre application.
- **Secret client :** jeton utilisé par Tableau pour vérifier l’authenticité de la réponse de l’IdP. Cette valeur est un secret et doit être protégée.
- **URL de configuration :** cette URL spécifie l’emplacement du document de découverte de la configuration du fournisseur qui contient les métadonnées du fournisseur OpenID.

**Remarque :** l’activation de l’authentification OIDC pour TCM nécessite une configuration et une intégration d’applications distinctes de Tableau Cloud.

#### URL de redirection

Certains IdP exigent une URL de redirection pour votre site Tableau Cloud ou locataire TCM.

#### Algorithme de signature

Tableau Cloud prend en charge RS256 (RSA utilisant SHA-256).