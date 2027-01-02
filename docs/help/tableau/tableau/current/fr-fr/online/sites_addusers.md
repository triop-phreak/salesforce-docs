---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 423d1ea34697655e0f84472df897d96beb02491093699860bc0562858337b5a7
title: Ajouter des utilisateurs à un site
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/fr-fr/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a7bd6f8e3fc5187fdf9b21a2ad34e740ac99a87c742e794c8473912d32c47f1
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Passer au contenu principal](#main-content)

# Ajouter des utilisateurs à un site

Tous ceux qui doivent disposer d’un accès à Tableau Cloud, que ce soit pour publier, explorer, modifier le contenu ou administrer le site, doivent être ajoutés en tant qu’utilisateurs. Les administrateurs disposent des options suivantes pour ajouter des utilisateurs :

- Entrez les noms d’utilisateur (adresses e-mail) des utilisateurs individuellement.
- Vous pouvez [Importer des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_import.htm) via un fichier CSV que vous créez à l’aide des [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/online/fr-fr/csvguidelines.htm).

Cette rubrique est destinée aux administrateurs de site et explique comment ajouter des utilisateurs au niveau du site. Pour les administrateurs Cloud qui ajoutent des utilisateurs à Tableau Cloud Manager, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-fr/cloud_manager_users.htm).

### Ajouter des utilisateurs

1. Lorsque vous êtes connecté au site Tableau Cloud, sélectionnez **Utilisateurs**.
2. Dans la page Utilisateurs, cliquez sur Ajouter des utilisateurs, puis sur Ajouter des utilisateurs par nom d’utilisateur.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/users_add_online.png)
3. Sélectionnez la méthode d’authentification avec laquelle vous souhaitez que les utilisateurs importés se connectent à Tableau Cloud. Si aucune authentification n’est configurée sur le site, les utilisateurs importés se verront attribuer la méthode d’authentification Tableau avec MFA.
    
    **Remarque :** vous pouvez accéder à la page Utilisateurs pour modifier le type d’authentification des utilisateurs à tout moment après les avoir ajoutés
4. Dans la zone de texte **Entrer les noms d’utilisateur**, entrez les noms d’utilisateur (au format d’adresse e-mail). Si vous ajoutez plus d’un utilisateur, séparez chaque nom d’utilisateur par un point-virgule,
    
    par exemple _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Sélectionnez un rôle sur le site dans la liste déroulante pour affecter ce rôle sur le site à tous les utilisateurs que vous ajoutez.
    
    Pour les définitions des rôles sur le site, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).
6. Cliquez sur Ajouter des utilisateurs.

Si le nom d’utilisateur d’un nouvel utilisateur est déjà associé à un compte sur tableau.com, l’utilisateur est invité à se connecter en utilisant l’adresse e-mail et le mot de passe existants de ce compte.

Si le nom d’utilisateur d’un nouvel utilisateur n’est pas encore associé à un compte sur tableau.com, l’utilisateur est invité à fournir un prénom, un nom de famille et un mot de passe.

Tant que l’utilisateur n’a pas fourni ces valeurs, l’entrée lui correspondant dans la liste des utilisateurs de Tableau Cloud indique son adresse e-mail précédée par un point. Par exemple :

`.snguyen@example.com`

Une fois l’utilisateur connecté, l’entrée est mise à jour pour afficher son nom complet. Par exemple :

`Susan Nguyen`