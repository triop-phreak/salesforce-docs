---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e0683c96976010c3208ca57c75c0982ba476919984af77ce8d31ed159b38d754
title: Attribuer un rôle lors de la connexion (Attribuer une licence lors de la connexion)
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/grant_role.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 294efd7c1d192f789fdb36b844cc1883b224a6a3c76304de06417472234d82bb
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Passer au contenu principal](#main-content)

# Attribuer une licence lors de la connexion

L’octroi de licence lors de la connexion (Attribuer un rôle lors de la connexion) permet aux utilisateurs sans licences et appartenant à des groupes spécifiques de devenir titulaires d’une licence lorsqu’ils se connectent à un site Tableau. Cela simplifie l’octroi de licences pour les administrateurs et l’utilisateur, quant à lui, n’a plus à demander une licence avant d’utiliser Tableau.

Pour en savoir plus sur les fonctionnalités des rôles sur le site et les rôles sur le site minimum, consultez [Définir les rôles sur le site des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_site_roles.htm).

Par exemple, imaginez un groupe Active Directory appelé Marketing qui comporte 100 utilisateurs, mais où seuls 25 utilisateurs ont besoin d’accéder à Tableau Server. Un administrateur de site ou de serveur peut importer tous les utilisateurs du groupe Marketing Active Directory, définir le rôle sur le site minimum du groupe sur Explorer et sélectionner Attribuer un rôle sur le site lors de la connexion. Lorsque l’un des utilisateurs Tableau du groupe Marketing se connecte à son site Tableau, une licence Explorer lui est accordée. Les utilisateurs qui n’ont pas besoin de Tableau Server restent sans licence à moins qu’ils ne se connectent.

**Remarque :** pour plus d’informations sur les avantages et les meilleures pratiques, consultez [Attribuer un rôle lors de la connexion](https://help.tableau.com/current/blueprint/fr-ca/bp_license_management.htm#grant-role-on-sign-in) dans Tableau Blueprint, qui est l’outil de planification Tableau pour les entreprises guidées par les données.

## Activer l’attribution d’un rôle lors de la connexion

Vous pouvez activer l’attribution d’un rôle lors de la connexion pour les groupes nouveaux ou existants. Les étapes suivantes vous expliquent comment utiliser la fonction d’attribution de rôle lors de la connexion pour ajouter de nouveaux utilisateurs qui sont admissibles à une licence, mais ne peuvent pas utiliser un poste. Tel peut être le cas lorsque votre entreprise a beaucoup d’utilisateurs éligibles, mais un nombre limité de licences Tableau.

1. Dans un site, cliquez sur Groupes, puis sur Ajouter un groupe.
    
    Ajoutez de nouveaux utilisateurs en important un groupe Active Directory. Saisisse le nom du groupe que vous souhaitez importer, puis sélectionnez le nom du groupe dans la liste résultante.
    
    ![Boîte de dialogue permettant d’importer un groupe depuis Active Directory.](/tableau/current/fr-ca/server-linux/fr-ca/Img/import_AD_group1.png)
2. Sélectionnez le rôle sur le site minimum pour les utilisateurs et sélectionnez Attribuer un rôle lors de la connexion.
    
    Tous les utilisateurs du groupe Active Directory sélectionné seront importés en tant qu’utilisateurs sans licence. Le rôle sur le site minimum défini pour le groupe ne sera provisionné que pour les utilisateurs du groupe qui se connectent à Tableau Server.
    
    ![Boîte de dialogue permettant d’importer un groupe depuis Active Directory avec la liste déroulante Rôle sur le site développée, et « Administrateur de site - Explorer » sélectionné.](/tableau/current/fr-ca/server-linux/fr-ca/Img/import_AD_group2.png)
3. Cliquez sur Importer.

**Remarque :** l’attribution d’un rôle sur le site lors de la connexion peut également être activé dans les groupes locaux afin de provisionner des rôles sur le site minimum pour les membres du groupe lorsqu’ils se connectent à Tableau Server. Pour plus d’informations, consultez [Créer un groupe local](https://help.tableau.com/current/server-linux/fr-ca/groups_create_local.htm).

## Modification des rôles utilisateur avec l’attribution de rôle lors de la connexion

Si un utilisateur fait partie d’un groupe utilisant l’attribution de rôle lors de la connexion, ce rôle utilisateur ne peut pas être défini comme « Sans licence » ni rétrogradé à un rôle inférieur au rôle minimum sur le site défini pour le groupe, qu’il se connecte ou non. Les administrateurs, ou un utilisateur disposant d’un profil d’administrateur avec les droits correspondants, peuvent toutefois mettre à niveau manuellement le rôle sur le site d’un utilisateur.

Pour rétrograder le rôle sur le site d’un utilisateur ou annuler la licence de l’utilisateur pour le site, supprimez l’utilisateur du ou des groupes ayant activé l’attribution de rôle lors de la connexion.

Conformément aux termes du [contrat de licence de l’utilisateur final](https://mkt.tableau.com/legal/tableau_eula.pdf), les licences accordées sur une base d’utilisateur autorisé peuvent être réaffectées de façon permanente à de nouveaux utilisateurs. Les utilisateurs ne peuvent être rétrogradés à un rôle sur le site inférieur (y compris Sans licence) que lorsqu’ils cessent définitivement d’accéder au logiciel serveur au niveau supérieur.

## Suppression des utilisateurs affectés par l’attribution de rôle lors de la connexion

Vous pouvez supprimer un utilisateur d’un site uniquement si celui-ci ne possède aucun contenu. Si vous tentez de supprimer un utilisateur qui possède du contenu, le rôle sur le site de l’utilisateur sera défini sur Sans licence et supprimé de tous les groupes, mais l’utilisateur ne sera pas supprimé du site. Pour supprimer des propriétaires de contenu, supprimez les propriétaires du groupe sur lequel l’attribution de rôle lors de la connexion est activée ou réaffectez la propriété de contenu à un autre utilisateur. Pour plus d’informations, consultez Supprimer les utilisateurs d’un site dans la rubrique d’aide [Afficher, gérer ou supprimer des utilisateurs](https://help.tableau.com/current/server-linux/fr-ca/users_view.htm).

Si le groupe par défaut Tous les utilisateurs a activé l’attribution de rôle lors de la connexion, les utilisateurs possédant un contenu ne peuvent pas être supprimés du site ni se retrouver sans licence. Pour supprimer des utilisateurs ou supprimer leur licence, réaffectez la propriété du contenu à un autre utilisateur, puis supprimez l’utilisateur ou supprimez sa licence.

L’API REST de Tableau peut être utilisée pour réattribuer la propriété de contenu d’un classeur. Pour plus d’informations, consultez la méthode [Mettre à jour le classeur](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) dans l’aide de l’API REST. L’API REST peut également être utilisée pour supprimer les utilisateurs du site et transférer la propriété du contenu à un autre utilisateur. Pour plus d’informations, consultez la méthode [Supprimer l’utilisateur du site](https://help.tableau.com/current/api/rest_api/fr-ca/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) dans l’aide de l’API REST.

Pour plus d’information sur la modification de la propriété du contenu dans Tableau Server, consultez [Gérer la propriété du contenu](https://help.tableau.com/current/server-linux/fr-ca/owner.htm#change-the-owner-of-a-content-resource).