---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50e29d7103609af7307d96792c7a6ca1dc3e5eb57076cd618db512ead73fe45a
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 153284392671e0067e08a0b3c1dc2f8b808bccf1319dc2ccccc0826742ba8c70
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Azure SQL Synapse Analytics

Cet article décrit comment connecter Tableau à Azure Synapse Analytics (précédemment Azure SQL Data Warehouse) et configurer la source de données.

**Remarque :** Assurez-vous d’avoir déjà configuré le serveur avant de continuer. Pour plus d’informations sur la configuration du serveur, consultez [Configurer Azure AD pour OAuth et l’authentification moderne](https://help.tableau.com/current/server/fr-ca/config_oauth_azure_ad.htm).

## Avant de commencer

Avant de commencer, rassemblez les informations de connexion suivantes :

- Nom complet du serveur hébergeant la base de données à laquelle vous souhaitez vous connecter, par exemple myserver-20171113.database.windows.net
- (Facultatif) Nom de la base de données
- Méthode d’authentification :
    
    - Nom d’utilisateur et mot de passe
    - Mot de passe Active Directory
    - Azure Active Directory via OAuth (intégré)
        
        **Remarque :** pour utiliser cette option, votre administrateur système doit activer le « consentement de l’utilisateur » dans le locataire Azure Active Directory de votre entreprise. Pour plus d’informations, consultez la documentation Microsoft sur la [configuration du consentement de l’utilisateur](https://docs.microsoft.com/fr-ca/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Principal de service Active Directory. Pour plus d’informations sur cette méthode d’authentification, consultez [Principaux de service Azure](#Azure).
- Les identifiants de connexion dépendent de la méthode d’authentification que vous choisissez et peuvent inclure les éléments suivants :
    
    - Nom d’utilisateur et mot de passe
    - Nom d’utilisateur et mot de passe Active Directory
    - URL de l’instance Azure Active Directory
    - ID client et secret client du principal de service
- Vous vous connectez à un serveur SSL?
- Voulez-vous définir le niveau d’isolement de la base de données sur Lire les données non engagées?
- (Facultatif) Expression SQL initial à exécuter à chaque connexion de Tableau

### Pilote requis

Ce connecteur nécessite un pilote pour communiquer avec la base de données. Si le pilote n’est pas installé sur votre ordinateur, Tableau affiche une message d’erreur dans la boîte de dialogue de connexion avec un lien vers la page [Téléchargement de pilotes](https://www.tableau.com/fr-ca/support/drivers) où vous trouverez des liens vers les pilotes et des instructions d’installation.

## Établir la connexion et configurer la source des données

1. Démarrez Tableau et sous **Connexion**, sélectionnez **Azure Synapse Analytics**. Pour obtenir la liste complète des connexions de données, sélectionnez **Plus** sous **Vers un serveur**. Effectuez ensuite l’action suivante :
    1. Entrez l’URL du serveur auquel vous souhaitez vous connecter.
    2. (Facultatif) Entrez un nom de base de données si vous souhaitez vous connecter à une base de données contenue.
    3. Spécifiez comment vous souhaitez vous connecter au serveur — avec un nom d’utilisateur et un mot de passe, avec un nom d’utilisateur et un mot de passe Active Directory, en utilisant un principal Active Directory ou en utilisant une connexion intégrée Azure Active Directory via Oauth.
    4. Entrez votre nom d’utilisateur et votre mot de passe. Si vous utilisez un principal de service, utilisez l’ID client comme nom d’utilisateur et le secret client comme mot de passe.  
        Ou, si vous utilisez Azure Active Directory via OAuth, tapez une URL d’instance Azure Active Directory. Consultez la documentation de Microsoft sur les [points de terminaison](https://docs.microsoft.com/fr-ca/azure/active-directory/develop/active-directory-v2-protocols#endpoints) pour plus de détails.
        
        **Remarque :** si votre organisation utilise plus d’un locataire Azure Active Directory, l’URL d’instance Azure Active Directory doit correspondre au locataire où la base de données est configurée. Vous pouvez trouver l’ID de locataire dans votre portail Azure ou à partir de votre administrateur Azure.
    5. Cochez la case Nécessite SSL lors de la connexion à un serveur SSL.
    6. Vous pouvez choisir de Lire les données non validées. Cette option permet à Tableau de s’exécuter au niveau d’isolement en lecture non validée. De longues requêtes issues de Tableau, y compris les actualisations d’extraits, peuvent verrouiller la base de données et différer les transactions. Sélectionnez cette option pour autoriser les requêtes à lire les lignes modifiées par d’autres transactions, même lorsqu’elles n’ont pas encore été validées. Lorsque cette option est décochée, Tableau utilise le niveau d’isolement par défaut spécifié par la base de données.
    7. (Facultatif) Sélectionnez SQL initial pour spécifier une commande SQL à exécuter au début de chaque connexion, par exemple lors de l’ouverture du classeur, de l’actualisation d’un extrait, de la connexion à Tableau Server ou de la publication sur Tableau Server. Pour plus d’informations, consultez [Exécuter SQL initial](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_initialsql.htm).
    8. Sélectionnez Se connecter.
        
        Si Tableau ne parvient pas à établir la connexion, vérifiez que vos informations d’identification sont correctes. Si la connexion n’aboutit toujours pas, cela signifie que votre ordinateur ne parvient pas à localiser le serveur. Contactez votre administrateur réseau ou votre administrateur de base de données pour une aide supplémentaire.
2. Sur la page Source de données, procédez comme suit :
    
    1. (Facultatif) Sélectionnez le nom de la source de données par défaut en haut de la page, puis tapez un nom de source de données unique pour l’utiliser dans Tableau. Par exemple, utilisez une convention pertinente d’appellation de la source de données qui aide d’autres utilisateurs de la source de données à déduire à quelle source de données se connecter.
    2. Dans la liste déroulante Base de données, sélectionnez une base de données.
    3. Sous Table, sélectionnez une table ou utilisez le champ de recherche pour rechercher une table par nom.
        
        Vous pouvez également spécifier une procédure stockée dans la base de données. Pour plus d’informations sur les procédures stockées, y compris une liste des contraintes spécifiques aux bases de données SQL Server, consultez [Utiliser une procédure stockée](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_stored_procedures.htm).
    4. Faites glisser une table vers l’espace de travail, puis sélectionnez l’onglet de la feuille pour démarrer votre analyse.
        
        Utilisez SQL personnalisé pour vous connecter à une requête spécifique plutôt qu’à la source de données entière. Pour plus d’informations, consultez [Se connecter à une requête SQL personnalisée](https://help.tableau.com/current/pro/desktop/fr-ca/customsql.htm).

**Remarque :** Tableau Desktopne prend pas en charge le type de données Microsoft SQL Server TIME. Les champs de ce type de données ne sont pas importés et n’apparaissent pas dans Tableau Desktop. S’ils sont inclus dans les procédures stockées, les champs du type de données TIME n’apparaîtront pas dans Tableau Desktop. Pour plus d’informations, consultez [Utiliser une procédure stockée](https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_stored_procedures.htm).

## Connexion sur un Mac

Si vous utilisez Tableau Desktop sur un Mac, lorsque vous entrez le nom du serveur auquel vous connecter, utilisez un nom de domaine totalement qualifié, par exemple mydb.test.ourdomain.lan, plutôt qu’un nom de domaine relatif tel que mydb ou mydb.test.

Vous pouvez sinon ajouter le domaine à la liste des Domaines de recherche pour l’ordinateur Mac. De cette manière, lorsque vous vous connectez, vous n’avez qu’à fournir le nom du serveur. Pour actualiser la liste des domaines de recherche, accédez à Préférences Système > Réseau > Avancé, puis ouvrez l’onglet DNS.

> [!WARNING]
> 
> **Remarque :** même si l’option **Azure Active Directory via OAuth** s’affiche dans la fenêtre du connecteur Azure SQL Synapse Analytics, elle n’est pas prise en charge pour MAC.

## Principaux de service Azure

Tableau prend en charge l’utilisation d’un principal de service avec les connecteurs Azure Synapse et Azure SQL Database. Un principal de service Azure est une identité de sécurité facilitant l’accès des utilisateurs aux ressources Azure via des services hébergés, des applications telles que Tableau et des outils automatisés. Il utilise des restrictions basées sur le rôle pour gérer l’accès aux ressources, ce qui permet aux utilisateurs de restreindre le niveau d’accès et les ressources accessibles. Provenant d’Azure Active Directory, les principaux de service utilisent des contrôles d’accès basés sur le rôle. Ils peuvent être utilisés pour authentifier les applications Tableau lors de la connexion à Azure Synapse ou aux bases de données Azure SQL Database.

Pour créer un principal de service en vue de l’authentification dans Microsoft Entra (anciennement connu sous le nom d’Azure Active Directory), [suivez ces instructions](https://learn.microsoft.com/fr-ca/entra/identity-platform/howto-create-service-principal-portal) de Microsoft.

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.