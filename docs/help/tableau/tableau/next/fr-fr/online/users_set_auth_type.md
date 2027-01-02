---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dd30591f725727d55f8b35cd4e9ac83b53e0519885638f987a119166b1bb1a5
title: Définir le type d’authentification utilisateur
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/online/fr-fr/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03fa9af3b0ecb85baeb283265d46dda4cdb7a4d87aaace07ae2483b5a0bf192f
description: Set the authentication method for users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Définir le type d’authentification utilisateur

Sur un site compatible Google, OIDC, Salesforce ou SAMLou un locataire Tableau Cloud Manager (TCM), les administrateurs de site ou Cloud peuvent spécifier la méthode d’authentification des utilisateurs, par exemple les utilisateurs autorisés à accéder à Tableau Cloud ou TCM à l’aide de leurs informations d’identification SSO (authentification unique).

Vous pouvez assigner la méthode d’authentification au moment où vous ajoutez des utilisateurs à Tableau Cloud, ou ultérieurement.

**Pour Tableau Cloud**

1. Lorsque vous êtes connecté au site Tableau Cloud, sélectionnez **Utilisateurs**.
2. Sur la page du site, cochez les cases en regard des utilisateurs pour lesquels vous souhaitez définir ou modifier un type d’authentification.
3. Dans le menu Actions, sélectionnez Authentification.
    
    ![Un menu Actions avec l’option d’authentification.](/tableau/next/fr-fr/online/fr-fr/Img/users_set_authentication.png)
4. Dans la boîte de dialogue Authentification, sélectionnez la méthode d’authentification ou Tableau avec MFA.

**Pour TCM**

1. Lorsque vous êtes connecté à TCM, sélectionnez **Utilisateurs**.
2. Dans la page Utilisateurs, sélectionnez l’icône de filtre sur le côté gauche de la page et cochez la case Afficher uniquement les administrateurs Cloud.
3. Cochez les cases en regard des utilisateurs pour lesquels vous souhaitez définir ou modifier le type d’authentification.
4. Dans le menu Actions, sélectionnez Membre de site.
5. Dans la boîte de dialogue Membre de site, sous le menu déroulant Authentification pour Tableau Cloud Manager, sélectionnez la méthode d’authentification ou Tableau avec MFA.

## Remarques

- Dans Tableau Cloud, si l’authentification pour le site change, vous verrez un symbole d’avertissement dans la colonne Authentification de la page Utilisateurs lorsqu’un utilisateur se voit attribuer cette méthode d’authentification. À compter de janvier 2025 (Tableau 2024.3), si un utilisateur est affecté à une méthode d’authentification dont la configuration est supprimée, vous verrez « Non défini » dans la colonne Authentification pour cet utilisateur.
    
    **Remarque :** vous pouvez également voir « Non défini » si l’attribut `authSetting` a été utilisé à la place de l’attribut `idpConfigurationId` lors de l’affectation d’une méthode d’authentification à un utilisateur à l’aide de l’API REST de Tableau. Pour plus d’informations, consultez les méthodes [Ajouter un utilisateur au site](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) et [Mettre à jour l’utilisateur](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#update_user) dans l’aide de l’API REST de Tableau.
- Si vous modifiez le type d’authentification utilisateur de Tableau avec MFA sur Google, lors de leur prochaine connexion, les utilisateurs seront dirigés vers le site de votre fournisseur d’identité pour fournir leurs informations d’identification.
- Si les utilisateurs se connectaient auparavant avec les identifiants fournis par leur IdP externe et que vous modifiez leur type d’authentification sur Tableau avec MFA, dans le cas où ils ne possèdent pas d’identifiants Tableau existants, ils recevront un e-mail de Tableau contenant des instructions pour la création de nouveaux identifiants Tableau.
- Tableau vous recommande de dédier un compte d’administrateur de site ou d’administrateur Cloud qui soit toujours configuré pour l’authentification Tableau avec MFA. En cas de problème avec votre IdP, un compte Tableau dédié garantit que vous aurez toujours accès à votre site ou votre locataire.
- Consultez [Authentification multifacteur et Tableau Cloud](https://help.tableau.com/v0.0/online/fr-fr/to_security_mfa.htm) pour plus d’informations sur l’option d’authentification Tableau avec MFA.