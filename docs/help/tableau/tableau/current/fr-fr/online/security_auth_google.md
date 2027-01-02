---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2c8199e21b2771cd03977f40167f76677eb80ef7b94af2b712603397e6a370d
title: Authentification Google
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/fr-fr/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc397505b4c6fb57a5f8695074b54290241378bd5605d16d354b2886f7f19be3
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Passer au contenu principal](#main-content)

# Authentification Google

Si votre organisation utilise Google, vous pouvez activer Tableau Cloud ou TCM de manière à utiliser les comptes Google pour l’authentification unique (SSO) avec l’authentification multifacteur (MFA) à l’aide d’OpenID Connect. Tableau prend en charge l’authentification Google comme type d’authentification. Lorsque vous activez l’authentification Google, les utilisateurs sont dirigés vers la page de connexion Google où ils entrent leurs informations d’identification, lesquelles sont stockées et gérées par Google.

## Configurer le type d’authentification

Si votre organisation utilise déjà Google, définissez le type d’authentification sur Google dans Tableau Cloud ou TCM.

**Pour Tableau Cloud**

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Sélectionnez Paramètres > Authentification, cliquez sur le bouton Nouvelle configuration et sélectionnez Google à partir du menu déroulant Authentification.
    
    **Remarque :** si Google ne figure pas dans la liste des options disponibles, l’authentification Google est déjà activée pour votre site.
3. Entrez un nom pour la configuration, puis cliquez sur Enregistrer les modifications.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/to_site_auth_google.png)
    
    **Remarque :** Les configurations créées avant janvier 2025 (Tableau 2024.3) ne peuvent pas être renommées.
4. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Google comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-fr/sites_addusers.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-fr/users_set_auth_type.htm).

**Pour TCM**

1. Connectez-vous à TCM en tant qu’administrateur Cloud.
2. Sélectionnez Paramètres > Authentification et cochez la case Activer une méthode d’authentification supplémentaire.
3. Dans le menu déroulant Authentification, sélectionnez Google.
4. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Google comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-fr/users_set_auth_type.htm).