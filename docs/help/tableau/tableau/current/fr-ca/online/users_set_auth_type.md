---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb450c666b11a430269112736ce4c94cabde4be4e1950c6124be506aea98505a
title: Définir le type d’authentification utilisateur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/fr-ca/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b65f296ea4e2628056efafd3d90b91e2c6367c845da875d0cfed440d05adb26f
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir le type d’authentification utilisateur

Sur un site compatible Google, OIDC, Salesforce ou SAMLou un locataire Tableau Cloud Manager (TCM), les administrateurs de site ou de nuage peuvent préciser la méthode d’authentification des utilisateurs. Vous pouvez, par exemple, spécifier les utilisateurs qui peuvent accéder à Tableau Cloud ou TCM à l’aide de leurs identifiants d’authentification unique.

Vous pouvez assigner la méthode d’authentification au moment où vous ajoutez des utilisateurs à Tableau Cloud, ainsi qu’à tout moment ultérieur.

**Pour Tableau Cloud**

1. Lorsque vous êtes connecté au site Tableau Cloud, sélectionnez **Utilisateurs**.
2. Sur la page site, cochez les cases à côté des utilisateurs auxquels vous souhaitez assigner ou modifier un type d’authentification.
3. Dans le menu Actions, sélectionnez Authentification.
    
    ![Un menu d’actions avec l’option d’authentification.](/tableau/current/fr-ca/online/fr-ca/Img/users_set_authentication.png)
4. Dans la boîte de dialogue Authentification, sélectionnez la méthode d’authentification ou Tableau avec MFA.

**Pour TCM**

1. Lorsque vous êtes connecté à TCM, sélectionnez **Utilisateurs**.
2. Sur la page Utilisateurs, sélectionnez l’icône de filtre à gauche de la page, puis cochez la case Afficher uniquement les administrateurs de nuage.
3. Cochez les cases à côté des utilisateurs auxquels vous souhaitez assigner ou modifier un type d’authentification.
4. Dans le menu Actions, sélectionnez Membre de site.
5. Dans le menu déroulant Authentification pour Tableau Cloud Manager de la boîte de dialogue Membre de site, sélectionnez la méthode d’authentification ou Tableau avec MFA.

## Remarques

- Dans Tableau Cloud, si l’authentification du site change, vous verrez un symbole d’avertissement dans la colonne Authentification de la page Utilisateurs lorsqu’un utilisateur se voit attribuer cette méthode d’authentification. Depuis janvier 2025 (Tableau 2024.3), si un utilisateur est affecté à une méthode d’authentification dont la configuration est supprimée, vous verrez la mention « Non définie » dans la colonne Authentification pour cet utilisateur.
    
    **Remarque :** Vous pouvez également voir la mention « Non définie » si l’attribut `authSetting` a été utilisé à la place de l’attribut `idpConfigurationId` lorsqu’on attribue une méthode d’authentification à un utilisateur à l’aide de l’API REST de Tableau. Pour plus d’informations, consultez les méthodes [Ajouter un utilisateur à un site](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) et [Mettre à jour l’utilisateur](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#update_user) dans l’aide de l’API REST de Tableau.
- Si vous modifiez le type d’authentification utilisateur de Tableau avec MFA sur Google, lors de leur prochaine connexion, les utilisateurs seront dirigés vers le site de votre fournisseur d’identité afin de fournir leurs informations d’identification.
- Si les utilisateurs se connectaient auparavant avec les identifiants de leur fournisseur d’identité externe et que vous modifiez leur type d’authentification sur Tableau avec MFA, dans le cas où ils ne possèdent pas d’identifiants Tableau existants, ils recevront un courriel de Tableau contenant des instructions pour la création de nouveaux identifiants Tableau.
- Tableau vous recommande de dédier un compte d’administrateur de site ou d’administrateur de nuage qui est toujours configuré pour Tableau avec l’authentification MFA. En cas de problème avec votre fournisseur d’identité, un compte Tableau dédié garantit que vous avez toujours accès à votre site ou votre locataire.
- Consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/current/online/fr-ca/to_security_mfa.htm) pour plus d’informations sur l’option d’authentification Tableau avec MFA.