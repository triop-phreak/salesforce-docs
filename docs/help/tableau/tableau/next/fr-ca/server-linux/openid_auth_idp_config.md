---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fca5ad90770989cbc0cf811a970470c45aed42722bdc2d5851408ada3a6f4dbd
title: Configurer le fournisseur d’identité pour OpenID Connect
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server-linux/openid_auth_idp_config.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-ca/openid_auth_idp_config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5bbe9f1d359014a7ecd279b4582c9fbd46026d1ce8ceac21f7c30781f8f89150
description: Configure the identity provider for OpenID Connect with Tableau Cloud or TCM.
---
[Passer au contenu principal](#main-content)

# Configurer le fournisseur d’identité pour OpenID Connect

Cette rubrique explique comment configurer un fournisseur d’identité (IdP) de manière à utiliser OpenID Connect (OIDC) avec Tableau Server. Il s’agit d’une étape dans un processus à plusieurs étapes. Les rubriques suivantes expliquent comment configurer et utiliser OIDC avec Tableau.

1. Aperçu [OpenID Connect](https://help.tableau.com/v0.0/server-linux/fr-ca/openid_auth.htm)
2. Configurer le fournisseur d’identité pour OpenID Connect (vous êtes ici)
3. [Configuration de Tableau Server pour OpenID Connect](https://help.tableau.com/v0.0/server-linux/fr-ca/openid_auth_server_config.htm)
4. [Connexion à Tableau Server avec OpenID Connect](https://help.tableau.com/v0.0/server-linux/fr-ca/openid_auth_signing_in.htm)

Avant de pouvoir utiliser OpenID Connect avec Tableau Server, vous devez posséder un compte auprès d’un fournisseur d’identité (IdP) et un projet ou une application avec lui. Lorsque vous configurez Tableau Server, vous devez pouvoir fournir les informations suivantes :

- **ID client :** il s’agit de l’identifiant que le fournisseur d’identité a affecté à votre application.
- **Secret client :** il s’agit d’un jeton utilisé par Tableau pour vérifier l’authenticité de la réponse du fournisseur d’identité. Cette valeur est un secret et doit être protégée.
- **URL de configuration :** il s’agit de l’URL du document de découverte de la configuration du fournisseur qui contient les métadonnées du fournisseur OpenID.

#### URL de redirection

Certains fournisseurs d’identité exigent une URL de redirection pour le site sur lequel est hébergé votre locataire Tableau Server.

Vous pouvez créer votre URL manuellement pour l’IdP en utilisant la syntaxe suivante :

`<protocol>://<host>/vizportal/api/web/v1/auth/openIdLogin`

Par exemple, `https://tableau.example.com/vizportal/api/web/v1/auth/openIdLogin`.

#### Algorithme de signature

Tableau Cloud prend en charge RS256 (RSA utilisant SHA-256).

#### Exemple de processus d’IdP

La procédure suivante décrit la démarche à suivre auprès du fournisseur. À titre d’exemple, la procédure propose d’utiliser Google comme fournisseur. Par contre, chaque fournisseur a un flux légèrement différent, si bien que les spécificités des étapes (et leur ordre) peuvent varier selon votre fournisseur.

1. Inscrivez-vous sur le site des développeurs du fournisseur et connectez-vous. Par exemple, pour Google, vous pouvez accéder à la Developers Console à l’URL suivante : [https://console.developers.google.com](https://console.developers.google.com)
2. Créez un nouveau projet, une application ou un compte de tiers relais.
3. Dans le tableau de bord des développeurs, suivez les étapes d’obtention d’un ID client et d’un secret client OAuth 2.0. Enregistrez ces valeurs pour plus tard.
    
    **Remarque :** conservez le secret client en lieu sûr.
4. Sur le site des développeurs, trouvez l’URL du point de terminaison que l’IdP utilise pour la détection OpenID Connect. Par exemple Google utilise l’URL [https://accounts.google.com/.well-known/openid-configuration](https://accounts.google.com/.well-known/openid-configuration). Enregistrez cette URL pour plus tard.
    
    Sinon, si votre IdP vous a fourni un document de découverte statique, copiez ce fichier sur un répertoire local de Tableau Server pour référence ultérieure.