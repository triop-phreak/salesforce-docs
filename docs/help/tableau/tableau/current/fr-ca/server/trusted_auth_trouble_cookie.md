---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da53f06680fc7c3631a696825a2a3bd6d99261953813ba3c90f24cefc9307aa3
title: Erreur de témoin tiers
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server/fr-ca/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b17b268e73ed0aa073e1cf69e739aac942ac2c887297e5bae9697a69690b483b
description: Resolve third-party and first-party cookie restriction errors.
---
[Passer au contenu principal](#main-content)

# Erreur de restriction de témoin

Lorsqu’un utilisateur se connecte à Tableau Server, un témoin de session est stocké dans son navigateur local. Le témoin stocké concerne la façon dont Tableau Server conserve l’authentification de l’utilisateur connecté et son accès au serveur. Le témoin étant défini à l’aide du même domaine ou sous-domaine que la barre d’adresse du navigateur, il est considéré comme un témoin non tiers. Si le navigateur de l’utilisateur est configuré de manière à bloquer les témoins non tiers, il ne pourra pas se connecter à Tableau Server.

Lorsqu’un utilisateur se connecte à Tableau Server par l’intermédiaire d’une vue intégrée ou dans un environnement dans lequel l’authentification fiable a été configurée, la même chose se produit : un témoin est stocké. Toutefois, dans ce cas, le navigateur traite le témoin comme un témoin tiers. Cela s’explique par le fait que le témoin est défini à l’aide d’un domaine différent de celui affiché dans la barre d’adresse du navigateur. Si le navigateur Web d’un utilisateur est configuré de manière à bloquer les témoins tiers, l’authentification à Tableau Server échoue. Pour éviter pareille situation, il est nécessaire de configurer les navigateurs Web de manière à autoriser les témoins tiers.