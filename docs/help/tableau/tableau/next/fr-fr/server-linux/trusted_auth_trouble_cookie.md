---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 57336fbed6b30ad3a85df6a1ffc6199d22903e987a94e9b9943f7ac46c0bd4b2
title: Erreur de cookie tiers
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b146b4c3dd96cc0468a801c28fa8859b4a321c23213dde00df2664d06d4bc5da
description: Resolve third-party and first-party cookie restriction errors.
---
[Passer au contenu principal](#main-content)

# Erreur de restriction de cookie

Lorsqu’un utilisateur se connecte à Tableau Server, un cookie de session est stocké dans son navigateur local. Le cookie stocké concerne la façon dont Tableau Server conserve l’authentification de l’utilisateur connecté et son accès au serveur. Le cookie étant défini à l’aide du même domaine ou sous-domaine que la barre d’adresse du navigateur, il est considéré comme un cookie non tiers. Si le navigateur de l’utilisateur est configuré de manière à bloquer les cookies non tiers, il ne pourra pas se connecter à Tableau Server.

Lorsqu’un utilisateur se connecte à Tableau Server par l’intermédiaire d’une vue intégrée ou dans un environnement dans lequel l’authentification fiable a été configurée, la même chose se produit : un cookie est stocké. Toutefois, dans ce cas, le navigateur traite le cookie comme un cookie tiers. Cela s’explique par le fait que le cookie est défini à l’aide d’un domaine différent de celui affiché dans la barre d’adresse du navigateur. Si le navigateur Web d’un utilisateur est configuré de manière à bloquer les cookies tiers, l’authentification à Tableau Server échoue. Pour éviter pareille situation, il est nécessaire de configurer les navigateurs Web de manière à autoriser les cookies tiers.