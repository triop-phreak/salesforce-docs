---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01f1c0c214ce446ee1b53e74f374e15fc2477fae6519e14f0bdeec0487ff0c6c
title: Afficher, gérer ou supprimer des utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 691bf4c77a2b71dc2a2769594d0a6279a070c2c1425e25dfd81670f31cc00431
description: View, manage, or remove users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Afficher, gérer ou supprimer des utilisateurs

Les administrateurs de serveur peuvent gérer les utilisateurs d’un site, pour par exemple ajouter et supprimer des utilisateurs, définir les groupes dont ils sont membres, définir leurs rôles sur le site, etc. Les administrateurs de serveur peuvent gérer les utilisateurs sur plusieurs sites à la fois dans la page Tous les sites.

> [!TIP]
> 
> **Conseil** : Les [Profils d’administrateur](https://help.tableau.com/current/server-linux/fr-ca/admin_profiles.htm) donnent aux utilisateurs non-administrateurs des fonctionnalités spécifiques en matière de gestion des utilisateurs et des groupes, sans leur donner plus d’accès au contenu.

Afficher et gérer les utilisateurs sur un site

Connectez-vous au site en tant qu’administrateur de ou de site ou en tant qu’utilisateur disposant d’un profil d’administrateur et de fonctionnalités suffisantes, puis sélectionnez Utilisateurs. Sur cette page, vous pouvez effectuer l’une des opérations suivantes pour gérer les utilisateurs :

- Définir l’adhésion au groupe, définir un rôle sur le site ou supprimer l’utilisateur du site. Si vous avez configuré le site pour l’authentification unique SAML, vous pouvez définir le type d’authentification des utilisateurs sélectionnés. Si votre serveur est configuré pour les stratégies de mot de passe et le verrouillage d’accès au compte, vous pouvez débloquer l’accès au compte verrouillé d’un utilisateur. Si votre serveur est configuré pour un ou plusieurs [pools d’identités](https://help.tableau.com/current/server-linux/fr-ca/identity_pools.htm), vous pouvez ajouter ou supprimer des utilisateurs.
    
    ![La liste des utilisateurs du site avec le menu Actions.](/tableau/current/fr-ca/server-linux/fr-ca/Img/user_site_remove_server.png)
- Sélectionnez le nom d’un utilisateur pour afficher des détails à son sujet, par exemple le contenu qu’il possède, les vues auxquelles il est abonné et ses paramètres de compte.
    
    La page Paramètres de l’utilisateur est disponible lorsque les conditions suivantes sont vraies :
    
    - L’utilisateur appartient uniquement à des sites contrôlés par l’administrateur de site
    - Les administrateurs de site peuvent gérer par défaut les utilisateurs. Les administrateurs Tableau Server peuvent modifier cet accès pour les administrateurs de site.
    
    ![Le profil d’utilisateur avec les actions en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/user_site_view_settings2.png)
    
    Si le serveur est configuré pour utiliser le système interne de gestion utilisateur (authentification locale), vous pouvez modifier le **nom d’affichage**, le courriel et le **mot de passe** pour les utilisateurs après leur ajout. Si vous apportez beaucoup de modifications, il est plus simple de les importer à partir d’un fichier CSV. Pour plus d’informations, consultez [Importer des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_import.htm) et [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/server-linux/fr-ca/csvguidelines.htm).

Affichage et modification des utilisateurs du serveur

Se connecter en tant qu’un administrateur serveur de Tableau Server. Dans le menu du site, sélectionnez Gérer tous les sites, puis sélectionnez Utilisateurs.

Gérer l’adhésion au site des utilisateurs

Par défaut, les administrateurs de serveur et de site, ou un utilisateur disposant d’un profil d’administrateur et de fonctionnalités suffisantes, peuvent gérer les utilisateurs au niveau du site individuel. Les administrateurs de serveur peuvent également gérer les utilisateurs et leurs rôles sur le site à travers plusieurs sites. Vous pouvez le faire dans Tous les sites (au niveau du serveur).

1. Dans le menu du site, sélectionnez **Gérer tous les sites**, puis sélectionnez Utilisateurs.
2. Sur la page Utilisateurs du serveur, cochez les cases en regard des utilisateurs, puis sélectionnez Actions > Membre de site.
3. Sélectionnez un ou plusieurs sites ainsi qu’un rôle sur le site pour chaque site, puis cliquez sur Enregistrer.

Rechercher des utilisateurs (ou des groupes ou des sites)

Pour rechercher un utilisateur (ou un groupe ou un site) spécifique, utilisez la touche de bascule d’un filtre à l’autre en haut à droite pour afficher le champ de recherche et le filtre de rôle sur le site. Utilisez ensuite le champ de recherche ou les filtres pour trouver les utilisateurs (ou le groupe ou le site) souhaités. L’opération de recherche vérifie les attributs Nom d’affichage et Nom d’utilisateur.

Le champ de recherche prend en charge le caractère générique (\*). Par exemple, si vous entrez `John*`, tous les noms commençant par _John_ s’afficheront.

Par ailleurs :

- depuis Tableau Server 2021.4.1, vous pouvez utiliser le caractère générique (\*) avec un caractère spécial pour rechercher des noms contenant des caractères spéciaux. Par exemple, `sync-*` ou `*sync-*`.
- Depuis Tableau Server 2022.1.13, lorsque vous recherchez des noms avec des signes diacritiques, les noms doivent être saisis avec les signes diacritiques exacts pour obtenir des résultats pertinents. Par exemple, pour rechercher _José_, entrer `José`. Si vous entrez `Jose`, aucun résultat ne sera obtenu.
- Depuis Tableau Server 2022.3.5, vous pouvez utiliser le caractère générique (\*) ainsi que les conditions AND ou OR lors du filtrage des noms d’utilisateur. Par exemple, le fait de saisir `*aw* AND John*` renvoie tous les utilisateurs avec des noms d’utilisateur contenant _aw_ et commençant par _John_.
    - Remarque : Le caractère générique avec AND ou OR permet de filtrer uniquement les noms d’utilisateur et pas les noms affichés.

![Une barre de recherche et des menus déroulants pour filtrer par rôle sur le site.](/tableau/current/fr-ca/server-linux/fr-ca/Img/user_view_search.png)

Suppression d’utilisateurs d’un site

Vous pouvez supprimer un utilisateur uniquement si celui-ci ne possède aucun contenu (par exemple, projets, classeurs, vues, sources de données, collections ou alertes de données). Si vous tentez de supprimer un utilisateur qui possède un contenu, le rôle sur le site de l’utilisateur sera défini sur **Sans licence**, mais l’utilisateur ne sera pas supprimé.

Si le groupe Tous les utilisateurs par défaut a activé l’option d’attribution de rôle sur le site lors de la connexion, le contenu de cet utilisateur doit être réaffecté à un autre utilisateur ou supprimé avant qu’il se retrouve sans licence ou supprimé. Pour plus d’informations sur l’attribution d’un rôle à la connexion, consultez [Suppression des utilisateurs affectés par l’attribution de rôle lors de la connexion](https://help.tableau.com/current/server-linux/fr-ca/grant_role.htm#remove). Pour plus d’informations sur la modification de la propriété du contenu, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/server-linux/fr-ca/owner.htm).[Gérer la propriété du contenu](https://help.tableau.com/current/server-linux/fr-ca/owner.htm)

**Remarque :** dans Tableau Server, lorsqu’un administrateur supprime un utilisateur d’un site (et que l’utilisateur appartient uniquement à ce site), l’utilisateur est également supprimé du serveur.

1. Connectez-vous au site en tant qu’administrateur ou en tant qu’utilisateur disposant d’un profil d’administrateur et de fonctionnalités suffisantes, puis accédez à la page Utilisateurs. Sélectionnez un ou plusieurs utilisateurs à supprimer, puis sélectionnez Actions > Supprimer du site.
    
    ![La liste des utilisateurs du site avec le menu Actions.](/tableau/current/fr-ca/server-linux/fr-ca/Img/user_site_remove_server.png)
2. Cliquez sur le bouton **Supprimer les utilisateurs** dans la boîte de dialogue de confirmation.

Suppression d’utilisateurs du serveur

Vous pouvez supprimer un utilisateur uniquement si celui-ci ne possède aucun contenu (projets, classeurs, vues ou sources de données). Si vous tentez de supprimer un utilisateur qui possède du contenu, le rôle sur le site de l’utilisateur sera défini sur Sans licence, mais l’utilisateur ne sera pas supprimé.

Si un utilisateur est membre de plusieurs sites et possède du contenu dans l’un de ces sites, il sera supprimé des sites dans lesquels il ne possède pas de contenu. L’utilisateur reste membre des sites dans lesquels il possède du contenu, mais sera rétrogradé au rôle sur le site Sans licence.

1. Dans le menu de site, cliquez sur Gérer tous les sites, cliquez sur Utilisateurs. Dans un environnement à un seul site, cliquez sur Utilisateurs.
    
    Sélectionnez un ou plusieurs utilisateurs à supprimer, puis cliquez sur Actions > Supprimer.
    
    ![Formulaire pour supprimer des utilisateurs sur Tableau Server.](/tableau/current/fr-ca/server-linux/fr-ca/Img/user_srvr_delete.png)
2. Cliquez sur **Supprimer** dans la boîte de dialogue de confirmation.

Modifier les mots de passe pour les utilisateurs d’un seul site

Pour modifier le mot de passe d’un utilisateur membre d’un seul site, connectez-vous à Tableau Server en tant qu’administrateur de site ou administrateur de serveur ou en tant qu’utilisateur disposant d’un profil d’administrateur et de fonctionnalités suffisantes.

1. Assurez-vous que le site correct est sélectionné dans le menu.
2. Cliquez sur Utilisateurs.
3. Cliquez sur le nom à afficher d’un utilisateur.
4. Cliquez sur Paramètres.
5. Cliquez sur le lien Modifier le mot de passe, modifiez le mot de passe, puis cliquez sur Enregistrer le mot de passe.
    
    ![Cliquez sur le lien Modifier le mot de passe dans les paramètres utilisateur.](/tableau/current/fr-ca/server-linux/fr-ca/Img/users_change_password.png)

Modifier les mots de passe pour les utilisateurs de plusieurs sites

Pour modifier le mot de passe d’un utilisateur appartenant à plusieurs sites, connectez-vous à Tableau Server en tant qu’administrateur de serveur.

1. Dans le menu de site, cliquez sur Gérer tous les sites.
2. Cliquez sur Utilisateurs.
3. Cliquez sur le nom à afficher d’un utilisateur.
4. Cliquez sur le lien Modifier le mot de passe, modifiez le mot de passe, puis cliquez sur Enregistrer le mot de passe.
    
    ![Un formulaire pour modifier votre mot de passe.](/tableau/current/fr-ca/server-linux/fr-ca/Img/users_change_password2.png)