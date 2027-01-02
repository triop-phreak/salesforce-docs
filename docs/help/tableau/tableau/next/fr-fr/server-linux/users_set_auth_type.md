---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f95f02a15f345b1cbd2d986a1a810fa80c030397ca3c29706897e711a5bb789
title: Définir le type d’authentification utilisateur pour SAML
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0197ff6a9029a9e23b52e2fa99bfeef420bbcd80fe0e60c7486ffc72eb7bb809
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir le type d’authentification utilisateur pour SAML

Sur un site qui a été configuré pour SAML spécifique au site, les administrateurs peuvent spécifier le type d’authentification des utilisateurs. Par exemple, si Tableau Server était configuré pour SAML and server-wide SAML, administrators can specify which users authenticate with site-specific SAML and which users authenticate with server-wide SAML.

Vous pouvez assigner la méthode d’authentification au moment où vous ajoutez des utilisateurs à Tableau Server, ou ultérieurement.

1. Lorsque vous êtes connecté au site Tableau Server, sélectionnez **Utilisateurs**.
2. Sur la page Utilisateursdu site, cochez les cases en regard des utilisateurs pour lesquels vous souhaitez définir ou modifier un type d’authentification.
3. Dans le menu Actions, sélectionnez Authentification.
    
    ![Un menu Actions avec l’option d’authentification.](/tableau/next/fr-fr/server-linux/fr-fr/Img/users_set_authentication.png)
4. Dans la boîte de dialogue Authentification, sélectionnez Site SAML ou Serveur par défaut.

## Remarques

- les utilisateurs qui s’authentifient avec SAML spécifique au site ne peuvent appartenir qu’à un seul site. Si un utilisateur a besoin d’appartenir à plusieurs sites, définissez son type d’authentification sur le paramètre par défaut du serveur. Selon la manière dont SAML spécifique au site a été configuré par l’administrateur de serveur, le paramètre serveur par défaut est soit l’authentification locale, soit SAML à l’échelle du serveur.
- Si vous modifiez le type d’authentification utilisateur de SAML spécifique au site en Authentification unique, lors de leur prochaine connexion, les utilisateurs seront dirigés vers le site de votre fournisseur d’identité afin de fournir leurs informations d’identification.