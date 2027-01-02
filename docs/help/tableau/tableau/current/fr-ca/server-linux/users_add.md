---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 234d18adbfb657eb13ed0d5b18be4f851ab734661ee1cedb1cab5583acfabc18
title: Ajouter des utilisateurs à Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7362e9d962ba3f48f554e733e1b99060c03c840c82cdcb6ecdfb77300efc5ba4
description: Add users to Tableau Server one at a time or in batches.
---
[Passer au contenu principal](#main-content)

# Ajouter des utilisateurs à Tableau Server

Vous pouvez ajouter des utilisateurs à Tableau Server un par un ou par lots. Vous pouvez les ajouter au serveur en tant qu’utilisateurs sans licence, puis les ajouter à des sites et leur attribuer des rôles sur le site lorsque vous les intégrez sur Tableau Server. Vous pouvez sinon ajouter des utilisateurs aux sites et spécifier leurs rôles sur le site en même temps. Ils seront alors prêts à se connecter.

## Avant de commencer

- Si votre Tableau Server est configuré avec un magasin d’identités externe Active Directory, vérifiez [Gestion des utilisateurs dans les déploiements avec magasins d’identités externes](https://help.tableau.com/current/server-linux/fr-ca/users_manage_ad.htm) pour comprendre comment plusieurs domaines, l’appellation de domaine, NetBIOS et le format de nom d’utilisateur Active Directory influencent la gestion des utilisateurs Tableau.
    
    **Remarque :** dans le contexte de la synchronisation d’utilisateurs et de groupes, Tableau Server configuré avec un magasin d’identités LDAP est équivalent à Active Directory. Les fonctionnalités de synchronisation Active Directory dans Tableau Server fonctionnent sans problème avec des solutions de répertoire LDAP correctement configurées.
- Vérifiez que vous disposez d’un nombre suffisant de licences d’utilisateur et de licences de rôle pour votre base d’utilisateurs. Si vous essayez d’ajouter un utilisateur pour un rôle sur le site pour lequel vous n’avez pas de licence, vous verrez s’afficher une erreur.
- Pour ajouter des licences d’utilisation à votre déploiement Tableau Server, visitez le [Portail client Tableau](http://customer.tableausoftware.com/fr-ca) pour acheter des licences et la ou les clés produit correspondantes. Après avoir acheté des licences, consultez la rubrique [Ajouter de la capacité à Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/capacity_add.htm) pour mettre à jour le serveur avec la ou les nouvelles clés.
- Les étapes ci-dessous décrivent comment ajouter un utilisateur individuel et lui attribuer un rôle sur le site. Pour ajouter des utilisateurs par lots, consultez [Importer des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_import.htm).

## Ajout d’utilisateurs au niveau du serveur plutôt qu’au niveau du site

Dans un environnement à un seul site, les administrateurs système peuvent ajouter des utilisateurs sur la page Utilisateurs.

![Option permettant d’ajouter des utilisateurs sur Tableau Cloud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_add_user_ss_list.png)

Une fois ajouté à Tableau Server, un site devient un serveur multisite avec une page Utilisateurs du serveur (tous les utilisateurs du serveur de chaque site apparaissent ici) et une page Utilisateurs du site. Seuls les administrateurs serveur peuvent accéder à la page Utilisateurs serveur, tandis que les administrateurs de site et les administrateurs serveur peuvent accéder à la page Utilisateurs du site.

![Utilisateurs du site sur Tableau Cloud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_add_user_siteusers.png)

La page Utilisateurs du serveur est le seul endroit où vous pouvez simultanément affecter des utilisateurs à plusieurs sites, supprimer des utilisateurs du serveur et, si le serveur utilise l’authentification locale, réinitialiser les mots de passe des utilisateurs.

![Une liste d’utilisateurs de Tableau Server avec l’option Ajouter des utilisateurs.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_addusers1.png)

## Ajouter un utilisateur au serveur

Lors de l’ajout d’un utilisateur, le flux de travail change selon qu’au moins un [pool d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm) est configuré pour Tableau Server.

### Aucun groupe d’identités configuré

Si aucun groupe d’identités n’est configuré, c’est-à-dire que Tableau Server utilise uniquement le provisionnement et l’authentification des utilisateurs configurés lors de la configuration de Tableau Server (également appelé groupe initial (configuré par TSM)), suivez les étapes décrites ci-dessous pour ajouter un utilisateur.

1. Dans le menu de site, sélectionnez Gérer tous les sites > Utilisateurs, puis cliquez sur Ajouter des utilisateurs.
    
    Pour ajouter un utilisateur à un site, vous devez sélectionner le site et accéder à la page Utilisateurs.
    
    ![Option Ajouter des utilisateurs sur Tableau Serveur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_srv.png)
2. Effectuez l’une des actions suivantes :
    
    - Si le serveur est configuré pour l’**authentification locale**, cliquez sur Nouvel utilisateur, et entrez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse de courriel pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
        
        Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
    - Si le serveur est configuré pour l’**Authentification Active Directory**, cliquez sur Utilisateur Active Directory. Si vous ajoutez un utilisateur provenant du même domaine Active Directory que celui où s’exécute Tableau Server, le domaine du serveur est présupposé, et il vous suffit d’entrer le nom de l’utilisateur AD sans le domaine.
        
        **Remarque :** Assurez-vous de ne pas saisir le nom complet de l’utilisateur, cela peut générer des erreurs lors du processus d’importation.
3. Si le serveur utilise l’authentification locale, indiquez les informations suivantes :
    
    - Nom d’affichage : Saisissez un nom d’affichage pour l’utilisateur (par exemple, _John Smith_).
    - Mot de passe : Entrez un mot de passe pour l’utilisateur.
    - Confirmer le mot de passe : Saisissez à nouveau le mot de passe.
    - Courriel : Ceci est facultatif et peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
    - Les utilisateurs sélectionnés sont des administrateurs serveur :Indiquez si l’utilisateur doit être un administrateur de serveur.
    - Nom (adhésion au site) / Rôle sur le site : Si l’utilisateur n’est pas un administrateur de serveur, vous pouvez affecter un utilisateur à un ou plusieurs sites ainsi qu’un rôle sur le site à chaque site. Pour l’instant, vous n’avez pas à choisir l’adhésion au site et le rôle sur le site. Si vous n’indiquez pas une adhésion au site et un rôle sur le site pour un nouvel utilisateur du serveur, ce dernier est ajouté en tant qu’utilisateur du serveur uniquement, avec un rôle sur le site Sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).
4. Cliquez sur Créer.
    
    ![Ajouter un nouvel utilisateur sur le formulaire Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_srv2.png)

### Un ou plusieurs groupes d’identités configurés

Lors de l’ajout d’un utilisateur, si un ou plusieurs groupes d’identités sont configurés, vous devez d’abord sélectionner un groupe d’identités ou le pool initial (configuré par TSM), qui correspond au provisionnement et à l’authentification des utilisateurs configurés dans TSM lors de la configuration de Tableau Server.

1. Dans le menu de site, sélectionnez Gérer tous les sites > Utilisateurs, puis cliquez sur Ajouter des utilisateurs > Créer un nouvel utilisateur.
    
    Pour ajouter un utilisateur à un site, vous devez sélectionner le site et accéder à la page Utilisateurs.
    
    ![Option Ajouter des utilisateurs sur Tableau Serveur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_srv_create_new_user.png)
2. Dans la boîte de dialogue Ajouter de nouveaux utilisateurs, sélectionnez le groupe d’identités auquel vous souhaitez ajouter l’utilisateur.
    
    ![Ajoutez de nouveaux utilisateurs à partir d’un pool initial.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_idpool_select.png)
3. Effectuez l’une des actions suivantes :
    
    - Si le groupe d’identités que vous avez sélectionné à l’étape 2 est configuré sur un magasin d’identité LOCAL et une authentification LOCAL :
        
        1. Dans la boîte de dialogue Nouvel utilisateur, dans la zone de texte Nom d’utilisateur, saisissez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse de courriel pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
            
            Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
            
            ![Boîte de dialogue Ajouter un nouvel utilisateur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_idpool_local_newuser.png)
        2. Saisissez les informations suivantes :
            
            - Nom d’affichage : Saisissez un nom d’affichage pour l’utilisateur (par exemple, _John Smith_).
            - Mot de passe : Saisissez un mot de passe pour l’utilisateur.
            - Confirmer le mot de passe—Saisissez à nouveau le mot de passe.
            - Courriel (facultatif) : Ceci est facultatif et peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
            - Les utilisateurs sélectionnés sont des administrateurs serveur :Indiquez si l’utilisateur doit être un administrateur de serveur.
            - Rôle sur le site : Si l’utilisateur n’est pas un administrateur de serveur, vous pouvez attribuer un rôle sur le site. Vous n’avez pas à choisir l’adhésion au site et le rôle sur le site. Si vous ne spécifiez pas de rôle de site pour un nouvel utilisateur, celui-ci sera ajouté en tant qu’utilisateur de serveur uniquement, avec un rôle de site sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).
        3. Lorsque vous avez terminé, cliquez sur Créer un utilisateur.
    - Si le groupe d’identités que vous avez sélectionné à l’étape 2 est configuré sur un magasin d’identité LOCAL avec une authentification OIDC :
        
        1. Dans la boîte de dialogue Nouvel utilisateur, dans la zone de texte Nom d’utilisateur, saisissez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse de courriel pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
            
            Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
            
            ![Boîte de dialogue Ajouter un nouvel utilisateur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Saisissez les informations suivantes :
            
            - Nom d’affichage : Saisissez un nom d’affichage pour l’utilisateur (par exemple, _John Smith_).
            - Mot de passe : Saisissez un mot de passe pour l’utilisateur.
            - Identifiant (facultatif) : Saisissez l’identifiant que vous souhaitez associer à l’utilisateur. Les identifiants sont utilisés à des fins de correspondance d’identité. Pour plus d’informations, consultez [Noms d’utilisateur et identifiants dans Tableau](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm#usernames_identifiers).
            - Courriel (facultatif) : Ceci est facultatif et peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
            - Nom adhésion au site) / Rôle sur le site : Si l’utilisateur n’est pas un administrateur de serveur, vous pouvez affecter un utilisateur à un ou plusieurs sites ainsi qu’un rôle sur le site à chaque site. Pour l’instant, vous n’avez pas à choisir l’adhésion au site et le rôle sur le site. Si vous n’indiquez pas une adhésion au site et un rôle sur le site pour un nouvel utilisateur du serveur, ce dernier est ajouté en tant qu’utilisateur du serveur uniquement, avec un rôle sur le site Sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).
            - Rendre les utilisateurs sélectionnés des administrateurs de serveur : Indiquez si l’utilisateur doit être un administrateur de serveur.
        3. Lorsque vous avez terminé, cliquez sur Créer un utilisateur.
    - Si le groupe d’identités que vous avez sélectionné à l’étape 2 est configuré sur un magasin d’identité ACTIVE\_DIRECTORY ou LDAP :
        
        1. Saisissez le nom d’utilisateur AD ou LDAP sans le domaine. Dans ce flux de travail, vous ajoutez un utilisateur du même domaine Active Directory que Tableau Server a été configuré avec dans TSM lors de la configuration de Tableau Server. Par conséquent, le domaine du serveur sera supposé et vous pouvez saisir le nom d’utilisateur AD ou LDAP sans le domaine.
            
            **Remarque :** Assurez-vous de ne pas saisir le nom complet de l’utilisateur, cela peut générer des erreurs lors du processus d’importation.
            
            ![Importer des utilisateurs à partir d’Active Directory.](/tableau/current/fr-ca/server-linux/fr-ca/Img/sites_adduser_idpool_ad.png)
        2. Lorsque vous avez terminé, cliquez sur Importer des utilisateurs.