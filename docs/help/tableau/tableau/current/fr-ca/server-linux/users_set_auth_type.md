---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 515764460eb03f1cedf7a86430539cf5227c54b8c403cac3b6a53984480cbeda
title: Définir le type d’authentification utilisateur pour SAML
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc3816b4a25b2645ae9b6036525ef4310766930f1b052a9cc8b3cecdda63f42f
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir le type d’authentification utilisateur pour SAML

Sur un site qui a été configuré pour SAML spécifique au site, les administrateurs peuvent spécifier le type d’authentification des utilisateurs. Par exemple, si Tableau Server était configuré pour SAML and server-wide SAML, administrators can specify which users authenticate with site-specific SAML and which users authenticate with server-wide SAML.

Vous pouvez assigner la méthode d’authentification au moment où vous ajoutez des utilisateurs à Tableau Server, ainsi qu’à tout moment ultérieur.

1. Lorsque vous êtes connecté au site Tableau Server, sélectionnez **Utilisateurs**.
2. Sur la page Utilisateurs dusite, cochez les cases à côté des utilisateurs auxquels vous souhaitez assigner ou modifier un type d’authentification.
3. Dans le menu Actions, sélectionnez Authentification.
    
    ![Un menu d’actions avec l’option d’authentification.](/tableau/current/fr-ca/server-linux/fr-ca/Img/users_set_authentication.png)
4. Dans la boîte de dialogue Authentification, sélectionnez Site SAML ou Serveur par défaut.

## Remarques

- les utilisateurs qui s’authentifient avec SAML spécifique au site ne peuvent appartenir qu’à un seul site. Si un utilisateur a besoin d’appartenir à plusieurs sites, définissez son type d’authentification sur le paramètre par défaut du serveur. Selon la manière dont SAML spécifique au site a été configuré par l’administrateur de serveur, le paramètre serveur par défaut est soit l’authentification locale, soit SAML à l’échelle du serveur.
- Si vous modifiez le type d’authentification utilisateur de SAML spécifique au site en Authentification unique, lors de leur prochaine connexion, les utilisateurs seront dirigés vers le site de votre fournisseur d’identité afin de fournir leurs informations d’identification.