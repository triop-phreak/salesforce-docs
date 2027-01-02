---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 477cee248bc28b0d386ab483cf066ccb0340d7774e75428215ac25140809850d
title: Ajouter des utilisateurs à Tableau Server
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 949ba4918ce97ac557a8fa45a8cbc25c9491944397d7095440782e50bd94112f
description: Add users to Tableau Server one at a time or in batches.
---
[Passer au contenu principal](#main-content)

# Ajouter des utilisateurs à Tableau Server

Vous pouvez ajouter des utilisateurs à Tableau Server un par un ou par lots. Vous pouvez les ajouter au serveur en tant qu’utilisateurs sans licence, puis les ajouter à des sites et leur attribuer des rôles sur le site lorsque vous les intégrez sur Tableau Server. Vous pouvez sinon ajouter des utilisateurs aux sites et spécifier leurs rôles sur le site en même temps. Ils seront alors prêts à se connecter.

## Avant de commencer

- Si votre Tableau Server est configuré avec un magasin d’identités externe Active Directory, vérifiez [Gestion des utilisateurs dans les déploiements avec magasins d’identités externes](https://help.tableau.com/current/server-linux/fr-fr/users_manage_ad.htm) pour comprendre comment plusieurs domaines, l’appellation de domaine, NetBIOS et le format de nom d’utilisateur Active Directory influencent la gestion des utilisateurs Tableau.
    
    **Remarque** : dans le contexte de la synchronisation d’utilisateurs et de groupes, Tableau Server configuré avec un magasin d’identités LDAP est équivalent à Active Directory. Les fonctionnalités de synchronisation Active Directory dans Tableau Server fonctionnent sans problème avec des solutions de répertoire LDAP correctement configurées.
- Vérifiez que vous disposez d’un nombre suffisant de licences d’utilisateur et de licences de rôle pour votre base d’utilisateurs. Si vous essayez d’ajouter un utilisateur pour un rôle de site pour lequel vous n’avez pas de licence, vous verrez s’afficher une erreur.
- Pour ajouter des licences d’utilisation à votre déploiement Tableau Server, visitez le [Portail client Tableau](http://customer.tableausoftware.com/) pour acheter des licences et la ou les clés produit correspondantes. Après avoir acheté des licences, consultez la rubrique [Ajouter de la capacité à Tableau Server](https://help.tableau.com/current/server-linux/fr-fr/capacity_add.htm) pour mettre à jour le serveur avec la ou les nouvelles clés.
- Les étapes ci-dessous décrivent comment ajouter un utilisateur individuel et lui attribuer un rôle sur le site. Pour ajouter des utilisateurs par lots, voir [Importer des utilisateurs](https://help.tableau.com/current/server-linux/fr-fr/users_import.htm).

## Ajout d’utilisateurs au niveau du serveur ou au niveau du site

Dans un environnement à un seul site, les administrateurs système peuvent ajouter des utilisateurs sur la page Utilisateurs.

![Option d’ajout d’utilisateurs sur Tableau Cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_add_user_ss_list.png)

Une fois ajouté à Tableau Server, un site devient un serveur multisite avec une page Utilisateurs du serveur (tous les utilisateurs du serveur de chaque site apparaissent ici) et une page Utilisateurs du site. Seuls les administrateurs serveur peuvent accéder à la page Utilisateurs serveur, tandis que les administrateurs de site et les administrateurs serveur peuvent accéder à la page Utilisateurs du site.

![Utilisateurs de site sur Tableau Cloud.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_add_user_siteusers.png)

La page Utilisateurs du serveur est le seul endroit où vous pouvez simultanément affecter des utilisateurs à plusieurs sites, supprimer des utilisateurs du serveur et, si le serveur utilise l’authentification locale, réinitialiser les mots de passe des utilisateurs.

![Une liste d’utilisateurs Tableau Server avec l’option d’ajouter des utilisateurs.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_addusers1.png)

## Ajouter un utilisateur au serveur

Lors de l’ajout d’un utilisateur, le workflow change selon qu’au moins un [pool d’identités](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm) est configuré pour Tableau Server.

### Aucun pool d’identités configuré

Si aucun pool d’identités n’est configuré, c’est-à-dire si Tableau Server utilise uniquement le provisionnement et l’authentification des utilisateurs configurés lors de l’installation de Tableau Server (également appelé pool initial (configuré par TSM)), suivez les étapes décrites ci-dessous pour ajouter un utilisateur.

1. Dans le menu de site, sélectionnez Gérer tous les sites > Utilisateurs, puis cliquez sur Ajouter des utilisateurs.
    
    Pour ajouter un utilisateur à un site, vous devez sélectionner le site et accéder à la page Utilisateurs.
    
    ![Option d’ajouter des utilisateurs sur Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_srv.png)
2. Effectuez l’une des actions suivantes :
    
    - Si le serveur est configuré pour l’**authentification locale**, cliquez sur Nouvel utilisateur, et entrez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse e-mail pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
        
        Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
    - Si le serveur est configuré pour l’**Authentification Active Directory**, cliquez sur Utilisateur Active Directory. Si vous ajoutez un utilisateur provenant du même domaine Active Directory que celui où s’exécute Tableau Server, le domaine du serveur est présupposé, et il vous suffit d’entrer le nom de l’utilisateur AD sans le domaine.
        
        **Remarque :** veillez à ne pas saisir le nom complet de l’utilisateur, au risque de générer des erreurs lors du processus d’importation.
3. Si le serveur utilise l’authentification locale, indiquez les informations suivantes :
    
    - Nom d’affichage—Saisissez un nom d’affichage pour l’utilisateur (par exemple, _John Smith_).
    - Mot de passe—Entrez un mot de passe pour l’utilisateur.
    - Confirmer le mot de passe—Saisissez à nouveau le mot de passe.
    - E-mail—Ceci est facultatif et peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
    - Les utilisateurs sélectionnés sont des administrateurs serveur :Indiquez si l’utilisateur doit être un administrateur de serveur.
    - Nom (adhésion au site) / Rôle sur le site : Si l’utilisateur n’est pas un administrateur de serveur, vous pouvez affecter un utilisateur à un ou plusieurs sites ainsi qu’un rôle sur le site à chaque site. Pour l’instant, vous n’avez pas à choisir l’adhésion au site et le rôle sur le site. Si vous n’indiquez pas une adhésion au site et un rôle sur le site pour un nouvel utilisateur du serveur, ce dernier est ajouté en tant qu’utilisateur du serveur uniquement, avec un rôle sur le site Sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-fr/users_site_roles.htm).
4. Cliquez sur Créer.
    
    ![Formulaire Ajouter un nouvel utilisateur sur Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_srv2.png)

### Un ou plusieurs pools d’identités configurés

Lors de l’ajout d’un utilisateur, si un ou plusieurs pools d’identités sont configurés, vous devez d’abord sélectionner un pool d’identités ou le pool initial (configuré par TSM), qui correspond au provisionnement et à l’authentification des utilisateurs configurés dans TSM lors de la configuration de Tableau Server.

1. Dans le menu de site, sélectionnez Gérer tous les sites > Utilisateurs, puis cliquez sur Ajouter des utilisateurs > Créer un nouvel utilisateur.
    
    Pour ajouter un utilisateur à un site, vous devez sélectionner le site et accéder à la page Utilisateurs.
    
    ![Option d’ajouter des utilisateurs sur Tableau Server.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_srv_create_new_user.png)
2. Dans la boîte de dialogue Ajouter de nouveaux utilisateurs, sélectionnez le pool d’identités auquel vous souhaitez ajouter l’utilisateur.
    
    ![Ajouter de nouveaux utilisateurs à partir d’un pool initial.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_idpool_select.png)
3. Effectuez l’une des actions suivantes :
    
    - Si le pool d’identités que vous avez sélectionné à l’étape 2 est configuré pour le magasin d’identités LOCAL et l’authentification LOCAL :
        
        1. Dans la boîte de dialogue Nouvel utilisateur, dans la zone de texte Nom d’utilisateur, entrez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse e-mail pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
            
            Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
            
            ![Boîte de dialogue Ajouter un nouvel utilisateur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_idpool_local_newuser.png)
        2. Entrez les informations suivantes :
            
            - Nom d’affichage : entrez le nom d’affichage de l’utilisateur, par exemple _John Smith_.
            - Mot de passe : entrez un mot de passe pour l’utilisateur.
            - Confirmer le mot de passe : saisissez à nouveau le mot de passe.
            - E-mail(facultatif) : champ facultatif, qui peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
            - Les utilisateurs sélectionnés sont des administrateurs serveur :Indiquez si l’utilisateur doit être un administrateur de serveur.
            - Rôle sur le site : si l’utilisateur n’est pas un administrateur de serveur, vous pouvez attribuer un rôle sur le site. Vous n’êtes pas obligé de choisir un rôle sur le site à ce stade. Si vous n’indiquez pas de rôle sur le site pour un nouvel utilisateur du serveur, ce dernier est ajouté en tant qu’utilisateur du serveur uniquement, avec un rôle sur le site Sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-fr/users_site_roles.htm).
        3. Lorsque vous avez terminé, cliquez sur Créer un utilisateur.
    - Si le pool d’identités que vous avez sélectionné à l’étape 2 est configuré pour le magasin d’identités LOCAL avec l’authentification OIDC :
        
        1. Dans la boîte de dialogue Nouvel utilisateur, dans la zone de texte Nom d’utilisateur, entrez un nom d’utilisateur. Avec l’authentification locale, le meilleur moyen d’éviter des collisions de noms d’utilisateur consiste à fournir une adresse e-mail pour le nom d’utilisateur, par exemple _jsmith@example.com_ au lieu de _jsmith_.
            
            Les noms d’utilisateur ne sont pas sensibles à la casse. Les caractères non autorisés dans les noms d’utilisateur incluent le point-virgule (;) et la virgule (,).
            
            ![Boîte de dialogue Ajouter un nouvel utilisateur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Entrez les informations suivantes :
            
            - Nom d’affichage : entrez le nom d’affichage de l’utilisateur, par exemple _John Smith_.
            - Mot de passe : entrez un mot de passe pour l’utilisateur.
            - Identifiant (facultatif) : entrez l’identifiant que vous souhaitez associer à l’utilisateur. Les identifiants sont utilisés à des fins de correspondance d’identité. Pour plus d’informations, voir [Noms d’utilisateur et identifiants dans Tableau](https://help.tableau.com/current/server-linux/fr-fr/identity_pools.htm#usernames_identifiers).
            - E-mail(facultatif) : champ facultatif, qui peut être ajouté ultérieurement dans les paramètres du profil utilisateur.
            - Site et Rôle sur le site : si l’utilisateur n’est pas un administrateur de serveur, vous pouvez affecter un utilisateur à un ou plusieurs sites ainsi qu’un rôle sur le site à chaque site. Pour l’instant, vous n’avez pas à choisir l’adhésion au site et le rôle sur le site. Si vous n’indiquez pas une adhésion au site et un rôle sur le site pour un nouvel utilisateur du serveur, ce dernier est ajouté en tant qu’utilisateur du serveur uniquement, avec un rôle sur le site Sans licence. Pour plus d’informations, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-fr/users_site_roles.htm).
            - Transformer les utilisateurs sélectionnés en administrateurs de serveur : indiquez si l’utilisateur doit être un administrateur de serveur.
        3. Lorsque vous avez terminé, cliquez sur Créer un utilisateur.
    - Si le pool d’identités que vous avez sélectionné à l’étape 2 est configuré pour le magasin d’identités ACTIVE DIRECTORY ou LDAP :
        
        1. Saisissez le nom d’utilisateur AD ou LDAP sans le domaine. Dans ce workflow, vous ajoutez un utilisateur du même domaine Active Directory que celui configuré par Tableau Server dans TSM lors de la configuration de Tableau Server. Par conséquent, le domaine du serveur sera supposé et vous pouvez saisir le nom d’utilisateur AD ou LDAP sans le domaine.
            
            **Remarque :** veillez à ne pas saisir le nom complet de l’utilisateur, au risque de générer des erreurs lors du processus d’importation.
            
            ![Importer des utilisateurs depuis Active Directory.](/tableau/current/fr-fr/server-linux/fr-fr/Img/sites_adduser_idpool_ad.png)
        2. Lorsque vous avez terminé, cliquez sur Importer des utilisateurs.