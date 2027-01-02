---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23cc973ab84689bb42e9683f979297a29f8910672faa3be475437898f4358d9c
title: Authentification Salesforce
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/fr-fr/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df6cb2d6c4fc1ef884d0afb45a796be90310a706cc46efe9d9246077cf843dff
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Authentification Salesforce

Si votre organisation utilise Google, vous pouvez activer Tableau Cloud ou Tableau Cloud Manager (TCM) de manière à utiliser les comptes Salesforce pour l’authentification unique (SSO) avec l’authentification multifacteur (MFA) à l’aide d’OpenID Connect. Depuis le printemps 2021, Tableau prend en charge l’authentification Salesforce en tant que type d’authentification. Depuis octobre 2024, TCM prend en charge l’authentification Salesforce.

Lorsque vous activez l’authentification Salesforce, les utilisateurs sont dirigés sur la page de connexion Salesforce où ils entrent leurs informations d’identification stockées et gérées dans Salesforce. Ce scénario prend également en charge les scénarios dans lesquels Salesforce fédère l’authentification avec un autre IdP.

## Nom d’utilisateur requis

Le nom d’utilisateur utilisé dans votre organisation Salesforce doit correspondre au champ de nom d’utilisateur dans Tableau Cloud ou TCM. Ces deux noms d’utilisateur sont au format e-mail, bien qu’ils ne puissent pas être utilisés comme adresses e-mail. Vérifiez que ces attributs correspondent. Si ce n’est pas le cas, configurez le type d’authentification Salesforce, puis consultez la section ci-dessous, [Noms d’utilisateur discordants](#mismatch) .

## Modifier et configurer le type d’authentification

Si votre organisation utilise déjà Salesforce, la définition du type d’authentification sur Salesforce dans Tableau Cloud ou TCM est un processus en trois étapes.

**Pour Tableau Cloud**

1. Dans Salesforce, installez le [package d’application connectée Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB). Pour permettre aux utilisateurs de se connecter à Tableau Cloud depuis votre entreprise, gérez l’accès à votre application connectée en attribuant les profils ou ensembles d’autorisations appropriés. De plus, définissez l’application connectée sur Administrateur pré-approuvé. Pour plus d’informations, consultez [Gérer les autres paramètres d’accès pour une application connectée](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US).
2. Dans Tableau Cloud, passez à l’authentification Salesforce en procédant comme suit :
    
    1. Dans Tableau Cloud, connectez-vous en tant qu’administrateur de site.
    2. Sélectionnez Paramètres > Authentification, cliquez sur le bouton Nouvelle configuration et sélectionnez Salesforce dans le menu déroulant Authentification.
    3. Entrez un nom pour la configuration.  
        
        **Remarque :** Les configurations créées avant janvier 2025 (Tableau 2024.3) ne peuvent pas être renommées.
    4. (Facultatif) Si vous avez configuré votre organisation Salesforce de manière à utiliser un domaine personnalisé pour la connexion des utilisateurs, vous devrez alors configurer Tableau Cloud de manière à rediriger les utilisateurs vers la page de connexion. Cliquez sur Modifier mon domaine pour entrer votre domaine Salesforce. Tableau Cloud vérifiera le domaine, puis l’ajoutera en tant qu’URL de connexion.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/to_site_auth_salesforce.png)
3. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Salesforce comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-fr/sites_addusers.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-fr/users_set_auth_type.htm).

**Pour TCM**

1. Dans Salesforce, Installez le [package d’application connectée Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) dans Salesforce. Pour permettre aux utilisateurs de se connecter à TCM depuis votre organisation, gérez l’accès à votre application connectée en attribuant les profils ou ensembles d’autorisations appropriés. De plus, définissez l’application connectée sur Administrateur pré-approuvé. Pour plus d’informations, consultez [Gérer les autres paramètres d’accès pour une application connectée](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US) .
2. Dans TCM, passez à l’authentification Salesforce en procédant comme suit :
    
    1. Dans TCM, connectez-vous en tant qu’administrateur Cloud.
    2. Sélectionnez Paramètres > Authentification et cochez la case Activer une méthode d’authentification supplémentaire.
    3. Dans le menu déroulant Authentification, sélectionnez Salesforce.
    4. (Facultatif) Si vous avez configuré votre organisation Salesforce de manière à utiliser un domaine personnalisé pour la connexion des utilisateurs, vous devrez alors configurer TCM de manière à rediriger les utilisateurs vers la page de connexion. Cliquez sur Modifier mon domaine pour entrer votre domaine Salesforce. TCM vérifiera le domaine, puis l’ajoutera en tant qu’URL de connexion.
3. Ajoutez de nouveaux utilisateurs (ou mettez à jour les utilisateurs précédents) pour utiliser Salesforce comme type d’authentification configuré.
    
    - Pour ajouter des utilisateurs, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).
    - Pour mettre à jour la méthode d’authentification d’un utilisateur, consultez [Définir le type d’authentification utilisateur](https://help.tableau.com/current/online/fr-fr/users_set_auth_type.htm).

## Résolution des problèmes

### Noms d’utilisateur discordants

Si des utilisateurs existants dans Tableau Cloud utilisent des noms d’utilisateur différents de leurs noms d’utilisateur correspondants dans Salesforce, suivez cette procédure :

1. Remplacez l’utilisateur Tableau Cloud existant par un rôle sur le site sans licence pour empêcher la consommation de licence.
2. Ajoutez le nouvel utilisateur Tableau Cloud pour l’authentification Salesforce, en veillant à ce que le nom d’utilisateur corresponde au nom d’utilisateur dans votre organisation Salesforce.
3. Si nécessaire, migrez le contenu précédent appartenant à l’ancien nom d’utilisateur dans Tableau Cloud vers le nouvel utilisateur.

### Échec de la connexion avec OAUTH\_APP\_BLOCKED dans l’URL de retour

Ce problème survient lorsqu’un utilisateur configuré avec l’authentification Salesforce tente de se connecter et n’est pas redirigé. Tableau Cloud affichera un message :

La connexion a échoué. Réessayez.

Si vous continuez à recevoir ce message, capturez les informations d’état ci-dessous et envoyez-les au support client.

De plus, l’URL de retour dans le navigateur de l’utilisateur comprend la chaîne suivante :

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

Elle indique que l’application connectée dans Salesforce est bloquée par votre entreprise. Certains clients Salesforce soucieux de la sécurité bloquent toutes les applications connectées et implémentent une fonctionnalité de liste d’autorisations d’API qui empêchera l’application connectée de fonctionner.

Pour résoudre ce problème, assurez-vous que l’application connectée [Tableau Cloud - Connexion utilisateur Salesforce via OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) est installée et que les profils utilisateur et les ensembles d’autorisations appropriés sont appliqués.  
Pour plus d’informations, consultez :

- [Gérer l’accès à une application connectée](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [Gérer les autres paramètres d’accès pour une application connectée](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### Impossible de modifier le nom de la configuration

Les configurations créées avant janvier 2025 (Tableau 2024.3) ne peuvent pas être renommées..