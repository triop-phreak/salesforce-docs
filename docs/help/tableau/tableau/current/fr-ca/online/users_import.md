---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5809cd2fb09c1458353c028f8e4bf4849c1077ee8e1e42cbef52a6160155b553
title: Importer des utilisateurs
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/users_import.md
canonical_url: https://help.tableau.com/current/online/fr-ca/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6726f5154bc739bce0130a1404db77db3dab136577febaae5b0a49b7792bcf1f
description: Import users to a Tableau Cloud site from a CSV file.
---
[Passer au contenu principal](#main-content)

# Importer des utilisateurs

Pour automatiser le processus d’ajout d’utilisateurs à un site, vous pouvez créer un fichier CSV qui contient les informations relatives aux utilisateurs, puis importer le fichier. Lorsque vous importez le fichier CSV, vous pouvez également spécifier le type d’authentification des utilisateurs.

Cette rubrique est destinée aux administrateurs de site et explique comment importer des utilisateurs vers un site donné. Pour plus d’informations sur l’importation des utilisateurs au niveau locataire dans Tableau Cloud Manager en tant qu’administrateur Cloud, consultez [Gérer les utilisateurs avec Tableau Cloud Manager](https://help.tableau.com/current/online/fr-ca/cloud_manager_users.htm).

**Remarque :** Cette rubrique contient les étapes nécessaires à l’importation, en partant du principe que vous avez déjà créé le fichier CSV. Si vous n’avez pas encore créé le fichier, consultez [Recommandations relatives au fichier d’importation CSV](https://help.tableau.com/current/online/fr-ca/csvguidelines.htm) pour obtenir une liste des options d’importations et des conditions requises pour les formats de fichiers.

## Ajouter des utilisateurs à partir d’un fichier CSV

1. Lorsque vous êtes connecté au site Tableau Cloud, sélectionnez **Utilisateurs**.
2. Cliquez sur Ajouter des utilisateurs, puis sur Importer des utilisateurs à partir d’un fichier.
    
    ![Un administrateur de site peut ajouter des utilisateurs par courriel ou en importer à partir d’un fichier.](/tableau/current/fr-ca/online/fr-ca/Img/users_add_online.png)
    
    Les options dont vous disposez dans la boîte de dialogue Importer dépendent de la manière dont les utilisateurs se connectent au site.
3. Si vous n’avez pas encore créé ou activé une configuration d’authentification sur le site, passez à l’étape suivante.
    
    Si vous avez créé ou activé une configuration d’authentification sur le site, vous pouvez sélectionner une méthode d’authentification pour les nouveaux utilisateurs.
    
    - Sélectionnez la méthode d’authentification si vous avez créé et activé l’authentification Google, OIDC, SAML ou Salesforce et que vous souhaitez que les utilisateurs importés se connectent à Tableau Cloud par l’intermédiaire de ce fournisseur d’identité externe (IdP).
    - Sélectionnez Tableau avec MFA si vous souhaitez recourir à l’authentification par défaut à l’aide du nom d’utilisateur (adresse de courriel) et du mot de passe pour ces utilisateurs.
4. Pour Nom de fichier, cliquez sur Parcourir, accédez au fichier CSV, puis cliquez sur **Ouvrir**.
5. Pour afficher des informations propres aux comptes, sélectionnez Afficher les détails.
    
    Pour continuer, cliquez sur Importer les utilisateurs, puis cliquez sur Quitter dans la boîte de dialogue finale.
    
    S’il existe déjà un utilisateur sur le site Tableau Cloud et que le fichier d’importation définit un rôle sur le site différent pour lui, il obtient le nouveau rôle sur le site tel que défini dans le fichier CSV, même s’il est plus restrictif que son rôle sur le site actuel. Ceci inclut les administrateurs de site existants.