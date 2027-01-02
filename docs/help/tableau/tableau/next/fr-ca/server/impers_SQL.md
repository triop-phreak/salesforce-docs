---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ebe4a634f9bac4f563af26be53536eb21592545e2c5480606311c161b977746
title: Simuler avec des informations d’identification SQL intégrées
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/impers_SQL.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4408eb49fa4f245922436dcec8d08ead2b1b88e5b185820bc634097bd3f7219
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[Passer au contenu principal](#main-content)

# Simuler avec des informations d’identification SQL intégrées

Vous pouvez également effectuer une simulation en invitant la personne publiant une vue à intégrer les informations d’authentification de son compte SQL Server dans cette vue. Tableau ServerTableau Server peut s’exécuter sous n’importe quel type de compte. Cependant, il utilise ces informations de connexion fournies par le publicateur pour se connecter à la base de données.

Cela peut se révéler être un choix approprié pour votre site si le compte gérant la simulation ne peut pas être un compte Active Directory (AD) et si vous êtes enclin à octroyer aux publicateurs de classeur un compte associé à un niveau d’autorisation potentiellement élevé sur SQL Server.

**Remarque :**

Pour utiliser cette approche, [Informations de connexion intégrées](https://help.tableau.com/v0.0/server/fr-ca/maintenance_set.htm) doit être activé sur la page Paramètres dans Tableau Server :

![Une case à cocher pour activer les identifiants intégrés.](/tableau/next/fr-ca/server/fr-ca/Img/embedded.png)

Pour effectuer une simulation avec le compte SQL d’un publicateur de classeur :

1. Dans Tableau Desktop, créez un classeur. Lors de la création de la connexion de données, sélectionnez Utiliser un nom d’utilisateur et un mot de passe spécifiques pour la connexion en direct du classeur à une base de données SQL Server :
    
    ![Volet de configuration de la connexion au serveur SQL où est sélectionnée l’option de connexion au serveur avec un nom d’utilisateur et un mot de passe spécifiques.](/tableau/next/fr-ca/server/fr-ca/Img/impers_SQL_sql.png)
2. Publiez le classeur dans Tableau Server (Serveur > Publier un classeur).
3. Dans la boîte de dialogue Publier, cliquez sur Authentification puis, dans la boîte de dialogue Authentification, sélectionnez Simulation par mot de passe intégré dans la liste déroulante :
    
    ![Boîte de dialogue d’authentification avec, dans un cercle, l’option « Emprunt d’identité par mot de passe intégré ».](/tableau/next/fr-ca/server/fr-ca/Img/impers_sql_publish.png)
4. Cliquez sur OK.
5. Pour tester la connexion, connectez-vous à Tableau Server en tant qu’utilisateur. Lorsque vous cliquez sur une vue, vous ne devez pas être invité à spécifier d’informations d’authentification de base de données et ne devez voir que les données que l’utilisateur est autorisé à visualiser.