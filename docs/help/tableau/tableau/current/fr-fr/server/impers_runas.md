---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16b8ac3e62213615f3ad4732d4a27827649adbfd078c426c8301916f20816482
title: Emprunt d’identité avec un compte Exécuter en tant que service
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/impers_runas.md
canonical_url: https://help.tableau.com/current/server/fr-fr/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f97b20ba22c49cf040beacbe8f4f290728b6c9cca422174d1a49e54d187b98e7
description: Configure SQL Server impersonation using a Run As service account.
---
[Passer au contenu principal](#main-content)

# Emprunt d’identité avec un compte Exécuter en tant que service

L’emprunt d’identité via un compte Exécuter en tant que service est la méthode recommandée pour effectuer un emprunt d’identité. Le compte Exécuter en tant que service est un compte Active Directory compte utilisateur que le service Tableau Server peut exécuter sur l’ordinateur hébergeant Tableau Server (consultez [Compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-fr/runas.htm)). Ce même compte doit être associé à une autorisation SIMULATION pour les comptes utilisateur de base de données de SQL Server. Du point de vue de la sécurité des données, l’utilisation du compte Exécuter en tant que service de Tableau Server pour l’emprunt d’identité confère à l’administrateur le contrôle maximal.

Pour définir la simulation avec un compte Exécuter en tant qu’utilisateur :

1. Lorsque vous configurez Tableau Server durant l’installation, sélectionnez Active Directory comme banque d’identités et spécifiez le compte utilisateur doté de l’autorisation IMPERSONATE comme compte Exécuter en tant que service. Consultez [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server/fr-fr/config_general.htm).
    
    Si vous avez installé Tableau Server avec la banque d’identités configurée pour utiliser Active Directory, vous pouvez configurer le compte Exécuter en tant que service après l’installation. Voir [Modifier le compte Exécuter en tant que service](https://help.tableau.com/current/server/fr-fr/runas_acct.htm).
2. Créez un classeur dans Tableau Desktop. Lors de la création de la connexion de données, sélectionnez Utiliser la sécurité intégrée de Windows NT pour la connexion en direct du classeur à une base de données SQL Server :
    
    ![Fenêtre de configuration de connexion à SQL Server avec l’option de connexion au serveur en sélectionnant la sécurité intégrée Windows NT.](/tableau/current/fr-fr/server/fr-fr/Img/impers_runas_nt.png)
3. Dans Tableau Desktop, publiez le classeur dans Tableau Server (Serveur > Publier un classeur).
4. Dans la boîte de dialogue Publier, cliquez sur Authentification puis, dans la boîte de dialogue correspondante, sélectionnez Emprunt d’identité par compte Exécuter en tant que serveur dans la liste déroulante :
    
    ![Boîte de dialogue Authentification avec l’option « Emprunt d’identité par compte Exécuter en tant que serveur » entourée.](/tableau/current/fr-fr/server/fr-fr/Img/impers_runas_publish.png)
5. Cliquez sur OK.
6. Pour tester la connexion, connectez-vous à Tableau Server en tant qu’utilisateur. Lorsque vous cliquez sur une vue, vous ne devez pas être invité à spécifier d’informations d’authentification de base de données et ne devez voir que les données que l’utilisateur est autorisé à visualiser.