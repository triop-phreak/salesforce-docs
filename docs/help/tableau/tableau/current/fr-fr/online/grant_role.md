---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6882dbf4092c697fffafd29211f66cf311b98a388ed953792cb2089a06b6585c
title: Attribuer un rôle lors de la connexion (Attribuer une licence lors de la connexion)
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/fr-fr/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf5686cdc408368198768f6aa7915947a5e830e97562d0ea59974511e084ad80
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Passer au contenu principal](#main-content)

# Attribuer une licence lors de la connexion

L’octroi de licence lors de la connexion (Attribuer un rôle lors de la connexion) permet aux utilisateurs sans licences et appartenant à des groupes spécifiques de devenir titulaires d’une licence lorsqu’ils se connectent à un site Tableau. Cela simplifie l’octroi de licences pour les administrateurs et l’utilisateur, quant à lui, n’a plus à demander une licence avant d’utiliser Tableau.

Pour en savoir plus sur les fonctionnalités des rôles sur le site et les rôles sur le site minimum, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_site_roles.htm).

Par exemple, imaginez que votre entreprise compte 100 personnes dans le groupe Marketing, mais que seuls 25 membres aient besoin d’accéder à Tableau Cloud. L’administrateur de site Tableau Cloud ignore qui sont les 25 utilisateurs ayant besoin d’accéder à Tableau. Cet administrateur peut créer un groupe d’utilisateurs Marketing avec un rôle sur le site minimum Explorer, sélectionner Attribuer un rôle sur le site lors de la connexion et ajouter les 100 membres Marketing au groupe. Au lieu de fournir des licences à l’ensemble du groupe, les 25 utilisateurs Tableau du groupe Marketing obtiennent une licence Explorer lorsqu’ils se connectent à leur site Tableau Cloud. Ceux qui n’ont pas besoin de Tableau Cloud restent sans licence à moins qu’ils ne se connectent.

**Remarque** : pour plus d’information sur les avantages et les meilleures pratiques, consultez [Attribuer un rôle lors de la connexion](https://help.tableau.com/current/blueprint/fr-fr/bp_license_management.htm#grant-role-on-sign-in) dans Tableau Blueprint, qui est l’outil de planification Tableau pour les entreprises guidées par les données.

## Activer l’attribution d’un rôle lors de la connexion

Vous pouvez activer l’attribution d’un rôle lors de la connexion pour les groupes nouveaux ou existants. Les étapes suivantes vous expliquent comment utiliser la fonction d’attribution de rôle lors de la connexion pour ajouter de nouveaux utilisateurs qui sont admissibles à une licence, mais ne peuvent pas utiliser un poste. Tel peut être le cas lorsque votre entreprise a beaucoup d’utilisateurs éligibles, mais un nombre limité de licences Tableau.

1. Sur un site, ajoutez un nouveau groupe :
    
    1. Dans le volet de navigation gauche, cliquez sur **Groupes**, puis cliquez sur Nouveau groupe.
    2. Saisissez un nom de groupe .
        
        ![Formulaire Nouveau groupe avec des options pour le nom du groupe, l’accès à la demande et les utilisateurs titulaires d’une licence.](/tableau/current/fr-fr/online/fr-fr/Img/online_new_group.png)
    3. En option et si votre site est sous licence avec un [modèle basé sur l’utilisation](https://help.tableau.com/current/online/fr-fr/license_product_keys.htm#embedded-analytics-usagebased-license-model), cochez la case Autoriser l’accès à la demande.
        
        Pour plus d’informations, consultez l’une des rubriques suivantes : [Accès à la demande à l’aide d’applications connectées avec approbation directe](https://help.tableau.com/current/online/fr-fr/connected_apps_direct.htm) ou [Accès à la demande à l’aide d’applications connectées avec approbation OAuth 2.0](https://help.tableau.com/current/online/fr-fr/connected_apps_eas.htm).
    4. sélectionnez Attribuer un rôle lors de la connexion et sélectionnez un rôle sur le site minimum pour le groupe. Ce paramètre signifie que les licences et les rôles sur le site ne seront provisionnés qu’aux utilisateurs du groupe qui se connectent à ce site Tableau Cloud.
    5. Cliquez sur Créer.
2. Ajoutez des utilisateurs à un site en saisissant les noms d’utilisateur des utilisateurs (au format d’adresse e-mail) individuellement ou importez des utilisateurs en lots en utilisant un fichier CSV.
    
    Pour l’ajout en lots d’utilisateurs, suivez les étapes décrites dans la section [Importer des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_import.htm) via un fichier CSV que vous créez à l’aide des [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/online/fr-fr/csvguidelines.htm).
    
    ![Un administrateur de site peut ajouter des utilisateurs par e-mail ou les importer depuis un fichier.](/tableau/current/fr-fr/online/fr-fr/Img/users_add_online.png)
    
    Si vous ajoutez des utilisateurs par nom d’utilisateur, procédez comme suit
    
    1. Dans la page Utilisateurs, cliquez sur le bouton Ajouter des utilisateurs.
    2. Saisissez les noms d’utilisateur (au format d’adresse e-mail). Pour plus d’informations sur l’affectation de l’authentification Google, OIDC, SAML ou Salesforce lors de l’ajout d’utilisateurs, consultez [Ajouter des utilisateurs à un site](https://help.tableau.com/current/online/fr-fr/sites_addusers.htm).
        
        Si vous ajoutez plusieurs utilisateurs, séparez chaque nom d’utilisateur par un point-virgule (;),
        
        par exemple _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. Définissez le rôle sur le site de ces utilisateurs sur Sans licence.
    4. Cliquez sur Ajouter des utilisateurs.
3. Ajoutez ces nouveaux utilisateurs sans licence au nouveau groupe.
    
    - Dans le volet de Gauche navigation, cliquez sur **Groupes**, puis cliquez sur le nom du groupe.
    - Dans la page du groupe, cliquez sur **Ajouter des utilisateurs**.
        
        ![Page Groupe affichant le bouton Ajouter des utilisateurs.](/tableau/current/fr-fr/online/fr-fr/Img/groups_addusers.png)
    - Sélectionnez les utilisateurs à ajouter, puis cliquez sur **Ajouter des utilisateurs**.

Pour plus d’informations, consultez [Créer un groupe et lui ajouter des utilisateurs](https://help.tableau.com/current/online/fr-fr/to_add_users_groups.htm).

## Modification des rôles utilisateur avec l’attribution de rôle lors de la connexion

Si un utilisateur fait partie d’un groupe utilisant l’attribution de rôle lors de la connexion, ce rôle utilisateur ne peut pas être défini sur Sans licence ni rétrogradé à un rôle inférieur au rôle sur le site minimum défini pour le groupe, qu’il se connecte ou non. Les administrateurs, , peuvent toutefois mettre à niveau manuellement le rôle sur le site d’un utilisateur.

Pour rétrograder le rôle sur le site d’un utilisateur ou annuler la licence de l’utilisateur pour site, supprimez l’utilisateur du ou des groupes ayant activé l’attribution de rôle lors de la connexion.

Conformément aux termes du [contrat de licence utilisateur final](https://mkt.tableau.com/legal/tableau_eula.pdf), les licences accordées sur une base d’utilisateur autorisé peuvent être réaffectées de façon permanente à de nouveaux utilisateurs. Les utilisateurs ne peuvent être rétrogradés à un rôle sur le site inférieur (y compris Sans licence) que lorsqu’ils cessent définitivement d’accéder au logiciel serveur au niveau supérieur.

## Suppression des utilisateurs affectés par l’attribution de rôle lors de la connexion

Vous pouvez supprimer un utilisateur d’un site uniquement si celui-ci ne possède aucun contenu. Si vous tentez de supprimer un utilisateur qui possède du contenu, le rôle sur le site de l’utilisateur sera défini sur Sans licence et supprimé de tous les groupes, mais l’utilisateur ne sera pas supprimé du site. Pour supprimer des propriétaires de contenu, supprimez les propriétaires du groupe sur lequel l’attribution de rôle lors de la connexion est activée ou réaffectez la propriété de contenu à un autre utilisateur. Pour plus d’informations, voir Supprimer les utilisateurs d’un site dans la rubrique d’aide [Afficher, gérer ou supprimer des utilisateurs](https://help.tableau.com/current/online/fr-fr/users_view.htm).

Si le groupe par défaut Tous les utilisateurs a activé l’attribution de rôle lors de la connexion, les utilisateurs possédant un contenu ne peuvent pas être supprimés du site ni se retrouver sans licence. Pour supprimer des utilisateurs ou supprimer leur licence, réaffectez la propriété du contenu à un autre utilisateur, puis supprimez l’utilisateur ou supprimez sa licence.

L’API REST de Tableau peut être utilisée pour réattribuer la propriété de contenu d’un classeur. Pour plus d’informations, consultez [Mettre à jour le classeur](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) dans l’Aide de l’API REST. L’API REST peut également être utilisée pour supprimer les utilisateurs du site et transférer la propriété du contenu à un autre utilisateur. Pour plus d’informations, consultez [Supprimer l’utilisateur du site](https://help.tableau.com/current/api/rest_api/fr-fr/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) dans l’Aide de l’API REST.

Pour plus d’informations sur la réaffectation de la propriété de contenu dans Tableau Cloud, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/online/fr-fr/owner.htm#change-the-owner-of-a-content-resource).