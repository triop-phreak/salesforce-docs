---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d600e290e53575ba03b544d9f239f702cffae589943770b2ffe71e5a059dfa0b
title: Microsoft Fabric
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecb134cf2d4fcf4164a295fd688209fb007c2b1f90d1fa802010f68788399237
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Microsoft Fabric

Cet article explique comment connecter Tableau à Microsoft Fabric.

## Connexion à l’aide d’un entrepôt MSFT Fabric ou d’un point de terminaison Lakehouse SQL (recommandée)

Tableau peut établir une connexion native à l’entrepôt Microsoft Fabric ou au point de terminaison Lakehouse SQL à l’aide du connecteur Tableau [Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-ca/examples_azure_sql_database.htm). Il s’agit de la configuration recommandée, puisqu’elle garantit des performances optimales et une fiabilité accrue pour les utilisateurs.

**Remarque :** Pour plus d’informations sur la connexion aux modèles sémantiques Power BI, consultez la rubrique [Établir une connexion à Power BI](#make_cx_powerBI) ci-dessous.

### Avant de commencer

Avant de vous connecter à Microsoft Fabric, vérifiez les points suivants :

- Un compte Entra ID valide avec les autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour OAuth et l’authentification moderne](https://help.tableau.com/current/server/fr-ca/config_oauth_azure_ad.htm) dans l’aide de Tableau Server.
    
    - **Remarque :** L’authentification SQL [n’est pas prise en charge](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/connectivity#considerations-and-limitations) pour les points de terminaison Microsoft Fabric SQL.
- Une fonctionnalité Microsoft Fabric avec les [autorisations requises](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) pour accéder à l’espace de travail Fabric et partager les ensembles de données pertinents.
- Un espace de travail Microsoft Fabric avec un point de terminaison SQL d’un Lakehouse ou d’un entrepôt.
- Vérifiez que [l’accès](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/share-warehouse-manage-permissions) au point de terminaison SQL est bien autorisé.
- Installez le [pilote de base de données Tableau Azure SQL](https://www.tableau.com/fr-ca/support/drivers "lien vers la page de téléchargement de pilotes") et lisez la documentation relative à [Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-ca/examples_azure_sql_database.htm).

### Établir une connexion à Microsoft Fabric

1. Démarrez Tableau et sous **Connexion**, sélectionnez **Azure SQL Database**.
2. Dans l’onglet Général de la boîte de dialogue de connexion, entrez ce qui suit :
    1. Serveur : Copiez la [chaîne de connexion SQL](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) à partir du point de terminaison SQL de Fabric.
    2. **Base de données (facultatif)** : Nom de votre entrepôt Fabric.
    3. Choisissez votre méthode d’authentification :  
        Pour plus d’informations, consultez [Méthode d’authentification](https://help.tableau.com/current/pro/desktop/fr-ca/examples_azure_sql_database.htm#azure-auth-method).
    4. Cliquez sur Se connecter

Tableau affiche les tables disponibles. Vous pouvez commencer votre analyse comme avec une connexion SQL normale.

## Établir une connexion à Power BI

Vous pouvez également connecter Tableau à un modèle sémantique Power BI à l’aide du connecteur [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-ca/examples_msas.htm) existant de Tableau. Toutefois, ce connecteur est déconseillé pour les environnements de production et n’est pas pris en charge par Tableau.

**Remarque :** Les modèles sémantiques Power BI, anciennement dénommés ensembles de données Power BI, s’appuient sur des modèles tabulaires SQL Server Analysis Services (SSAS) et sont accessibles via un point de terminaison XMLA. La nature exclusive des modèles tabulaires SSAS et l’incompatibilité du protocole XMLA avec SQL entraînent des limites, ce qui nous amène à déconseiller cette approche.

### Avant de commencer

Avant de vous connecter aux modèles sémantiques Fabric, assurez-vous d’avoir :

- Un compte Entra ID valide avec les autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour OAuth et l’authentification moderne](https://help.tableau.com/current/server/fr-ca/config_oauth_azure_ad.htm) dans l’aide de Tableau Server.
- Un compte Entra ID valide avec les autorisations de configuration de l’authentification utilisateur. Pour plus d’informations, consultez [Configurer Azure AD pour OAuth](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) dans l’aide de Tableau Server.
- Une licence Microsoft Power BI Pro avec du contenu publié sur une fonctionnalité Microsoft Fabric.
- Configurez le [point de terminaison XMLA](https://learn.microsoft.com/fr-ca/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) sur l’espace de travail de Fabric.
- Téléchargez le pilote requis. Cliquez [ici](https://learn.microsoft.com/fr-ca/analysis-services/client-libraries?view=asallproducts-allversions) pour consulter la bibliothèque cliente de Microsoft, et consultez [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-ca/examples_msas.htm) pour les détails de configuration du connecteur.

### Pour vous connecter à Power BI :

1. Copiez l’URL depuis la chaîne de connexion du point de terminaison XMLA de l’espace de travail de Fabric.
2. Ouvrez Tableau Desktop.
3. Dans le volet Connexion , sélectionnez le connecteur **Microsoft Analysis Services**.
4. Entrez ce qui suit :
    
    1. Serveur : Copiez la [chaîne de connexion SQL](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) à partir du point de terminaison SQL de Fabric.
    2. Authentification : Sélectionnez votre méthode d’authentification.  
        **Remarque :** Tableau ne prend en charge que l’authentification Windows et le nom d’utilisateur/mot de passe.
5. Sélectionnez votre base de données (ensemble de données) et vos cubes.
    
    **Remarque :** Il est possible que des problèmes de résolution de schéma et que diverses limitations fonctionnelles surviennent. Ces problèmes proviennent des écarts de compatibilité entre Tableau et le moteur de modèles sémantiques Power BI. Consultez [Sources de données multidimensionnelles](https://help.tableau.com/current/pro/desktop/fr-ca/cubes.htm) pour plus d’informations.

## Informations associées

- [Azure SQL Database](https://help.tableau.com/current/pro/desktop/fr-ca/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/fr-ca/examples_msas.htm)
- [Connectivité d’entrepôt dans MSFT Fabric](https://learn.microsoft.com/fr-ca/fabric/data-warehouse/connectivity) (Microsoft)
- [Point de terminaison XMLA dans Power BI](https://learn.microsoft.com/fr-ca/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Voir également

- [Configurer des sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/datasource_prepare.htm) – Ajoutez des données supplémentaires à cette source de données ou préparez vos données avant de les analyser.
- [Créer des graphiques et analyser des données](https://help.tableau.com/current/pro/desktop/fr-ca/design_and_analyze.htm) – Lancez votre analyse de données.