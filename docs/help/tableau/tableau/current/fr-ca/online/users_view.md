---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f08c5e1402baddb1e2da71e91253fefcb9d33adc7b5bc63991694ea9d2616884
title: Afficher, gérer ou supprimer des utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/users_view.md
canonical_url: https://help.tableau.com/current/online/fr-ca/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 019d9cced91441bece39cb2c4ade4812e6708c77a985f3b8e566a32d92e45149
description: View, manage, or remove users on a Tableau Cloud site.
---
[Passer au contenu principal](#main-content)

# Afficher, gérer ou supprimer des utilisateurs

Les administrateurs peuvent gérer les utilisateurs d’un site, pour par exemple ajouter et supprimer des utilisateurs, définir les groupes dont ils sont membres, définir leurs rôles sur le site, etc.

Afficher et gérer les utilisateurs sur un site

Connectez-vous au site en tant qu’administrateur de serveur ou de puis sélectionnez Utilisateurs. Sur cette page, vous pouvez effectuer l’une des opérations suivantes pour gérer les utilisateurs :

- Définir l’adhésion au groupe, définir un rôle sur le site ou supprimer l’utilisateur du site. Si vous avez configuré le site pour l’authentification unique (SSO), vous pouvez définir le méthode d’authentification des utilisateurs sélectionnés.
    
    ![La liste des utilisateurs du site avec le rôle sur le site mis en surbrillance dans le menu Actions.](/tableau/current/fr-ca/online/fr-ca/Img/user_site_view_settings_cloud.png)
- Sélectionnez le nom d’un utilisateur pour afficher des détails à son sujet, par exemple le contenu qu’il possède, les vues auxquelles il est abonné et ses paramètres de compte.
    
    La page des Paramètres d’un utilisateur vous est accessible lorsqu’un utilisateur est membre des seuls sites dont vous êtes administrateur. Sous Compte, vous pouvez mettre à jour l’adresse de courriel à laquelle l’utilisateur reçoit ses notifications. L’adresse de courriel est utilisée uniquement à des fins de notification et non pour la connexion. Pour des raisons de sécurité, vous ne pouvez mettre à jour que l’adresse de courriel d’un utilisateur qui est membre d’un seul site.

Rechercher des utilisateurs (ou des groupes)

Pour rechercher un utilisateur (ou un groupe) spécifique, utilisez la touche de bascule d’un filtre à l’autre en haut à droite pour afficher le champ de recherche et le filtre de rôle sur le site. Utilisez ensuite le champ de recherche ou les filtres pour trouver les utilisateurs (ou le groupe) souhaités. L’opération de recherche vérifie les attributs Nom d’affichage et Nom d’utilisateur.

Le champ de recherche prend en charge le caractère générique (\*). Par exemple, si vous entrez `John*`, tous les noms commençant par _John_ s’afficheront.

Vous pouvez également procéder comme suit :

- Utilisez le caractère générique (\*) avec un caractère spécial pour rechercher des noms contenant des caractères spéciaux. Par exemple, `sync-*` ou `*sync-*`.
- Utilisez le caractère générique (\*) avec les conditions AND ou OR lors du filtrage des noms d’utilisateur. Par exemple, le fait de saisir `*aw* AND John*` renvoie tous les utilisateurs avec des noms d’utilisateur contenant _aw_ et commençant par _John_.
    - Remarque : Le caractère générique avec AND ou OR permet de filtrer uniquement les noms d’utilisateur et pas les noms affichés.
- Lorsque vous recherchez des noms avec des signes diacritiques, les noms doivent être saisis avec les signes diacritiques exacts pour obtenir des résultats pertinents. Par exemple, pour rechercher _José_, entrer `José`. Si vous entrez `Jose`, aucun résultat ne sera obtenu.

![Une barre de recherche et des menus déroulants pour filtrer par rôle sur le site.](/tableau/current/fr-ca/online/fr-ca/Img/user_view_search.png)

Suppression d’utilisateurs d’un site

Vous pouvez supprimer un utilisateur uniquement si celui-ci ne possède aucun contenu (par exemple, projets, classeurs, vues, sources de données, collections ou alertes de données). Si vous tentez de supprimer un utilisateur qui possède un contenu, le rôle sur le site de l’utilisateur sera défini sur **Sans licence**, mais l’utilisateur ne sera pas supprimé.

Si le groupe Tous les utilisateurs par défaut a activé l’option d’attribution de rôle sur le site lors de la connexion, le contenu de cet utilisateur doit être réaffecté à un autre utilisateur ou supprimé avant qu’il se retrouve sans licence ou supprimé. Pour plus d’informations sur l’attribution d’un rôle à la connexion, consultez [Suppression des utilisateurs affectés par l’attribution de rôle lors de la connexion](https://help.tableau.com/current/online/fr-ca/grant_role.htm#remove). Pour plus d’informations sur la modification de la propriété du contenu, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-ca/owner.htm).[Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-ca/owner.htm)

**Remarque :** dans Tableau Server, lorsqu’un administrateur supprime un utilisateur d’un site (et que l’utilisateur appartient uniquement à ce site), l’utilisateur est également supprimé du serveur.

1. Connectez-vous au site en tant qu’administrateur puis accédez à la page Utilisateurs. Sélectionnez un ou plusieurs utilisateurs à supprimer, puis sélectionnez Actions > Supprimer du site.
    
    ![La liste des utilisateurs du site avec le menu Actions.](/tableau/current/fr-ca/online/fr-ca/Img/user_site_remove_server.png)
2. Cliquez sur le bouton **Supprimer les utilisateurs** dans la boîte de dialogue de confirmation.