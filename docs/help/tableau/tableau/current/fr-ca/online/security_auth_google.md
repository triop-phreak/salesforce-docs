---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d741957c69a4a365c4d58a91d6b194c2211eba87a23b90213df79ebae30ba303
title: Authentification Google
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/fr-ca/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1327de94515967c2eb23316d36d97e8a7a06dd4e5b600ffabb79b7a5aea42afa
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Passer au contenu principal](#main-content)

# Authentification Google

Si votre organisation utilise Google, vous pouvez permettre à Tableau Cloud ou TCM d’utiliser les comptes Google pour l’authentification unique (SSO) avec authentification multifacteur (MFA) à l’aide d’OpenID Connect. Tableau prend en charge l’authentification Google comme type d’authentification. Lorsque vous activez l’authentification Google, les utilisateurs sont dirigés sur la page de connexion Google où ils entrent leurs identifiants stockés et gérés par Google.

## Configurer le type d’authentification

Si votre organisation utilise déjà Google, définissez le type d’authentification sur Google dans Tableau Cloud ou TCM.

**Pour Tableau Cloud**

1. Connectez-vous à Tableau Cloud en tant qu’administrateur de site.
2. Sélectionnez Paramètres > Authentification, cliquez sur le bouton Nouvelle configuration et sélectionnez Google dans le menu déroulant Authentification.
    
    **Remarque :** Si Google ne figure pas dans la liste des options disponibles, alors l’authentification Google est déjà activée pour votre site.
3. Entrez un nom pour la configuration, puis cliquez sur Enregistrer les modifications.
    
    ![](/tableau/current/fr-ca/online/fr-ca/Img/to_site_auth_google.png)
    
    **Remarque :** Il est impossible de renommer les configurations créées avant janvier 2025 (Tableau 2024.3).
4. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Google comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-ca/sites_addusers.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-ca/users_set_auth_type.htm).

**Pour TCM**

1. Connectez-vous à TCM en tant qu’administrateur de nuage.
2. Sélectionnez Paramètres > Authentification et cochez la case Activer une méthode d’authentification supplémentaire.
3. Dans le menu déroulant Authentification, sélectionnez Google.
4. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Google comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-ca/users_set_auth_type.htm).