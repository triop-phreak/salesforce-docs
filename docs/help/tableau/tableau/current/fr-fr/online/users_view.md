---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e52c65681b0f7a3ee97de4294554ef0a3931fe350d17440fd8503148e3bb6f8
title: Afficher, gérer ou supprimer des utilisateurs
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/users_view.md
canonical_url: https://help.tableau.com/current/online/fr-fr/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7b324a801729ce640df5ed12e791375845b4e35348a5e770fb3ca052866fd96
description: View, manage, or remove users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Afficher, gérer ou supprimer des utilisateurs

Les administrateurs de site peuvent gérer les utilisateurs d’un site, par exemple ajouter et supprimer des utilisateurs, définir les groupes dont ils sont membres, définir leurs rôles sur le site, etc.

Afficher et gérer les utilisateurs sur un site

Connectez-vous à un site en tant qu’administrateur de site puis sélectionnez Utilisateurs. Sur cette page, vous pouvez effectuer l’une des opérations suivantes pour gérer les utilisateurs :

- Définir l’adhésion au groupe, définir un rôle sur le site ou supprimer l’utilisateur du site. Si vous avez configuré le site pour l’authentification unique (SSO), vous pouvez définir la méthode d’authentification des utilisateurs sélectionnée.
    
    ![La liste des utilisateurs du site avec mise en surbrillance de Rôle sur le site dans le menu Actions.](/tableau/current/fr-fr/online/fr-fr/Img/user_site_view_settings_cloud.png)
- Sélectionnez un nom d’utilisateur pour consulter les détails à son sujet, par exemple le contenu qu’il possède, les vues auxquelles il est abonné, et ses paramètres de son compte.
    
    La page Paramètres de l’utilisateur est disponible pour vous lorsqu’un utilisateur est membre uniquement des sites dont vous êtes l’administrateur. Sous Compte, vous pouvez mettre à jour l’adresse e-mail où l’utilisateur reçoit les notifications. L’adresse e-mail est utilisée uniquement à des fins de notification et non pour la connexion. Pour des raisons de sécurité, vous pouvez mettre à jour uniquement l’adresse e-mail d’un utilisateur qui est membre d’un seul site.

Rechercher des utilisateurs (ou des groupes)

Pour rechercher un utilisateur (ou un groupe) spécifique, utilisez la touche de bascule des filtres en haut à droite pour afficher le champ de recherche et le filtre de rôle sur le site. Utilisez ensuite le champ de recherche ou les filtres pour trouver les utilisateurs (ou le groupe) souhaités. L’opération de recherche vérifie les attributs Nom d’affichage et Nom d’utilisateur.

La zone de recherche prend en charge le caractère générique (\*). Par exemple, si vous entrez `John*`, tous les noms commençant par _John_ s’afficheront.

Vous pouvez en outre faire ce qui suit :

- Utilisez le caractère générique (\*) avec un caractère spécial pour rechercher des noms contenant des caractères spéciaux. Par exemple, `sync-*` ou `*sync-*`.
- Utilisez le caractère générique (\*) avec les conditions AND ou OR lors du filtrage des noms d’utilisateur. Par exemple, la recherche de `*aw* AND John*` renvoie tous les utilisateurs dont les noms d’utilisateur contiennent _aw_ et dont les noms commencent par _John_.
    - Notez que le caractère générique avec AND ou OR n’est disponible que lors du filtrage des noms d’utilisateur, et non des noms d’affichage.
- Lors de la recherche de noms avec des signes diacritiques, les noms doivent être entrés avec des signes diacritiques exacts pour renvoyer des résultats pertinents. Par exemple, pour rechercher _José_, saisissez `José`. La recherche de `Jose` ne renverra pas de résultats.

![Une barre de recherche et des menus déroulants pour filtrer par rôle sur le site.](/tableau/current/fr-fr/online/fr-fr/Img/user_view_search.png)

Suppression d’utilisateurs d’un site

Vous ne pouvez supprimer un utilisateur que si ce dernier ne possède aucun contenu (projets, classeurs, vues, sources de données, collections ou alertes de données par exemple). Si vous tentez de supprimer un utilisateur qui possède un contenu, le rôle sur le site de l’utilisateur sera défini sur **Sans licence**, mais l’utilisateur ne sera pas supprimé.

Si le groupe Tous les utilisateurs par défaut a activé l’option d’attribution de rôle sur le site lors de la connexion, le contenu de cet utilisateur doit être réaffecté à un autre utilisateur ou supprimé avant qu’il se retrouve sans licence ou supprimé. Pour plus d’informations sur l’attribution d’un rôle à la connexion, consultez [Suppression des utilisateurs affectés par l’attribution de rôle lors de la connexion](https://help.tableau.com/current/online/fr-fr/grant_role.htm#remove). Pour plus d’informations sur la modification de la propriété du contenu, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-fr/owner.htm).[Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-fr/owner.htm)

**Remarque :** dans Tableau Server, lorsqu’un administrateur supprime un utilisateur d’un site (et que l’utilisateur appartient uniquement à ce site), l’utilisateur est également supprimé du serveur.

1. Connectez-vous au site en tant qu’administrateur puis accédez à la page Utilisateurs . Sélectionnez un ou plusieurs utilisateurs à supprimer, puis sélectionnez Actions > Supprimer du site.
    
    ![La liste des utilisateurs du site avec le menu Actions.](/tableau/current/fr-fr/online/fr-fr/Img/user_site_remove_server.png)
2. Cliquez sur le bouton **Supprimer des utilisateurs** dans la boîte de dialogue de confirmation.