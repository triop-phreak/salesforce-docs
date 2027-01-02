---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0fcda3eaaec9037bf359575d94f49924fc5b87e16f4a4acf594ea100c289ce77
title: Emprunt d’identité avec un compte Exécuter en tant que service
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 517018d2353c806af4db20e69f3f310f33a992ebf93070b1d33e4b85e32aad5d
description: Configure SQL Server impersonation using a Run As service account.
---
[Passer au contenu principal](#main-content)

# Emprunt d’identité avec un compte Exécuter en tant que service

L’emprunt d’identité via un compte Exécuter en tant que service est la méthode recommandée pour effectuer un emprunt d’identité. Le compte Exécuter en tant que service est un compte Active Directory compte utilisateur que le service Tableau Server peut exécuter sur l’ordinateur hébergeant Tableau Server. Ce même compte doit être associé à une autorisation SIMULATION pour les comptes utilisateur de base de données de SQL Server. Du point de vue de la sécurité des données, l’utilisation du compte Exécuter en tant que service de Tableau Server pour l’emprunt d’identité confère à l’administrateur le contrôle maximal.

Pour définir la simulation avec un compte Exécuter en tant qu’utilisateur :

1. [Activer l’accès au compte de service Kerberos](https://help.tableau.com/current/server-linux/fr-fr/kerberos_runas_linux.htm).
2. Créez un classeur dans Tableau Desktop. Lors de la création de la connexion de données, sélectionnez Utiliser la sécurité intégrée de Windows NT pour la connexion en direct du classeur à une base de données SQL Server :
    
    ![Fenêtre de configuration de connexion à SQL Server avec l’option de connexion au serveur en sélectionnant la sécurité intégrée Windows NT.](/tableau/current/fr-fr/server-linux/fr-fr/Img/impers_runas_nt.png)
3. Dans Tableau Desktop, publiez le classeur dans Tableau Server (Serveur > Publier un classeur).
4. Dans la boîte de dialogue Publier, cliquez sur Authentification puis, dans la boîte de dialogue correspondante, sélectionnez Emprunt d’identité par compte Exécuter en tant que serveur dans la liste déroulante :
    
    ![Boîte de dialogue Authentification avec l’option « Emprunt d’identité par compte Exécuter en tant que serveur » entourée.](/tableau/current/fr-fr/server-linux/fr-fr/Img/impers_runas_publish.png)
5. Cliquez sur OK.
6. Pour tester la connexion, connectez-vous à Tableau Server en tant qu’utilisateur. Lorsque vous cliquez sur une vue, vous ne devez pas être invité à spécifier d’informations d’authentification de base de données et ne devez voir que les données que l’utilisateur est autorisé à visualiser.